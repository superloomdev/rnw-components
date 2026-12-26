// Info: Print how deep a verify run of the present content must go. The
// rules are in `scripts/lib/change-class.js`. This file reads the changed
// files from Git and gives them to the rules.
//
// Usage: node scripts/change-class.js [--base <revision>] [--full] [--components <A,B>] [--ci] [--json]
//   --base        compare the content with this revision (default: origin/main)
//   --full        answer `full` without a comparison
//   --components  answer `scoped` for these components and their dependents
//   --ci          take the base from the event of the workflow (see below)
//   --json        print the decision as one line of JSON, and nothing else
//
// With `--ci` the environment decides. EVENT_NAME `workflow_dispatch`: full,
// or the list of INPUT_COMPONENTS. `pull_request`: the base is PR_BASE.
// `push`: the base is BEFORE, the commit before the push. A push whose
// commit already passed a run of a pull request is `covered`: that run
// tested the same content against the same base, so the slow jobs are
// skipped. A base that Git cannot find gives `full`.

/* eslint-disable superloom/utils-primitives -- a script of the repository has no Lib.Utils in scope */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { REPO_ROOT, TIERS, discoverComponents } from './lib/components.js';
import { buildUses, classifyChanges, listWithDependents, toRepoPath } from './lib/change-class.js';

const MANIFEST = '_test/fixtures/assertion-integrity.json';


/********************************************************************
Run Git in the repository and return its output.

@param {Array} args - Arguments

@return {String} - Standard output
*********************************************************************/
function git (args) {

  // Return the output of the command
  return execFileSync('git', args, { cwd: REPO_ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

}


/********************************************************************
Tell if Git has a revision.

@param {String} revision - Revision name

@return {Boolean} - True when the revision is a commit of this clone
*********************************************************************/
function hasRevision (revision) {

  // Ask Git for the commit, and take an error as a missing one
  try {
    execFileSync('git', ['cat-file', '-e', revision + '^{commit}'], { cwd: REPO_ROOT, stdio: 'ignore' });
    // Return that the commit is there
    return true;
  } catch {
    // Return that it is not
    return false;
  }

}


/********************************************************************
Take the value of a command-line option.

@param {String} name - Option name with its hyphens

@return {String} - The value, or an empty string
*********************************************************************/
function getOption (name) {

  // Find the option
  const index = process.argv.indexOf(name);

  // Return the argument after it
  return index === -1 ? '' : process.argv[index + 1] || '';

}


/********************************************************************
List the components in the form of the rules, and the sources of the
family folders.

@return {Promise<Object>} - { components, sources }
*********************************************************************/
async function loadComponents () {

  // Take the name, the folder and the own files of each component
  const components = (await discoverComponents()).map(function (component) {
    // Return the component with repo-relative paths
    return {
      name: component.name,
      family_dir: toRepoPath(component.dir),
      files: Object.values(component.files).map(toRepoPath)
    };
  });

  // Read each source file of each family folder
  const sources = {};

  // Read each tier
  for (const tier of TIERS) {
    // Skip a tier that has no folder
    if (!existsSync(join(REPO_ROOT, 'component', tier))) {
      continue;
    }

    // Read each family of the tier
    for (const family of readdirSync(join(REPO_ROOT, 'component', tier), { withFileTypes: true })) {
      // Skip a file that is beside the families
      if (!family.isDirectory()) {
        continue;
      }

      // Read each JavaScript file of the family
      for (const file of readdirSync(join(REPO_ROOT, 'component', tier, family.name))) {
        // Keep the text of a source file
        if (file.endsWith('.js')) {
          sources['component/' + tier + '/' + family.name + '/' + file] = readFileSync(join(REPO_ROOT, 'component', tier, family.name, file), 'utf8');
        }
      }
    }
  }

  // Return both
  return { components: components, sources: sources };

}


/********************************************************************
List the files that differ between a revision and the present content,
with both texts.

@param {String} base - Revision

@return {Array} - List of { status, path, before, after }
*********************************************************************/
function listChanges (base) {

  // Init the list
  const changes = [];

  // Read the tracked files that differ, without a search for renames
  for (const line of git(['diff', '--name-status', '--no-renames', base]).split('\n').filter(Boolean)) {
    const [status, path] = line.split('\t');
    changes.push({
      status: status,
      path: path,
      before: status === 'A' ? null : git(['show', base + ':' + path]),
      after: status === 'D' ? null : readFileSync(join(REPO_ROOT, path), 'utf8')
    });
  }

  // Add each file that Git does not track yet
  for (const path of git(['ls-files', '--others', '--exclude-standard']).split('\n').filter(Boolean)) {
    changes.push({ status: 'A', path: path, before: null, after: readFileSync(join(REPO_ROOT, path), 'utf8') });
  }

  // Return the changes
  return changes;

}


/********************************************************************
Tell if a run of a pull request already passed for a commit.

@param {String} repository - `owner/name`
@param {String} commit - Full commit id

@return {Boolean} - True when a successful run of a pull request has this head commit
*********************************************************************/
function isCovered (repository, commit) {

  // Ask GitHub, and take each error as no run
  try {
    const count = execFileSync('gh', [
      'api', 'repos/' + repository + '/actions/runs?head_sha=' + commit + '&event=pull_request&status=success',
      '--jq', '[.workflow_runs[] | select(.path == ".github/workflows/ci.yml")] | length'
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    // Return if one run or more is there
    return Number(count) > 0;
  } catch {
    // Return the safe answer
    return false;
  }

}


// ------------------------------- Run ---------------------------------- //

const JSON_MODE = process.argv.includes('--json');
const CI_MODE = process.argv.includes('--ci');
const env = process.env;
const full = { class: 'full', reasons: [], components: [], browser: 'all', grep: '', fire: 'all', rows: [] };

// Take the base and the list from the command line
let base = getOption('--base') || 'origin/main';
let list = getOption('--components');
let decision = null;

// Take the base and the list from the event of the workflow
if (CI_MODE) {
  // Read both from the environment
  base = env.EVENT_NAME === 'pull_request' ? env.PR_BASE || '' : env.BEFORE || '';
  list = env.EVENT_NAME === 'workflow_dispatch' ? env.INPUT_COMPONENTS || '' : '';

  // Run the full set for a run by hand with no list
  if (env.EVENT_NAME === 'workflow_dispatch' && list === '') {
    decision = { ...full, reasons: [{ path: '', class: 'full', reason: 'a run by hand' }] };
  }

  // Skip the slow jobs for a commit that a pull request already tested
  if (env.EVENT_NAME === 'push' && isCovered(env.GITHUB_REPOSITORY || '', env.GITHUB_SHA || '')) {
    decision = { class: 'covered', reasons: [{ path: '', class: 'covered', reason: 'a run of a pull request passed for this commit' }], components: [], browser: 'skip', grep: '', fire: 'skip', rows: [] };
  }
}

// Answer `full` on request
if (decision === null && process.argv.includes('--full')) {
  decision = { ...full, reasons: [{ path: '', class: 'full', reason: 'asked for with --full' }] };
}

// Decide from the list of components, or from the changed files
if (decision === null) {
  // Load the components, their edges and the fire rows
  const { components, sources } = await loadComponents();
  const uses = buildUses(components, sources);
  const rows = JSON.parse(readFileSync(join(REPO_ROOT, MANIFEST), 'utf8')).rows;

  // Take the list when it is given, or the base, or the changed files
  if (list !== '') {
    // Refuse a name that is no component
    const names = list.split(',').map(function (name) {
      // Drop the white space around the name
      return name.trim();
    }).filter(Boolean);
    const unknown = names.filter(function (name) {
      // Keep a name that no component has
      return !components.some(function (component) {
        // Compare one component
        return component.name === name;
      });
    });

    // Stop at an unknown name
    if (unknown.length > 0) {
      process.stderr.write('change-class: no component ' + unknown.join(', ') + '\n');
      process.exit(2);
    }

    // Select the components as if each one had changed
    const selected = listWithDependents(names, uses);
    const owned = classifyChanges(selected.map(function (name) {
      // Name the factory file of the component as changed
      return { status: 'A', path: components.find(function (component) {
        // Find the component
        return component.name === name;
      }).files[0], before: null, after: '' };
    }), components, {}, rows);
    decision = { ...owned, reasons: [{ path: '', class: owned.class, reason: 'asked for: ' + names.join(', ') + (owned.class === 'full' ? ', which is more than the limit of a scoped run' : '') }] };
  } else if (!hasRevision(base)) {
    // Run the full set when the base is not there
    decision = { ...full, reasons: [{ path: '', class: 'full', reason: 'no base revision "' + base + '"' }] };
  } else {
    // Decide from the files that differ from the base
    decision = classifyChanges(listChanges(base), components, uses, rows);
  }
}

// Print the decision for a program
if (JSON_MODE) {
  process.stdout.write(JSON.stringify(decision) + '\n');
  process.exit(0);
}

// Print the decision for a reader
process.stdout.write('change class: ' + decision.class + (CI_MODE || list !== '' ? '' : ' (against ' + base + ')') + '\n');
for (const verdict of decision.reasons) {
  // Print each file that is not `none`, and each note without a file
  if (verdict.class !== 'none' || verdict.path === '') {
    process.stdout.write('  ' + verdict.class.padEnd(8) + (verdict.path === '' ? '' : verdict.path + ': ') + verdict.reason + '\n');
  }
}
process.stdout.write('  none     ' + decision.reasons.filter(function (verdict) {
  // Count a file with no shipped code
  return verdict.class === 'none' && verdict.path !== '';
}).length + ' file(s) with no code change\n');
process.stdout.write('browser gates: ' + (decision.browser === 'grep' ? decision.components.length + ' component(s): ' + decision.components.join(', ') : decision.browser) + '\n');
process.stdout.write('fire: ' + (decision.fire === 'rows' ? decision.rows.length + ' row(s)' : decision.fire) + '\n');

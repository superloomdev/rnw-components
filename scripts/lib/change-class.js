// Info: The decision of how deep a verify run goes. A change has one of
// three classes. `none`: no shipped code changed. `scoped`: only named
// components changed, so the browser gates and the fire rows of these
// components and of each component that draws them are enough. `full`: each
// other change. `scripts/verify.js` and the workflow both take the decision
// from here, so a local run and a CI run select the same checks.
//
// The decision fails to the safe side: a file that no rule names, a deleted
// or renamed file and a long list of components are `full`.

/* eslint-disable superloom/utils-primitives -- a script of the repository has no Lib.Utils in scope */

import { createRequire } from 'node:module';
import { dirname, join, posix, relative } from 'node:path';

import { REPO_ROOT, TIERS } from './components.js';

// A scoped run of more components than this is slower than its gain
export const SCOPE_LIMIT = 40;

// The browser tests that are not of one component. A scoped run keeps them
export const SHARED_BROWSER_TESTS = Object.freeze([
  '(anatomy|multiselect-anatomy|slider-anatomy|sheet|structural)\\.spec\\.js',
  'every built row is classified',
  'a measurement cell paints no chrome'
]);

const RANK = Object.freeze({ none: 0, scoped: 1, full: 2 });
const TOKEN_OPTIONS = Object.freeze({ ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true } });
const FAMILY_FILE = new RegExp('^component/(' + TIERS.join('|') + ')/([a-z0-9-]+)/([^/]+)$');


/********************************************************************
Turn a source text into its tokens. Comments, blank lines and
indentation are no tokens.

@param {String} text - Source text

@return {Array} - List of { type, value }
*********************************************************************/
export function listTokens (text) {

  // Load the parser that ESLint brings
  const espree = createRequire(join(REPO_ROOT, 'package.json'))('espree');

  // Return the type and the value of each token
  return espree.tokenize(text, TOKEN_OPTIONS).map(function (token) {
    // Drop the position of the token
    return { type: token.type, value: token.value };
  });

}


/********************************************************************
Tell if two source texts are the same program, so that they differ in
comments and white space only. The comparison is of the syntax trees
and not of the tokens: a line break can change the meaning of equal
tokens. A text that does not parse is not equal.

@param {String} before - Old text
@param {String} after - New text

@return {Boolean} - True when both trees are equal
*********************************************************************/
export function isCodeEqual (before, after) {

  // Load the parser that ESLint brings
  const espree = createRequire(join(REPO_ROOT, 'package.json'))('espree');

  // Print a tree without the positions of its nodes
  const print = function (text) {

    // Return the tree as text
    return JSON.stringify(espree.parse(text, TOKEN_OPTIONS), function (key, value) {
      // Drop each position
      return key === 'start' || key === 'end' || key === 'loc' || key === 'range' ? undefined : value;
    });

  };

  // Compare the trees, and take a parse error as a difference
  try {
    // Return the result of the comparison
    return print(before) === print(after);
  } catch {
    // Return the safe answer
    return false;
  }

}


/********************************************************************
Name the components that own a file of a family folder. A file with
the stem of one component is its own. Each other file of the folder
belongs to each component of the family.

@param {String} path - Repo-relative path
@param {Array} components - List of { name, family_dir, files }

@return {Array} - Component names, empty when the path is in no family
*********************************************************************/
export function listOwners (path, components) {

  // Take the family folder of the path
  const match = FAMILY_FILE.exec(path);

  // Return nothing for a path outside the families
  if (match === null) {
    return [];
  }

  // Take the components of the family
  const family_dir = dirname(path);
  const family = components.filter(function (component) {
    // Keep a component of the same folder
    return component.family_dir === family_dir;
  });

  // Take the components that name this file as their own
  const own = family.filter(function (component) {
    // Compare with each file of the component
    return component.files.includes(path);
  });

  // Return the owners, or the whole family for a shared file
  return (own.length > 0 ? own : family).map(function (component) {
    // Take the name
    return component.name;
  });

}


/********************************************************************
Build the list of components that each component draws or imports.
A component draws another through the registry by its name, so each
token with the name of another component is an edge. A relative import
of a file of another component is an edge too.

@param {Array} components - List of { name, family_dir, files }
@param {Object} sources - Map of repo-relative path to source text, for each `.js` file of the families

@return {Object} - Map of component name to the list of names it uses
*********************************************************************/
export function buildUses (components, sources) {

  // Init the map with an empty set for each component
  const names = new Set(components.map(function (component) {
    // Take the name
    return component.name;
  }));
  const uses = {};

  // Give each component an empty set
  for (const name of names) {
    uses[name] = new Set();
  }

  // Read each source file of the families
  for (const path of Object.keys(sources)) {
    // Take the components that own the file
    const owners = listOwners(path, components);
    const found = new Set();

    // Collect each name and each relative import of the file
    for (const token of listTokens(sources[path])) {
      // Take the text of a string without its quotes
      const value = token.type === 'String' ? token.value.slice(1, -1) : token.value;

      // Record a token that is the name of a component
      if (names.has(value)) {
        found.add(value);
      }

      // Record the owners of a file that a relative import names
      if (token.type === 'String' && value.startsWith('.') && value.endsWith('.js')) {
        // Add each owner of the imported file
        for (const owner of listOwners(posix.normalize(posix.join(dirname(path), value)), components)) {
          found.add(owner);
        }
      }
    }

    // Give each owner the names that the file uses
    for (const owner of owners) {
      // Add each name but the owner's own
      for (const name of found) {
        // Skip the component itself
        if (name !== owner) {
          uses[owner].add(name);
        }
      }
    }
  }

  // Return the map with sorted lists
  return Object.fromEntries(Object.keys(uses).map(function (name) {
    // Turn the set into a sorted list
    return [name, Array.from(uses[name]).sort()];
  }));

}


/********************************************************************
Add each component that uses a component of the list, directly or
through other components.

@param {Array} seeds - Component names
@param {Object} uses - Map of `buildUses`

@return {Array} - The seeds and their dependents, sorted
*********************************************************************/
export function listWithDependents (seeds, uses) {

  // Start with the seeds
  const selected = new Set(seeds);
  let grew = true;

  // Add dependents until a pass adds nothing
  while (grew) {
    grew = false;

    // Look at each component that is not selected yet
    for (const name of Object.keys(uses)) {
      // Add a component that uses a selected one
      if (!selected.has(name) && uses[name].some(function (used) {
        // Test one used name
        return selected.has(used);
      })) {
        selected.add(name);
        grew = true;
      }
    }
  }

  // Return the sorted names
  return Array.from(selected).sort();

}


/********************************************************************
Decide the class of one changed file.

@param {Object} change - { status, path, before, after }: the status letter of Git, and both texts (null when absent)
@param {Array} components - List of { name, family_dir, files }

@return {Object} - { path, class, reason, components, tests, manifest }
*********************************************************************/
export function classifyFile (change, components) {

  // Init the verdict
  const path = change.path;
  const verdict = { path: path, class: 'full', reason: '', components: [], tests: [], manifest: false };

  // Take prose, generated pages and the settings of Git and of the linter as no code
  if (path.endsWith('.md') || path.startsWith('docs/') || path.startsWith('.githooks/') ||
      ['LICENSE', '.gitignore', 'eslint.config.js'].includes(path)) {
    // Record the class and its reason
    verdict.class = 'none';
    verdict.reason = 'no shipped code';
    // Return the verdict
    return verdict;
  }

  // Take the generated catalog as no code: gate G16 generates it again and compares
  if (path === 'catalog.js') {
    // Record the class and its reason
    verdict.class = 'none';
    verdict.reason = 'generated, gate G16 proves it';
    // Return the verdict
    return verdict;
  }

  // Refuse a file that left its place
  if (change.status !== 'M' && change.status !== 'A') {
    // Record the reason, with the full class
    verdict.reason = 'deleted or renamed';
    // Return the verdict
    return verdict;
  }

  // Take a change of comments and white space as no code
  if (path.endsWith('.js') && change.status === 'M' && isCodeEqual(change.before, change.after)) {
    // Record the class and its reason
    verdict.class = 'none';
    verdict.reason = 'comments and white space only';
    // Return the verdict
    return verdict;
  }

  // Take the fire manifest by its changed rows
  if (path === '_test/fixtures/assertion-integrity.json') {
    // Record the class and its reason
    verdict.class = 'scoped';
    verdict.reason = 'fire manifest: its changed rows';
    verdict.manifest = true;
    // Return the verdict
    return verdict;
  }

  // Take a Node test file by the fire rows that name it
  if (/^_test\/[a-z0-9-]+\.test\.js$/.test(path)) {
    // Record the class and its reason
    verdict.class = 'scoped';
    verdict.reason = 'test file: the Node tests and its fire rows';
    verdict.tests = [path.slice('_test/'.length)];
    // Return the verdict
    return verdict;
  }

  // Take the upstream mount of one component by that component
  const probe = /^_test\/probe\/([A-Za-z0-9]+)\.mount\.js$/.exec(path);
  const owners = probe === null ? listOwners(path, components) : components.filter(function (component) {
    // Keep the component of the mount
    return component.name === probe[1];
  }).map(function (component) {
    // Take the name
    return component.name;
  });

  // Take a file of a component by its owners
  if (path.endsWith('.js') && owners.length > 0) {
    // Record the class and its reason
    verdict.class = 'scoped';
    verdict.reason = 'component file';
    verdict.components = owners;
    // Return the verdict
    return verdict;
  }

  // Give each other file the full class
  verdict.reason = 'shared file, or a file that no rule names';

  // Return the verdict
  return verdict;

}


/********************************************************************
List the ids of the fire rows that are new or changed.

@param {String} before - Old text of the manifest, or null
@param {String} after - New text of the manifest

@return {Array} - Row ids
*********************************************************************/
export function listChangedRows (before, after) {

  // Index the old rows by their id
  const old = {};

  // Take the text of each old row
  for (const row of before === null ? [] : JSON.parse(before).rows) {
    old[row.id] = JSON.stringify(row);
  }

  // Return the id of each row that is not equal to its old form
  return JSON.parse(after).rows.filter(function (row) {
    // Compare the row with the old one
    return old[row.id] !== JSON.stringify(row);
  }).map(function (row) {
    // Take the id
    return row.id;
  });

}


/********************************************************************
Decide the class of a set of changes and what a run of it selects.

@param {Array} changes - List of { status, path, before, after }
@param {Array} components - List of { name, family_dir, files }
@param {Object} uses - Map of `buildUses`
@param {Array} rows - Rows of the fire manifest: { id, file, test }

@return {Object} - { class, reasons, components, browser, grep, fire, rows }
*********************************************************************/
export function classifyChanges (changes, components, uses, rows) {

  // Decide each file
  const reasons = changes.map(function (change) {
    // Return the verdict of the file
    return classifyFile(change, components);
  });

  // Take the heaviest class of the files
  let change_class = reasons.reduce(function (heaviest, verdict) {
    // Keep the heavier of the two
    return RANK[verdict.class] > RANK[heaviest] ? verdict.class : heaviest;
  }, 'none');

  // Init what the scoped verdicts name
  const seeds = new Set();
  const tests = new Set();
  const ids = new Set();

  // Read each verdict
  for (const verdict of reasons) {
    // Add the components and the tests of the verdict
    verdict.components.forEach(function (name) {
      // Add one component
      seeds.add(name);
    });
    verdict.tests.forEach(function (test) {
      // Add one test file
      tests.add(test);
    });

    // Add the changed rows of the manifest
    if (verdict.manifest) {
      const change = changes.find(function (entry) {
        // Find the change of the manifest
        return entry.path === verdict.path;
      });
      listChangedRows(change.before, change.after).forEach(function (id) {
        // Add one row
        ids.add(id);
      });
    }
  }

  // Add each component that draws a changed one
  const selected = listWithDependents(Array.from(seeds), uses);

  // Take a long list as a full run
  if (change_class === 'scoped' && selected.length > SCOPE_LIMIT) {
    change_class = 'full';
    reasons.push({ path: '', class: 'full', reason: selected.length + ' components, more than ' + SCOPE_LIMIT, components: [], tests: [], manifest: false });
  }

  // Return the decision of a run that needs no slow check
  if (change_class === 'none') {
    return { class: 'none', reasons: reasons, components: [], browser: 'skip', grep: '', fire: 'skip', rows: [] };
  }

  // Return the decision of a full run
  if (change_class === 'full') {
    return { class: 'full', reasons: reasons, components: [], browser: 'all', grep: '', fire: 'all', rows: [] };
  }

  // Add the fire rows of the selected components and of the changed tests
  for (const row of rows) {
    // Test the owners of the row's file and the row's test
    if (tests.has(row.test) || listOwners(row.file, components).some(function (owner) {
      // Test one owner
      return selected.includes(owner);
    })) {
      ids.add(row.id);
    }
  }

  // Keep the rows in the order of the manifest
  const fire_rows = rows.filter(function (row) {
    // Keep a selected row
    return ids.has(row.id);
  }).map(function (row) {
    // Take the id
    return row.id;
  });

  // Return the scoped decision
  return {
    class: 'scoped',
    reasons: reasons,
    components: selected,
    browser: selected.length > 0 ? 'grep' : 'skip',
    grep: selected.length > 0 ? createBrowserGrep(selected) : '',
    fire: fire_rows.length > 0 ? 'rows' : 'skip',
    rows: fire_rows
  };

}


/********************************************************************
Build the pattern that selects the browser tests of a list of
components, and the tests that are of no single component.

@param {Array} names - Component names

@return {String} - Pattern for `playwright test --grep`
*********************************************************************/
export function createBrowserGrep (names) {

  // Return the pattern: a title of a component starts with its name, then ` / ` or `: `
  return [' (' + names.join('|') + ')( / |: )'].concat(SHARED_BROWSER_TESTS).join('|');

}


/********************************************************************
Turn an absolute path into the repo-relative form that the rules use.

@param {String} absolute - Absolute path

@return {String} - Repo-relative path with forward slashes
*********************************************************************/
export function toRepoPath (absolute) {

  // Return the path from the root of the repository
  return relative(REPO_ROOT, absolute).split('\\').join('/');

}

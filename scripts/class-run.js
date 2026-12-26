// Info: Run the browser gates or the fire rows that a decision of
// `scripts/change-class.js` selects. `scripts/verify.js` and the workflow
// both start their slow checks through this file, so a local run and a CI
// run execute the same selection.
//
// Usage (Cwd = `_test/`): node ../scripts/class-run.js <browser|fire> [--shard <index>/<total>]
// The decision is the JSON in the environment variable VERIFY_DECISION. With
// no decision the full set runs. `--shard` splits the fire rows as
// `fire.js --shard` does.

/* eslint-disable superloom/utils-primitives -- a script of the repository has no Lib.Utils in scope */

import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

import { REPO_ROOT } from './lib/components.js';

const TEST_DIR = join(REPO_ROOT, '_test');
const kind = process.argv[2];
const shard_at = process.argv.indexOf('--shard');
const shard = shard_at === -1 ? '' : process.argv[shard_at + 1] || '';
const decision = process.env.VERIFY_DECISION
  ? JSON.parse(process.env.VERIFY_DECISION)
  : { class: 'full', browser: 'all', grep: '', fire: 'all', rows: [] };


/********************************************************************
Run one command in the test folder and end with its exit code.

@param {String} command - Program
@param {Array} args - Arguments

@return {undefined}
*********************************************************************/
function runAndExit (command, args) {

  // Run the command with its output shown
  const result = spawnSync(command, args, { cwd: TEST_DIR, stdio: 'inherit' });

  // End with the code of the command, or with a failure after a kill
  process.exit(result.status === null ? 1 : result.status);

}


// Refuse a kind that is no slow check
if (kind !== 'browser' && kind !== 'fire') {
  process.stderr.write('usage: node ../scripts/class-run.js <browser|fire> [--shard <index>/<total>]\n');
  process.exit(2);
}

// Say what the decision selects
process.stdout.write('class-run: ' + kind + ' for a change of class ' + decision.class + '\n');

// Run the browser gates, all of them or the selected ones
if (kind === 'browser') {
  // Skip them when the change cannot reach a browser test
  if (decision.browser === 'skip') {
    process.stdout.write('class-run: no browser gate is needed\n');
    process.exit(0);
  }

  // Run the script of the test folder, with the pattern of a scoped run
  runAndExit('npm', ['run', 'test:browser'].concat(decision.browser === 'grep' ? ['--', '--grep', decision.grep] : []));
}

// Skip the fire rows when the change cannot reach one
if (decision.fire === 'skip') {
  process.stdout.write('class-run: no fire row is needed\n');
  process.exit(0);
}

// Run each row of the manifest, or its shard
if (decision.fire === 'all') {
  runAndExit('node', ['fire.js'].concat(shard === '' ? [] : ['--shard', shard]));
}

// Take the selected rows of this shard
const match = /^([1-9][0-9]*)\/([1-9][0-9]*)$/.exec(shard);
const rows = decision.rows.filter(function (id, ordinal) {
  // Keep each row with no shard, or the rows of this one
  return match === null || ordinal % Number(match[2]) === Number(match[1]) - 1;
});

// Refuse a shard that is not `<index>/<total>`
if (shard !== '' && match === null) {
  process.stderr.write('class-run: no shard "' + shard + '"\n');
  process.exit(2);
}

// End when this shard has no selected row
if (rows.length === 0) {
  process.stdout.write('class-run: no selected fire row is in this shard\n');
  process.exit(0);
}

// Run the selected rows
runAndExit('node', ['fire.js', '--only', rows.join(',')]);

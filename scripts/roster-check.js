// Info: Check of `data/roster.json`. Each row and each excluded entry is
// complete, names a source of the candidate list at its pinned version, and
// no source is in both lists or in none.

/* eslint-disable superloom/utils-primitives -- a script of the repository has no Lib.Utils in scope */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const candidate = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data', 'roster.candidate.json'), 'utf8'));
const roster = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data', 'roster.json'), 'utf8'));

const tiers = new Set(['atom', 'molecule', 'composite', 'provider']);
const supports = new Set(['both', 'touch_degraded', 'adapter', 'web', 'native', 'split']);
const references = new Set(['render-web', 'parse-rn', 'none']);
const statuses = new Set(['pending', 'built', 'measured', 'frozen']);
const flagNames = new Set([
  'deferred_gap', 'no_reference', 'web_only', 'requires_parent',
  'superloom_decision'
]);
const requiredKeys = [
  'name', 'family', 'tier', 'source', 'description', 'platform', 'enums',
  'behaviors', 'parent', 'reference', 'carbon_twin',
  'diff_budget', 'flags', 'status'
];

const failures = [];
const fail = (message) => failures.push(message);
const nonEmpty = (value) => typeof value === 'string' && value.length > 0;

if (roster.schema !== 2 || !Array.isArray(roster.rows)
    || !Array.isArray(roster.excluded)
    || typeof roster.rules !== 'object' || roster.rules === null) {
  fail('invalid roster envelope');
}
if (roster.rows.length + roster.excluded.length !== candidate.rows.length + 3) {
  fail(`row count ${roster.rows.length} + excluded ${roster.excluded.length} != candidate ${candidate.rows.length} + 3 substrate rows`);
}

const rosterNames = new Set();
const sources = new Map();
for (const row of roster.rows) {
  // Report a row with other keys, and skip its fields
  if (JSON.stringify(Object.keys(row)) !== JSON.stringify(requiredKeys)) {
    fail(`${row.name ?? '<unnamed>'}: wrong keys or key order`);
    continue;
  }

  // Report a name that is used two times
  if (rosterNames.has(row.name)) {
    fail(`${row.name}: duplicate name`);
  }

  // Remember the name for the rows below
  rosterNames.add(row.name);

  // Report a row with no name, no family or an unknown tier
  if (!nonEmpty(row.name) || !nonEmpty(row.family) || !tiers.has(row.tier)) {
    fail(`${row.name}: empty name/family or invalid tier`);
  }

  // Check the source, and its uniqueness only when it is complete
  if (!row.source || !nonEmpty(row.source.package)
      || !nonEmpty(row.source.version) || !nonEmpty(row.source.export)) {
    fail(`${row.name}: invalid source`);
  } else {
    // Join the package and the export into one key
    const key = `${row.source.package}\u001f${row.source.export}`;

    // Report a source that another row already has
    if (sources.has(key)) {
      fail(`${row.name}: duplicate source also used by ${sources.get(key)}`);
    }

    // Remember the source for the rows below
    sources.set(key, row.name);

    // Read the version the candidate list is pinned to
    const pinned = candidate.generatedFrom[row.source.package];

    // Report a version that is not the pinned one
    if (row.source.package !== 'local' && row.source.version !== pinned) {
      fail(`${row.name}: source version ${row.source.version} is not the pinned ${row.source.package} ${pinned}`);
    }
  }

  // Report a description that is not a sentence
  if (!nonEmpty(row.description) || !/[.!?]$/.test(row.description)) {
    fail(`${row.name}: description is not one sentence`);
  }

  // Report a built row with the generated description
  if (row.status !== 'pending' && /^\S+ is a component in the \S+ family[.;]/.test(row.description)) {
    fail(`${row.name}: built row still carries a placeholder description`);
  }

  // Report an unknown platform answer or a missing fallback
  if (!row.platform || !supports.has(row.platform.support) || !nonEmpty(row.platform.fallback)) {
    fail(`${row.name}: invalid platform`);
  }

  // Report a list that is missing or holds an unknown flag
  if (!Array.isArray(row.enums) || !Array.isArray(row.behaviors)
      || !Array.isArray(row.flags) || row.flags.some((flag) => !flagNames.has(flag))) {
    fail(`${row.name}: invalid enum/behavior/flag list`);
  }

  // Report a parent that is present but empty
  if (row.parent !== null && !nonEmpty(row.parent)) {
    fail(`${row.name}: invalid parent`);
  }

  // Report a reference with an unknown kind or no package
  if (!row.reference || !references.has(row.reference.kind)
      || !nonEmpty(row.reference.package)) {
    fail(`${row.name}: invalid reference`);
  }

  // Report an empty twin, another budget or an unknown status
  if (!nonEmpty(row.carbon_twin)
      || row.diff_budget !== 2 || !statuses.has(row.status)) {
    fail(`${row.name}: invalid twin, diff budget, or status`);
  }

  // Report a flag on a row with no description
  if (row.flags.length > 0 && row.description.length === 0) {
    fail(`${row.name}: flags without note`);
  }

  // Name the words that explain each flag
  const noteTerms = {
    deferred_gap: 'deferred',
    no_reference: 'no upstream visual reference',
    web_only: 'web-only',
    requires_parent: 'must be composed inside',
    superloom_decision: 'Superloom decision'
  };

  // Check that the description explains each flag
  for (const flag of row.flags) {
    // Report a flag with no explanation
    if (!row.description.includes(noteTerms[flag])) {
      fail(`${row.name}: flag '${flag}' is not explained by its description`);
    }
  }
}

// Every excluded entry names a candidate source under a declared rule
const excludedSources = new Map();
for (const entry of roster.excluded) {
  // Report an entry with other keys, and skip it
  if (JSON.stringify(Object.keys(entry).sort())
      !== JSON.stringify(['export', 'name', 'package', 'rule'])) {
    fail(`${entry.name ?? '<unnamed>'}: wrong excluded keys`);
    continue;
  }

  // Report an entry with an empty field, and skip it
  if (!nonEmpty(entry.name) || !nonEmpty(entry.package) || !nonEmpty(entry.export)
      || !nonEmpty(entry.rule)) {
    fail(`${entry.name ?? '<unnamed>'}: empty excluded field`);
    continue;
  }

  // Report a rule the roster does not declare
  if (!Object.prototype.hasOwnProperty.call(roster.rules, entry.rule)) {
    fail(`${entry.name}: rule '${entry.rule}' is not a declared rule`);
  }

  // Remember the source as excluded
  const key = `${entry.package}\u001f${entry.export}`;
  excludedSources.set(key, entry.name);
}

// Every candidate source is a row source or an excluded source, never both
for (const row of candidate.rows) {
  // Look for the source in both lists
  const key = `${row.source.package}\u001f${row.source.export}`;
  const inRows = sources.has(key);
  const inExcluded = excludedSources.has(key);

  // Report a source that is in both lists or in none
  if (inRows && inExcluded) {
    fail(`candidate source in both rows and excluded: ${key}`);
  } else if (!inRows && !inExcluded) {
    // The source is in neither list
    fail(`candidate source missing: ${key}`);
  }
}
for (const key of excludedSources.keys()) {
  // Report an excluded source the candidate list does not have
  if (!candidate.rows.some((row) => `${row.source.package}\u001f${row.source.export}` === key)) {
    fail(`excluded source is not a candidate source: ${key}`);
  }
}
for (const name of ['Icon', 'View', 'OverlayHost']) {
  const row = roster.rows.find((item) => item.name === name);

  // Report a missing local component
  if (!row || row.source.package !== 'local') {
    fail(`substrate row missing: ${name}`);
  }
}
const expectedFirst = [
  'Icon', 'Text', 'View', 'Button', 'Checkbox', 'TextInput', 'Select',
  'IconButton', 'TextArea', 'Dropdown', 'RadioButton', 'Toggle', 'Tag', 'Tabs',
  'Menu', 'Modal', 'ToastNotification', 'ProgressBar', 'Tooltip'
];
if (JSON.stringify(roster.rows.slice(0, expectedFirst.length).map((row) => row.name))
    !== JSON.stringify(expectedFirst)) {
  fail('exemplars and anchors are not first in build order');
}

if (failures.length > 0) {
  failures.forEach((message) => process.stderr.write(`FAIL ${message}\n`));
  process.exit(1);
}

process.stdout.write(`OK ${roster.rows.length} rows, ${roster.excluded.length} excluded, 0 empty fields, 0 flags without note\n`);

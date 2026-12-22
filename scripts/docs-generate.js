// Info: Generates one documentation page per family under docs/components/
// from data the components already carry: props from api.js, metrics from
// spec.js, states from sample.js, platform and flags from the roster, and
// the author's notes.md merged in. Deterministic: the docs gate regenerates
// into a temp directory and diffs. Nobody edits a generated page.
//
// Usage: node scripts/docs-generate.js [outDir]   (default: docs/components)

/* eslint-disable superloom/utils-primitives -- a script of the repository has no Lib.Utils in scope */

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { REPO_ROOT, discoverComponents, getRoster } from './lib/components.js';

const OUT_DIR = process.argv[2] ? resolve(process.argv[2]) : join(REPO_ROOT, 'docs', 'components');

const FLAG_TEXT = {
  deferred_gap: 'a shape one reference system has is deferred; the row records the gap',
  no_reference: 'no upstream visual reference; gates are structural, accessibility and cross-template',
  web_only: 'renders on web only; the native half renders nothing',
  requires_parent: 'renders only inside its parent',
  superloom_decision: 'anatomy or a value decided here, not measured from a reference'
};


/********************************************************************
Render one metric rule as text.

@param {*} entry - Spec entry

@return {String}
*********************************************************************/
function describeMetric (entry) {

  // A plain token name is its own rule
  if (typeof entry === 'string') {
    return '`' + entry + '`';
  }

  // A constant is marked as a decision
  if (entry.constant !== undefined) {
    return 'constant `' + entry.constant + '` (decision)';
  }

  // Name the operation and its operands
  return entry.operation + ' of ' + entry.tokens.map(function (token) {
    // Quote the token name
    return '`' + token + '`';
  }).join(', ');

}


/********************************************************************
Render one component's section.

@param {Object} component - From discoverComponents
@param {Object} row       - Its roster row

@return {String} - Markdown
*********************************************************************/
function renderComponent (component, row) {

  // Write the title, the description and the facts of the roster row
  const out = [];
  out.push('## ' + component.name);
  out.push('');
  out.push(row.description);
  out.push('');
  out.push('| | |');
  out.push('|---|---|');
  out.push('| Tier | `' + row.tier + '` |');
  out.push('| Platform | `' + row.platform.support + '`' + (row.platform.fallback !== 'none' ? ' - fallback: ' + row.platform.fallback : '') + ' |');
  out.push('| Reference | `' + row.reference.kind + '`' + (row.reference.package !== 'none' ? ' (`' + row.reference.package + '`)' : '') + ' |');
  out.push('| Enums | ' + (row.enums.length ? row.enums.map(function (token) {
    // Quote the enum token
    return '`' + token + '`';
  }).join(', ') : 'none') + ' |');
  out.push('| Behaviors | ' + (row.behaviors.length ? row.behaviors.map(function (name) {
    // Quote the behavior name
    return '`' + name + '`';
  }).join(', ') : 'none') + ' |');
  out.push('| Flags | ' + (row.flags.length ? row.flags.map(function (flag) {
    // Quote the flag with its explanation
    return '`' + flag + '` - ' + FLAG_TEXT[flag];
  }).join('; ') : 'none') + ' |');
  out.push('');
  out.push('### Props');
  out.push('');
  out.push('| Prop | Type | Required | Description |');
  out.push('|---|---|---|---|');

  // Write one row for each prop
  for (const name of Object.keys(component.api.props)) {
    const prop = component.api.props[name];
    out.push('| `' + name + '` | `' + prop.type + '` | ' + (prop.required ? 'yes' : 'no') + ' | ' + prop.description + ' |');
  }

  // Open the section of the metrics
  out.push('');
  out.push('### Metrics');
  out.push('');
  const metrics = Object.keys(component.spec);

  // Say so when the component has no metric, else open the table
  if (metrics.length === 0) {
    out.push('None: every value this component draws is a token named in its props or listed under `tokens`.');
  } else {
    out.push('| Metric | Rule |');
    out.push('|---|---|');
  }

  // Write each metric with its rule
  for (const metric of metrics) {
    out.push('| `' + metric + '` | ' + describeMetric(component.spec[metric]) + ' |');
  }

  // List the color leaves when the component takes a color by name
  if ((component.api.colors || []).length) {
    out.push('');
    out.push('Color leaves accepted: ' + component.api.colors.map(function (leaf) {
      // Quote the color leaf
      return '`' + leaf + '`';
    }).join(', ') + '.');
  }

  // Open the table of the sample states
  out.push('');
  out.push('### States (sample.js)');
  out.push('');
  out.push('| State | Props |');
  out.push('|---|---|');

  // Write one row for each state
  for (const state of component.sample) {
    out.push('| ' + state.label + ' | `' + JSON.stringify(state.props) + '` |');
  }
  // A state's `wrappers` are catalog composition, not props: name them in
  // a note under the table, never in the props column or the public API
  for (const state of component.sample) {
    // Write the note only for a state that has wrappers
    if (Array.isArray(state.wrappers) && state.wrappers.length > 0) {
      // Separate the note from the table
      out.push('');
      const names = state.wrappers.map(function (wrapper) {
        // Take the wrapper's component name
        return wrapper.component;
      });
      out.push('`' + state.label + '` mounts inside ' + names.join(' > ') + ' wrapper' + (state.wrappers.length === 1 ? '' : 's') + ' (sample composition, not a prop).');
    }
  }

  // End the section with a blank line
  out.push('');

  // Return the section
  return out.join('\n');

}


/********************************************************************
Generate every family page into the output directory.

@return {Array} - Written file names
*********************************************************************/
export async function generate () {

  // Read the components and index the roster rows by name
  const components = await discoverComponents();
  const roster = getRoster();
  const rows = {};

  // Index each roster row
  for (const row of roster.rows) {
    rows[row.name] = row;
  }

  // Group by roster family, preserving roster order within a family
  const families = {};

  // Put each component into its family
  for (const component of components) {
    // Open the family at its first member
    const family = rows[component.name].family;
    families[family] = families[family] || [];
    families[family].push(component);
  }

  // Clear the old pages, so a removed family leaves none behind
  if (existsSync(OUT_DIR)) {
    // Remove each old page
    for (const file of readdirSync(OUT_DIR)) {
      rmSync(join(OUT_DIR, file));
    }
  }

  // Make the folder when it does not exist
  mkdirSync(OUT_DIR, { recursive: true });

  // Write the pages in the order of the family names
  const written = [];

  // Build one page for each family
  for (const family of Object.keys(families).sort()) {
    // Open the page with its generated-file header
    const members = families[family];
    const out = ['<!-- Generated by scripts/docs-generate.js from api.js, spec.js, sample.js, data/roster.json and notes.md. Do not edit. -->', '', '# ' + family, ''];
    const notes = members.map(function (component) {
      // Take the path of the component's notes
      return component.files.notes;
    }).filter(function (path, index, all) {
      // Keep a file that exists, one time for the whole family
      return existsSync(path) && all.indexOf(path) === index;
    });

    // Put the author's notes above the components
    for (const path of notes) {
      // Notes headings nest one level under the family heading
      out.push(readFileSync(path, 'utf8').trim().replace(/^(#+) /gm, '#$1 '));
      out.push('');
    }

    // Write the section of each component
    for (const component of members) {
      out.push(renderComponent(component, rows[component.name]));
    }

    // Write the page with no run of blank lines
    const file = family + '.md';
    writeFileSync(join(OUT_DIR, file), out.join('\n').replace(/\n{3,}/g, '\n\n'));
    written.push(file);
  }

  // Return the names of the written pages
  return written;

}


const written = await generate();
process.stdout.write('docs: ' + written.length + ' family page(s) -> ' + OUT_DIR + '\n');

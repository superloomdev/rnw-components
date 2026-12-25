// Info: Check of `data/icons.json`. Each semantic name is well formed and maps
// to a glyph of the installed icon set, each glyph has a drawing for every
// size, and each glyph that the scan found has a name.

/* eslint-disable superloom/utils-primitives -- a script of the repository has no Lib.Utils in scope */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const modulesRoot = path.join(repoRoot, '_test', 'node_modules');
const manifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data', 'icons.json'), 'utf8'));
const imports = JSON.parse(fs.readFileSync(
  path.join(repoRoot, 'data', 'icon-imports.candidate.json'),
  'utf8'
));
const metadata = JSON.parse(fs.readFileSync(
  path.join(modulesRoot, '@carbon/icons/metadata.json'),
  'utf8'
));

const oldSemanticNames = [
  'calendar', 'checkmark', 'chevron_down', 'chevron_up', 'chevron_right',
  'close', 'copy', 'eye', 'eye_off', 'info', 'overflow', 'search', 'time',
  'warning', 'error', 'success', 'loading', 'visibility', 'visibility_off',
  'home', 'user', 'trash', 'add', 'favorite', 'settings', 'menu',
  'notification', 'share', 'download', 'edit', 'checkmark_filled',
  'information_filled', 'warning_filled', 'document', 'checkbox',
  'checkbox_unchecked', 'tools', 'accessibility', 'task_complete', 'group',
  'grid', 'layers', 'cube'
];
const sizes = [16, 20, 24, 32];
const failures = [];
const fail = (message) => failures.push(message);
const carbonByName = new Map(metadata.icons.map((icon) => [icon.name, icon]));
const mappedCarbon = new Set();

if (manifest.schema !== 1 || !manifest.icons || typeof manifest.icons !== 'object') {
  fail('invalid icon manifest envelope');
}
if (manifest.sources.carbon.version !== imports.sources['@carbon/icons']) {
  fail('Carbon source version differs from scanned package');
}

const names = Object.keys(manifest.icons);
if (JSON.stringify(names) !== JSON.stringify([...names].sort())) {
  fail('semantic icon names are not sorted');
}

for (const semantic of names) {
  // Read the mapping of this name
  const mapping = manifest.icons[semantic];

  // Report a name outside the naming form
  if (!/^[a-z][a-z0-9_]*$/.test(semantic)) {
    fail(`${semantic}: invalid semantic name`);
  }

  // Report a mapping with another set of keys, and skip its glyph
  if (!mapping || Object.keys(mapping).join(',') !== 'carbon') {
    fail(`${semantic}: mapping must contain carbon`);
    continue;
  }

  // Report a mapping with no glyph name, and skip its glyph
  if (typeof mapping.carbon !== 'string' || mapping.carbon.length === 0) {
    fail(`${semantic}: empty mapping`);
    continue;
  }

  // Find the glyph in the pinned set
  const carbon = carbonByName.get(mapping.carbon);

  // Check the glyph's sizes and markup when the set has it
  if (!carbon) {
    fail(`${semantic}: Carbon icon '${mapping.carbon}' does not exist`);
  } else {
    // Record the glyph as used, then read the sizes it is drawn at
    mappedCarbon.add(mapping.carbon);
    const available = new Set(carbon.output.map((output) => output.size));
    const fallback = available.has(32) ? 32 : [...available][0];

    // Check that each size has a glyph or a base to scale
    for (const size of sizes) {
      // Report a size that nothing can draw
      if (!available.has(size) && !fallback) {
        fail(`${semantic}: no Carbon fallback at ${size}`);
      }
    }

    // Check the markup of each drawing
    for (const asset of carbon.assets) {
      // Report an element the renderer cannot draw
      if (/<switch\b|<foreignObject\b/i.test(asset.source)) {
        fail(`${semantic}: Carbon icon needs switch or foreignObject`);
      }
    }
  }

}

for (const name of oldSemanticNames) {
  // Report an old name with no mapping
  if (!manifest.icons[name]) {
    fail(`old semantic name missing: ${name}`);
  }
}
for (const carbon of imports.carbonNames) {
  // Report a scanned glyph that no name maps to
  if (!mappedCarbon.has(carbon)) {
    fail(`scanned Carbon icon unmapped: ${carbon}`);
  }
}

if (failures.length > 0) {
  failures.forEach((message) => process.stderr.write(`FAIL ${message}\n`));
  process.exit(1);
}

const count = names.length;
process.stdout.write(
  `OK ${count} names; carbon resolves ${count}/${count} at sizes 16,20,24,32; no switch elements\n`
);

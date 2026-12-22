// Info: Component folder discovery, shared by the docs generator, the browser
// manifest generator, the purity test and `npm run check`. A component is a
// folder under `component/<tier>/<family>/` that holds `api.js`; its name is
// `api.name`, its factory file is the kebab-case of that name. Everything the
// tooling knows about a component comes from these files and the roster.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const COMPONENT_ROOT = join(REPO_ROOT, 'component');
export const TIERS = Object.freeze(['atom', 'molecule', 'composite', 'provider']);
export const SHIPPED_SOURCE = Object.freeze(['component', 'behaviors', 'components.js', 'all.js', 'catalog.js']);


/********************************************************************
Kebab-case a PascalCase component name (`IconButton` -> `icon-button`).

@param {String} name - Component name

@return {String} - File stem
*********************************************************************/
export function toFileStem (name) {

  // Put a hyphen at each case change, then lower the case
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

}


/********************************************************************
Read the roster.

@return {Object} - Parsed `data/roster.json`
*********************************************************************/
export function getRoster () {

  // Return the roster, read fresh from the file
  return JSON.parse(readFileSync(join(REPO_ROOT, 'data', 'roster.json'), 'utf8'));

}


/********************************************************************
List every `.js` file under the shipped source, sorted.

@return {Array} - Absolute paths
*********************************************************************/
export function listShippedFiles () {

  // Init the list of paths
  const out = [];

  // Add the files under one path, in sorted order
  function walk (path) {

    // Skip a path that does not exist
    if (!existsSync(path)) {
      return;
    }

    // Walk a folder, entry by entry
    if (statSync(path).isDirectory()) {
      // Visit the entries in sorted order
      for (const name of readdirSync(path).sort()) {
        walk(join(path, name));
      }

      // Leave: a folder is not a file of its own
      return;
    }

    // Keep a JavaScript file
    if (path.endsWith('.js')) {
      out.push(path);
    }
  }

  // Walk each entry of the shipped source
  for (const entry of SHIPPED_SOURCE) {
    walk(join(REPO_ROOT, entry));
  }

  // Return the absolute paths
  return out;

}


/********************************************************************
Discover every component folder: each `api.js` under `component/`.

@return {Promise<Array>} - Sorted by name: { name, tier, family, dir,
  files: { factory, api, spec, sample, reference, notes }, api, spec, sample, reference }
*********************************************************************/
export async function discoverComponents () {

  // Init the list of components
  const found = [];

  // Read each tier
  for (const tier of TIERS) {
    // Name the tier's folder
    const tierDir = join(COMPONENT_ROOT, tier);

    // Skip a tier that has no folder yet
    if (!existsSync(tierDir)) {
      continue;
    }

    // Read each family of the tier in sorted order
    for (const family of readdirSync(tierDir).sort()) {
      // Name the family's folder
      const familyDir = join(tierDir, family);

      // Skip a file that is beside the families
      if (!statSync(familyDir).isDirectory()) {
        continue;
      }
      // One api.js per component; a family folder with several components
      // names them api.<stem>.js
      const apiFiles = readdirSync(familyDir).filter(function (file) {
        // Match an api file, with or without a stem
        return /^api(\.[a-z0-9-]+)?\.js$/.test(file);
      }).sort();

      // Read the component of each api file
      for (const apiFile of apiFiles) {
        // Take the stem, which the sibling files share
        const suffix = apiFile.replace(/^api/, '').replace(/\.js$/, '');
        const api = (await import(pathToFileURL(join(familyDir, apiFile)).href)).default;
        const stem = toFileStem(api.name);
        const files = {
          factory: join(familyDir, stem + '.js'),
          api: join(familyDir, apiFile),
          spec: join(familyDir, 'spec' + suffix + '.js'),
          sample: join(familyDir, 'sample' + suffix + '.js'),
          reference: join(familyDir, 'reference' + suffix + '.js'),
          notes: join(familyDir, 'notes.md')
        };
        const spec = existsSync(files.spec) ? (await import(pathToFileURL(files.spec).href)).default : null;
        const sample = existsSync(files.sample) ? (await import(pathToFileURL(files.sample).href)).default : null;
        const reference = existsSync(files.reference) ? (await import(pathToFileURL(files.reference).href)).default : null;
        found.push({ name: api.name, tier: tier, family: family, dir: familyDir, files: files, api: api, spec: spec, sample: sample, reference: reference });
      }
    }
  }

  // Sort the components by name across the tiers
  found.sort(function (a, b) {
    // Compare the two names
    return a.name < b.name ? -1 : 1;
  });

  // Return the components
  return found;

}

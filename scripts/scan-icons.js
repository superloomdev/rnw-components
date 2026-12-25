// Info: Scan of the pinned upstream packages for the icons they import. It
// writes `data/icon-imports.candidate.json`, which `icons-check.js` reads.

/* eslint-disable superloom/utils-primitives -- a script of the repository has no Lib.Utils in scope */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const testRoot = path.join(repoRoot, '_test');
const modulesRoot = path.join(testRoot, 'node_modules');
const roster = JSON.parse(fs.readFileSync(path.join(repoRoot, 'data', 'roster.json'), 'utf8'));
const metadata = JSON.parse(fs.readFileSync(
  path.join(modulesRoot, '@carbon/icons/metadata.json'),
  'utf8'
));

const moduleToName = new Map();
for (const icon of metadata.icons) {
  moduleToName.set(icon.moduleInfo.global, icon.name);
}

const roots = [
  path.join(modulesRoot, '@carbon/react/es'),
  path.join(modulesRoot, '@carbon/react-native/lib/module/components')
];
const productRoot = path.join(modulesRoot, '@carbon/ibm-products/es/components');
const productExports = new Set(
  roster.rows
    .filter((row) => row.source.package === '@carbon/ibm-products')
    .map((row) => row.source.export)
    .concat('ExpressiveCard')
);
for (const exportName of productExports) {
  // Name the folder, which differs from the export for one component
  const sourceDirectory = exportName === 'EmptyState' ? 'EmptyStates' : exportName;
  const componentRoot = path.join(productRoot, sourceDirectory);

  // Stop when the package has no source for the component
  if (!fs.existsSync(componentRoot)) {
    throw new Error(`missing product component source for ${exportName}`);
  }

  // Add the folder to the scan
  roots.push(componentRoot);
}

const symbols = new Set();
const directNames = new Set();
const files = [];

function scan (root) {

  // Read each entry of the folder
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    // Name the entry's path
    const location = path.join(root, entry.name);

    // Scan a folder in its turn
    if (entry.isDirectory()) {
      scan(location);
      continue;
    }

    // Skip a file that is not source
    if (!/\.(js|jsx|ts|tsx)$/.test(entry.name)) {
      continue;
    }

    // Record the file and read its source
    files.push(location);
    const source = fs.readFileSync(location, 'utf8');

    // Find each import from the icon package
    for (const match of source.matchAll(
      /import\s*\{([^;]+)\}\s*from\s*['"]@carbon\/icons-react['"]/g
    )) {
      // Read each name of the import
      for (const imported of match[1].split(',')) {
        // Take the exported name, without its local alias
        const symbol = imported.trim().replace(/\s+as\s+.*/, '');

        // Record a name; a trailing comma leaves an empty one
        if (symbol) {
          symbols.add(symbol);
        }
      }
    }

    // Record each icon that is imported by its own path
    for (const match of source.matchAll(
      /from\s*['"]@carbon\/icons\/es\/([^'"]+)\/(?:16|20|24|32)['"]/g
    )) {
      directNames.add(match[1]);
    }
  }
}

roots.forEach(scan);

const unresolved = [...symbols].filter((symbol) => !moduleToName.has(symbol)).sort();
if (unresolved.length > 0) {
  throw new Error(`unresolved Carbon icon symbols: ${unresolved.join(', ')}`);
}

const carbonNames = new Set(directNames);
for (const symbol of symbols) {
  carbonNames.add(moduleToName.get(symbol));
}

const output = {
  schema: 1,
  sources: {
    '@carbon/icons': require(path.join(modulesRoot, '@carbon/icons/package.json')).version,
    '@carbon/icons-react': require(path.join(modulesRoot, '@carbon/icons-react/package.json')).version
  },
  scannedFiles: files.length,
  importedSymbols: [...symbols].sort(),
  directNames: [...directNames].sort(),
  carbonNames: [...carbonNames].sort()
};

fs.writeFileSync(
  path.join(repoRoot, 'data', 'icon-imports.candidate.json'),
  `${JSON.stringify(output, null, 2)}\n`
);
process.stdout.write(
  `scanned ${output.scannedFiles} files; `
  + `${output.importedSymbols.length} symbols; `
  + `${output.directNames.length} direct names; `
  + `${output.carbonNames.length} Carbon icons\n`
);

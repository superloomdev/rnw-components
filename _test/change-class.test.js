// Info: The decision of how deep a verify run goes (`scripts/lib/change-class.js`).
// Each case names a change and the class it must get. The decision fails to
// the safe side, so the cases of `full` matter as much as the light ones.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { discoverComponents } from '../scripts/lib/components.js';
import {
  SCOPE_LIMIT, buildUses, classifyChanges, classifyFile, createBrowserGrep, isCodeEqual,
  listChangedRows, listOwners, listWithDependents, toRepoPath
} from '../scripts/lib/change-class.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// A small library: Menu and MenuButton share a family, ComboButton draws Menu, Tile stands alone
const COMPONENTS = [
  { name: 'Menu', family_dir: 'component/composite/menu', files: ['component/composite/menu/menu.js', 'component/composite/menu/api.js', 'component/composite/menu/spec.js'] },
  { name: 'MenuButton', family_dir: 'component/composite/menu', files: ['component/composite/menu/menu-button.js', 'component/composite/menu/api.menu-button.js'] },
  { name: 'ComboButton', family_dir: 'component/composite/button', files: ['component/composite/button/combo-button.js', 'component/composite/button/api.js'] },
  { name: 'Tile', family_dir: 'component/molecule/tile', files: ['component/molecule/tile/tile.js', 'component/molecule/tile/api.js'] }
];
const SOURCES = {
  'component/composite/menu/menu.js': 'export default function build (ctx) { return ctx.View; }',
  'component/composite/menu/menu-button.js': 'import SPEC from \'./spec.js\';\nexport default function build (ctx) { return SPEC; }',
  'component/composite/menu/spec.js': 'export default {};',
  'component/composite/button/combo-button.js': '// Tile is named in a comment only\nexport default function build (ctx) { const R = ctx.Registry; return R.Menu; }',
  'component/molecule/tile/tile.js': 'export default function build (ctx) { return ctx.View; }'
};
const USES = buildUses(COMPONENTS, SOURCES);
const ROWS = [
  { id: 'menu-row', file: 'component/composite/menu/menu.js', test: 'menu.test.js' },
  { id: 'combo-row', file: 'component/composite/button/combo-button.js', test: 'combo-button.test.js' },
  { id: 'tile-row', file: 'component/molecule/tile/tile.js', test: 'tile.test.js' },
  { id: 'press-row', file: 'behaviors/press.js', test: 'tile.test.js' }
];
const CODE = 'const a = 1;\n';

function change (path, before, after, status) {
  return { status: status || 'M', path: path, before: before === undefined ? CODE : before, after: after === undefined ? 'const a = 2;\n' : after };
}

function decide (changes) {
  return classifyChanges(changes, COMPONENTS, USES, ROWS);
}


describe('change class: the proof of equal code', function () {

  test('comments, blank lines and indentation are no change of code', function () {
    assert.equal(isCodeEqual('const a = 1;\nfoo(a);\n', '// Init\nconst a = 1;\n\n  /* call */ foo(a);\n'), true);
  });

  test('one changed token is a change of code', function () {
    assert.equal(isCodeEqual('const a = 1;', 'const a = 2;'), false);
    assert.equal(isCodeEqual('const a = \'x\';', 'const a = "x";'), false);
  });

  test('a text that does not parse is not equal, also to itself', function () {
    assert.equal(isCodeEqual('const = ;', 'const = ;'), false);
  });

  test('a line break that changes the meaning of equal tokens is a change of code', function () {
    assert.equal(isCodeEqual('function f () { return 1; }', 'function f () { return\n1; }'), false);
    assert.equal(isCodeEqual('function f () { return 1; }', 'function f () {\n  return 1;\n}'), true);
  });

  test('JSX and the newest syntax parse', function () {
    assert.equal(isCodeEqual('const a = <View b={c?.d ?? 1} />;', '// x\nconst a = <View b={c?.d ?? 1} />;'), true);
  });

});


describe('change class: the owners and the edges', function () {

  test('a file with the stem of a component is its own, and a shared file is of the family', function () {
    assert.deepEqual(listOwners('component/composite/menu/menu-button.js', COMPONENTS), ['MenuButton']);
    assert.deepEqual(listOwners('component/composite/menu/helper.js', COMPONENTS), ['Menu', 'MenuButton']);
    assert.deepEqual(listOwners('behaviors/press.js', COMPONENTS), []);
    assert.deepEqual(listOwners('component/context.js', COMPONENTS), []);
  });

  test('a registry read and a relative import are edges, and a comment is none', function () {
    assert.deepEqual(USES.ComboButton, ['Menu']);
    assert.deepEqual(USES.MenuButton, ['Menu'], 'the import of the spec file of Menu');
    assert.deepEqual(USES.Tile, []);
  });

  test('the dependents of a component are selected through other components', function () {
    const uses = { A: [], B: ['A'], C: ['B'], D: [] };
    assert.deepEqual(listWithDependents(['A'], uses), ['A', 'B', 'C']);
    assert.deepEqual(listWithDependents(['D'], uses), ['D']);
  });

});


describe('change class: one file', function () {

  test('prose, generated pages and the lint settings are none', function () {
    for (const path of ['README.md', 'component/composite/menu/notes.md', 'docs/components/Menu.md', 'eslint.config.js', '.githooks/pre-push', 'catalog.js']) {
      assert.equal(classifyFile(change(path), COMPONENTS).class, 'none', path);
    }
  });

  test('a comment in a shared file is none, and one token in it is full', function () {
    assert.equal(classifyFile(change('behaviors/press.js', CODE, '// Init\n' + CODE), COMPONENTS).class, 'none');
    assert.equal(classifyFile(change('behaviors/press.js'), COMPONENTS).class, 'full');
  });

  test('each shared file and each unknown file is full', function () {
    for (const path of ['behaviors/press.js', 'component/context.js', 'components.js', 'all.js', 'data/roster.json', '_test/package.json', '_test/harness/fidelity.js',
      '_test/fidelity.spec.js', 'package.json', 'scripts/verify.js', 'scripts/lib/change-class.js', '.github/workflows/ci.yml', '.ci-step-map.tsv', 'component/new-kind.js', 'new-folder/file.js']) {
      assert.equal(classifyFile(change(path), COMPONENTS).class, 'full', path);
    }
  });

  test('a deleted or renamed code file is full, also inside a family', function () {
    assert.equal(classifyFile(change('component/composite/menu/menu.js', CODE, null, 'D'), COMPONENTS).class, 'full');
    assert.equal(classifyFile(change('component/composite/menu/menu.js', CODE, CODE, 'R100'), COMPONENTS).class, 'full');
    assert.equal(classifyFile(change('LESSONS.md', 'a', null, 'D'), COMPONENTS).class, 'none');
  });

  test('a new file is never none by the proof of equal code', function () {
    assert.equal(classifyFile(change('behaviors/new.js', null, CODE, 'A'), COMPONENTS).class, 'full');
    assert.equal(classifyFile(change('component/molecule/tile/helper.js', null, CODE, 'A'), COMPONENTS).class, 'scoped');
  });

  test('a file of a family, a mount and a test file are scoped', function () {
    assert.deepEqual(classifyFile(change('component/composite/menu/menu-button.js'), COMPONENTS).components, ['MenuButton']);
    assert.deepEqual(classifyFile(change('_test/probe/Tile.mount.js'), COMPONENTS).components, ['Tile']);
    assert.equal(classifyFile(change('_test/probe/Unknown.mount.js'), COMPONENTS).class, 'full');
    assert.deepEqual(classifyFile(change('_test/tile.test.js'), COMPONENTS).tests, ['tile.test.js']);
    assert.equal(classifyFile(change('component/unknown-tier/x/x.js'), COMPONENTS).class, 'full');
  });

});


describe('change class: the decision', function () {

  test('no change and a change with no code run no slow check', function () {
    for (const changes of [[], [change('README.md'), change('component/composite/menu/menu.js', CODE, '// Init\n' + CODE)]]) {
      const decision = decide(changes);
      assert.equal(decision.class, 'none');
      assert.equal(decision.browser, 'skip');
      assert.equal(decision.fire, 'skip');
    }
  });

  test('a change of Menu selects Menu and each component that draws it', function () {
    const decision = decide([change('component/composite/menu/menu.js')]);
    assert.equal(decision.class, 'scoped');
    assert.deepEqual(decision.components, ['ComboButton', 'Menu', 'MenuButton']);
    assert.equal(decision.browser, 'grep');
    assert.deepEqual(decision.rows, ['menu-row', 'combo-row']);
    assert.equal(decision.fire, 'rows');
  });

  test('a change of a component that nothing draws selects only it', function () {
    const decision = decide([change('component/molecule/tile/tile.js')]);
    assert.deepEqual(decision.components, ['Tile']);
    assert.deepEqual(decision.rows, ['tile-row']);
  });

  test('a test file selects its fire rows and no browser gate', function () {
    const decision = decide([change('_test/tile.test.js')]);
    assert.equal(decision.class, 'scoped');
    assert.equal(decision.browser, 'skip');
    assert.deepEqual(decision.rows, ['tile-row', 'press-row']);
  });

  test('the fire manifest selects its new and changed rows', function () {
    const before = JSON.stringify({ rows: [{ id: 'a', find: '1' }, { id: 'b', find: '2' }] });
    const after = JSON.stringify({ rows: [{ id: 'a', find: '1' }, { id: 'b', find: '3' }, { id: 'tile-row', find: '4' }] });
    assert.deepEqual(listChangedRows(before, after), ['b', 'tile-row']);
    assert.deepEqual(listChangedRows(null, after), ['a', 'b', 'tile-row']);
    const decision = decide([change('_test/fixtures/assertion-integrity.json', before, after)]);
    assert.equal(decision.class, 'scoped');
    assert.deepEqual(decision.rows, ['tile-row'], 'only a row that the manifest of the run holds');
  });

  test('one shared file makes the whole change full', function () {
    const decision = decide([change('component/molecule/tile/tile.js'), change('README.md'), change('behaviors/press.js')]);
    assert.equal(decision.class, 'full');
    assert.equal(decision.browser, 'all');
    assert.equal(decision.fire, 'all');
  });

  test('a list of more components than the limit is full', function () {
    const many = [];
    for (let index = 0; index <= SCOPE_LIMIT; index++) {
      many.push({ name: 'C' + index, family_dir: 'component/atom/c' + index, files: ['component/atom/c' + index + '/c' + index + '.js'] });
    }
    const changes = many.map(function (component) {
      return change(component.files[0]);
    });
    assert.equal(classifyChanges(changes, many, {}, []).class, 'full');
    assert.equal(classifyChanges(changes.slice(1), many, {}, []).class, 'scoped');
  });

});


describe('change class: the browser pattern', function () {

  const pattern = new RegExp(createBrowserGrep(['Menu', 'Tile']));

  test('it takes the tests of the named components in the three specs of one component', function () {
    assert.equal(pattern.test('fidelity.spec.js fidelity Menu / primary / light: matches the reference in every state'), true);
    assert.equal(pattern.test('measure.spec.js Tile: parts match the rendered upstream'), true);
    assert.equal(pattern.test('perceptual.spec.js perceptual Menu: mismatch within diff_budget 2%'), true);
  });

  test('it leaves a component whose name only ends or starts with a named one', function () {
    assert.equal(pattern.test('fidelity.spec.js fidelity MenuButton / primary / light: matches the reference in every state'), false);
    assert.equal(pattern.test('fidelity.spec.js fidelity OverflowMenu / primary / dark: matches the reference in every state'), false);
    assert.equal(pattern.test('measure.spec.js ClickableTile: parts match the rendered upstream'), false);
  });

  test('it keeps each test that is of no single component', function () {
    for (const title of ['structural.spec.js structural: carbon @ 375 the showcase renders every component with zero errors', 'anatomy.spec.js anatomy: ripple state layer a held press paints',
      'multiselect-anatomy.spec.js the root OverlayHost keeps an open menu', 'slider-anatomy.spec.js Slider live web responders', 'sheet.spec.js contact sheet: one stacked PNG',
      'measure.spec.js measure: reference coverage every built row is classified and the showcase exposes it', 'perceptual.spec.js perceptual a measurement cell paints no chrome of its own']) {
      assert.equal(pattern.test(title), true, title);
    }
  });

});


describe('change class: the library itself', function () {

  test('each spec file is one that the pattern knows', function () {
    const known = ['anatomy', 'fidelity', 'measure', 'multiselect-anatomy', 'perceptual', 'sheet', 'slider-anatomy', 'structural'];
    const specs = readdirSync(join(ROOT, '_test')).filter(function (file) {
      return file.endsWith('.spec.js');
    }).map(function (file) {
      return file.replace(/\.spec\.js$/, '');
    }).sort();
    assert.deepEqual(specs, known, 'a new spec file needs a place in SHARED_BROWSER_TESTS or a title that starts with the component name');
  });

  test('ComboButton and MenuButton draw Menu in the real source', async function () {
    const components = (await discoverComponents()).map(function (component) {
      return { name: component.name, family_dir: toRepoPath(component.dir), files: Object.values(component.files).map(toRepoPath) };
    });
    const sources = {};
    for (const component of components) {
      for (const file of readdirSync(join(ROOT, component.family_dir))) {
        if (file.endsWith('.js')) {
          sources[component.family_dir + '/' + file] = readFileSync(join(ROOT, component.family_dir, file), 'utf8');
        }
      }
    }
    const uses = buildUses(components, sources);
    assert.equal(uses.ComboButton.includes('Menu'), true);
    assert.equal(uses.MenuButton.includes('Menu'), true);
    const selected = listWithDependents(['Menu'], uses);
    assert.equal(selected.includes('ComboButton') && selected.includes('MenuButton'), true);
    assert.equal(selected.includes('Accordion'), false);
  });

});

# AGENTS.md - codebase-rnw-components

## Build and test commands

From the repo root:

- `npm run check -- <Name>` - inner loop after every edit: eslint on changed files, purity scan, the component's tests and its accessibility-identity rows
- `npm run batch` - every 8-12 components: docs regeneration, eslint, every Node gate, the browser gates against a fresh bundle, then `scripts/defects.js` and `scripts/evidence.js` from the machine output
- `npm run verify` - **run this before every push to `main`.** Every gate `ci.yml` runs, in CI order (enforcement greps, clean install, eslint, docs diff, Node gates, browser gates, fire), plus the parity assertion that every mapped CI step executed. The two slow gates, the browser gates and fire, go as deep as the change needs (see Verify depth)
- `npm run verify -- --full` - the same with each browser gate and each fire row, whatever changed
- `node scripts/guard.js -- node scripts/change-class.js` - prints the class of the present change, the reason of each file, and what the two slow gates will run. `node scripts/guard.js -- node scripts/change-class.js --components Menu` prints the selection for a component
- `npm run verify:fast` - the same minus the browser tier and fire, for the inner loop
- `npm run verify:gates` - the enforcement greps only
- `npm run docs:generate` - regenerate `docs/components/` from `api.js`, `spec.js`, `sample.js`, the roster and `notes.md` (G16 and `docs.test.js` fail when it is stale)
- `npm run lint` - eslint .
- `npm run lint:fix` - eslint . --fix
- `npm run roster:check` - validates `data/roster.json` against its schema and the pinned upstream exports
- `npm run icons:check` - validates `data/icons.json` and resolves every glyph in the pinned icon sets

From `_test/`:

- `npm install && npm test` - the Node gates on clean install: behaviors, system, icon, purity, a11y identity, enum render, docs
- `npm run test:browser` - manifest + esbuild bundle (real react-native-web and react-native-svg) + Playwright: structural, measure, perceptual, contact sheet (`test-results/sheet/`)
- `node fire.js` - plants every row of `fixtures/assertion-integrity.json`, asserts the named test fails, restores byte-for-byte
- `python3 fire-find.py check ..` - finds each row whose quoted source text moved; `fix` corrects a row when its code is in the file one time

Always delete `node_modules` and `package-lock.json` before testing. The package is pinned at 1.0.0; npm keeps stale copies otherwise.

### Verify depth

The browser gates and fire take almost the whole time of a full run: about 100 and 70 minutes of 2 hours 50 minutes. Each other gate together takes about one minute. So `npm run verify` and the CI decide how deep the two slow gates go. `scripts/change-class.js` compares the content with `origin/main` and gives the change one of three classes. The rules are in `scripts/lib/change-class.js`.

| Class | The change | The two slow gates |
|---|---|---|
| `none` | Docs and notes, a `.js` file that differs in comments and white space only (the syntax trees are equal), `eslint.config.js`, the Git hooks | Neither runs |
| `scoped` | Files of component families, the upstream mount of a component, Node test files, rows of the fire manifest | The browser tests and the fire rows of the changed components and of each component that draws them. The browser tests that are of no single component run too. A test file or a manifest row alone runs only its fire rows |
| `full` | Each other file: `behaviors/`, the files directly in `component/`, `components.js`, `all.js`, `data/`, `_test/harness/`, the spec files, `_test/package.json` (the upstream pins and the theme templates), `scripts/`, the workflow. Also a deleted or renamed file, a file that no rule names, and a list of more than 40 components | Each one runs |

- **Plan for the class.** Before a plan changes this repository, run `node scripts/guard.js -- node scripts/change-class.js` on a copy with the change, and write the class into the plan. A bulk change that is the same in several repositories, for example new comments or a lint rule, must reach this repository as commits of class `none`. Keep a code change in a commit of its own.
- **A new build of a theme template or a new upstream version is `full`.** It reaches this repository as a change of `_test/package.json`. A template that is published again with no change here needs `npm run verify -- --full`.
- **The CI decides with the same script.** The job `Decide` runs it against the commit before the push, or against the base of a pull request. A push whose commit already passed a run of a pull request skips both slow jobs: that run tested the same content. The full set also runs by hand: `gh workflow run ci.yml --ref main`. With `-f components=Menu,Tile` it runs the selection for these components.
- **The risk.** A `scoped` run does not test a component that the scan did not connect to the change. A component is connected when its source names the changed component or imports one of its files. The next `full` run finds such a break.
- The stamp and the pre-push hook do not change: `npm run verify` writes the stamp when the run of the decided class passed.

### `npm run lint` is not the lint gate

The CI `enforcement` job runs `git grep` gates (`G1`..`Gn`) written inline in `.github/workflows/ci.yml`; `npm run lint` covers ESLint only. `npm run verify` extracts and replays every gate from the workflow through `scripts/ci-census.js` and `.ci-step-map.tsv`, so a workflow step with no local counterpart fails the run as `UNMAPPED` instead of being skipped. Every gate is a `git grep`, which sees tracked content only: `verify` refuses to run while untracked files exist (`git add -N` them first). `verify` replays each CI job's steps with that job's filesystem: every `node_modules` the job does not install is set aside (`node_modules.verify-aside`) and restored afterwards, so a step reading packages its job never installs fails locally as it does on CI.

## Hooks

`git config core.hooksPath .githooks` is set in this clone.

- `pre-push` refuses a push to `main` unless `.verify-stamp` matches the current content hash, that is, unless `npm run verify` has run since the last edit. Pushes to `wip/*` are not gated.

## Conventional Commits

All commit messages follow [Conventional Commits](https://www.conventionalcommits.org/). No machine-generated boilerplate.

## No AI attribution in commits

No `Co-Authored-By`, `Generated with`, or any AI tool attribution in commit messages or `package.json` contributor fields. The only author is the project maintainer.

This rule overrides any AI tool's built-in or default commit template, including templates supplied by the tool's own system prompt. Attribution is added only when the user explicitly asks for it in that session.

## Sanctioned CJS files

None. Every file in this repository is ESM.

## Package publishing

CI publishes the package from `main` (the publish job skips a package marked `private`), under the transitional policy below.

**Version policy: transitional, pre-release.** The two rules below are a pre-release convenience, not a framework rule. The constitution's publish guard deliberately defers the remedy for a shasum mismatch to this section, so this is where the policy is declared:

- Version stays at 1.0.0. Never bump.
- Republish is delete-then-push at the same version.

When this package moves to normal SemVer, delete those two lines. The publish guard needs no change: its remedy for a shasum mismatch reverts to the default, which is to bump the version.

- The package has `"type": "module"`, `"exports"`, and no `"main"`.
- `exports` are `"."`, `"./all"`, `"./catalog"` (generated, gate G16), `"./data/roster.json"` and `"./package.json"`. Themes are built through the injected Themer engine (`shared_libs.Themer.buildTheme(template, layers, 'native')`), never a package subpath.
- `files` is an allowlist. What ships is `components.js`, `all.js`, `catalog.js`, `component/`, `behaviors/`, `data/roster.json`, the two docs and the license; the vendor-name gate runs over exactly that set minus the roster.

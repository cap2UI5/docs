# AGENTS.md — cap2UI5 docs

Guidance for AI agents and contributors. Read before making any change.

## What this repo is

The VitePress documentation site for cap2UI5 (`docs/` holds the content,
`docs/.vitepress/config.mjs` the nav/sidebar). Build locally with
`npm ci && npx vitepress build docs`; dev server via `npx vitepress dev docs`.

Before committing, run `npm run check` — that is `verify-refs` followed by the
VitePress build. It is also what CI runs, on every pull request
(`.github/workflows/check.yml`) and on deploy. verify-refs checks that

- every path named in the prose exists in a cap2UI5 checkout,
- every `?app_start=` names an app something registers with `defineApp`,
- every `z2ui5_*` class or interface exists in the abap2UI5 source the hosted
  runtime is transpiled from,
- every `require("@cap2ui5/cds-plugin")` or `import { … } from
  "@cap2ui5/cds-plugin"` **inside a code fence** names only what the package
  really exports (and two dead packages are reported, in either form: the
  port's `abap2UI5/…` and the plugin's old name `cap2ui5`, a deprecated placeholder on npm),
- every `cds.requires.cap2ui5.<option>` is an option the plugin defines (and
  0.1.0's `cds.cap2ui5.<option>` is reported as the deprecated place),
- every `1.x.y` release number is the pinned runtime release,
- every internal anchor exists.

The verifier needs **two** checkouts: `CAP2UI5_DIR=/path/to/cap2UI5` and
`ABAP2UI5_DIR=/path/to/abap2UI5`, or sibling clones. It skips the checks a
missing checkout would need, so a green run without them proves only that the
site builds. That leniency is right on a laptop and wrong in CI, which checks
both out — so CI runs `npm run check:ci`, the same two steps with
`verify-refs --require-checkout`, and a missing checkout is a failure there
rather than a silent pass.

Why two: cap2UI5 is a plugin, and the framework classes the docs name are not
in it. They are abap2UI5's ABAP, transpiled into `@abap2ui5/node-runtime`. In
the cap2UI5 checkout that package is a stand-in whose content is assembled by
`scripts/assemble-runtime.sh` and gitignored — a fresh checkout has none of
those names. Resolving classes against an
assembled runtime would pass on a laptop and check nothing in CI.

Exceptions — placeholder class names, paths in other repos — go in
`docs/.verify-refs-ignore`, **with a reason**. An unexplained entry there is
indistinguishable from suppressing a real defect.

## Generated pages

`scripts/reference.mjs` generates docs/api/generated.md from the two plugin checkouts before each build. Set CAP2UI5_NEXT_DIR to main. `scripts/llms.mjs` exports the built pages as text.

`docs/guide/samples.md` and `scripts/gen-samples.mjs` were deleted with
the plugin cutover: the sample catalogue they mirrored belongs to abap2UI5's
sample repository, not to this site.

## Ground truth — the cap2UI5 repo layout (since the plugin cutover, 2026-09)

When documenting paths or linking sources, these are the facts (verify
against the repos, don't guess):

| Repo | Role |
|---|---|
| [cap2UI5/cap2UI5](https://github.com/cap2UI5/cap2UI5) | the npm package `@cap2ui5/cds-plugin`: a CAP plugin that hosts upstream's transpiled runtime. Also the home of the decision records (`docs/adr/`) |
| [cap2UI5/samples](https://github.com/cap2UI5/samples) | the npm package `@cap2ui5/samples`: abap2UI5's samples as cap2UI5 apps, which a project adds as a (dev) dependency |
| [abap2UI5/abap2UI5](https://github.com/abap2UI5/abap2UI5) | the framework itself, in ABAP. Downported and transpiled, it is published as `@abap2ui5/node-runtime` |
| [cap2UI5/docs](https://github.com/cap2UI5/docs) | this site |

Stable targets `@cap2ui5/cds-plugin@0.11.0` (Node ≥ 22, CAP ≥ 9),
`@abap2ui5/node-runtime@1.152.0` and `@cap2ui5/samples@0.5.3`.
The 76 samples come from the upstream 1.151.0 snapshot. Their peer range
is `^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0`. The optional agent and ABAP translator are separate
packages at 0.11.0, each requiring the 0.11 plugin.

**The site describes two things, and says which is which.** verify-refs
compares against the cap2UI5 checkout it is given — the published release in CI — so that
checkout's pin is the number it accepts (read from `plugin/package.json`, not
from the stand-in `runtime/package.json`), and a reader installs the newest
release on npm. What is ahead of npm — under the CHANGELOG's "Unreleased", or
a version prepared and not tagged — is documented when it appears, and marked
**not released yet** wherever it stands. Move the mark when the release
happens; do not present an unreleased thing as installable. `main` can move
within hours: its pin went from 1.148.0 to 1.149.0 and 0.6.0 was released on
the day this site caught up with 0.5.0, which is what the daily check run is
for. Older pins are named only with the plugin version they belong to, and are
in `docs/.verify-refs-ignore` for that reason.

0.6.0 added `cds.requires.cap2ui5.timeout` (an async `main( )` is given up
with a 504 after a minute), the warning when a roundtrip had to wait,
`purgeDrafts`, and the windowed table in its first, framework-driven form.
0.7.0 added `t.ref( )`. 0.8.0 follows abap2UI5 1.151.0: wire protocol 3
(`S_FRONT.VIEWS` / `NAV` / `ACTIONS`, `S_FRONT.ROUTE`), the app-driven
`client.window_bind_tab({ val, total, event, window })` without
`window_get_row( )`, no `_bind_edit( )` and no `*_model_update( )`, the new
client methods (`check_on_nav_back`, `get_nav_tag`, `check_nav_pending`,
`get_start_param`, `timer_set`, `timer_stop`), in-place changes of a table or
structure field kept, a draft chain pruned to two rows, and no
`cds.requires.cap2ui5`-option `accelerate` any more.

In 0.9.0, `@cap2ui5/agent` contributes `cap2ui5.AgentLog` and the
MCP tools. Set `cds.requires.cap2ui5.agent` to enable the endpoint.
The runtime owns `exclusive( )`, `withSession( )` and `compress( )`.
Up to 0.2.0 the plugin was the unscoped
package `cap2ui5`. On npm that name is now only a deprecated placeholder,
`cap2ui5@0.0.1-placeholder` (since 2026-09-30, cap2UI5/cap2UI5#97): no `main`,
and a `cap2ui5` bin that prints where to go and exits 1. It installs nothing an
app can use (0.2.0 never reached npm), so the site names it only as the old
name. What did NOT change name: the
configuration `cds.requires.cap2ui5`, `cds add cap2ui5`, the bin `cap2ui5`
(`npx --no-install cap2ui5 abap2js`), the entity `cap2ui5.Drafts` and the
logger `cap2ui5`. The runtime package was renamed from
`@abap2ui5/runtime` before its first publish — the old name never existed on
npm, and on the site it appears only in prose that says it is the old name.

The port's four repositories — `builder-abap2UI5-js` (the ABAP→JS transpiler
and its conformance gate), `builder-cap2UI5`, `builder-cap2UI5-web` and
`web-cap2UI5-build` (which generated the old CAP application and the
playground) — are archived or being archived, and nothing consumes their
output. Do not link them: an archived repository may be deleted. Their decision
records live in cap2UI5's `docs/adr/`.
There is no generated app, no vendored `core/`, no mirrored `app/z2ui5/webapp`.

There is **no static frontend route** and no `webapp` option either. The
roundtrip route serves the frontend itself — up to 0.7.0 embedded in the page
a GET answers with, from 0.8.0 on as a bundle that page loads from the same
route (`?z2ui5-bundle=<hash>`; measured 194 kB, 57 kB gzipped, the page
9.7 kB) — so the plugin serves no frontend files (`/z2ui5/webapp/index.html` answers 404, and
cap2UI5's `scripts/consumer-test.mjs` asserts it). `plugin/package.json`
defines `apps`, `roles` and `routes` under `cds.requires.cap2ui5` (next to
CAP's own `model`); the plugin also reads `body_parser.limit`, `compression`,
`timeout`, `max_in_flight`, `require_overlap` and `agent` (and up to 0.7.0 `accelerate`, removed with 0.8.0),
which have no default there — their
defaults are in `plugin/lib/config.js`, and verify-refs, which reads the
option names from `package.json`, needs the ones the site writes as
`cds.requires.cap2ui5.<option>` listed in `docs/.verify-refs-ignore`. 0.1.0's top-level `cds.cap2ui5`, with `requires` for the
roles, is still read with a deprecation warning — the site teaches only the
new place.

Path conventions inside cap2UI5:

- `plugin/` — the CAP route, `cap2ui5.Drafts`, client API and runtime adapter
- `abap2js/` — the translator, including `bin/cap2ui5.js`
- `agent/` — the MCP endpoint, policy, `cap2ui5.AgentLog` and audit helpers
- `examples/bookshop/` — the CAP example with apps in `examples/bookshop/srv/apps/`
- `test/project/` — integration fixtures and tests
- `runtime/` — a stand-in for `@abap2ui5/node-runtime`. Only `package.json`
  and `README.md` are committed; `srv/` (the package's entry point), `output/`,
  `setup/` and `downport/` are **assembled** and gitignored. There is no
  `webapp/`
- `docs/adr/` — the decisions, ADR-008 being the cutover

What a READER's project looks like is a different thing and must not be
confused with the above: they install `@cap2ui5/cds-plugin`, write apps in
`srv/apps/` (configurable via `cds.requires.cap2ui5.apps`), may add packages that bring
apps (`@cap2ui5/samples` for one), and get the route (which serves the
page and the UI5 frontend) and the draft entity from the plugin. A project from
`cds init --nodejs` is an ES module project, so the site's examples `import`
from `@cap2ui5/cds-plugin`; a `require` in a `.js` file there fails the whole runtime
boot. `srv/`, `db/` and `app/` in the prose are
therefore **their** paths, which is why verify-refs does not check them
against the cap2UI5 repository.

## Rules

- Recommend `srv/apps/` as the place for apps — it is the plugin's default.
- The framework's own classes are **not a supported import**. Importing
  `@abap2ui5/node-runtime/output/…` technically works — the package exports
  `./output/*` — but it couples an app to transpiler output. A JS app imports
  `@cap2ui5/cds-plugin` and nothing else. Since 0.2.0 that is enough: the
  client an app's `main( client )` receives is `z2ui5_if_client` by its own
  method names, and the plugin exports `z2ui5_cl_ui5_view_builder` and the
  interface's constants. `client.raw` is the escape hatch to the transpiled
  `z2ui5_if_client`.
- Teach the client by its ABAP names (`client.check_on_navigated()`,
  `client._bind("name")`, `client.view_display(xml)`). The 0.1.0 names
  (`c.isDisplay`, `c.bind`, `c.view`, …) throw since 0.2.0 and appear only
  where a page explains migrating from 0.1.0.
- Measure before documenting a framework behaviour. The runtime is upstream's
  ABAP running on open-abap, and not everything upstream does works here —
  the user exit is discovered by a class-repository lookup in ABAP and had to
  be given a host-side registration (`defineExit`) instead. Boot the runtime
  and check rather than porting a claim from abap2UI5's documentation.
- Write the translator as `npx --no-install cap2ui5 abap2js`, never a bare
  `npx cap2ui5`. The unscoped npm name `cap2ui5` holds only a placeholder;
  use `--no-install` to run the bin from `@cap2ui5/abap2js`.
  Pages that show translation should mention this development dependency.
- Run `npm run check` before committing — verify-refs catches stale
  references, the VitePress build catches dead links.

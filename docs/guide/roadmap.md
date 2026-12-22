# Roadmap

Where cap2UI5 is, what is limited today, and what is intended. No dates.

::: tip How to read this
**Known limits today** is true of the current build. **What's next** is
intended, not promised. If a limit matters to your project, check the
[issues](https://github.com/cap2UI5/cap2UI5/issues) before you build around it.
:::

## Milestones under review

Stable is plugin 0.11.0 with samples 0.5.3. See [compatibility](./versions#compatibility).

| Target | Acceptance test |
| --- | --- |
| Generator preview | Install the published generator and start all four templates. |
| 0.12 | Measure wait, throughput and isolation on the pinned runtime and candidate. |
| 0.13 | Rehearse the MTA locally, then validate identity and destinations in a dedicated BTP space. |
| 0.14 | Track 100 accepted translations separately from apps verified against original ABAP. |
| 1.0 | Publish upgrade tests, API guarantees and deployment evidence. |

## What just changed

cap2UI5 stopped being a hand-written JavaScript port of abap2UI5 and became a
**CAP plugin that hosts abap2UI5's own runtime**. That retired the largest
limitation this page used to carry — and it retired the pipelines, the vendored
core and 82,804 lines of generated code with it. The reasoning and the
measurements are in [Where cap2UI5 Comes From](./where-it-comes-from).

Since then the JavaScript side closed its own gaps. 0.2.0 made the client an
app receives abap2UI5's `z2ui5_if_client`, every method under its ABAP name,
exported `z2ui5_cl_ui5_view_builder` and shipped TypeScript declarations;
0.3.0 added `npx --no-install cap2ui5 abap2js`, which translates an abap2UI5
app class into a cap2UI5 app line for line, and apps that come from a package —
[`@cap2ui5/samples`](https://github.com/cap2UI5/samples) is 76 of abap2UI5's
samples that way. 0.4.0 sends the browser only the fields an app binds, gzips
the page and the roundtrips, and hosts the first runtime whose frontend does the
approuter's CSRF token handshake and whose accelerations make a table of
thousands of rows usable. 0.5.0 adds an [MCP endpoint](./agents) through which
AI agents operate apps as the logged-on user, with an audit log; runs the
roundtrips of a process one at a time; and keeps the session of a stateful
ABAP app per user.

0.6.0 bounds an app's async `main( )` with a `timeout` (504 after a minute),
warns when a roundtrip had to wait, adds `purgeDrafts` for a scheduled job,
and hosts the first runtime with abap2UI5's windowed table,
`client.window_bind_tab( )`. 0.7.0 adds `t.ref( )`, a field
`TYPE REF TO data`.

0.8.0 (2026-11-27) hosts runtime 1.151.0. That runtime
breaks the wire (protocol 3) and makes the windowed table the app's: the app
loads, sorts, filters and counts, and `window_get_row( )` is gone, as are
`_bind_edit( )` and the `*_model_update( )` no-ops. The client gains
`timer_set( )`, `check_on_nav_back( )` and `get_nav_tag( )`,
`check_nav_pending( )` and `get_start_param( )`; a change made in place to a
table or a structure field is kept; the draft store prunes a chain of drafts
to two rows; and booting, queueing, sessions and gzip are the runtime
package's own instead of copies in the plugin. The details are in the plugin's
[CHANGELOG](https://github.com/cap2UI5/cap2UI5/blob/main/plugin/CHANGELOG.md).

Plugin 0.11.0 adds admission deadlines, CRUD and master-detail starters, and translation of `DELETE itab WHERE` and literal row defaults. All 76 TypeScript exports compile in CI.

Plugin 0.10.0 adds typed controls and event names, CLI project commands and OpenTelemetry metrics. The runtime remains at 1.152.0.

Plugin 0.9.0 hosts runtime 1.152.0. It adds `defineScreen`, commits drafts
and app changes together and moves the translator and agent into separate
packages. See [Upgrading from 0.8](../reference/configuration#upgrade-09).

## Known limits today

### Not yet run on BTP

Behind an approuter, the route `cds add approuter` generates should work as it
is since 0.4.0: the frontend in its runtime, and in every later one, does the
`X-CSRF-Token` handshake the approuter asks for. That is read from both sides'
code, not yet run end to end against XSUAA or IAS — see
[Deployment](../reference/deployment#the-approuter-and-its-csrf-token). The
same goes for the [agent endpoint](./agents): tested in the plugin's suite,
not run on BTP.

### One roundtrip at a time per process

Since 0.5.0. A roundtrip costs milliseconds, so it is rarely felt — but an
app whose `main( )` awaits something slow holds everybody on that instance,
until 0.6.0's `timeout` gives that roundtrip up — a minute unless set. A
synchronous `main( )` is not bounded at all. A stateful ABAP app
keeps its session in the process and needs sticky routing. See
[Deployment](../reference/deployment#scaling).

### The apps are JavaScript, and so are the errors

A mistyped field name throws at runtime, not at edit time:
`client._bind("nmae")` names the app's known fields, and an untypeable field
is named in a warning. The package ships TypeScript declarations, so an
annotated client —
`/** @param {import("@cap2ui5/cds-plugin").Client<{ name: string }>} client */`
— gets completion and checked field names in the editor; nothing checks an
unannotated app.

### `abap2js` translates part of ABAP

The [translator](./migration-from-abap2ui5) in `@cap2ui5/abap2js` knows the ABAP an abap2UI5 app is written
in and refuses the rest — a field-symbol, `SELECT`, a `sy-` field — with file,
row and column. What it refuses you translate by hand. Of abap2UI5's 145
samples at 1.151.0, 76 are in `@cap2ui5/samples` 0.5.3 — 71 translated by
`abap2js`, five ported by hand. (0.4.0 had 76 of 138, 73 translated and three
by hand.)

### UI5 comes from the CDN, and only from the CDN

The route serves the abap2UI5 frontend, not UI5 itself: the page bootstraps from
`sdk.openui5.org`, and there is no local `/resources` route to fall back to. A
server without outbound internet access renders nothing until you host a UI5
distribution yourself and point `cfg.src` at it in a
[user exit](./user-exit#onpage). Shipping a local copy in the plugin is open.

The browser test follows the same road: it renders against the CDN, and where
there is none it answers the CDN's requests from a local `openui5-dist` — so a
control introduced after that fallback's release is covered by a CDN run and
not by a sandboxed one.

### The documentation is mid-migration

The plugin merged and this site is catching up. The entry points, the concept
guides, the reference and the examples describe the plugin. A handful of
background pages may still carry the port's mechanics; if a page contradicts
[Architecture](../reference/architecture), the architecture page is right.

## What's next

**Teach `abap2js` more ABAP.** Some of its refusals say "not supported yet".

**Finish this documentation.**

## What is deliberately not planned

**A view builder of cap2UI5's own.** The builder a JavaScript app uses is
abap2UI5's `z2ui5_cl_ui5_view_builder`, rendered by the transpiled class in
the runtime — see [The view builder](./views#the-view-builder). A UI5 XML
string in a template literal works as well.

**A second implementation of anything upstream owns.** The whole point of the
current design is that there is one implementation of the framework. A feature
that belongs in abap2UI5 belongs upstream, where it also reaches every ABAP
user — the four seams and a bug fix went that way already.

## Next

- [**Where cap2UI5 Comes From**](./where-it-comes-from) — the change of strategy
- [**Architecture**](../reference/architecture) — what the plugin is and is not

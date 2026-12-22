# Choose a version

## Stable

The [quickstart](./getting-started) targets the published plugin 0.11.0
and samples 0.5.3. The plugin pins `@abap2ui5/node-runtime` 1.152.0.
See the [stable signatures](/api/generated#stable) and
[changes for existing projects](../reference/configuration#upgrade-011).

| Package | Install in a CAP project | Purpose |
| --- | --- | --- |
| Plugin | `npm add @cap2ui5/cds-plugin@0.11.0` | Run apps and persist drafts |
| [Samples](./getting-started) | `npm add -D @cap2ui5/samples@0.5.3` | Run 76 examples alongside your own apps |
| [Translator](./migration-from-abap2ui5#translate-it-cap2ui5-abap2js) | `npm add -D @cap2ui5/abap2js@0.11.0` | Translate ABAP app classes into JavaScript |
| [Agent](./agents#switch-it-on) | `npm add @cap2ui5/agent@0.11.0` | Enable MCP tools and audit logging |

Only the plugin is required. If the samples are a development dependency,
update both dependencies together so npm can resolve their peer ranges.

```sh
npm pkg set "dependencies.@cap2ui5/cds-plugin=0.11.0" "devDependencies.@cap2ui5/samples=0.5.3"
npm install
```

## Optional packages during a release

npm may still list 0.10.x for the agent or translator while the plugin
is already on 0.11.0. Check the exact version before installing either
optional package. The 0.10.x packages require a different plugin minor.

```sh
npm view @cap2ui5/agent@0.11.0 version
npm view @cap2ui5/abap2js@0.11.0 version
```

If a version is unavailable, you can build it from the same
[release commit](https://github.com/cap2UI5/cap2UI5/commit/7ea7cc3e3bc7210a88f10506aa900911bfc8f8c2).
Run these commands from a CAP project with the plugin installed. Run the final
installation step for each tool you need. Keep local tarballs
available to your build until you switch to the registry versions.

```sh
git clone --branch v0.11.0 --depth 1 https://github.com/cap2UI5/cap2UI5.git ../cap2ui5-release
npm pack ../cap2ui5-release/agent ../cap2ui5-release/abap2js
npm add ./cap2ui5-agent-0.11.0.tgz
npm add -D ./cap2ui5-abap2js-0.11.0.tgz
```

## Compatibility

| Component | Stable or tested combination | What to check |
| --- | --- | --- |
| Node.js | 22 and 24 in core CI | Use at least 22.15 for the integration stack. |
| CAP | CDS 9 with SQLite 2, CDS 10 with SQLite 3 | Use CDS 10 for downloaded projects. |
| TypeScript | 5.9 for starter projects | Keep the browser compiler separate from the CLI. |
| UI5 | OpenUI5 from the runtime bootstrap | Check CDN access and the controls used by your app in the target browser. |
| Runtime | 1.152.0 | One framework turn per process. Scale with multiple processes and shared drafts. |

## Next

The [organization roadmap](https://github.com/cap2UI5/.github/blob/main/ROADMAP.md)
tracks the generator preview, queue limits and migration work. Check the
[project status](https://cap2ui5.github.io/status.html) for the published
channel and benchmark context. A successful translation means the compiler
accepted the source. Compare the resulting views, bindings and events with
the ABAP original before shipping it.


[Development signatures](/api/generated#next) come from the plugin's main
branch at build time. The source link identifies the exact commit.
Follow the
[development changelog](https://github.com/cap2UI5/cap2UI5/blob/main/plugin/CHANGELOG.md)
before updating a source checkout. Use the stable instructions for npm installs.

## Archive

Each snapshot opens the original Markdown guides at a fixed commit.
The source describes what was available when the snapshot was written.

- [0.10 documentation](https://github.com/cap2UI5/docs/tree/5bb0444443196f13c3382fa763759b2a1bfeea2c/docs)
- [0.9 documentation](https://github.com/cap2UI5/docs/tree/97a95dd0975f619e92e69b2b9a304c0b12c9cb28/docs)
- [0.8 documentation](https://github.com/cap2UI5/docs/tree/6f6d94202428c10e0ea50eb0f99822254dfb1631/docs)
- [0.6 documentation](https://github.com/cap2UI5/docs/tree/9908d7504/docs)
- [0.5 documentation](https://github.com/cap2UI5/docs/tree/4de777449/docs)
- [0.4 documentation](https://github.com/cap2UI5/docs/tree/eb4187a75/docs)

## For coding agents

Use [the page index](https://cap2ui5.github.io/docs/llms.txt) for targeted lookup
or [the complete text](https://cap2ui5.github.io/docs/llms-full.txt) for offline study.

# Choose a version

## Stable

The [quickstart](./getting-started) targets the published plugin 0.10.0
and samples 0.5.2. The plugin pins `@abap2ui5/node-runtime` 1.152.0.
See the [stable signatures](/api/generated#stable) and
[changes for existing projects](../reference/configuration#upgrade-010).

| Package | Install in a CAP project | Purpose |
| --- | --- | --- |
| Plugin | `npm add @cap2ui5/cds-plugin@0.10.0` | Run apps and persist drafts |
| [Samples](./getting-started) | `npm add -D @cap2ui5/samples@0.5.2` | Run 76 examples alongside your own apps |
| [Translator](./migration-from-abap2ui5#translate-it-cap2ui5-abap2js) | `npm add -D @cap2ui5/abap2js@0.10.0` | Translate ABAP app classes into JavaScript |
| [Agent](./agents#switch-it-on) | `npm add @cap2ui5/agent@0.10.0` | Enable MCP tools and audit logging |

Only the plugin is required. If the samples are a development dependency,
update both dependencies together so npm can resolve their peer ranges.

```sh
npm pkg set "dependencies.@cap2ui5/cds-plugin=0.10.0" "devDependencies.@cap2ui5/samples=0.5.2"
npm install
```

## Next

[Development signatures](/api/generated#next) come from the plugin's main
branch at build time. The source link identifies the exact commit.
Follow the
[development changelog](https://github.com/cap2UI5/cap2UI5/blob/main/plugin/CHANGELOG.md)
before updating a source checkout. Use the stable instructions for npm installs.

## Archive

Each snapshot opens the original Markdown guides at a fixed commit.
The source describes what was available when the snapshot was written.

- [0.9 documentation](https://github.com/cap2UI5/docs/tree/97a95dd0975f619e92e69b2b9a304c0b12c9cb28/docs)
- [0.8 documentation](https://github.com/cap2UI5/docs/tree/6f6d94202428c10e0ea50eb0f99822254dfb1631/docs)
- [0.6 documentation](https://github.com/cap2UI5/docs/tree/9908d7504/docs)
- [0.5 documentation](https://github.com/cap2UI5/docs/tree/4de777449/docs)
- [0.4 documentation](https://github.com/cap2UI5/docs/tree/eb4187a75/docs)

## For coding agents

Use [the page index](https://cap2ui5.github.io/docs/llms.txt) for targeted lookup
or [the complete text](https://cap2ui5.github.io/docs/llms-full.txt) for offline study.

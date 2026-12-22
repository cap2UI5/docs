# Browser tools

Start with the [JavaScript and TypeScript playground](https://cap2ui5.github.io/samples/lab.html). Run a sample, edit an event and inspect the resulting view and model. The browser implements a subset of the runtime. Use the [local quickstart](./getting-started) to verify persistence, authorization and service calls.

## Build a form

1. In the [App Builder](https://cap2ui5.github.io/samples/studio.html?tool=builder), enter **Travel request with Employee, Destination and Budget**.
2. Edit the labels and move the budget field. The [Layout Editor](https://cap2ui5.github.io/samples/studio.html?tool=layout) also lets you start directly with controls. Drag them into the list or use the buttons and arrows.
3. Choose **Open in playground**, review the JavaScript, run it and submit test values. Download the CAP ZIP for local development. The generated button displays a summary. Add your own validation and business service before storing records.

## Translate an ABAP class

Try the [browser converter](https://cap2ui5.github.io/samples/studio.html?tool=convert) with the supplied example. Review the result and test each event. For repeatable translation in a project use the local CLI:

```sh
npm add -D @cap2ui5/abap2js@0.10.0
npx --no-install cap2ui5 abap2js src/zcl_my_app.clas.abap --out srv/apps
```

Read the [migration guide](./migration-from-abap2ui5) for supported constructs and manual changes.

## Explore integrations and handover

In the [Integration Explorer](https://cap2ui5.github.io/samples/studio.html?tool=integrations), change an ID or amount to inspect simulated OData, RFC, HANA and workflow requests. The [agent demo](https://cap2ui5.github.io/samples/studio.html?tool=agent) accepts a task like **smallest above 500**. Check the selected order and approve or reject it yourself. Both demos use local fixtures. To exercise CAP and MCP, run the [workshops](https://github.com/cap2UI5/samples-stack/blob/main/WORKSHOPS.md).

The builder and agent can use a ready on-device model through the browser Prompt API. With the model switched off, templates interpret form descriptions and rules interpret order searches. The model supplies field labels or search parameters. Application code comes from a fixed generator. Use synthetic data and review generated output before running it.

# Browser tools

Start with the [JavaScript and TypeScript playground](https://cap2ui5.github.io/samples/lab.html). Run a sample, edit an event and inspect the resulting view and model. The browser implements a subset of the runtime. Use the [local quickstart](./getting-started) to verify persistence, authorization and service calls.

## Choose the right preview

[Browse the gallery](https://cap2ui5.github.io/samples/) by control, category or estimated difficulty. Levels use source length as a rough guide. Favorites and playground drafts are stored in this browser. Use synthetic data. Reset clears the current sample and language draft. Imported code is temporary.

The playground opens the selected source. Examples 050, 382, 493, 494, 516 and 519 have tested events in the browser simulator. Events records submitted values and Changes compares the fields before and after each event. Other examples start with a captured view or require local CAP. Editing code uses a limited simulator. TypeScript mode lets you port JavaScript by hand. ABAP mode runs through the translator. Use the converter to export the translation.

[Follow the tutorial](./workbench) to explore the event cycle and the searchable control catalog.

## Build a form

1. In the [App Builder](https://cap2ui5.github.io/samples/studio.html?tool=builder), enter **Travel request with Employee, Destination and Budget**.
2. Edit the labels and move the budget field. The [Layout Editor](https://cap2ui5.github.io/samples/studio.html?tool=layout) also lets you start directly with controls. Drag them into the list or use the buttons and arrows.
3. Choose **Open in playground**, review the JavaScript, run it and submit test values. Download the CAP ZIP for local development. The generated button displays a summary. Add your own validation and business service before storing records.

## Build a record app

Select Table, List, Master-detail or Dialog. Use **Add Budget**, **Remove Email** or **Rename Name to Employee** to adjust your fields. In record modes the title and inputs define the data. Buttons are generated. Editing the layout clears preview rows.

**CAP ZIP** includes a CDS model and a service for record apps. The example uses an in-memory database. Review permissions, validation and storage before deployment. The optional Chat Completions endpoint receives the description and, when refining, the current layout. Use a trusted endpoint and test data only. The site does not store your API key.

## Translate an ABAP class

[Upload a class](https://cap2ui5.github.io/samples/migrate.html), review the migration report and edit the result. The report flags common server operations and translator warnings. Test the exported project against the original before relying on it.

Try the [browser converter](https://cap2ui5.github.io/samples/studio.html?tool=convert) with the supplied example. Review the result and test each event. For repeatable translation in a project use the local CLI:


```sh
npm add -D @cap2ui5/abap2js@0.11.0
npx --no-install cap2ui5 abap2js src/zcl_my_app.clas.abap --out srv/apps
```

Read the [migration guide](./migration-from-abap2ui5) for supported constructs and manual changes.

## Explore integrations and handover

In the [Integration Explorer](https://cap2ui5.github.io/samples/studio.html?tool=integrations), change an ID or amount to inspect simulated OData, RFC, HANA and workflow requests. The [agent demo](https://cap2ui5.github.io/samples/studio.html?tool=agent) accepts a task like **smallest above 500**. Check the selected order and approve or reject it yourself. Both demos use local fixtures. To exercise CAP and MCP, run the [workshops](https://github.com/cap2UI5/samples-stack/blob/main/WORKSHOPS.md).

The builder and agent can use a ready on-device model through the browser Prompt API. With the model switched off, templates interpret form descriptions and rules interpret order searches. The model supplies field labels or search parameters. Application code comes from a fixed generator. Use synthetic data and review generated output before running it.

## Review a migration

Use [batch migration](https://cap2ui5.github.io/samples/migrate.html)
to inspect the most frequent blockers. The downloaded ZIP includes plain
text, JSON and HTML reports. Look for file and line numbers on refused
constructs. Open a single class in the converter and enable synchronized
scrolling to compare relative positions. Verify generated code against
the original application before deploying it.

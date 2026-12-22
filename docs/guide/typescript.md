# Build your first TypeScript screen

For plugin 0.11.0, start with the [quickstart](./getting-started) or open the
[code lab](https://cap2ui5.github.io/samples/lab.html), choose TypeScript
and download the counter ZIP. Use Node 22 or later. Run `npm install` and
`npm start`. The starter compiles `src/app.ts` into `srv/apps` before CAP
loads the app. Follow the URL in the downloaded README.

## Keep state and handlers together

In an ES module project, save this as `src/books.ts`. Run `npx --no-install tsc`,
restart CAP and open `/rest/root/z2ui5?app_start=BOOKS`. Click Next book twice.

```ts
import { defineScreen } from "@cap2ui5/cds-plugin";

defineScreen("BOOKS", {
  state: () => ({ index: 0, title: "Jane Eyre" }),
  view: ({ client }) => `<mvc:View xmlns:mvc="sap.ui.core.mvc" xmlns="sap.m">
    <Page title="Books">
      <Title text="${client._bind("title")}"/>
      <Button text="Next book" press="${client._event("NEXT")}"/>
    </Page>
  </mvc:View>`,
  events: {
    NEXT({ state }) {
      state.index = (state.index + 1) % 3;
      state.title = ["Jane Eyre", "The Raven", "Emma"][state.index];
    }
  }
});
```

Try changing `title` to `titel` in the binding and run the compiler again.
The field name comes from the state factory. Keep connections and other
request-local objects outside that persisted state. The browser lab simulates
a subset of the class API. Run this screen in a local CAP project.

## Tools in 0.11.0

If npm does not yet list 0.11.0, use the [release source](./versions#optional-packages-during-a-release).

Install `@cap2ui5/abap2js@0.11.0` as a development dependency for the CLI.
Run `npx --no-install cap2ui5 doctor` to check the plugin installation or
`npx --no-install cap2ui5 check` to check types and JavaScript syntax too.
Use `npx --no-install cap2ui5 add app Customers` for another screen.
After installing the samples, try `npx --no-install cap2ui5 add sample 493`.

The plugin infers event names from the handlers. The `control` helper checks
properties for Button, Input, SearchField, Text, Title and CheckBox.
See the [type tests](https://github.com/cap2UI5/cap2UI5/blob/v0.11.0/test/project/test/screen.types.ts)
for examples. The standalone [creator](https://github.com/cap2UI5/cap2UI5/tree/v0.11.0/create)
is available from source.

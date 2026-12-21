# Choose a UI approach

| Start with | When it fits | What to prototype first |
| --- | --- | --- |
| Fiori elements | Standard list reporting and object pages driven by OData annotations | Your most unusual custom action or section |
| Freestyle SAPUI5 | A custom client with frequent local interaction | Client state, synchronization and the API boundary |
| abap2UI5 | Application logic and data stay in ABAP | Existing ABAP services and platform compatibility |
| cap2UI5 | A CAP team owns the UI, services and event handlers in JavaScript or TypeScript | The slowest roundtrip on a representative network |

For a purchase list with standard draft editing, test Fiori elements first.
For a custom approval flow sharing CAP authorization and agent actions, try
the [purchasing workshop](https://github.com/cap2UI5/samples-stack/blob/main/WORKSHOPS.md#purchase-approvals).
For offline scanning, plan local state and synchronization in a client app.
Compare [Fiori elements](./vs-fiori-elements) and [abap2UI5](./vs-abap2ui5)
in more detail.

## Rehearse a human handover

Clone [samples-stack](https://github.com/cap2UI5/samples-stack), run `npm install`
and `npm run start:assistant` with mock services. Follow [agent setup](./agents)
for Claude Code. For Codex, configure an HTTP MCP server in your local
configuration with the same development endpoint and mocked user.

```toml
[mcp_servers.orders]
url = "http://localhost:4004/rest/root/z2ui5/mcp"
env_http_headers = { Authorization = "ORDERS_LOCAL_AUTH" }
```

For the isolated local mock, set the variable in the shell that starts Codex.

```sh
export ORDERS_LOCAL_AUTH="Basic $(printf '%s' 'alice:' | base64)"
```

Ask either client to “Open Z2UI5_CL_CAPS_APP_004, find open orders above
EUR 10,000 and show the first. Request approval and give me the handover link.”
Open the link as the same user. Check the supplier and amount before submitting.
The sample records a local decision. Inspect Z2UI5_CL_CAPS_APP_005 as an admin.

| Action | Agent | Human |
| --- | --- | --- |
| Filter and select | Allowed | Signed-in reader |
| Edit, request or decide | Hand over | Admin |
| Export | Blocked | Signed-in reader |
| Audit review | Use the admin UI | Admin |

Before moving to a dedicated test space, run `npm test` and `npm run build:hana`.
Verify role collections, router URLs, destination bindings and workflow
definitions with separate test users. The local demo does not validate live
service bindings or synchronize an external inbox.

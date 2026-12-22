# For architects

A user action crosses the network. Decide which interactions belong on the server before choosing controls or designing a load test.

```text
UI5 browser  ── event + changed values ──► CAP route and authentication
     ▲                                           │
     │                                     app.main(client)
     │                                           │
     └──── view or model updates ────────────────┤
                                                 ├─ CAP database / drafts
                                                 └─ application services
```

Follow [one round trip](../reference/protocol) through the [runtime architecture](../reference/architecture). Keep business records in application services. A saved UI draft lets a user resume a screen and has its own lifecycle.

## Review a purchase approval

1. **Identity.** Trace the browser request through the BTP approuter to the CAP route. Check the XSUAA or IAS binding and verify anonymous and expired sessions are rejected. Authorize the specific order and action again on the server.
2. **Integrity.** Re-read the amount and approval status before writing. Test duplicate clicks and two reviewers acting on the same version. Record the authenticated decision maker, including after an [agent handover](./agents).
3. **Isolation.** With CAP MTX, test provisioning and upgrades for two tenants. Try to resume the same draft ID across users and tenants. Schedule [draft cleanup](../reference/database) in each tenant context and verify retention.
4. **Capacity.** Replay navigation, search and submit with realistic rows and concurrent sessions. Compare p50 and p95 event latency, response bytes, database time, process memory and error rate. Repeat with network delay and a second CAP instance. Check that the session survives a restart.
5. **Deployment.** Validate the production build, routes, service bindings, database migration and rollback in an isolated space. The [BTP deployment notes](../reference/deployment) distinguish local checks from target-environment verification.

## Choose a boundary

Use [Fiori elements](./vs-fiori-elements) when metadata describes most screens. Prefer freestyle UI5 for rich local interactions. Consider [abap2UI5](./vs-abap2ui5) when application logic belongs on an ABAP system. For custom workflows owned by a CAP team, try the [integration exercises](./tools) and measure the round-trip cost.

# A purchase approval in CAP, from a UI5 event to an agent handover

Draft for SAP Community. Run the linked example with mocks.

Which part of an approval should an assistant handle? In our
[purchase order example](https://github.com/cap2UI5/samples-stack), we let it
find open orders above EUR 10,000. We leave the submission and decision to
the reviewer. Here is how to follow a single order through the system.

1. Clone the example, install dependencies and run `npm run start:assistant`.
   Open app 004 with the workshop link. Filter and select a row. The UI5
   event reaches a CAP handler that reads a page of orders.
2. Repeat through MCP. The tool receives a snapshot. Requesting approval
   returns a link to the current draft. The order is still open.
3. Follow the link as the same user. Check the supplier, submit and decide.
   The service updates only a pending order. A second decision fails.
4. Open app 005 and compare the agent handover with the two CAP decisions.
   Then read test/assistant.test.mjs to see these assertions on the wire.

This is a local demonstration. An enterprise rollout needs role separation,
external workflow reconciliation and a test with real service bindings.
Which action would require a second reviewer in your process?

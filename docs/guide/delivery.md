# From a working example to deployment

## Run the first event

Open [sample 494](https://cap2ui5.github.io/samples/lab.html#id=494).
Enter Ada and press Greet. Inspect GREET in Events, the updated fields
in Changes and the bindings in XML. Download the project ZIP and unpack
it into an empty directory. From the directory containing package.json run

```sh
npm install
npm start
```

Open the app link in the exported README. Repeat the greeting with a different
name. Change the greeting in the handler under `srv/apps/`, restart CAP
and confirm the new message. Run the [quickstart](./getting-started)
for a project built from scratch.

## Follow state across processes

<figure class="roundtrip" aria-label="Browser and agent share a CAP backend">
  <div><strong>UI5 browser</strong> · events and bound values<br><strong>Agent</strong> · MCP tools with the caller's identity</div>
  <span>↓ Authentication and authorization</span>
  <div><strong>CAP instance</strong> · admission queue → application handler → runtime</div>
  <span>↕ Tenant database and owner check</span>
  <div><strong>Shared persistence</strong> · drafts, business records and agent audit log</div>
</figure>

Run [the stack workshops](https://github.com/cap2UI5/samples-stack/blob/main/WORKSHOPS.md)
to test a human approval and inspect the audit trail. Use sticky routing
for stateful ABAP sessions. For stateless apps, check that a second
instance can continue the draft against the same database.

## Rehearse a deployment

Use a separate checkout of the reference stack for these commands.
The downloaded greeting project has no cloud bindings.

```sh
git clone https://github.com/cap2UI5/samples-stack.git
cd samples-stack
npm install
npm test
npm run test:deployment
```

Inspect the generated HANA artifacts and the router destination. Review
[deployment](../reference/deployment) before choosing an identity provider.
The local rehearsal makes no cloud changes. Validate service bindings,
role assignments and routing in a dedicated test space before rollout.

## Generator preview

From the [generator source](https://github.com/cap2UI5/cap2UI5/tree/main/create)
pack the create directory with npm and install the tarball locally.
Run `npx --no-install create-cap2ui5`. Choose a template and enable the translator
for the CLI. After installing dependencies in the new project, use
`npx --no-install cap2ui5 doctor`. The expanded JSON diagnostics and
agent-app option require the development CLI and generator respectively.

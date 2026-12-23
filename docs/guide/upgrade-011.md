# Upgrade from 0.10.x to 0.11.0

Commit your manifest and lockfile before upgrading. Keep the last working
deployment artifact and a database backup. In your CAP application run

```sh
npm add @cap2ui5/cds-plugin@0.11.0
npm add -D @cap2ui5/samples@0.5.3
```

If you already have the agent or translator, update all installed peers
in one transaction to avoid an intermediate incompatible tree.

```sh
npm add @cap2ui5/cds-plugin@0.11.0 @cap2ui5/agent@0.11.0 @cap2ui5/abap2js@0.11.0 @cap2ui5/samples@0.5.3
npm ls @cap2ui5/cds-plugin @abap2ui5/node-runtime
```

Keep development tools under devDependencies. Remove optional packages
you do not use from the command. Confirm a single plugin version and runtime
1.152.0. Run the application tests, start a new draft and submit an event.
Check an existing draft with its original user. Verify a different user
cannot resume it. Repeat any agent handover your application uses.

Queue expiry is opt-in. Measure the slowest requests before setting
`queue_timeout`. A 503 with Retry-After means admission was rejected.
Avoid automatically replaying a business event after a transport failure.

For rollback redeploy your saved artifact, or restore both manifests
and run `npm ci`. Check schema compatibility before reusing a database.
Recheck authentication, one draft and the same event.

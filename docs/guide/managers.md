# For managers

Start with a workflow your team knows well. A purchase approval is a useful pilot because you can measure the time to find an order, check its details and record a decision.

[Try the approval demo](https://cap2ui5.github.io/samples/studio.html?tool=agent) · [Run the CAP workshop](https://github.com/cap2UI5/samples-stack/blob/main/WORKSHOPS.md#purchase-approvals)

## Where it fits

A small CAP team can own the service, view and event handlers in one project. This works well for guided forms, exception handling and internal tools with custom steps. For a standard list and object page, evaluate Fiori elements first. For offline work or frequent local interactions, evaluate a client-side app. See [the decision guide](./choose).

## Budget a pilot

| Owner | What to measure |
| --- | --- |
| Product owner | Time and errors per task with the current process and the prototype |
| CAP developer | Hours to build, test and change one business rule and one field |
| UI5 specialist | Keyboard navigation, accessibility, responsive layout and error recovery |
| Operations | Cost per active user for compute, database, network, monitoring and support |

The [plugin is MIT licensed](https://github.com/cap2UI5/cap2UI5/blob/main/LICENSE). Budget separately for hosting, service entitlements, support and dependency reviews. Include training and upgrade work in the first-year estimate. A shared codebase can save coordination time, but the team still needs UI5 and authorization expertise.

## Decide before rollout

Set acceptable task time, error rate and operating cost before the trial. Compare the same workflow under realistic network conditions, including a failed submission. Confirm ownership of incident response and test upgrades on a copy of the app. Require a [deployment and security review](./architects) before connecting production data.

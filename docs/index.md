---
layout: home

hero:
  name: "cap2UI5"
  text: "Build UI5 apps purely in JavaScript"
  tagline: Write views and events in JavaScript or TypeScript alongside your CAP services.
  image:
    src: /logo.jpeg
    alt: cap2UI5
  actions:
    - theme: brand
      text: For developers
      link: /guide/getting-started
    - theme: alt
      text: For managers
      link: /guide/managers
    - theme: alt
      text: For architects
      link: /guide/architects
    - theme: alt
      text: Browser tools
      link: /guide/tools
    - theme: alt
      text: What is cap2UI5?
      link: /guide/what-is-cap2ui5

features:
  - title: One dependency, no scaffolding
    icon: 🔌
    details: >-
      npm add @cap2ui5/cds-plugin is the whole installation. The roundtrip route, which
      serves the UI5 frontend as well, and the cap2ui5.Drafts entity arrive
      through cds-plugin.js — your
      own server.js is untouched, and nothing is generated into your repository.
  - title: Apps are plain JavaScript
    icon: 🟨
    details: >-
      defineApp("ZCL_HELLO", class { name = ""; main(client) { … } }) — synchronous,
      no async, no await, no ABAP. State is ordinary fields, and
      client._bind("name") binds one into the view. The client is abap2UI5's
      z2ui5_if_client under its own method names — client.check_on_navigated(),
      client._event("GO") — so an ABAP app ports line by line.
  - title: It IS abap2UI5, not a copy of it
    icon: 🔗
    details: >-
      The backend is upstream's own ABAP, downported and transpiled over
      open-abap and shipped as @abap2ui5/node-runtime. Backend, frontend and wire
      version come from one commit, so drift is structurally impossible.
  - title: A guest in your CAP project
    icon: 🧩
    details: >-
      One authorization for both doors. The apps read and write through cds.ql
      like any handler, and a plain OData service beside them sees the same
      rows — proven by a coexistence test rather than asserted.
  - title: Sessions in your database
    icon: 💾
    details: >-
      App state lives in cap2ui5.Drafts, an ordinary CDS entity — same
      connection, same transaction, same authorization as everything else. Each
      draft answers to the user who created it and to nobody else.
  - title: Measured, not claimed
    icon: 📐
    details: >-
      14 ms per roundtrip. State survives SIGKILL, navigation stack included.
      Three users interleaved in one process, every answer to its owner.
      Rendered in real Chromium on every CI run.
---

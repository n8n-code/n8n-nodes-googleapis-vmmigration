# @n8n-dev/n8n-nodes-googleapis-vmmigration

![googleapis-vmmigration Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-googleapis-vmmigration.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-googleapis-vmmigration)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing googleapis-vmmigration API integrations by hand.**

Every time you connect n8n to googleapis-vmmigration, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to googleapis-vmmigration took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Projects**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-googleapis-vmmigration
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-googleapis-vmmigration`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **googleapis-vmmigration API** → paste your API key
3. Drag the **googleapis-vmmigration** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Projects</b> (31 operations)</summary>

- Post Vmmigration Projects Locations Sources Datacenter Connectors Upgrade Appliance
- Post Vmmigration Projects Locations Groups Add Group Migration
- Post Vmmigration Projects Locations Groups Remove Group Migration
- Post Vmmigration Projects Locations Sources Migrating Vms Finalize Migration
- Post Vmmigration Projects Locations Sources Migrating Vms Pause Migration
- Post Vmmigration Projects Locations Sources Migrating Vms Resume Migration
- Post Vmmigration Projects Locations Sources Migrating Vms Start Migration
- Delete Vmmigration Projects Locations Target Projects Delete
- Get Vmmigration Projects Locations Target Projects Get
- Patch Vmmigration Projects Locations Target Projects Patch
- Get Vmmigration Projects Locations List
- Get Vmmigration Projects Locations Operations List
- Post Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Cancel
- Get Vmmigration Projects Locations Sources Migrating Vms Clone Jobs List
- Post Vmmigration Projects Locations Sources Migrating Vms Clone Jobs Create
- Get Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs List
- Post Vmmigration Projects Locations Sources Migrating Vms Cutover Jobs Create
- Get Vmmigration Projects Locations Sources Datacenter Connectors List
- Post Vmmigration Projects Locations Sources Datacenter Connectors Create
- Get Vmmigration Projects Locations Groups List
- Post Vmmigration Projects Locations Groups Create
- Get Vmmigration Projects Locations Sources Migrating Vms List
- Post Vmmigration Projects Locations Sources Migrating Vms Create
- Get Vmmigration Projects Locations Sources Migrating Vms Replication Cycles List
- Get Vmmigration Projects Locations Sources List
- Post Vmmigration Projects Locations Sources Create
- Get Vmmigration Projects Locations Target Projects List
- Post Vmmigration Projects Locations Target Projects Create
- Get Vmmigration Projects Locations Sources Utilization Reports List
- Post Vmmigration Projects Locations Sources Utilization Reports Create
- Get Vmmigration Projects Locations Sources Fetch Inventory

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from googleapis-vmmigration docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official googleapis-vmmigration OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **googleapis-vmmigration** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the googleapis-vmmigration API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)

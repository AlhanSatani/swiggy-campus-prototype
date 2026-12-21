---
name: campus-prototype-integrity
description: Maintain deterministic synthetic demos and keep future Swiggy integrations behind a server adapter.
---

# Prototype integrity

1. Use synthetic IDs, inventory, pickup locations and a controllable clock. Label simulations at user decision points. Model recovery and reset explicitly, including revisiting group and reservation states.
2. Keep fixture data and adapter concerns server-side. Treat the agent MCP registration as developer tooling. Runtime calls go through typed, allowlisted server-owned operations with validated input and normalized results.
3. Use the local fixture tools via `npm run verify:mcp`. A live staging adapter requires explicit owner authorization and published provider access terms. Keep OAuth state, tokens and any credentials in approved server-side storage. Keep external calls out of the browser bundle.
4. Verify allowed operations and reject unknown domains or unsupported writes. Exercise the complete future demo journey from a clean reset, including failure recovery. Keep production hosts, actual orders, payments, reservations and real personal information out of testing.

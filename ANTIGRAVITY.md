# Open Campus in Google Antigravity

The owner requested that all remaining native UI and interactive authentication steps be done manually, with ChatGPT available to guide them. The project setup and verification receipts are local.

## Open the project

1. In **Antigravity IDE**, choose **File → Open Folder…** and select your cloned `swiggy-campus-prototype` folder.
2. In the standalone **Antigravity app**, choose a local project in the project picker and add the same folder. Select **Swiggy Campus Prototype** in the composer. Use a local workspace. If prompted, finish Google's onboarding or sign-in yourself. Keep the telemetry and newsletter choices at your preferred settings.
3. Open the Agent panel with **⌘L** in the IDE. Confirm the project selector says **Swiggy Campus Prototype**. The folder and the selector were observed during setup. Git indicators may still show the parent repository because the child deliberately shares the existing repository.
4. Open a new conversation after reloading the workspace. Check the active skills in **Customizations** or type `/` in the composer without submitting a prompt. Verify `campus-product-design`, `campus-mobile-design-system`, `campus-motion-design`, `campus-ui-quality-review` and `campus-prototype-integrity`. Verify the five agent roles in [the canonical directory](.agents/agents/). The workspace manifests list both the child skills and selected inherited design skills. If a host surface omits a skill or agent, give ChatGPT the path to its local Markdown file and ask it to inspect that host’s customization discovery.
5. In **Settings → MCP servers**, confirm workspace entries `campus-fixtures` and `made-good-designs`. The Campus fixture registration starts the local Node server. For a smoke check call `campus_fixture_status` and expect mode `local-fixture` and `transactions: false`. The same Antigravity config was exercised by the local SDK verifier. Native UI discovery and the in-host tool call remain manual.

The shared rules are [AGENTS.md](AGENTS.md). Use [Google's customization docs](https://antigravity.google/docs/customization-discovery/), [skills docs](https://antigravity.google/docs/skills/?tab=ide), [MCP docs](https://antigravity.google/docs/mcp/) and [agent docs](https://antigravity.google/docs/subagents/?tab=cli) to verify the current host surface. Avoid global configuration imports. If this workspace moves or Node is upgraded, adjust the absolute Node and working-directory paths in the two workspace MCP configs and Codex role file references.

## Developer smoke check

From the Campus folder, use Node 22 and run:

```sh
npm ci --ignore-scripts
npm run dev
```

Open the loopback URL printed by Vite. Run `npm run typecheck`, `npm test`, `npm run build`, `npm run test:browser` and `npm run verify:mcp` independently. The Playwright suite launches its own Vite process and temporary Chrome profile. Stop the manual dev server before launching it. Chrome is the installed Chromium browser used for this suite.

## Manual follow-up to give ChatGPT

> Help me verify the local Antigravity Campus workspace using ANTIGRAVITY.md and SETUP_ACCEPTANCE.md. I will operate the desktop myself. Guide me through checking the five custom Campus skills, the five agent roles and the local MCP status. Keep stage and production services off. If I can lawfully access the supplied Figma Community node, help me record reference access or save a permitted sanitized screenshot locally. Keep the task setup-only.

Only request Swiggy staging onboarding if separately authorized for a later integration. See [Swiggy integration notes](design-references/swiggy-mcp.md).

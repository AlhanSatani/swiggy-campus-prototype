# Campus tooling manifest

The project root is this standalone `swiggy-campus-prototype` repository. All project dependencies and local MCP fixtures live in this directory.

## Environment

| Layer | Verified |
| --- | --- |
| Host | macOS 26.5.2 (25F84), arm64, zsh 5.9 |
| Package managers | Node 22.23.2, npm 10.9.8, pnpm 11.25.0. Yarn and Bun absent from PATH. npm is the project package manager. |
| Agents | Codex CLI 0.154.0, Antigravity app 2.42.0, Antigravity IDE 2.6.0 |
| Browser | Chrome 159.0.8154.108, parent Playwright CLI 0.1.19, local Playwright Test 1.66.1 |
| Skills | Existing Vercel Skills CLI 1.9.0 and Python 3.13 |

## Local frontend

React and React DOM 19.3.1, TypeScript 5.9.3, Vite 8.4.4 and Vite React plugin 6.3.1, Motion 15.0.3, Lucide React 1.94.0 and Radix Dialog 1.3.6. CSS custom properties provide neutral semantic tokens. The harness is a single page, so routing was deferred. Radix is the selected accessible primitive foundation. shadcn is available for future reference and has no generated component files here.

Vitest 5.1.2, Playwright Test 1.66.1 and axe-core 4.14.1 cover deterministic data, rendering and interaction. The MCP SDK 1.32.3 and Zod 4.6.7 run the local server and validate tool inputs. `package-lock.json` records the full resolved dependency tree. npm installed with lifecycle scripts disabled.

## Skills

The inherited bundles stay in `../.agents/skills/`. Codex discovery ran from Campus. The Google workspace manifest explicitly lists selected inherited skills alongside the Campus-local directory. Antigravity IDE displayed the new Anthropic skill and a subset of inherited skills, including Pro Max, shadcn and Vercel. Per the owner's follow-up, full native menu verification is manual. The pin column for inherited skills is the Farcast install receipt. Live content is identified by file hashes in the JSON because the parent worktree includes later edits.

| Family | Classification | Source pin and license | Workspace use |
| --- | --- | --- | --- |
| [Impeccable](https://github.com/pbakaus/impeccable) | Inherited and verified | `b49177d32788f2dc585c42831d845dacf1ebed2c`, Apache-2.0 | `impeccable` |
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Inherited and verified | `ui-ux-pro-max-cli@2.15.0 (upstream tree 8db36338810d0942567b97ce439affd1619fcf31)`, MIT | `ui-ux-pro-max` |
| [Oil UI](https://github.com/oil-oil/oil-ui) | Inherited and verified | `82464b1ef8ff41808497642dba5342852ced70ae`, MIT | `oil-ui` |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Inherited and verified | `d1a2bb41d927083ac7118f60cfc9cdf711810ea0`, MIT | `design-taste-frontend` |
| [Jakub Krehel](https://github.com/jakubkrehel/skills) | Inherited and verified | `672ae44ace6aaed65b86cbb1e2fd6fbea0e79578`, MIT | `better-ui`, `better-motion`, `better-accessibility`, `better-layout`, `better-writing`, `build-design` |
| [Emil Kowalski](https://github.com/emilkowalski/skills) | Inherited and verified | `64eb3deb9a5fbfa041faf783e0bc3fd635872e9c`, MIT | `emil-design-eng`, `animate`, `review-animations`, `learn-taste` |
| [UX Writing](https://github.com/content-designer/ux-writing-skill) | Inherited and verified | `98cacde4ba2dd10ed28df43a8d53eef1e321c539`, MIT | `ux-writing` |
| [Unslop](https://github.com/heydamir/unslop) | Inherited and verified | `620163eedb3529d9cd23a3994ed8d287d06f760d`, CC-BY-4.0 | `unslop` |
| [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills) | Inherited and verified | `5a37a6329fbad3666c3207392a6a7c0110e92efb`, MIT in the selected skill metadata and upstream skill license | `web-design-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns` |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | Inherited and verified | `055aa6b7837b1808456a24beb4c97a677864aa82`, MIT | `shadcn` |
| [Playwright CLI](https://github.com/microsoft/playwright-cli) | Inherited and verified | `@playwright/cli@0.1.19`, Apache-2.0 | `playwright-cli` |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Already installed and verified | `e4bb5d960d87126ff3b3a8af1a104b7db67560ba`, Apache-2.0 | `frontend-design` |
| [Superpowers](https://github.com/obra/superpowers) | Already installed and verified | `official Codex plugin 7.1.0`, MIT | `writing-plans`, `executing-plans`, `systematic-debugging`, `requesting-code-review`, `verification-before-completion` |
| [Owl Listener](https://github.com/Owl-Listener/designer-skills) | Optional specialist/reference only | `9a6930cf84a822eb458624bd11c61aac5bbdf224`, MIT | Upstream specialist reference |

UI/UX Pro Max had its Python scripts and CSV data together. A local design-system search executed successfully. Impeccable's matching arm64 engine was already in the home cache and matched the launcher's recorded SHA-256. The suite returned 4.10.0. The headless browser failure described in acceptance is independent of these skills.

Anthropic Frontend Design was installed from the official pinned upstream directory after checking its Apache-2.0 license and two-file contents. The five Superpowers bundles came from the existing official 7.1.0 cache, with the MIT license and complete companion files. The executable hooks and workflow scripts were not run. Use the Campus copies as canonical when the native plugin also presents its namespaced variants. The Owl suite is reference-only because its broad plugin catalog overlaps the selected workflows. No broad skill migration, premium installer, telemetry setup or global reinstall was performed.

### Personalized skills and roles

| Shared skill | Scope |
| --- | --- |
| `campus-product-design` | Student journeys, community access, affordances and group-order coordination |
| `campus-mobile-design-system` | Mobile food-commerce tokens, touch targets, components and imagery |
| `campus-motion-design` | Transition intent, sheets, gestures, timers and reduced motion |
| `campus-ui-quality-review` | Browser evidence, accessibility, independent critique and recording readiness |
| `campus-prototype-integrity` | Synthetic fixtures, explicit mock states and the server-side adapter |

The role IDs are `campus-product-design-lead`, `campus-mobile-visual-director`, `campus-interaction-motion-designer`, `campus-frontend-integration-engineer` and `campus-independent-ui-reviewer`. Canonical specifications are in `.agents/agents/`, with explicit compatible Codex mappings in `.codex/config.toml` and definitions in `.codex/agents/`. Strict config parsing and effective mapping discovery passed. The Codex reviewer has a read-only sandbox. Role invocation was unnecessary during setup.

## Installed plugins and capabilities

| Plugin | Current evidence |
| --- | --- |
| Product Design 0.1.57 | Official curated cache and native skills present. No project-local reinstall. |
| Build Web Apps 0.1.2 | Official curated cache and native skills present. React and the browser harness work independently of the plugin. |
| Figma 28.0.0 | Official curated cache, callable native connector, and Figma skills visible in Antigravity. Access to the supplied file was denied. |
| Superpowers 7.1.0 | Official curated cache and native skills present. Selected Campus-local bundles load in Codex CLI. |
| Farcast Studio 0.2.1 | Enabled personal Codex plugin and live parent plugin source. Live source and cached plugin each expose 21 skill directories. The parent has 13 Codex agent definitions. The earlier 18-skill count is historical. |

The CLI marketplace listing did not establish current account entitlements for curated packages. Existing native plugin skills were available in this session, and the Figma connector returned an actual file permission response. No Marketplace click is required for local development. If a fresh desktop host lacks one of these plugins, use **Plugins → Browse plugins**, then select the official listing by exact name and review the permission dialog. [Codex plugin docs](https://developers.openai.com/codex/plugins)

| MCP or equivalent | Registration | Auth | Discovery and exercise |
| --- | --- | --- | --- |
| Campus fixtures | Codex project TOML and Antigravity workspace JSON | Local stdio | Both configured commands initialized, listed two tools and returned fixture status. SDK adapter tested all domains. Native Antigravity UI confirmation is manual. |
| Figma | Native official plugin | Connector operates. Target file access denied. | One metadata request for `8:22`. No designs or extraction saved. |
| Chrome DevTools | Existing native tools and inherited Codex MCP | Isolated browser context | Loopback navigation, console inspection and PNG verified. [Official Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) |
| Playwright | Parent CLI and Campus Playwright Test | Local browser | CLI captured a PNG. Mobile suite passed in isolated Chrome. No new Playwright MCP installed. |
| Context7 | Inherited Codex registration and native connector | Public query succeeded without adding a key | React resolved and returned public `useId` guidance. [Official Context7 source](https://github.com/upstash/context7) |
| Made Good Designs | Both workspace configs and existing native MCP | Public endpoint; no key added | Streamable HTTP at `https://madegooddesigns.com/inspiration/mcp`. Live protocol identified MGD Inspiration 1.3 and listed 113 tools. A native theme listing returned public results. Follow the site's terms and per-asset rights. [Endpoint](https://madegooddesigns.com/inspiration/mcp), [site terms](https://madegooddesigns.com/terms/), [screen reuse terms](https://madegooddesigns.com/inspiration/ui/terms) |
| shadcn/ui | Inherited Codex registration and existing MCP | Public registry | Returned two public UI registry entries. Use code only after license and component review. [Official skill](https://ui.shadcn.com/docs/skills), [MCP docs](https://ui.shadcn.com/docs/mcp) |
| Storybook | Farcast 10.6.0 with `@storybook/addon-mcp` 10.6.0 | Campus equivalent is local | Current parent config inspected and historical Farcast call evidence located. Campus disables the inherited Storybook entry and uses the smaller Playwright state harness. [Official addon](https://storybook.js.org/addons/%40storybook/addon-mcp) |
| Swiggy | Local fixture only. Live endpoints documented. | Staging access not provided. | No service requests. [Integration boundary](design-references/swiggy-mcp.md) |

Codex uses project-local config and resolves the existing trusted Farcast layer above it. The Campus layer disables the inherited Farcast-only Storybook and 21st registrations. The local entries contain endpoint and executable paths only. The Antigravity handoff covers checking its native UI manually. [Codex project config](https://developers.openai.com/codex/config-basic), [custom agents](https://developers.openai.com/codex/subagents), [Antigravity workspace customization](https://antigravity.google/docs/customization-discovery/)

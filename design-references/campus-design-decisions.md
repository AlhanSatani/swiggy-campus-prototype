# Swiggy Campus Mode — Design Decisions & Visual Reference Audit

Date: 2026-12-21  
Primary Visual Authority: 4 current-app captures (`current-app/09, 11, 12, 13`) + 23 current captures (`archive-2/01..23`), all 720×1600px (normalized to ~360–390 CSS px logical width).  
Secondary Structural Authority: 4 Figma Community captures (`figma-kit/01..04`) and 4-page PDF (`07-...pdf`, rendered pages 1–4).

---

## 1. Core Architectural Principle: Native Swiggy Continuity
Campus Mode is **not** a standalone student portal. It lives directly inside the current Swiggy consumer app shell:
- **Bottom Navigation (from `current-app/12`, `archive-2/03, 06`):** Replaces the temporary festive gift shortcut in slot 6 with a clean, equal-scale **Campus** destination (GraduationCap vector icon + `Campus` label), alongside **Food**, **Bolt**, **99 store**, **EatRight**, and **Reorder**. Active slot switches to Swiggy orange (`#FF5200` icon / `#C93E00` AA-safe label). Compact label sizing (`10.5px–11px`) guarantees zero horizontal wrap or crowding across 360, 390, and 430 CSS px while maintaining 48px+ tall touch targets.
- **No seasonal Christmas theme:** Drops the temporary festive green/gift skin and retains Swiggy's year-round crisp white feed (`#FFFFFF`), dark charcoal typography (`#1B1E24`), subtle hairline dividers (`#E2E5EA`), Swiggy orange accent, emerald action green (`#127A4A`), and soft tinted grouped panels (`#F4F5F7`, `#F3F7FB`).
- **Desktop Presentation:** On desktop (`>= 600px`), renders the app inside a restrained 390×844 CSS px mobile frame on a calm dark-neutral stage, accompanied by an external Presenter Controls drawer/sidebar (Scenario: Normal / Fest / Late Night, Simulated Clock +2m / Fill Pool / Expire Pool, Reset Demo, and live Local MCP Fixture diagnostic receipt). On mobile viewports (`360/390/430`), the phone chrome hides and the app runs full-bleed.

---

## 2. Verified Design Tokens & WCAG 2.2 AA Contrast Audit
Verified via `made-good-designs` `check_contrast` tool (9/9 core text/surface pairs pass AA `>= 4.5:1`):

| Token | Hex | Contrast Verified | Role |
|---|---|---|---|
| `--brand-orange` | `#FF5200` | Large UI / Icon | Active nav icons, tab underlines, Bolt accent, % badge |
| `--brand-orange-text` | `#C93E00` | `5.03:1` on `#FFF` & inverse | Small orange text, active nav label, filled orange CTAs |
| `--brand-orange-tint` | `#FFF5F0` | `#B83800` text (`5.43:1`) | Subtle active campus / pool chips & notices |
| `--action-green` | `#127A4A` | `5.37:1` on `#FFF` & inverse | `ADD` text, rating pill fill, primary Checkout / Pay CTAs |
| `--rating-mint-bg` | `#E8F7EE` | `#0F6B40` text (`5.93:1`) | Dense dish rating micro-chips (`★ 4.4 (63)`) |
| `--deal-yellow` | `#FFE135` | `#1B1E24` text (`12.78:1`) | Item-level discounted price highlight tag (from `13.webp`, `09/13/15/18/20.jpeg`) |
| `--ink-primary` | `#1B1E24` | `16.70:1` on `#FFF` | Headings, restaurant/dish titles, prices |
| `--ink-secondary` | `#545764` | `7.18:1` on `#FFF` | Cuisines, ETA metadata, distances, subtitles |
| `--ink-muted` | `#636775` | `5.65:1` on `#FFF` | Strikethrough compare-at prices, captions |
| `--surface-page` | `#FFFFFF` | — | Primary feed & menu canvas |
| `--surface-subtle` | `#F4F5F7` | — | Grouped cart/account canvas, in-menu search bar |
| `--surface-store99` | `#F3F7FB` | `15.51:1` w/ primary ink | `99 store` & Campus Value panel tint (`current-app/13`) |
| `--border-hairline` | `#E2E5EA` | — | Card outlines, filter pills, dividers |
| `--header-dark` | `#1A1412` | `#FFFFFF` (`18.1:1`) | Restaurant menu curved hero header (`archive-2/11, 19`) |
| `--eatright-purple` | `#5C38B8` | `7.9:1` on `#FFF` | EatRight heart-check badge & label |
| `--one-coral` | `#E64848` | — | Swiggy One free delivery strip accent |

### Typography
- **Font Family:** Self-hosted **Plus Jakarta Sans** variable `.woff2` (`src/assets/fonts/`), fetched via Impeccable `font-fetch` — zero runtime external requests. Closest open-licensed geometric-humanist match to Swiggy's Gilroy/Basis Grotesque Pro, with clean tabular numerals (`font-variant-numeric: tabular-nums`) and crisp `₹` glyph.
- **Scale:** Display/Title `20px` (700–800, `-0.02em`), Section Header `17px` (700–800, `-0.015em`), Restaurant Title `16px` (700), Dish/Body `14px` (500–600, `1.35`), Metadata `12.5px` (500), Compact Nav/Micro-Badge `11px` (600–700). Inputs at `16px` (or scaled cleanly) to prevent iOS zoom.

---

## 3. Observed Swiggy Component Variants (Exact Reuse Rules)
1. **Top Location & Search Chrome (`archive-2/03, 06, 12`):** Location selector with pin + chevron + subtitle on top, rounded `12px` bordered search bar (`Search for dishes & restaurants`) with orange mic divider, paired with the signature boxed `VEG` switch on the right.
2. **Horizontal Category Tabs (`current-app/13`, `archive-2/03`):** Scrollable text tabs (`All`, `99 store`, `Offers`, `Bolt`, `EatRight`) with active orange label + `3px` rounded orange bottom bar.
3. **What's On Your Mind Rail (`current-app/12, 13`, `archive-2/03`):** Circular dish thumbnails (`64px`) over clean plate/food crops with centered charcoal labels.
4. **Compact Restaurant List Row (`current-app/11`, `archive-2/03, 05, 08`):** Left `118×134px` rounded-`16px` food photo with top-right outlined heart and bottom dark scrim carrying bold uppercase offer (`ITEMS AT ₹69`, `FLAT DEAL ₹120 OFF`, `60% OFF UPTO ₹120`). Right column: optional badge (`Bolt⚡ Food in 10-15 min`, `Best in Pizza`, `Pure Veg`, `EatRight`), bold title, green circular star + `4.4 (1.2K+) • 15-20 mins`, cuisine, campus landmark/distance, and bottom `FREE DELIVERY | one BENEFITS` or `POOL OPEN | SAVE ₹30` pill strip!
5. **99 Store / Value Dish Carousel (`current-app/13`):** Soft `#F3F7FB` rounded-`20px` card housing compact square dish tiles with bottom-right white `+` button, veg square dot, 2-line title, strikethrough compare-at price + **yellow `#FFE135` highlighted price tag**, soft mint `★ 4.4 (31)` rating pill, dashed divider, and vendor name.
6. **EatRight / Featured Large Card (`current-app/09`, `archive-2/17`):** Full-width rounded-`20px` card with 16:10 hero food image, bottom-left dark scrim `%` offer badge, bottom-right notched white ETA tab (`20-25 MINS`) with `FREE DELIVERY` below, and clean restaurant metadata underneath.
7. **Restaurant Menu Screen (`archive-2/09, 11, 13, 14, 15, 18, 19, 20`):** Curved dark header (`#1A1412`) housing a floating white rounded-`20px` summary card (name, ETA | campus location, green `4.4★` pill + ratings count, hairline divider, orange `%` offer strip) + bottom delivery/pool strip. Below: `#F1F2F4` pill search bar (`Search for dishes`), Veg / Non-Veg toggle pills, `EatRight` & `Ratings 4.0+` chips, 2-column dish grid with square rounded-`16px` photos, veg/non-veg symbols, `Bestseller` tag, mint rating pill, yellow deal price tag (when discounted) + crisp white `ADD` button (morphing into green `- 1 +` stepper!).
8. **Cart & Checkout (`figma-kit/04` + current palette):** Grouped white cards on `#F4F5F7` canvas, savings banner at top in soft mint `#E8F7EE`, fulfillment selector (Hostel Pool / Campus Pickup / Campus Gate Delivery), item steppers, Campus Rewards points toggle, explicit single-source-of-truth bill breakdown (integer paise), sticky bottom total + green `Place simulated order` CTA.

---

## 4. Skill & Tool Activation Receipts
| Skill / Tool | Output Inspected | Concrete Design Decision |
|---|---|---|
| `campus-product-design` | Journey & state rules | Mapped 1-tap Food→Campus entry, synthetic BITS Pilani verification sheet, Hostel Pool state machine (open→joined→locked→ready/expired), order-ahead pickup codes, and Fest Mode cart invalidation guard. |
| `campus-mobile-design-system` | 360/390/430 hierarchy | Locked 44px+ hit areas, tabular-nums on timers/prices, 6-slot bottom nav tuned for 360px zero-wrap, and integer paise arithmetic across every badge and bill. |
| `campus-motion-design` + `emil-design-eng` + `better-motion` | Timing, springs, reduced motion | Set `MotionConfig reducedMotion="user"`, `cubic-bezier(0.23, 1, 0.32, 1)` ease-out at 160–240ms, `scale(0.96)` button `:active` feedback, zero-bounce sheet spring (`duration: 0.32, bounce: 0`), and opacity-only fallback under reduced motion. |
| `ui-ux-pro-max` | Mobile food commerce & UX search | Reinforced 44px touch targets, visible `2px` focus rings on modals/sheets, and sticky-bar scroll clearance; **rejected** Pro Max's generic warm-cream `#FFF7ED` background and blue CTA `#2563EB` because current Swiggy references require `#FFFFFF` surfaces and Swiggy `#FF5200`/`#127A4A`. |
| `impeccable` (`context`, `craft-floor`, `font-fetch`) | Craft floor bans & font-fetch | Self-hosted `Plus Jakarta Sans` variable font locally; banned AI eyebrows, glowing cards, gradient text, and emoji icons; kept real photography and quiet native chrome. |
| `better-colors` + `made-good-designs` `check_contrast` | WCAG 2.2 contrast matrix | Adjusted small orange text from `#D84300` (4.45:1) → `#C93E00` (5.03:1) and green CTA from `#148853` (4.49:1) → `#127A4A` (5.37:1) so all 9 semantic pairs pass AA. |
| `better-typography`, `better-layout`, `better-ui`, `better-accessibility` | Layout/type/a11y rules | Enforced `tabular-nums`, `overscroll-behavior: contain` on sheets, `@media (hover: hover)` hover gating, `1px` inset neutral image outlines, native `<button>` semantics, Radix Dialog focus trap & Escape restore, and live polite `role="status"` announcements without per-second timer spam. |
| `ux-writing`, `better-writing`, `unslop` | Copy hygiene | Plain Swiggy-native verbs (`Join pool`, `Pick up at counter`, `Place simulated order`), zero exclamation-mark slop, unambiguous conditional savings (`Save ₹30 if 5 join` vs `₹30 pool saving unlocked`). |
| `campus-fixtures` MCP | `campus_fixture_status` & `catalog` | Confirmed `mode: "local-fixture"`, `transactions: false`, domains `food, instamart, dineout, scenes`. Wired Vite dev middleware endpoint `/api/campus-fixtures` calling `server/campus-adapter.mjs` with honest offline deterministic fallback. |

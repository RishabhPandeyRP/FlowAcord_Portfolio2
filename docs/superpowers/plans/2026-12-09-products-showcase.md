# Products Showcase Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Name FlowBiz and FlowHRMS in the hero, add a Products overview section below it, and correct every product claim on the page to match the 9 Dec 2026 product PDFs.

**Architecture:** One new client component (`ProductsSection.tsx`) placed after `<Hero />` in `page.tsx`. Content edits to `Hero.tsx`, `FlowBizSection.tsx`, `FlowHrmsSection.tsx` and `ControlFreaksSection.tsx`. Responsive and animation rules go in `globals.css`, following the existing pattern of inline styles plus a few global classes.

**Tech Stack:** Next.js 16.3.5, React 19.2.8, TypeScript, framer-motion (via `MotionWrappers`), lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-09-products-showcase-design.md`

## Global Constraints

- No new dependencies.
- Keep the palette (`--brand-*` variables), the Neulis Alt font, `.enterprise-card`, `.tag-badge`, `.section-title`, `.btn-primary` and `.btn-secondary`.
- No prices and no app store badges.
- Banned claims: PF/ESIC/TDS calculation, biometric sync, OKRs, 360-degree reviews, CRM pipelines, IndiaMART, e-way bills, an 8 PM digest, other accounting software shown as live, and any FlowBiz↔FlowHRMS integration.
- The Tally disclaimer, verbatim, wherever FlowBiz is described: "FlowBiz is an independent product and is not made by or affiliated with Tally Solutions. Tally, TallyPrime and Tally.ERP 9 are trademarks of their respective owner."
- Trial links: `https://biz.flowacord.com` and `https://hrms.flowacord.com`, with `target="_blank" rel="noopener noreferrer"`.
- This repo has no test framework, and adding one is out of scope. Verification is `npm run build` (which type-checks), the claims lint below, and a browser check.

**Claims lint** (must print nothing):
`grep -niE "ESIC|biometric|OKR|360-degree|IndiaMART|e-way|8:00 PM|pipeline|Zoho|Busy|SAP " src/components/{Hero,ProductsSection,FlowBizSection,FlowHrmsSection,ControlFreaksSection}.tsx`

## Review Focus

1. **Narrow phone (360px):** the hero product cards and buttons stack, with no sideways scroll.
2. **Width 860–1000px:** the desktop menu, now with 6 links, doesn't wrap or overflow.
3. **`prefers-reduced-motion: reduce`:** the looping previews stay still and show the first state.
4. **Trial links:** they open in a new tab with `noopener noreferrer`.
5. **Anchor jumps:** `#products`, `#product-flowbiz` and `#product-flowhrms` land with the card in view.

---

### Task 1: Branch, install, baseline

- [ ] Create branch `feat/products-showcase` from `main`.
- [ ] Run `npm install`. Expected: it finishes without errors.
- [ ] Skim `node_modules/next/dist/docs/` for anything about client components, as `AGENTS.md` asks.
- [ ] Run `npm run build`. Expected: "Compiled successfully". This is the baseline.

### Task 2: Products section

**Files:** Create `src/components/ProductsSection.tsx`. Modify `src/app/page.tsx` (render it right after `<Hero />`) and `src/app/globals.css`.

**Interfaces:** Produces `export default function ProductsSection()`, with section `id="products"` and card ids `product-flowbiz` and `product-flowhrms`, which Task 3 links to. It also produces the CSS classes `.products-grid` (2 columns, 1 column below 900px) and `.product-preview-*`, plus a `@media (prefers-reduced-motion: reduce)` rule that stops their animations.

- [ ] Build the section exactly as the spec's "Products section" describes: header copy, two cards, a live preview each (cycling every ~2.8s with `useEffect` + `setInterval` + `AnimatePresence`; under reduced motion it stays on state 0 via framer-motion's `useReducedMotion`), six differentiators each, a facts line, two buttons, and the disclaimer footnote.
- [ ] Run `npm run build`. Expected: success.
- [ ] Check Review Focus 3, 4 and 5 in the browser.

### Task 3: Hero

**Files:** Modify `src/components/Hero.tsx` and `src/app/globals.css`.

**Interfaces:** Consumes the anchors `#products`, `#product-flowbiz` and `#product-flowhrms` from Task 2. Produces the `.hero-product-dock` class (2 columns, stacked below 640px).

- [ ] Add `{ label: "Products", href: "#products" }` as the first link in `navLinks`.
- [ ] Add the product dock under `.hero-cta-group`, with the copy from the spec, animated in with delay 0.6.
- [ ] Replace `tickerItems` with the spec's eight labels.
- [ ] Run `npm run build`, then check Review Focus 1 and 2.

### Task 4: Correct the product sections

**Files:** Modify `src/components/FlowBizSection.tsx`, `src/components/FlowHrmsSection.tsx` and `src/components/ControlFreaksSection.tsx`.

- [ ] FlowBiz: new tag, title and subtitle, and the five tabs from the spec, each with a description and four points from the FlowBiz PDF. The button becomes "Start free trial" → biz.flowacord.com in a new tab. Add the disclaimer under the card.
- [ ] FlowHRMS: new tag and subtitle, the four cards from the spec, and the stats 10 modules · Same day · 500 · 30 days.
- [ ] Dashboard: the two callouts from the spec ("Morning Collections Digest", "Business Health Check").
- [ ] Run the claims lint. Expected: no output.
- [ ] Run `npm run build`. Expected: success.

### Task 5: Final check

- [ ] Run the dev server and check the whole page in the browser at desktop width and at 375px.
- [ ] Confirm the previews loop, the anchors work, nothing overflows, and the console shows no errors.

# Products showcase: hero, Products section, corrected product sections

Date: 2026-12-09 · Size: small change (one page, five components)

## Intent

Visitors to flowacord.com should see within seconds that Flowacord makes two products, FlowBiz and FlowHRMS, and what makes each different. Every product claim on the page must match the product descriptions dated 9 Dec 2026 (`FlowBiz — Product Description.pdf`, `FlowHRMS — Product Description.pdf`).

## Goals

- The hero names both products and links to them.
- A new Products overview section sits directly below the hero.
- The existing FlowBiz and FlowHRMS sections stay where they are, with the same layout, but their content is rewritten to match the PDFs.
- Other wrong product claims on the page are corrected: the hero ticker and two dashboard callouts.

## Non-goals

- Prices: FlowBiz pricing (₹299 vs ₹499) is still undecided, so no prices are shown.
- App store badges: FlowBiz's phone apps aren't in the stores yet.
- New pages, a redesign of other sections, or removing unused components.

## Anti-goals (a failure even if it works)

- Any claim not in the PDFs, such as PF/ESIC/TDS calculation, biometric sync, OKRs or 360-degree reviews, CRM pipelines, other accounting software shown as live, or an integration between FlowBiz and FlowHRMS.
- Breaking the current look: the dark purple palette, Neulis Alt font, card style or animations.
- New dependencies.

## Constraints

- Next.js 16, React 19, inline styles plus `globals.css`, framer-motion through `MotionWrappers`, lucide-react icons.
- Responsive: the product cards stack below about 900px, and the hero must still fit on phones.
- The Tally disclaimer must appear wherever FlowBiz is described: "FlowBiz is an independent product and is not made by or affiliated with Tally Solutions. Tally, TallyPrime and Tally.ERP 9 are trademarks of their respective owner."

## Approaches

- **A. Two product cards side by side (picked).** Both products are visible at once and easy to compare, and each card carries a small animated preview of the product. Claude picked this because the user left the creative calls to Claude.
- B. A switch between the two products. Compact, but it hides one product, and it repeats the tab pattern the FlowBiz section already uses.
- C. A grid of feature tiles. The richest look, but heavy for an overview, and it duplicates the detailed sections below.

## Design

### Hero (`Hero.tsx`)

- Headline and subheading stay as they are.
- New **product dock** under the two buttons: two compact glass cards, side by side (stacked on phones). Each has an icon, the product name with the brand accent on "Biz" / "HRMS", a one-line tagline and an arrow, and links to its card in the Products section.
  - FlowBiz: "Your Tally books, live on every screen."
  - FlowHRMS: "Phone-first HR for Indian teams."
- Menu: add "Products" (`#products`) as the first link. The FlowBiz and FlowHRMS links keep pointing to their detailed sections.
- Ticker, corrected: KEEP TALLY INTACT · FLOWBIZ: TALLY ON EVERY SCREEN · FLOWHRMS: PHONE-FIRST HR · TWO-WAY TALLY SYNC · WHATSAPP PAYMENT REMINDERS · MAP-AREA CHECK-INS · APPROVALS IN ONE TAP · BUILT FOR INDIAN BUSINESSES.

### Products section (new `ProductsSection.tsx`, `id="products"`, right after the hero)

- Header: tag "OUR PRODUCTS", title "Two products. One aligned business.", subtitle "FlowBiz puts your Tally books on every screen. FlowHRMS runs your team on facts, not follow-ups. Start with one, or use both."
- Two cards in a two-column grid. Each card has:
  - Product mark, name and an audience chip ("For businesses on TallyPrime" / "For teams of 10 to 500").
  - Tagline: "Your Tally books, live on every screen." / "Know who worked, what got done and what it means for pay."
  - **Live preview panel**, a small looping animation built in HTML and CSS:
    - FlowBiz: a TallyPrime ↔ FlowBiz link with a moving pulse. Below it, entries cycle (receipt, sale, payment), each ending "Posted to Tally ✓ 2.8s".
    - FlowHRMS: a check-in card with a map area and a pin, cycling through: checked in inside the Head Office area; leave approved (Paid); field visit reached (12.4 km); task done with photo proof.
  - Six differentiators, each an icon, a bold title and one line:
    - FlowBiz: Two-way with Tally · Reports to the paisa · Reminders that collect · Statements checked on your phone · AI that acts, safely · A customer app on your Tally data (FlowBiz Connect).
    - FlowHRMS: No hardware needed · Outside the area, honestly · Approvals in one tap · Field visits in three taps · Tasks with proof · Payroll from real attendance.
  - A line of facts: "Web app · TallyPrime & Tally.ERP 9" / "Web app · Android · Hosted in India".
  - Buttons: "Start 30-day free trial" (opens https://biz.flowacord.com or https://hrms.flowacord.com in a new tab) and "Explore FlowBiz" / "Explore FlowHRMS" (scrolls to the detailed section).
- Tally disclaimer as a small footnote under the cards.

### FlowBiz section (`FlowBizSection.tsx`): same tab layout, new content

- Tag "FLOWBIZ: TALLY ON EVERY SCREEN", title "Keep Tally. See everything.", subtitle from the PDF.
- Five tabs, each with four points taken from the PDF:
  1. Live Tally Sync
  2. Reports & Receivables
  3. Payment Reminders
  4. Entries & Reconciliation
  5. FlowBiz AI & Connect
- Tab button: "Deploy X" becomes "Start free trial", linking to https://biz.flowacord.com.

### FlowHRMS section (`FlowHrmsSection.tsx`): same cards and stats layout, new content

- Tag "FLOWHRMS: PHONE-FIRST HR", title stays "People. Processes. Performance.", subtitle from the PDF.
- Four cards:
  - 01 Attendance: check in from the phone
  - 02 Leave & overtime: approvals in one tap
  - 03 Field visits & tasks: proof of work
  - 04 Payroll inputs: payroll from real attendance, noting that statutory rates are set by your accountant
- Stats row: 10 modules you switch on as needed · Same-day rollout · 500 staff per Excel upload · 30-day free trial.

### Dashboard callouts (`ControlFreaksSection.tsx`)

- "Daily 8:00 PM Summary" becomes "Morning Collections Digest": a WhatsApp digest of the day's collections.
- "Intelligent Forecasting" (30-day projections) becomes "Business Health Check": a health check of the business and a "Pay these by" list, from your live books.

## Left to the builder

Exact icons, animation timing, spacing, the made-up names and amounts in the previews, and how text wraps at in-between widths.

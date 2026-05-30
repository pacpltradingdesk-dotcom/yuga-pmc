# YUGA / PACPL Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fully static, content-locked, 3-vertical marketing + lead-gen website for PPS Anantams (PACPL) under the YUGA brand, deployable to GitHub Pages.

**Architecture:** Next.js 15 App Router (TS strict) with `output: 'export'`. All copy lives in a typed `content/` data layer sourced verbatim from the master docs; pages render from data and components stay presentational. Dark "Industrial Authority" visual system driven by oklch design tokens.

**Tech Stack:** Next.js 15, TypeScript (strict), Tailwind CSS, Framer Motion, shadcn/ui primitives, GitHub Pages (static export).

**Content source of truth:** `D:\New folder (2)\ai codes\PACPL_FINAL_Website_Content_ALL_2026.docx` (extracted text is in the design spec). Every figure/fee/stat must match it.

**Verification approach:** This is a static presentational site. Per the design spec's testing section, we verify via `pnpm typecheck` + `pnpm build` (static export must succeed) + manual/visual responsive checks, rather than unit-testing presentational JSX. We DO unit-test the content-data integrity and any pure utility (`lib/`). Commit after each task.

---

## File Structure (decomposition)

```
project-3/
├── next.config.ts                 # static export + basePath
├── package.json, tsconfig.json    # strict TS
├── tailwind.config.ts             # token wiring
├── postcss.config.mjs
├── .github/workflows/deploy.yml   # GH Pages
├── app/
│   ├── layout.tsx                 # fonts, metadata, Navbar+Footer shell
│   ├── globals.css                # tokens + base
│   ├── page.tsx                   # Home
│   ├── about/page.tsx
│   ├── pmc/page.tsx               # hub
│   ├── pmc/bitumen-plants/page.tsx
│   ├── pmc/bio-bitumen/page.tsx
│   ├── pmc/plastic-to-fuel/page.tsx
│   ├── pmc/tyre-to-oil/page.tsx
│   ├── technology/page.tsx
│   ├── capital/page.tsx
│   ├── projects/page.tsx
│   ├── opportunity/page.tsx
│   └── contact/page.tsx
├── content/                       # typed data (source of truth in code)
│   ├── types.ts
│   ├── company.ts                 # name, founder, contacts, stats, states
│   ├── pmc.ts                     # plant types, 7-phase, capacities, fees, financing, who-we-serve, 4-stage, impact
│   ├── technology.ts              # 6 products
│   ├── capital.ts                 # fundraising, valuation, financial-prep, loans, disclaimer
│   ├── projects.ts                # case studies + report library
│   ├── opportunity.ts             # market stats
│   ├── faq.ts                     # 8 Q&A
│   └── nav.ts                     # navbar structure
├── components/
│   ├── layout/Navbar.tsx
│   ├── layout/Footer.tsx
│   ├── ui/SectionHeading.tsx
│   ├── ui/Button.tsx
│   ├── ui/SurfaceCard.tsx
│   ├── home/Hero.tsx
│   ├── home/CredibilityBand.tsx
│   ├── home/VerticalCard.tsx
│   ├── shared/ProductCard.tsx
│   ├── shared/ProcessTimeline.tsx
│   ├── shared/DataTable.tsx
│   ├── shared/CaseStudyCard.tsx
│   ├── shared/StatesMap.tsx
│   ├── shared/FAQAccordion.tsx
│   ├── shared/CTASection.tsx
│   └── shared/LeadForm.tsx
├── lib/
│   ├── utils.ts                   # cn()
│   └── assetPath.ts               # basePath-aware asset URLs (fixes project-1 logo 404)
├── public/
│   ├── yuga-logo.<ext>            # optimized from "yuga omc logo.jpeg"
│   ├── hero.mp4 / hero.webm       # optimized from download.mp4
│   └── hero-poster.webp
└── __tests__/
    └── content.test.ts            # content-data integrity
```

---

## Phase 0 — Scaffold & Config

### Task 0.1: Initialize Next.js project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next-env.d.ts`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`

- [ ] **Step 1: Scaffold**

Run from `D:\rahul\company\yuga\project-3`:
```bash
pnpm dlx create-next-app@latest . --ts --tailwind --eslint --app --src-dir=false --import-alias "@/*" --no-turbopack
```
Accept defaults; if it refuses on a non-empty dir (the `docs/` folder exists), scaffold in a temp dir and copy in, preserving `docs/`.

- [ ] **Step 2: Verify dev server boots**

Run: `pnpm dev` then open `http://localhost:3000`. Expected: default Next.js page renders. Ctrl-C to stop.

- [ ] **Step 3: Commit**
```bash
git add -A && git commit -m "chore: scaffold Next.js 15 app"
```

### Task 0.2: Configure static export + strict TS + basePath

**Files:**
- Modify: `next.config.ts`, `tsconfig.json`
- Create: `lib/assetPath.ts`

- [ ] **Step 1: Write `next.config.ts`**
```ts
import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true }, // required for static export
  trailingSlash: true,
};

export default nextConfig;
```

- [ ] **Step 2: Ensure `tsconfig.json` has `"strict": true`** (create-next-app sets it; confirm). Add `"noUncheckedIndexedAccess": true`.

- [ ] **Step 3: Write `lib/assetPath.ts`** (fixes project-1's logo-404 bug)
```ts
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public-folder asset with the deploy basePath. */
export function asset(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${clean}`;
}
```

- [ ] **Step 4: Verify build produces static output**

Run: `pnpm build`
Expected: build succeeds, an `out/` directory is generated.

- [ ] **Step 5: Commit**
```bash
git add -A && git commit -m "chore: configure static export, strict TS, asset basePath helper"
```

### Task 0.3: Install runtime deps + shadcn primitives

- [ ] **Step 1: Install**
```bash
pnpm add framer-motion clsx tailwind-merge
pnpm add -D @types/node
```

- [ ] **Step 2: Write `lib/utils.ts`**
```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 3: Verify typecheck**

Run: `pnpm exec tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Commit**
```bash
git add -A && git commit -m "chore: add framer-motion + cn() util"
```

---

## Phase 1 — Design Tokens & Global Styles

### Task 1.1: Define oklch tokens + base styles

**Files:**
- Modify: `app/globals.css`, `tailwind.config.ts`, `app/layout.tsx`

- [ ] **Step 1: Write token block at top of `app/globals.css`**
```css
@import "tailwindcss";

:root {
  /* Surfaces — asphalt/charcoal */
  --color-bg: oklch(16% 0.01 250);
  --color-surface: oklch(21% 0.012 250);
  --color-surface-2: oklch(26% 0.014 250);
  --color-border: oklch(34% 0.012 250);
  --color-text: oklch(96% 0.005 250);
  --color-muted: oklch(72% 0.01 250);

  /* Accents — amber (PMC), steel-blue (Capital), eco-green (Tech/Bio) */
  --color-accent: oklch(74% 0.16 70);       /* bitumen-gold/amber */
  --color-accent-2: oklch(68% 0.12 250);    /* steel-blue */
  --color-accent-3: oklch(70% 0.15 150);    /* eco-green */

  --text-hero: clamp(2.6rem, 1rem + 7vw, 6.5rem);
  --text-h2: clamp(1.8rem, 1rem + 3vw, 3rem);
  --space-section: clamp(4rem, 3rem + 5vw, 9rem);
  --radius: 14px;
  --duration: 300ms;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body), system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
h1,h2,h3 { font-family: var(--font-display), var(--font-body), sans-serif; line-height: 1.05; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

- [ ] **Step 2: Map tokens in `tailwind.config.ts` theme.extend.colors** so classes like `bg-surface`, `text-muted`, `text-accent` work, referencing the CSS vars (`surface: "var(--color-surface)"`, etc.).

- [ ] **Step 3: Wire fonts in `app/layout.tsx`** using `next/font/google` — a condensed display face (e.g. `Oswald` or `Archivo` for display) + a grotesk body (e.g. `Inter`). Assign `--font-display` and `--font-body` CSS vars on `<html>`.

- [ ] **Step 4: Verify** `pnpm dev`, confirm dark bg + custom fonts render on the default page.

- [ ] **Step 5: Commit**
```bash
git add -A && git commit -m "feat: industrial-authority design tokens + fonts"
```

---

## Phase 2 — Content Data Layer

> Copy is verbatim from the master doc. This is the single most important phase for accuracy.

### Task 2.1: Content types

**Files:** Create `content/types.ts`

- [ ] **Step 1: Write the schema**
```ts
export interface Stat { label: string; value: string; }
export interface ContactInfo {
  legalName: string; brand: string; founder: string;
  phones: string[]; emails: string[]; web: string; linkedin: string;
  regdOffice: string; mumbaiOffice: string;
  cin: string; gst: string; din: string;
  crmUrl: string; whatsappUrl: string;
}
export interface PlantType { id: string; name: string; tagline: string; description: string; points: string[]; }
export interface ServicePhase { n: number; title: string; detail: string; }
export interface TableRow { cells: string[]; }
export interface DataTableData { caption?: string; headers: string[]; rows: TableRow[]; note?: string; }
export interface ClientType { type: string; detail: string; investment: string; }
export interface ProcessStage { n: number; title: string; detail: string; }
export interface Product { id: string; name: string; url?: string; summary: string; features: string[]; scale?: string; }
export interface FundraisingItem { category: string; items: { name: string; detail: string }[]; }
export interface CaseStudy { id: string; title: string; location: string; bullets: string[]; }
export interface FaqItem { q: string; a: string; }
export interface NavVertical { label: string; href: string; children?: { label: string; href: string }[]; }
```

- [ ] **Step 2: Verify** `pnpm exec tsc --noEmit` → no errors.
- [ ] **Step 3: Commit** `git add -A && git commit -m "feat: content type schema"`

### Task 2.2: Company / founder / contact data

**Files:** Create `content/company.ts`

- [ ] **Step 1: Populate from the doc** — `ContactInfo` (all 3 phones, 3 emails, both offices, CIN/GST/DIN, `crm.ppsanatams.online`, `whatsapp.ppsanatams.cloud`), the credibility `Stat[]` (`25+ Years`, `9 Plants`, `BSE-Listed Founder`, `150,000 Contacts`, `18 States`), founder bio paragraph, career-journey timeline array, education/recognition, international partnerships, and the 18-state list. Use exact strings from the spec (§5, §9, §12).

- [ ] **Step 2: Verify** typecheck passes.
- [ ] **Step 3: Commit** `git add -A && git commit -m "feat: company/founder/contact content"`

### Task 2.3: PMC content

**Files:** Create `content/pmc.ts`

- [ ] **Step 1: Populate** — 4 `PlantType` groups (A1 Bitumen Products with the 5 named products as `points`; A2 Bio-Bitumen; A3 Plastic-to-Fuel; A4 RPO Tyre/Rubber), the 7 `ServicePhase` items, capacities `DataTableData` (5/10/15/20/25/30–50/75–100 MT rows with investment + best-for + the "indicative only" note), fees `DataTableData`, financing/loan `DataTableData` (CGTMSE/SBI/BoB/SIDBI/State), 5 `ClientType`, 4 `ProcessStage` (the 4-stage bio process), and impact bullets (§5).

- [ ] **Step 2: Verify** typecheck. **Step 3: Commit** `git commit -m "feat: PMC vertical content"`

### Task 2.4: Technology, Capital, Projects, Opportunity, FAQ, Nav

**Files:** Create `content/technology.ts`, `content/capital.ts`, `content/projects.ts`, `content/opportunity.ts`, `content/faq.ts`, `content/nav.ts`

- [ ] **Step 1: technology.ts** — 6 `Product` entries (AI Bitumen Sales Dashboard w/ scale line; PPS Bitumen CRM + url; Master Excel Maker AI; WhatsApp Bulk Messaging + url; DialSync; PACPL Market Report) with feature bullets from §6.
- [ ] **Step 2: capital.ts** — `FundraisingItem[]` (Equity: Seed/Series/Strategic; IPO: SME+MainBoard; Debt&Govt), valuation + financial-prep deliverable lists, loan table reference, and the SEBI disclaimer string (§7).
- [ ] **Step 3: projects.ts** — `CaseStudy[]` (Bahadurgarh PMB-40, Malkangiri, Odisha plastic-to-fuel, carbon-credit), bankable report library list, earlier engagements (§8).
- [ ] **Step 4: opportunity.ts** — market-opportunity stat bullets (§4).
- [ ] **Step 5: faq.ts** — the 8 `FaqItem` (§10).
- [ ] **Step 6: nav.ts** — `NavVertical[]` matching the sitemap (PMC has 4 children).
- [ ] **Step 7: Verify** typecheck. **Step 8: Commit** `git commit -m "feat: technology/capital/projects/opportunity/faq/nav content"`

### Task 2.5: Content integrity test

**Files:** Create `__tests__/content.test.ts`; add `vitest` config.

- [ ] **Step 1: Install** `pnpm add -D vitest` and add `"test": "vitest run"` to package.json scripts.
- [ ] **Step 2: Write tests** asserting structural integrity (not re-typing all copy):
```ts
import { describe, it, expect } from "vitest";
import { contact, stats, states } from "@/content/company";
import { plantTypes, capacities } from "@/content/pmc";
import { products } from "@/content/technology";
import { faqs } from "@/content/faq";

describe("content integrity", () => {
  it("has all 18 states", () => expect(states).toHaveLength(18));
  it("has 4 plant categories", () => expect(plantTypes).toHaveLength(4));
  it("bitumen group lists 5 products", () =>
    expect(plantTypes.find(p => p.id === "bitumen")?.points).toHaveLength(5));
  it("has 6 software products", () => expect(products).toHaveLength(6));
  it("has 8 FAQs", () => expect(faqs).toHaveLength(8));
  it("contact has CIN/GST/DIN", () => {
    expect(contact.cin).toMatch(/^U46632GJ2019PTC110676$/);
    expect(contact.gst).toBe("24AAHCV1611L2ZD");
  });
  it("capacity table has the indicative-only note", () =>
    expect(capacities.note).toMatch(/[Ii]ndicative only/));
});
```
- [ ] **Step 3: Run** `pnpm test` → all pass (fix exported names to match if needed).
- [ ] **Step 4: Commit** `git commit -m "test: content data integrity"`

---

## Phase 3 — Shell (Navbar + Footer)

### Task 3.1: Navbar with mega-menu

**Files:** Create `components/layout/Navbar.tsx`; modify `app/layout.tsx` to render it.

- [ ] **Step 1: Build** a sticky top nav: logo (via `asset("/yuga-logo.<ext>")` + plain `<img>` with width/height), the 3 verticals from `content/nav.ts` (PMC opens a dropdown with its 4 children), an "About"/"Projects"/"Contact" set, and two CTAs: **Get Free Consultation** (→ `/contact`) and **Login to CRM** (→ external `contact.crmUrl`). Mobile: hamburger → slide-over. Use `cn()`. Keyboard-accessible (focus states, `aria-expanded`).
- [ ] **Step 2: Verify** `pnpm dev` — nav renders, dropdown opens, mobile menu works, logo loads at `/`.
- [ ] **Step 3: Commit** `git commit -m "feat: navbar mega-menu + CTAs"`

### Task 3.2: Footer

**Files:** Create `components/layout/Footer.tsx`; render in `app/layout.tsx`.

- [ ] **Step 1: Build** footer with: brand line ("PPS Anantams Corporation Pvt Ltd · PMC brand: YUGA"), the 3 vertical link columns, contact column (phones/emails/offices), legal line (CIN/GST/DIN), software-access links, copyright. All from `content/company.ts`.
- [ ] **Step 2: Verify** renders on all routes. **Step 3: Commit** `git commit -m "feat: footer with legal + contact"`

---

## Phase 4 — Reusable Components

> Each is presentational, typed props, no data fetching. Verify via dev render + typecheck; commit each.

### Task 4.1: UI primitives
**Files:** Create `components/ui/SectionHeading.tsx`, `components/ui/Button.tsx`, `components/ui/SurfaceCard.tsx`.
- [ ] Build `SectionHeading` (eyebrow + title + optional intro, scale-contrast). `Button` (variants: primary amber, ghost, accent-per-vertical via prop). `SurfaceCard` (layered surface, border, hover lift via transform). Typecheck → commit `git commit -m "feat: UI primitives"`.

### Task 4.2: Home components
**Files:** Create `components/home/Hero.tsx`, `components/home/CredibilityBand.tsx`, `components/home/VerticalCard.tsx`.
- [ ] `Hero`: darkened looping `<video>` (`asset("/hero.mp4")` + `poster`, `playsInline muted loop`, reduced-motion → poster only), headline + sub + dual CTA. `CredibilityBand`: animated count-up of `stats` (Framer Motion `useInView`; respects reduced-motion → static). `VerticalCard`: title/desc/icon/accent + link, used 3× on Home. Typecheck → commit `git commit -m "feat: home hero/credibility/vertical-card"`.

### Task 4.3: Shared content components
**Files:** Create `ProductCard`, `ProcessTimeline`, `DataTable`, `CaseStudyCard`, `StatesMap`, `FAQAccordion`, `CTASection`, `LeadForm` under `components/shared/`.
- [ ] `DataTable`: renders `DataTableData` (caption, headers, rows, note) responsively (cards on mobile, table ≥md). `ProcessTimeline`: numbered `ProcessStage[]`/`ServicePhase[]` with scroll-reveal. `ProductCard`: `Product` (name/summary/features/scale/url CTA). `CaseStudyCard`: `CaseStudy`. `StatesMap`: 18-state list as a styled chip grid (no real SVG map needed — chips with accent). `FAQAccordion`: shadcn-style accordion over `FaqItem[]`. `CTASection`: reusable "Get Free Consultation" band. `LeadForm`: name/phone/email/interest(vertical)/message → submits to Web3Forms endpoint (env `NEXT_PUBLIC_FORM_ENDPOINT`) with `mailto:` fallback; client component; success/error states.
- [ ] Typecheck after each; commit grouped: `git commit -m "feat: shared content components"`.

---

## Phase 5 — Home & About

### Task 5.1: Home page
**Files:** Modify `app/page.tsx`.
- [ ] Compose: `Hero` → `CredibilityBand` → 3 `VerticalCard` (PMC/Technology/Capital) → market-opportunity teaser (2-3 stats from `opportunity`) → featured case study → FAQ (first 4) → `CTASection`. Set `metadata` (title/description). Verify renders + responsive. Commit `git commit -m "feat: home page"`.

### Task 5.2: About page
**Files:** Create `app/about/page.tsx`.
- [ ] Compose: founder bio + career-journey `ProcessTimeline`, key-facts stats, education/recognition, international partnerships, track-record + `StatesMap`, `CTASection`. Metadata set. Verify + commit `git commit -m "feat: about page"`.

---

## Phase 6 — Vertical A (YUGA PMC)

### Task 6.1: PMC hub
**Files:** Create `app/pmc/page.tsx`.
- [ ] Compose: PMC hero (YUGA brand prominent) → 4 plant-category cards linking to sub-pages → 7-phase `ProcessTimeline` → capacities `DataTable` → who-we-serve (5 `ClientType` cards) → fees `DataTable` → financing `DataTable` → impact section → FAQ → `CTASection`. Metadata. Verify + commit `git commit -m "feat: PMC hub page"`.

### Task 6.2: Four plant-type pages
**Files:** Create `app/pmc/bitumen-plants/page.tsx`, `app/pmc/bio-bitumen/page.tsx`, `app/pmc/plastic-to-fuel/page.tsx`, `app/pmc/tyre-to-oil/page.tsx`.
- [ ] **bitumen-plants:** intro + 5 product blocks (Emulsion/PMB/CRMB/Decanter/Blown) from `plantTypes` + capacities/fees tables + CTA.
- [ ] **bio-bitumen:** agro-waste narrative + 4-stage `ProcessTimeline` + CSIR-CRRI/KrishiBind callout + capacities + CTA.
- [ ] **plastic-to-fuel:** EPR/waste-to-energy narrative + process + CTA.
- [ ] **tyre-to-oil:** RPO (oil/carbon-black/steel) narrative + process + CTA.
- [ ] Each: unique SEO metadata (title/description). Verify all 4 render + responsive. Commit `git commit -m "feat: 4 PMC plant-type pages"`.

---

## Phase 7 — Vertical B (Technology)

### Task 7.1: Technology page
**Files:** Create `app/technology/page.tsx`.
- [ ] Compose: hero (eco-green accent) → intro ("software that runs our ops, offered to clients") → 6 `ProductCard` (grid; external URLs where present) → CTA. Metadata. Verify + commit `git commit -m "feat: technology page"`.

---

## Phase 8 — Vertical C (Capital Markets)

### Task 8.1: Capital page
**Files:** Create `app/capital/page.tsx`.
- [ ] Compose: hero (steel-blue accent) → fundraising stages (`FundraisingItem` groups) → loan/financing `DataTable` → valuation + financial-prep deliverables → market-research block → **SEBI disclaimer** (prominent, from `capital`) → CTA. Metadata. Verify + commit `git commit -m "feat: capital markets page"`.

---

## Phase 9 — Supporting Pages

### Task 9.1: Projects
**Files:** Create `app/projects/page.tsx`.
- [ ] `CaseStudyCard` grid + bankable-report-library list + earlier-engagements + "client identities confidential" note + CTA. Metadata. Commit `git commit -m "feat: projects page"`.

### Task 9.2: Opportunity
**Files:** Create `app/opportunity/page.tsx`.
- [ ] Big-stat layout of market-opportunity bullets (Rs 4,500 Cr saving, 130–216 plants, NHAI 2030, 25% subsidy) + CTA toward PMC. Metadata. Commit `git commit -m "feat: opportunity page"`.

### Task 9.3: Contact
**Files:** Create `app/contact/page.tsx`.
- [ ] `LeadForm` + all 3 offices/phones/emails + map/address block + CRM login link. Metadata. Commit `git commit -m "feat: contact page"`.

---

## Phase 10 — Assets

### Task 10.1: Optimize & place media
**Files:** Add to `public/`.
- [ ] **Step 1:** Convert `..\yuga\yuga omc logo.jpeg` → web logo (`yuga-logo.webp` or trimmed PNG) at correct dimensions; place in `public/`.
- [ ] **Step 2:** Compress `..\yuga\download.mp4` → `public/hero.mp4` (+ optional `hero.webm`); extract a first-frame `public/hero-poster.webp`. Keep video reasonably small.
- [ ] **Step 3:** Confirm `asset()` paths resolve in `pnpm dev` and after `pnpm build` (check `out/`).
- [ ] **Step 4: Commit** `git commit -m "chore: optimized logo + hero video assets"`

---

## Phase 11 — Deploy

### Task 11.1: GitHub Pages workflow
**Files:** Create `.github/workflows/deploy.yml`.
- [ ] **Step 1:** Write a workflow: on push to `master`, `pnpm install`, `pnpm build` with `NEXT_PUBLIC_BASE_PATH` set to the repo subpath (e.g. `/yuga-pmc-live`), add `.nojekyll` to `out/`, deploy `out/` via `actions/deploy-pages`.
- [ ] **Step 2:** Document required repo settings (Pages source = GitHub Actions) in `README.md`.
- [ ] **Step 3: Commit** `git commit -m "ci: GitHub Pages static deploy"`

---

## Phase 12 — QA & Polish

### Task 12.1: Build, typecheck, content test
- [ ] Run `pnpm exec tsc --noEmit` (no errors), `pnpm test` (content integrity passes), `pnpm build` (static export succeeds, all 13 routes in `out/`). Fix any failures. Commit fixes.

### Task 12.2: Responsive + a11y + perf pass
- [ ] Check 320/375/768/1024/1440/1920 on Home + each vertical hub — no overflow. Verify keyboard nav (nav dropdown, accordion, form), focus visibility, color contrast on dark surfaces, reduced-motion (hero falls back to poster, counters static). Spot-check LCP (hero poster loads fast). Fix issues. Commit `git commit -m "fix: responsive + a11y polish"`.

### Task 12.3: Final content accuracy review
- [ ] Cross-read every page against the master doc: brand (YUGA prominent, PACPL legal in footer), all tables (capacities/fees/loans), 6 products, 8 FAQs, contact details, SEBI disclaimer present. Fix drift. Commit `git commit -m "fix: final content accuracy pass"`.

---

## Self-Review Notes (author)

- **Spec coverage:** Home(5.1), About(5.2), PMC hub+4 plants(6.1/6.2), Technology(7.1), Capital incl. SEBI disclaimer(8.1), Projects(9.1), Opportunity(9.2), Contact(9.3), brand decisions(3.1/3.2 footer + content), visual direction(1.1), static export+basePath fix(0.2), assets salvage(10.1), deploy(11.1), testing(12.x). All spec sections mapped.
- **Open items from spec resolved:** contact form = Web3Forms + mailto fallback (Task 4.3); FAQ = section reuse, no separate route; typeface = display(Oswald/Archivo)+body(Inter) (Task 1.1); asset optimization = Phase 10.
- **Type consistency:** content exports referenced in tests (`stats`, `states`, `plantTypes`, `capacities`, `products`, `faqs`, `contact`) must match the names used in Phase 2 files and page imports — verified consistent across tasks.
- **TDD adaptation:** unit tests applied to content-data integrity + utils; presentational pages verified via build/typecheck/visual per the spec's testing priorities (visual regression > brittle markup assertions).

# YUGA / PACPL Website — Design Spec

**Date:** 2026-05-29
**Project:** `D:\rahul\company\yuga\project-3`
**Status:** Approved design — ready for implementation planning

---

## 1. Purpose & Goal

A single, unified marketing + lead-generation website for **PPS Anantams Corporation
Private Limited (PACPL)**, presenting its three business verticals under the
customer-facing **YUGA** identity.

- **Primary goal:** Lead generation for **Vertical A — Plant Project Management
  Consultancy (YUGA PMC)** (bitumen + bio-bitumen plant setup). Every page funnels
  toward "Get Free Consultation" / brochure / call.
- **Secondary goals:** showcase the 6 IT/software products (Vertical B) and the
  capital-markets/fundraising advisory (Vertical C); establish founder credibility.
- **Audience:** plant investors (₹1.5–16 Cr ticket), existing bitumen companies,
  agro-processors, and — for Vertical C — banks/investors.

## 2. Brand Decisions

- **Legal/parent entity:** PPS Anantams Corporation Pvt Ltd (PACPL). CIN
  `U46632GJ2019PTC110676`, GST `24AAHCV1611L2ZD`, DIN `06680837`.
- **Customer-facing brand:** **YUGA** leads visually as the site identity and is the
  explicit brand of the PMC vertical (tagline: *Vision · Strategy · Execution*).
- PACPL legal details live in the footer + About page; YUGA is the headline brand.
- **Founder:** Prince Pratap Shah — Founder & Managing Director.

## 3. Technical Approach

**Decision: Fresh Next.js 15 build with static export.** (Approach A.)

- **Framework:** Next.js 15, App Router, TypeScript `strict: true`.
- **Styling:** Tailwind CSS with `oklch` design tokens (CSS custom properties).
- **Animation:** Framer Motion (compositor-friendly props only: transform/opacity/clip-path).
- **UI primitives:** shadcn/ui where useful (Button, Accordion, Tabs, Dialog).
- **Content layer:** all vertical/product/fee/FAQ content lives in **typed TS data
  files** under `content/` — pages render from data, copy is editable without touching JSX.
- **Output:** `next.config.ts` → `output: 'export'` (fully static). No backend, no DB.
  - "Login to CRM" and software links are **external links** to existing apps
    (`crm.ppsanatams.online`, `whatsapp.ppsanatams.cloud`).
  - Contact form: static-friendly (e.g. Formspree/Web3Forms or `mailto:` fallback) —
    final mechanism chosen in the plan.
- **Hosting:** GitHub Pages static deploy (reuse project-1's proven pattern,
  `NEXT_PUBLIC_BASE_PATH` for subpath correctness — fixing the logo-404 bug noted in
  project-1's SITE_AUDIT.md by using basePath-aware asset references).
- **Salvaged assets:** logo `yuga omc logo.jpeg`, hero video `download.mp4` (both from
  the sibling `yuga/` folder) — to be optimized (logo → web format; video → compressed
  MP4/WebM + poster image).

## 4. Information Architecture (Sitemap)

```
/                     Home
/about                Company + Founder + track record + 18 states + awards

  VERTICAL A — YUGA PMC (lead-gen priority)
/pmc                  Hub: 4 plant categories, 7-phase A-to-Z, capacities &
                      investment, who-we-serve (5 types), fees, financing, impact
/pmc/bitumen-plants   Emulsion · PMB · CRMB · Decanter · Blown (5 product blocks)
/pmc/bio-bitumen      Agro-waste pyrolysis, 4-stage process, CSIR-CRRI/KrishiBind
/pmc/plastic-to-fuel  Waste plastic → fuel (EPR / waste-to-energy)
/pmc/tyre-to-oil      Waste tyre/rubber → RPO

  VERTICAL B — Technology & Software
/technology           6 products: AI Bitumen Sales Dashboard, PPS Bitumen CRM,
                      Master Excel Maker AI, WhatsApp Bulk Messaging, DialSync,
                      PACPL Market Report

  VERTICAL C — Capital Markets & Fundraising
/capital              Fundraising stages (Seed→Series→IPO), loans & subsidy table,
                      valuation, financial prep (DPR/CMA/PIM/data room),
                      market research + SEBI disclaimer

  SUPPORTING
/projects             Case studies (Bahadurgarh, Malkangiri, Odisha) + bankable report library
/opportunity          Why bio-bitumen now (Rs 4,500 Cr saving, 130–216 plants, NHAI 2030)
/contact              Lead form, 3 offices, all phones/emails, CRM login
```

FAQ (8 Q&A from the master doc) is reused as a section on Home + `/pmc`, optionally a
dedicated route if needed.

**Rationale for asymmetric depth:** PMC plant types get dedicated pages (SEO value +
enough standalone content). Technology and Capital stay as single rich pages (their
value is the portfolio, not per-product SEO). This follows the chosen PMC-lead-gen goal.

## 5. Content Source (authoritative)

All copy is drawn from `PACPL_FINAL_Website_Content_ALL_2026.docx` and
`PACPL_Company_Profile_and_Website_Content_2026.docx`. Key reusable facts:

- **Credibility band:** 25+ yrs · 9 plants commissioned · BSE-listed founder
  (Omnipotent Industries, IPO 2020) · 150,000-contact database · 18 states.
- **Capacities & investment table:** 5 MT/Day ₹1.5 Cr → 75/100 MT/Day custom.
- **Fee structure:** DPR ₹2–5 L, Plant Setup ₹8–25 L, Retainer ₹1–2 L/mo.
- **Loan/financing table:** CGTMSE, SBI MSME, BoB MSME, SIDBI, State Subsidy+Loan.
- **6 software products** with their feature bullets and live URLs.
- **Vertical C:** fundraising stages, valuation methods, financial-prep deliverables,
  SEBI compliance disclaimer (research/tools, not advisory, until RA/IA registered).
- **Case studies, market opportunity stats, FAQ, contact block** — all verbatim-sourced.

> The 8 software products from the original brief consolidate into the doc's 6 named
> products (no functionality dropped — see mapping in the design discussion).

## 6. Visual Direction — "Industrial Authority"

Dark, premium, engineering-grade (per anti-template design rules):

- **Palette (oklch tokens):** asphalt-black + charcoal surfaces; molten-amber/bitumen-gold
  primary accent; steel-blue secondary for the Capital/data vertical; eco-green hint for
  bio/tech. Each vertical carries a subtle accent shift so they read as divisions.
- **Typography:** condensed display face for headlines (industrial/editorial character) +
  clean grotesk for body; strong scale contrast. Max 2 families, `font-display: swap`.
- **Hero:** darkened `download.mp4` plant footage + animated credibility counter band.
- **Depth & motion:** layered surface cards, subtle grain on dark sections, scroll-reveal
  on the 4-stage process and data tables. Reduced-motion respected.
- **Credibility-first ordering:** proof (numbers, 18-state map, case studies) precedes CTA
  on every page, matched to the high-ticket buyer.

## 7. Component Inventory (high level)

- Shell: `Navbar` (mega-menu across 3 verticals), `Footer` (legal + contact + CRM login).
- Reusable: `Hero`, `CredibilityBand` (animated counters), `VerticalCard`, `ProductCard`,
  `ProcessTimeline` (4-stage), `DataTable` (capacities/fees/loans), `CaseStudyCard`,
  `StatesMap` (18 states), `FAQAccordion`, `CTASection`, `LeadForm`, `SectionHeading`.
- Pages render from `content/` typed data; components stay presentational.

## 8. Out of Scope (YAGNI)

- No backend, database, auth, or CMS.
- No live market data / trading feeds on-site (Vertical C links/describes; SEBI-safe).
- No e-commerce / payment.
- No in-site CRM — links to existing external apps only.

## 9. Testing & Quality

- Responsive: 320 / 375 / 768 / 1024 / 1440 / 1920 — no overflow.
- Accessibility: semantic HTML, keyboard nav, contrast, reduced-motion.
- Performance (CWV): LCP < 2.5s; hero video lazy/poster; images via next/image with
  explicit dimensions; JS budget conscious (static export).
- Visual regression on key breakpoints for Home + each vertical hub.
- Content accuracy: every figure/fee/stat traceable to the master doc.

## 10. Open Items for the Plan

- Final contact-form mechanism (Formspree / Web3Forms vs mailto).
- Exact display typeface pairing.
- Whether FAQ gets its own route.
- Image/video optimization pipeline + asset filenames.

# YUGA — PPS Anantams Website

Marketing + lead-generation website for **PPS Anantams Corporation Pvt Ltd (PACPL)**,
presenting three verticals under the **YUGA** brand:

- **A. YUGA PMC** — bitumen & bio-bitumen plant project-management consultancy (lead-gen priority)
- **B. Technology & Software** — 6 in-house AI products
- **C. Capital Markets & Fundraising** — seed→IPO advisory, loans, subsidy, valuation

Built as a fully static site (Next.js App Router, `output: 'export'`).

## Tech stack

- Next.js (App Router) + React, TypeScript (strict)
- Tailwind CSS v4 (design tokens via `@theme` in `app/globals.css`)
- Framer Motion (compositor-friendly motion, reduced-motion aware)
- Static export — no backend, no database

## Project layout

- `app/` — routes (Home, About, `/pmc` + 4 plant pages, `/technology`, `/capital`, `/projects`, `/opportunity`, `/contact`)
- `content/` — **typed source-of-truth copy** (one file per domain). Edit copy here, not in JSX.
- `components/` — `ui/` primitives, `layout/` shell, `home/`, `shared/`
- `lib/` — `cn()` and `asset()` (basePath-aware asset URLs)
- `public/` — `yuga-logo.webp`, `hero.mp4`, `hero-poster.webp`
- `__tests__/content.test.ts` — content integrity checks (Vitest)

## Commands

```bash
pnpm install
pnpm dev          # local dev server
pnpm build        # static export → out/
pnpm test         # content integrity tests
pnpm exec tsc --noEmit   # type check
```

## Editing content

All copy/figures live in `content/*.ts` (sourced verbatim from the PACPL master doc).
To change a fee, capacity, phone number, product, or FAQ, edit the relevant content
file — pages render from it. `pnpm test` guards against accidental structural drift.

## Deploying (GitHub Pages)

This folder is designed to become the **root of its own GitHub repo** (like the earlier
`yuga-pmc-live`). GitHub Actions only reads `.github/workflows/` at a repo root, so it
will not run while nested in the parent monorepo.

1. Push these files to a dedicated repo's default branch.
2. Repo **Settings → Pages → Source = "GitHub Actions"**.
3. If served from a subpath (`https://<user>.github.io/<repo>/`), set
   `NEXT_PUBLIC_BASE_PATH: "/<repo>"` in `.github/workflows/deploy.yml`.
   For a custom domain or user-root, leave it empty.

The `asset()` helper + `basePath` config ensure the logo/video resolve correctly under
a subpath (this fixes the logo-404 issue seen in the earlier project-1 deploy).

`out/` is a plain static bundle and can be hosted on any static host (Netlify, Vercel
static, S3, Cloudflare Pages) as well.

## Contact / business details

PPS Anantams Corporation Pvt Ltd · CIN U46632GJ2019PTC110676 · GST 24AAHCV1611L2ZD.
Founder: Prince Pratap Shah. See `content/company.ts` for the authoritative contact data.

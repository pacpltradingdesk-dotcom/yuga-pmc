import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { DataTable } from "@/components/shared/DataTable";
import {
  fundraising,
  valuation,
  financialPrep,
  marketResearch,
  sebiDisclaimer,
} from "@/content/capital";
import { financing } from "@/content/pmc";

export const metadata: Metadata = {
  title:
    "Capital Markets & Fundraising — Seed to IPO, Loans, Subsidy, Valuation | YUGA",
  description:
    "Full-spectrum fundraising advisory: equity seed rounds, Series A/B/C, SME IPO & main-board listing, bank term loans, government subsidies, business valuation, financial modelling, and capital markets research. Backed by first-hand BSE IPO experience (Omnipotent Industries, 2020).",
};

export default function CapitalPage(): React.ReactElement {
  return (
    <>
      {/* 1. Hero band */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Capital Markets & Fundraising"
            title="From first seed cheque to public listing"
            intro="Full-spectrum fundraising and finance advisory — backed by first-hand IPO experience (Omnipotent Industries, BSE 2020)."
            accent="blue"
            className="max-w-3xl"
            animate
          />
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" variant="primary">
                Get Free Consultation
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Fundraising stages */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Fundraising — every stage"
            intro="Whether you are raising your first angel cheque or preparing for a public listing, we cover the full capital journey."
            accent="blue"
            className="mb-12"
            animate
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fundraising.map((item, i) => (
              <Reveal key={item.category} delay={(i % 3) * 0.08}>
                <SurfaceCard className="p-6 flex flex-col gap-5">
                  <h3
                    className="font-display text-xl font-bold text-accent-2 leading-snug"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.category}
                  </h3>
                  <ul className="flex flex-col gap-4 flex-1">
                    {item.items.map((entry) => (
                      <li key={entry.name} className="flex flex-col gap-1">
                        <span className="text-sm font-semibold text-text">
                          {entry.name}
                        </span>
                        <span className="text-sm text-muted leading-relaxed">
                          {entry.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Debt & financing table */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Loan & financing options"
            intro="We prepare bankable DPRs and CMA data to maximise loan approval across multiple schemes."
            accent="blue"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <DataTable data={financing} />
          </Reveal>
        </div>
      </section>

      {/* 4. Valuation & financial preparation */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Business valuation & financial preparation"
            intro="Investor-grade and bank-ready documentation built from first principles."
            accent="blue"
            className="mb-12"
            animate
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Valuation */}
            <Reveal delay={0}>
              <SurfaceCard className="p-6 flex flex-col gap-4">
                <h3
                  className="text-sm font-bold uppercase tracking-widest text-accent-2"
                >
                  Valuation
                </h3>
                <ul className="flex flex-col gap-3">
                  {valuation.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-text">
                      <span
                        className="mt-0.5 shrink-0 text-accent-2 select-none"
                        aria-hidden="true"
                      >
                        ▹
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SurfaceCard>
            </Reveal>

            {/* Financial prep */}
            <Reveal delay={0.1}>
              <SurfaceCard className="p-6 flex flex-col gap-4">
                <h3
                  className="text-sm font-bold uppercase tracking-widest text-accent-2"
                >
                  Investor & bank-ready documents
                </h3>
                <ul className="flex flex-col gap-3">
                  {financialPrep.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-text">
                      <span
                        className="mt-0.5 shrink-0 text-accent-2 select-none"
                        aria-hidden="true"
                      >
                        ▹
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SurfaceCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Market research */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Capital markets — trading research & reports"
            intro="Daily automated intelligence for equity and derivatives traders."
            accent="blue"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <SurfaceCard className="p-6 max-w-2xl">
              <ul className="flex flex-col gap-3">
                {marketResearch.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text">
                    <span
                      className="mt-0.5 shrink-0 text-accent-2 select-none"
                      aria-hidden="true"
                    >
                      ▹
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SurfaceCard>
          </Reveal>
        </div>
      </section>

      {/* 6. SEBI disclaimer — mandatory, prominent */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SurfaceCard className="border-l-4 border-l-accent-2 p-6 max-w-3xl flex flex-col gap-3">
              <p className="text-xs font-bold uppercase tracking-widest text-accent-2">
                Compliance
              </p>
              <p className="text-sm leading-relaxed text-muted">
                {sebiDisclaimer}
              </p>
            </SurfaceCard>
          </Reveal>
        </div>
      </section>

      {/* 7. CTA */}
      <CTASection
        accent="blue"
        title="Raising capital or planning an IPO?"
        subtitle="Talk to a team that has done it."
        primaryLabel="Get Free Consultation"
        primaryHref="/contact"
      />
    </>
  );
}

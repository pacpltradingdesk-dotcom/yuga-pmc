import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { DataTable } from "@/components/shared/DataTable";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { VerticalCard } from "@/components/home/VerticalCard";
import {
  plantTypes,
  servicePhases,
  capacities,
  clientTypes,
  fees,
  financing,
  impact,
} from "@/content/pmc";
import { faqs } from "@/content/faq";

export const metadata: Metadata = {
  title: "YUGA PMC — Bitumen & Bio-Bitumen Plant Setup Consultancy",
  description:
    "End-to-end plant PMC for bitumen, bio-bitumen, plastic-to-fuel and tyre-to-oil plants — from DPR and design through licences, machinery procurement, commissioning and market support. India's specialist bitumen plant consultancy.",
};

const PLANT_HREFS: Record<string, string> = {
  bitumen: "/pmc/bitumen-plants",
  "bio-bitumen": "/pmc/bio-bitumen",
  "plastic-to-fuel": "/pmc/plastic-to-fuel",
  "tyre-to-oil": "/pmc/tyre-to-oil",
};

export default function PMCPage(): React.ReactElement {
  return (
    <>
      {/* 1. Hero band */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="YUGA PMC · Vision · Strategy · Execution"
            title="End-to-end bitumen & bio-bitumen plant consultancy"
            intro="From concept to commercial production — YUGA PMC guides investors and operators across four plant categories: conventional bitumen products, pyrolysis-based bio-bitumen, plastic-to-fuel, and tyre-to-oil. Every phase covered: feasibility, design, licences, machinery, commissioning, and market linkages."
            accent="amber"
            className="max-w-3xl"
            animate
          />
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" variant="primary">
                Get Free Consultation
              </Button>
              <Button href="#capacities" variant="ghost">
                View capacities &amp; fees
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Four plant categories */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Four plant categories"
            intro="Choose the plant type that matches your feedstock, investment range, and market."
            accent="amber"
            className="mb-12"
            animate
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {plantTypes.map((pt, i) => (
              <Reveal key={pt.id} delay={i * 0.08}>
                <VerticalCard
                  title={pt.name}
                  description={pt.tagline + " — " + pt.description}
                  href={PLANT_HREFS[pt.id] ?? "/pmc"}
                  accent="amber"
                  index={i + 1}
                  cta="Explore"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. A-to-Z services */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Our A-to-Z services (7 phases)"
            intro="Comprehensive support from the first feasibility call to six months of post-commissioning sales hand-holding."
            accent="amber"
            className="mb-12"
            animate
          />
          <Reveal delay={0.1}>
            <div className="max-w-2xl">
              <ProcessTimeline steps={servicePhases} accent="amber" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Capacities & investment */}
      <section id="capacities" className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Capacities &amp; investment"
            intro="Indicative plant sizes and approximate project costs. Exact figures depend on location, land, biomass availability, and process stages."
            accent="amber"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <DataTable data={capacities} />
          </Reveal>
        </div>
      </section>

      {/* 5. Who we serve */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Who we serve"
            intro="YUGA PMC is designed for investors and operators at every stage — from first-time entrepreneurs to established industry players looking to diversify."
            accent="amber"
            className="mb-12"
            animate
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clientTypes.map((ct, i) => (
              <Reveal key={ct.type} delay={(i % 3) * 0.08}>
                <SurfaceCard className="p-6 flex flex-col gap-4">
                  <h3
                    className="font-display text-lg font-bold text-text leading-snug"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {ct.type}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted">
                    {ct.detail}
                  </p>
                  <span className="inline-block self-start rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
                    {ct.investment}
                  </span>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Consulting fees */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Consulting fees"
            intro="Transparent, capacity-linked fees. No hidden charges."
            accent="amber"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <DataTable data={fees} />
          </Reveal>
        </div>
      </section>

      {/* 7. Loan & financing options */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Loan &amp; financing options"
            intro="We prepare bankable DPRs and CMA data to maximise loan approval across multiple schemes."
            accent="amber"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <DataTable data={financing} />
          </Reveal>
        </div>
      </section>

      {/* 8. Environmental & social impact */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Environmental &amp; social impact"
            intro="Every plant set up under YUGA PMC contributes measurable environmental and economic benefits."
            accent="amber"
            className="mb-12"
            animate
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {impact.map((item, i) => (
              <Reveal key={item} delay={(i % 2) * 0.08}>
                <SurfaceCard className="p-5 flex items-start gap-3">
                  <span
                    className="mt-0.5 shrink-0 text-accent font-bold select-none"
                    aria-hidden="true"
                  >
                    ✦
                  </span>
                  <p className="text-sm leading-relaxed text-muted">{item}</p>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Frequently asked questions"
            accent="amber"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <div className="max-w-3xl">
              <FAQAccordion items={faqs} defaultOpen={0} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. CTA */}
      <CTASection accent="amber" />
    </>
  );
}

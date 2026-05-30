import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CredibilityBand } from "@/components/home/CredibilityBand";
import { VerticalCard } from "@/components/home/VerticalCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Button } from "@/components/ui/Button";
import { CaseStudyCard } from "@/components/shared/CaseStudyCard";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { CTASection } from "@/components/shared/CTASection";
import { stats } from "@/content/company";
import { opportunity } from "@/content/opportunity";
import { caseStudies } from "@/content/projects";
import { faqs } from "@/content/faq";

export const metadata: Metadata = {
  title: "YUGA — India's #1 Bio-Bitumen Plant PMC | PPS Anantams",
  description:
    "From land selection to commercial production — YUGA (PPS Anantams Corporation) is India's leading PMC for bio-bitumen, bitumen, CRMB, PMB and emulsion plants. 25 years, 9 plants commissioned, BSE-listed founder.",
};

// Opportunity stats surfaced as hero callouts — pick the 3 most punchy
const OPPORTUNITY_CALLOUTS: { stat: string; detail: string }[] = [
  { stat: "Rs 4,500 Cr+", detail: "annual saving potential for India" },
  { stat: "130–216 plants", detail: "needed in the next 5–7 years" },
  { stat: "15% by 2030", detail: "NHAI bio-bitumen mandate on all NHs" },
];

export default function HomePage(): React.ReactElement {
  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Credibility band — already has its own in-view counter animation */}
      <Reveal>
        <CredibilityBand stats={stats} />
      </Reveal>

      {/* 3. Three Verticals */}
      <section
        aria-labelledby="verticals-heading"
        className="py-[var(--space-section)]"
      >
        <div className="mx-auto max-w-6xl px-6">
          {/* Animated heading: title wipes in word-by-word, eyebrow + gradient */}
          <SectionHeading
            eyebrow="What we do"
            title="One company. Three verticals."
            align="center"
            gradient
            animate
            className="mb-14"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Stagger the three cards with incremental delays */}
            <Reveal delay={0.05}>
              <VerticalCard
                index={1}
                accent="amber"
                href="/pmc"
                title="Plant PMC / EPC — YUGA"
                description="End-to-end project management for bio-bitumen, bitumen, CRMB, PMB, emulsion, plastic-pyrolysis and tyre-pyrolysis plants — from DPR and licensing through engineering, procurement, installation and 12-month hand-holding post-commissioning."
                cta="Explore PMC"
              />
            </Reveal>
            <Reveal delay={0.15}>
              <VerticalCard
                index={2}
                accent="green"
                href="/technology"
                title="Technology & Software"
                description="Six AI-powered SaaS products for the bitumen industry — from real-time plant operations dashboards and automated compliance reporting to CRM, buyer-matching and market-intelligence tools built specifically for India's road construction sector."
                cta="See products"
              />
            </Reveal>
            <Reveal delay={0.25}>
              <VerticalCard
                index={3}
                accent="blue"
                href="/capital"
                title="Capital Markets & Fundraising"
                description="Seed to IPO advisory, MSME loan structuring, CGTMSE/MNRE subsidy facilitation, project valuation, and DPR-to-bank-sanction support — from a founder who personally led a BSE listing and knows what lenders and investors need."
                cta="Explore capital"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Market-opportunity teaser */}
      <section
        aria-labelledby="opportunity-heading"
        className="py-[var(--space-section)] bg-surface-2"
      >
        <div className="mx-auto max-w-6xl px-6">
          {/* Animated heading: title + eyebrow + intro stagger in */}
          <SectionHeading
            eyebrow="The opportunity"
            title="Why bio-bitumen, why now"
            intro={opportunity[0]}
            animate
            className="mb-12"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-10">
            {OPPORTUNITY_CALLOUTS.map(({ stat, detail }, i) => (
              <Reveal key={stat} delay={i * 0.1}>
                <SurfaceCard className="p-8 flex flex-col gap-3">
                  <p
                    className="font-display text-4xl font-bold text-accent leading-none lg:text-5xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {stat}
                  </p>
                  <p className="text-sm text-muted leading-relaxed">{detail}</p>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <Button href="/opportunity" variant="ghost">
              See the full opportunity
            </Button>
          </Reveal>
        </div>
      </section>

      {/* 5. Featured case studies */}
      <section
        aria-labelledby="projects-heading"
        className="py-[var(--space-section)]"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Live on the ground"
            intro="Real plants, real clients, real commissioning — not desk consulting."
            animate
            className="mb-12"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mb-10">
            {caseStudies.slice(0, 2).map((study, i) => (
              <Reveal key={study.id} delay={i * 0.12}>
                <CaseStudyCard study={study} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.24}>
            <Button href="/projects" variant="ghost">
              All projects
            </Button>
          </Reveal>
        </div>
      </section>

      {/* 6. FAQ teaser */}
      <section
        aria-labelledby="faq-heading"
        className="py-[var(--space-section)] bg-surface-2"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Common questions"
            animate
            className="mb-10"
          />
          <Reveal delay={0.1}>
            <FAQAccordion items={faqs.slice(0, 4)} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      {/* 7. CTA — already has magnetic motion, leave untouched */}
      <CTASection />
    </>
  );
}

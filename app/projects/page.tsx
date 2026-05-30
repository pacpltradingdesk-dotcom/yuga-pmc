import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { CaseStudyCard } from "@/components/shared/CaseStudyCard";
import { caseStudies, reportLibrary, earlierEngagements } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects & Case Studies — YUGA PMC Track Record",
  description:
    "Live bio-bitumen plant engagements, a bankable project report library, and 25+ years of bitumen plant commissioning track record. Client identities are kept confidential.",
};

export default function ProjectsPage(): React.ReactElement {
  return (
    <>
      {/* 1. Hero band */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Projects & case studies"
            title="Live on the ground"
            intro="A snapshot of live engagements, a ready library of bankable project reports, and a 25-year commissioning track record. Client identities are kept confidential."
            accent="amber"
            className="max-w-3xl"
            animate
          />
        </div>
      </section>

      {/* 2. Case studies grid */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Live engagements"
            accent="amber"
            className="mb-10"
            animate
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {caseStudies.map((study, i) => (
              <Reveal key={study.id} delay={i * 0.1}>
                <CaseStudyCard study={study} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Bankable report library */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Bankable report library"
            intro="Ready-to-submit feasibility and detailed project reports across plant types and capacities."
            accent="amber"
            className="mb-10"
            animate
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {reportLibrary.map((item, i) => (
              <Reveal key={item} delay={(i % 2) * 0.08}>
                <SurfaceCard className="p-5 flex items-start gap-3">
                  <span
                    className="mt-0.5 shrink-0 text-accent font-bold select-none"
                    aria-hidden="true"
                  >
                    ✦
                  </span>
                  <p className="text-sm leading-relaxed text-text">{item}</p>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Earlier engagements */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Earlier consulting engagements"
            intro="A 25-year commissioning track record spanning conventional bitumen plants across India."
            accent="amber"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <ul className="flex flex-col gap-4 max-w-3xl">
              {earlierEngagements.map((item) => (
                <li key={item}>
                  <SurfaceCard className="p-5 flex items-start gap-3">
                    <span
                      className="mt-0.5 shrink-0 text-accent-2 font-bold select-none"
                      aria-hidden="true"
                    >
                      ▹
                    </span>
                    <p className="text-sm leading-relaxed text-muted">{item}</p>
                  </SurfaceCard>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Confidentiality note */}
          <p className="mt-8 text-xs text-muted/60 max-w-2xl leading-relaxed">
            Client identities are kept confidential across all engagements listed above. Project details are shared on request under NDA.
          </p>
        </div>
      </section>

      {/* 5. CTA */}
      <CTASection accent="amber" />
    </>
  );
}

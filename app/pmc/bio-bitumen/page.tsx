import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { DataTable } from "@/components/shared/DataTable";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { plantTypes, process, capacities } from "@/content/pmc";

const bioBitumen = plantTypes.find((p) => p.id === "bio-bitumen")!;

export const metadata: Metadata = {
  title: "Bio-Bitumen Plant Setup Consultant India — YUGA PMC",
  description:
    "CSIR-CRRI (KrishiBind) compliant bio-bitumen plant setup consultancy in India. Agro-waste pyrolysis to bio-oil blended with VG-30 — NHAI/MoRTH approved. Feasibility, DPR, licences, machinery, and market support by YUGA PMC.",
};

export default function BioBitumenPage(): React.ReactElement {
  return (
    <>
      {/* Hero */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow={bioBitumen.tagline}
            title={bioBitumen.name}
            intro={bioBitumen.description}
            accent="amber"
            className="max-w-3xl"
            animate
          />
        </div>
      </section>

      {/* How it works — 4-stage process */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="How it works — 4-stage bio-bitumen process"
            intro="From agro-waste collection through pyrolysis, refining, and certification to market."
            accent="amber"
            className="mb-12"
            animate
          />
          <Reveal delay={0.1}>
            <div className="max-w-2xl">
              <ProcessTimeline steps={process} accent="amber" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CSIR-CRRI / KrishiBind callout */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Technology &amp; compliance"
            accent="amber"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <SurfaceCard className="p-8 max-w-3xl">
              <h3
                className="font-display text-xl font-bold text-text mb-4 leading-snug"
                style={{ fontFamily: "var(--font-display)" }}
              >
                CSIR-CRRI (KrishiBind) specification
              </h3>
              <p className="text-sm leading-relaxed text-muted mb-6">
                Agro-waste (rice straw, groundnut shells, cotton stalk, bagasse)
                is converted via pyrolysis at 450–550°C to produce bio-oil at a
                20–25% yield. The bio-oil is then blended at 15–30% with
                conventional VG-30 bitumen to the CSIR-CRRI KrishiBind
                specification. The resulting product is NHAI/MoRTH compliant and
                has demonstrated equal or better road performance in CSIR-CRRI
                field trials on NH-44.
              </p>
              <ul className="flex flex-col gap-3">
                {bioBitumen.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                    <span className="mt-0.5 shrink-0 text-accent font-bold select-none" aria-hidden="true">
                      ✦
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </SurfaceCard>
          </Reveal>
        </div>
      </section>

      {/* Capacities */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Capacities &amp; investment"
            accent="amber"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <DataTable data={capacities} />
          </Reveal>
        </div>
      </section>

      <CTASection accent="amber" />
    </>
  );
}

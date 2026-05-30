import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { DataTable } from "@/components/shared/DataTable";
import { plantTypes, capacities } from "@/content/pmc";

const tyreToOil = plantTypes.find((p) => p.id === "tyre-to-oil")!;

export const metadata: Metadata = {
  title: "Tyre-to-Oil (RPO) Plant Setup Consultant India — YUGA PMC",
  description:
    "Pyrolysis-based waste tyre and rubber-to-oil plant setup consultancy in India. End-of-life tyres converted to Recovered Pyrolysis Oil (RPO), carbon black and steel wire. Feasibility, DPR, licences, and market support by YUGA PMC.",
};

export default function TyreToOilPage(): React.ReactElement {
  return (
    <>
      {/* Hero */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow={tyreToOil.tagline}
            title={tyreToOil.name}
            intro={tyreToOil.description}
            accent="amber"
            className="max-w-3xl"
            animate
          />
        </div>
      </section>

      {/* Narrative */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="End-of-life tyres — multiple revenue streams"
            intro="India produces millions of end-of-life tyres each year with limited disposal options. Pyrolysis converts this feedstock into Recovered Pyrolysis Oil (RPO), carbon black, and steel wire — each a saleable product."
            accent="amber"
            className="mb-12"
            animate
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tyreToOil.points.map((pt, i) => (
              <Reveal key={pt} delay={(i % 3) * 0.08}>
                <SurfaceCard className="p-5 flex items-start gap-3">
                  <span
                    className="mt-0.5 shrink-0 text-accent font-bold select-none"
                    aria-hidden="true"
                  >
                    ✦
                  </span>
                  <p className="text-sm leading-relaxed text-muted">{pt}</p>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capacities */}
      <section className="py-[var(--space-section)] bg-surface-2">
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

import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { DataTable } from "@/components/shared/DataTable";
import { plantTypes, capacities, fees } from "@/content/pmc";

const bitumen = plantTypes.find((p) => p.id === "bitumen")!;

export const metadata: Metadata = {
  title: "Bitumen Product Plant Setup Consultant India — YUGA PMC",
  description:
    "End-to-end plant setup consulting for Bitumen Emulsion, PMB, CRMB, Bitumen Decanter and Blown Bitumen plants in India. Feasibility, DPR, licences, machinery and market support by YUGA PMC.",
};

interface ProductDef {
  name: string;
  description: string;
}

const PRODUCT_DEFS: ProductDef[] = [
  {
    name: "Bitumen Emulsion",
    description:
      "Bitumen dispersed in water with an emulsifier; used for cold-mix applications, tack and prime coats, and surface dressing. Does not require heating at the point of use.",
  },
  {
    name: "PMB — Polymer Modified Bitumen",
    description:
      "Bitumen modified with polymers (typically SBS) for higher rutting resistance and improved performance at elevated temperatures; specified on heavy-traffic and expressway projects.",
  },
  {
    name: "CRMB — Crumb Rubber Modified Bitumen",
    description:
      "Bitumen modified with crumb rubber derived from recycled tyres; delivers improved elasticity, reduced temperature susceptibility, and greater durability on high-stress road sections.",
  },
  {
    name: "Bitumen Decanter",
    description:
      "A plant or process unit used to separate and recover bitumen from drums or contaminated stock, reducing material waste and improving yield from incoming feedstock.",
  },
  {
    name: "Blown / Oxidised Bitumen",
    description:
      "Air-blown bitumen with a raised softening point produced by passing air through hot bitumen; primarily used for roofing felts, waterproofing membranes, and industrial coatings.",
  },
];

export default function BitumenPlantsPage(): React.ReactElement {
  return (
    <>
      {/* Hero */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow={bitumen.tagline}
            title={bitumen.name}
            intro={bitumen.description}
            accent="amber"
            className="max-w-3xl"
            animate
          />
        </div>
      </section>

      {/* 5 product plants */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="5 product plants — full range coverage"
            intro="Each product line can be set up independently or as an integrated multi-product plant. YUGA PMC provides end-to-end consultancy for all five."
            accent="amber"
            className="mb-12"
            animate
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_DEFS.map((prod, i) => (
              <Reveal key={prod.name} delay={(i % 3) * 0.08}>
                <SurfaceCard className="p-6 flex flex-col gap-3">
                  <h3
                    className="font-display text-lg font-bold text-text leading-snug"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {prod.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {prod.description}
                  </p>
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

      {/* Fees */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Consulting fees"
            accent="amber"
            className="mb-10"
            animate
          />
          <Reveal delay={0.1}>
            <DataTable data={fees} />
          </Reveal>
        </div>
      </section>

      <CTASection accent="amber" />
    </>
  );
}

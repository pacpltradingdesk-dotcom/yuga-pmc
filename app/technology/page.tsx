import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { ProductCard } from "@/components/shared/ProductCard";
import { products } from "@/content/technology";

export const metadata: Metadata = {
  title:
    "Technology & Software — AI Tools for Bitumen Sales & Market Intelligence | YUGA",
  description:
    "Six AI-powered tools built in-house for bitumen operations: PPS Anantam sales dashboard, CRM, WhatsApp bulk messaging, Master Excel Maker, DialSync call analytics, and PACPL Market Report. Offered to clients to grow sales and market intelligence.",
};

const dashboard = products.find((p) => p.id === "dashboard");

export default function TechnologyPage(): React.ReactElement {
  return (
    <>
      {/* 1. Hero band */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Technology & Software"
            title="AI software that runs the business — and grows yours"
            intro="In-house AI software that runs our own bitumen operations, offered to clients to increase market intelligence and grow sales & marketing."
            accent="green"
            className="max-w-3xl"
            animate
          />
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" variant="primary">
                Get Free Consultation
              </Button>
              <Button href="/contact" variant="ghost">
                Talk to us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Products grid */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="The full software suite"
            intro="Six tools covering every function — from pricing and CRM to bulk outreach, call analytics, and daily market reports."
            accent="green"
            className="mb-12"
            animate
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {products.map((product, i) => (
              <Reveal key={product.id} delay={(i % 2) * 0.1}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. "Built for bitumen, proven at scale" strip */}
      {dashboard?.scale && (
        <section className="py-[var(--space-section)] bg-surface-2">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              title="Built for bitumen, proven at scale"
              intro="The flagship PPS Anantam dashboard is not a prototype — it runs live operations and is battle-tested across the full trading cycle."
              accent="green"
              className="mb-10"
              animate
            />
            <Reveal delay={0.1}>
              <SurfaceCard className="p-6 flex flex-col gap-3 max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-3">
                  PPS Anantam — by the numbers
                </p>
                <p className="font-mono text-sm text-text leading-relaxed">
                  {dashboard.scale}
                </p>
              </SurfaceCard>
            </Reveal>
          </div>
        </section>
      )}

      {/* 4. CTA */}
      <CTASection
        accent="green"
        title="Want these tools for your business?"
        subtitle="Get a walkthrough of the YUGA software suite."
        primaryLabel="Get Free Consultation"
        primaryHref="/contact"
      />
    </>
  );
}

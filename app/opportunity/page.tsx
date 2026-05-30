import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import { opportunity } from "@/content/opportunity";

export const metadata: Metadata = {
  title: "The Bio-Bitumen Opportunity in India — Market Size, Subsidy, NHAI Mandate | YUGA",
  description:
    "India is the world's first country to commercially produce bio-bitumen. Rs 4,500 Cr+ annual saving potential, 49% import substitution, NHAI 15% mandate by 2030, and 25% capital subsidy. The window is open now.",
};

/**
 * Extract a leading figure token from a bullet string, e.g. "Rs 4,500 Cr+" or "49%".
 * Returns { figure, rest } where figure may be null if no leading stat is found.
 */
function parseBullet(bullet: string): { figure: string | null; rest: string } {
  // Patterns: leading "Rs X Cr+" / "X%" / "X–Y" / plain number
  const match = bullet.match(
    /^((?:Rs\s)?[\d,]+(?:–[\d,]+)?(?:\s?(?:Cr\+?|MT|%|years?|new))?)\s+(.+)$/i,
  );
  if (match && match[1] && match[2]) {
    return { figure: match[1].trim(), rest: match[2].trim() };
  }
  return { figure: null, rest: bullet };
}

// Map each bullet index to a grid span class for a bento layout
const SPANS: string[] = [
  "sm:col-span-2", // 0 — "India became the FIRST…" — wide
  "sm:col-span-1", // 1
  "sm:col-span-1", // 2 — "Rs 4,500 Cr+"
  "sm:col-span-2", // 3 — "49%…" — wide
  "sm:col-span-1", // 4 — "130–216 plants"
  "sm:col-span-1", // 5 — "15% mandate"
  "sm:col-span-2", // 6 — "25% subsidy" — wide
];

export default function OpportunityPage(): React.ReactElement {
  return (
    <>
      {/* 1. Hero band */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="The opportunity"
            title="Why bio-bitumen, why now"
            accent="green"
            className="max-w-3xl"
            animate
          />
        </div>
      </section>

      {/* 2. Bento stat grid */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {opportunity.map((bullet, i) => {
              const { figure, rest } = parseBullet(bullet);
              const spanClass = SPANS[i] ?? "";
              return (
                <Reveal key={i} delay={(i % 3) * 0.08}>
                  <SurfaceCard
                    hover
                    className={`p-6 flex flex-col gap-3 ${spanClass}`}
                  >
                    {figure ? (
                      <>
                        <p
                          className="font-display font-bold leading-none text-accent-3"
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "clamp(2rem, 5vw, 3rem)",
                          }}
                        >
                          {figure}
                        </p>
                        <p className="text-sm leading-relaxed text-muted">{rest}</p>
                      </>
                    ) : (
                      <p className="text-base leading-relaxed text-text font-medium">
                        {bullet}
                      </p>
                    )}
                  </SurfaceCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Closing CTA band */}
      <CTASection
        accent="green"
        title="Ready to capture this opportunity?"
        subtitle="YUGA sets up your bio-bitumen plant end-to-end."
        primaryLabel="Explore PMC services"
        primaryHref="/pmc"
        secondaryLabel="Get Free Consultation"
        secondaryHref="/contact"
      />
    </>
  );
}

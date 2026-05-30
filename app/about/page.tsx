import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { StatesMap } from "@/components/shared/StatesMap";
import { CTASection } from "@/components/shared/CTASection";
import {
  founderBio,
  keyFacts,
  careerJourney,
  education,
  recognition,
  partnerships,
  states,
  firsts,
} from "@/content/company";

export const metadata: Metadata = {
  title: "About — PPS Anantams (YUGA) | Founder Prince Pratap Shah",
  description:
    "PPS Anantams Corporation Pvt Ltd — the company behind the YUGA brand. Founded by Prince Pratap Shah, a 25-year bitumen veteran who commissioned 9 plants and led India's Omnipotent Industries BSE IPO in 2020.",
};

export default function AboutPage(): React.ReactElement {
  return (
    <>
      {/* 1. Page hero band */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="About"
            title="PPS Anantams — the team behind YUGA"
            intro="YUGA is the PMC and advisory brand of PPS Anantams Corporation Private Limited — India's specialist for bio-bitumen and bitumen plant setup, technology, and capital-markets advisory."
            className="max-w-3xl"
            animate
          />
        </div>
      </section>

      {/* 2. Founder section */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            {/* Bio */}
            <Reveal>
              <div className="flex flex-col gap-6">
                <h2
                  className="font-display text-2xl font-bold text-text leading-tight lg:text-3xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Prince Pratap Shah
                  <span className="block text-lg font-semibold text-accent mt-1">
                    Founder &amp; Managing Director
                  </span>
                </h2>
                <p className="text-base leading-relaxed text-muted">{founderBio}</p>
              </div>
            </Reveal>

            {/* Key facts */}
            <Reveal delay={0.12}>
              <SurfaceCard className="p-6">
                <ul className="flex flex-col divide-y divide-border">
                  {keyFacts.map((fact) => (
                    <li
                      key={fact}
                      className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <span
                        className="mt-0.5 shrink-0 text-accent select-none"
                        aria-hidden="true"
                      >
                        ✦
                      </span>
                      <span className="text-sm text-muted leading-relaxed">
                        {fact}
                      </span>
                    </li>
                  ))}
                </ul>
              </SurfaceCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Career journey */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="9 plants. 25 years."
            intro="A field career built plant by plant — from production manager to IPO founder."
            className="mb-12"
            animate
          />
          <Reveal delay={0.1}>
            <div className="max-w-2xl">
              <ProcessTimeline steps={careerJourney} accent="amber" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Education & recognition + International partnerships */}
      <section className="py-[var(--space-section)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Education & recognition */}
            <Reveal delay={0}>
              <SurfaceCard className="p-6 flex flex-col gap-6">
                <h3
                  className="font-display text-xl font-bold text-text"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Education &amp; Recognition
                </h3>
                <div className="flex flex-col gap-2">
                  {education.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <span className="text-accent shrink-0" aria-hidden="true">
                        ▸
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-muted leading-relaxed">{recognition}</p>
                </div>
              </SurfaceCard>
            </Reveal>

            {/* International partnerships */}
            <Reveal delay={0.12}>
              <SurfaceCard className="p-6 flex flex-col gap-6">
                <h3
                  className="font-display text-xl font-bold text-text"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  International Partnerships
                </h3>
                <ul className="flex flex-col gap-4">
                  {partnerships.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-sm text-muted leading-relaxed"
                    >
                      <span className="mt-0.5 shrink-0 text-accent-2" aria-hidden="true">
                        ▹
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </SurfaceCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Track record */}
      <section className="py-[var(--space-section)] bg-surface-2">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Track record"
            intro="Industry firsts that define the YUGA edge."
            className="mb-12"
            animate
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-14">
            {firsts.map((first, i) => (
              <Reveal key={first} delay={(i % 3) * 0.08}>
                <SurfaceCard className="p-5 flex items-start gap-3">
                  <span
                    className="mt-0.5 shrink-0 text-accent font-bold select-none"
                    aria-hidden="true"
                  >
                    #
                  </span>
                  <p className="text-sm text-muted leading-relaxed">{first}</p>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <StatesMap states={states} />
          </Reveal>
        </div>
      </section>

      {/* 6. CTA */}
      <CTASection />
    </>
  );
}

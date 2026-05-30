import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { CaseStudy } from "@/content/types";

interface CaseStudyCardProps {
  study: CaseStudy;
}

export function CaseStudyCard({ study }: CaseStudyCardProps): React.ReactElement {
  return (
    <SpotlightCard accent="amber" className="rounded-[var(--radius-card)]">
    <SurfaceCard
      hover
      className="flex flex-col gap-4 p-6 border-l-2 border-l-accent"
    >
      {/* Location tag */}
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        {study.location}
      </p>

      {/* Title */}
      <h3
        className="font-display text-lg font-bold text-text leading-snug"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {study.title}
      </h3>

      {/* Bullet list */}
      <ul className="flex flex-col gap-2">
        {study.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2 text-sm text-muted">
            <span className="mt-0.5 text-accent-2 shrink-0 select-none" aria-hidden="true">
              ▹
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </SurfaceCard>
    </SpotlightCard>
  );
}

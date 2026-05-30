import Link from "next/link";
import { cn } from "@/lib/utils";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type Accent = "amber" | "blue" | "green";

interface VerticalCardProps {
  title: string;
  description: string;
  href: string;
  accent: Accent;
  index?: number;
  cta?: string;
}

const accentTextClass: Record<Accent, string> = {
  amber: "text-accent",
  blue: "text-accent-2",
  green: "text-accent-3",
};

const accentBorderClass: Record<Accent, string> = {
  amber: "border-accent/30 group-hover:border-accent/60",
  blue: "border-accent-2/30 group-hover:border-accent-2/60",
  green: "border-accent-3/30 group-hover:border-accent-3/60",
};

export function VerticalCard({
  title,
  description,
  href,
  accent,
  index,
  cta = "Learn more",
}: VerticalCardProps): React.ReactElement {
  return (
    <Link
      href={href}
      className={cn(
        "group block focus-visible:outline-none",
        "rounded-[var(--radius-card)]",
        "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
        accent === "amber" && "focus-visible:ring-accent",
        accent === "blue" && "focus-visible:ring-accent-2",
        accent === "green" && "focus-visible:ring-accent-3",
      )}
    >
      <SpotlightCard accent={accent} className="h-full rounded-[var(--radius-card)]">
      <SurfaceCard
        hover
        className={cn(
          "flex h-full flex-col gap-6 p-8 border",
          accentBorderClass[accent],
        )}
      >
        {/* Index number */}
        {index !== undefined && (
          <span
            className={cn(
              "font-display select-none text-7xl font-bold leading-none opacity-15 transition-opacity duration-[var(--duration)] group-hover:opacity-30",
              accentTextClass[accent],
            )}
            style={{ fontFamily: "var(--font-display)" }}
            aria-hidden="true"
          >
            {String(index).padStart(2, "0")}
          </span>
        )}

        {/* Title */}
        <h3
          className={cn(
            "font-display text-2xl font-bold leading-tight text-text lg:text-3xl",
          )}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </h3>

        {/* Description */}
        <p className="flex-1 text-base leading-relaxed text-muted">
          {description}
        </p>

        {/* CTA affordance */}
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-sm font-semibold transition-transform duration-[var(--duration)] group-hover:translate-x-1",
            accentTextClass[accent],
          )}
        >
          {cta}
          <span aria-hidden="true">→</span>
        </span>
      </SurfaceCard>
      </SpotlightCard>
    </Link>
  );
}

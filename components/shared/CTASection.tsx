import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";

type Accent = "amber" | "blue" | "green";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  accent?: Accent;
}

const accentBg: Record<Accent, string> = {
  amber: "before:bg-accent/8",
  blue: "before:bg-accent-2/8",
  green: "before:bg-accent-3/8",
};

const accentText: Record<Accent, string> = {
  amber: "text-accent",
  blue: "text-accent-2",
  green: "text-accent-3",
};

export function CTASection({
  title = "Ready to build your plant?",
  subtitle = "Get a free consultation with India's most experienced bitumen PMC team.",
  primaryLabel = "Get Free Consultation",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  accent = "amber",
}: CTASectionProps): React.ReactElement {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-surface-2 py-[var(--space-section)]",
        "before:absolute before:inset-0 before:pointer-events-none",
        accentBg[accent],
      )}
    >
      {/* Subtle radial accent glow */}
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-20",
          accent === "amber" && "bg-accent",
          accent === "blue" && "bg-accent-2",
          accent === "green" && "bg-accent-3",
        )}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-12">
        <h2
          className="font-display mb-4 font-bold leading-[1.05] text-text"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-h2)",
          }}
        >
          {title}
        </h2>

        <p className={cn("mx-auto mb-10 max-w-xl text-lg leading-relaxed", accentText[accent])}>
          {subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href={primaryHref}>
            <Button href={primaryHref} variant="primary">
              {primaryLabel}
            </Button>
          </MagneticButton>
          {secondaryLabel && secondaryHref && (
            <Button href={secondaryHref} variant="ghost">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

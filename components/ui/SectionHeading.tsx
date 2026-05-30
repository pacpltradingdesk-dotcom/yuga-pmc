"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedText } from "@/components/ui/AnimatedText";

type Accent = "amber" | "blue" | "green";
type Align = "left" | "center";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: Align;
  accent?: Accent;
  /** Apply amber→cyan text-gradient to the heading. Use sparingly. */
  gradient?: boolean;
  className?: string;
  /**
   * When true, the title wipes in via AnimatedText (masked slide-up per word)
   * and the eyebrow + intro reveal with staggered Reveal wrappers.
   * Defaults to false so existing usages are unchanged.
   * AnimatedText + Reveal both handle reduced-motion: they degrade to static.
   */
  animate?: boolean;
}

const accentClass: Record<Accent, string> = {
  amber: "text-accent",
  blue: "text-accent-2",
  green: "text-accent-3",
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  accent = "amber",
  gradient = false,
  className,
  animate = false,
}: SectionHeadingProps): React.ReactElement {
  const isCenter = align === "center";

  if (animate) {
    return (
      <div
        className={cn(
          "flex flex-col gap-4",
          isCenter && "items-center text-center",
          className,
        )}
      >
        {eyebrow && (
          <Reveal delay={0}>
            <p
              className={cn(
                "text-xs font-semibold uppercase tracking-widest",
                accentClass[accent],
              )}
            >
              {eyebrow}
            </p>
          </Reveal>
        )}

        {/* AnimatedText preserves real DOM text via aria-label; aria-hidden on inner spans */}
        <AnimatedText
          text={title}
          as="h2"
          by="word"
          delay={eyebrow ? 0.08 : 0}
          className={cn(
            "font-display text-[length:var(--text-h2)] font-bold leading-[1.05]",
            gradient ? "text-gradient" : "text-text",
          )}
          style={{ fontFamily: "var(--font-display)" }}
        />

        {intro && (
          <Reveal delay={0.18}>
            <p
              className={cn(
                "text-muted leading-relaxed text-base max-w-2xl",
                isCenter && "mx-auto",
              )}
            >
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    );
  }

  // Default (non-animated) — identical to original behaviour
  return (
    <div className={cn("flex flex-col gap-4", isCenter && "items-center text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "text-xs font-semibold uppercase tracking-widest",
            accentClass[accent],
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-[length:var(--text-h2)] font-bold leading-[1.05]",
          gradient ? "text-gradient" : "text-text",
        )}
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "text-muted leading-relaxed text-base max-w-2xl",
            isCenter && "mx-auto",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

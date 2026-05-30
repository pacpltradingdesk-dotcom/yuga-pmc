"use client";

import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  /** Seconds for one full loop of the duplicated track. Default 32. */
  speed?: number;
  className?: string;
  /** Separator rendered between items. */
  separator?: string;
}

/**
 * Infinite horizontal marquee.
 *
 * Technique: the content track is duplicated as a sibling. The animation
 * moves the pair by −50% so the seam is invisible. The duplicate carries
 * aria-hidden so screen readers see the list exactly once.
 *
 * Motion: pure CSS transform (translateX) — no JS loop, compositor-only.
 * Reduced-motion: animation is disabled; items render as a static wrapping
 * row so the content is still visible and readable.
 */
export function Marquee({
  items,
  speed = 32,
  className,
  separator = "·",
}: MarqueeProps): React.ReactElement {
  const prefersReduced = useReducedMotion();

  const track = items.map((item, i) => (
    <span key={i} className="flex shrink-0 items-center gap-6 px-4">
      <span className="text-accent opacity-60 text-xs">{separator}</span>
      <span className="whitespace-nowrap text-sm font-semibold tracking-widest text-muted uppercase">
        {item}
      </span>
    </span>
  ));

  if (prefersReduced) {
    return (
      <div
        className={cn(
          "flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6",
          className,
        )}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="text-sm font-semibold uppercase tracking-widest text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn("overflow-hidden", className)}
      aria-label={items.join(", ")}
    >
      {/* The animation rule lives here so we can pass speed as a CSS var */}
      <style>{`
        @keyframes marquee-scroll {
          to { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee-scroll linear infinite;
        }
      `}</style>

      <div
        className="marquee-track flex w-max"
        style={{ animationDuration: `${speed}s` }}
        aria-hidden
      >
        {/* Original track */}
        {track}
        {/* Duplicate — creates the seamless loop */}
        {track}
      </div>

      {/* Hidden list for screen readers */}
      <ul className="sr-only">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

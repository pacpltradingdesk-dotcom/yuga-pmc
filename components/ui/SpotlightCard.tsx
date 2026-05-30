"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Accent colour for the spotlight radial; defaults to amber. */
  accent?: "amber" | "cyan" | "blue" | "green";
}

const ACCENT_COLOR: Record<string, string> = {
  amber: "var(--color-accent)",
  cyan: "var(--color-cyan)",
  // Fallback for project-3 accent names that don't have a standalone CSS var
  blue: "var(--color-accent-2)",
  green: "var(--color-accent-3)",
};

/**
 * Thin client wrapper that adds a cursor-following radial spotlight to any card.
 *
 * Pointer position is written directly to CSS custom properties on the element
 * via `style.setProperty` — zero React re-renders per pointer move.
 *
 * On coarse-pointer (touch) or reduced-motion, the spotlight div is omitted
 * entirely; the card still renders with its existing hover-lift from SurfaceCard.
 *
 * Usage: wrap the card's root element.
 * The children keep their own links/buttons fully intact.
 */
export function SpotlightCard({
  children,
  className,
  accent = "amber",
}: SpotlightCardProps): React.ReactElement {
  const ref = useRef<HTMLDivElement>(null);

  const color = ACCENT_COLOR[accent] ?? ACCENT_COLOR.amber;

  const isCoarse =
    typeof window !== "undefined" && window.matchMedia("(pointer:coarse)").matches;
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  };

  const showSpotlight = !isCoarse && !prefersReduced;

  return (
    <div
      ref={ref}
      onMouseMove={showSpotlight ? onMove : undefined}
      className={cn("group/spotlight relative", className)}
    >
      {showSpotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
          style={{
            background: `radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in oklch, ${color} 18%, transparent), transparent 60%)`,
          }}
        />
      )}
      {/* Children sit above the spotlight layer */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

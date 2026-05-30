"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  /** Mirror the existing Button variant names so callers don't need two APIs */
  variant?: "primary" | "ghost" | "accent";
  /** Pass through for accessibility */
  "aria-label"?: string;
}

const SPRING = { stiffness: 250, damping: 18, mass: 0.4 } as const;

/**
 * Wraps a Link or button with a magnetic pull toward the cursor.
 * Uses Framer Motion springs — zero useState per pointer move.
 *
 * Disabled automatically when:
 *  - pointer is coarse (touch) — matchMedia("(pointer:coarse)")
 *  - user prefers reduced motion — useReducedMotion()
 * In those cases renders a plain static element (no motion.div overhead).
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className,
  type = "button",
  "aria-label": ariaLabel,
}: MagneticButtonProps): React.ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);

  const isCoarse =
    typeof window !== "undefined" && window.matchMedia("(pointer:coarse)").matches;

  const shouldDisable = prefersReduced || isCoarse;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const inner = href ? (
    <Link href={href} className={cn("inline-flex", className)} aria-label={ariaLabel}>
      {children}
    </Link>
  ) : (
    <button
      type={type}
      onClick={onClick}
      className={cn("inline-flex", className)}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );

  if (shouldDisable) {
    return <span className="inline-block">{inner}</span>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
      {inner}
    </motion.div>
  );
}

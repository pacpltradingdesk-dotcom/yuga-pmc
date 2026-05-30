"use client";

import { type ElementType, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type AllowedTag = "div" | "section" | "article" | "li" | "span" | "p";

interface RevealProps {
  children: ReactNode;
  /** Extra seconds added to the base animation — use to stagger siblings. */
  delay?: number;
  className?: string;
  as?: AllowedTag;
}

/**
 * Scroll-triggered fade + slide-up reveal using Framer Motion `whileInView`.
 *
 * - viewport `once: true` — animates on first enter only
 * - viewport `amount: 0.3` — triggers when 30% of the element is visible
 * - easing `[0.16, 1, 0.3, 1]` — expo-out, snappy settle
 * - Reduced-motion: renders children fully visible at initial paint
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: RevealProps): React.ReactElement {
  const prefersReduced = useReducedMotion();
  const El = as as ElementType;

  if (prefersReduced) {
    return <El className={className}>{children}</El>;
  }

  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <MotionTag
      className={cn(className)}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </MotionTag>
  );
}

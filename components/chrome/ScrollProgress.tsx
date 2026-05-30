"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin gradient progress bar pinned to the top of the viewport.
 * Uses Framer Motion useScroll() + scaleX (transform-origin: left) so the
 * bar never causes layout reflow.
 *
 * Reduced-motion: spring is replaced with a direct (no-spring) mapping so
 * the bar still works as a position indicator but has no bounce/lag.
 * Static-export safe: matchMedia is guarded inside useEffect.
 */
export function ScrollProgress(): React.ReactElement {
  const { scrollYProgress } = useScroll();
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  // Spring config — skip spring entirely for reduced-motion users.
  const scaleX = useSpring(scrollYProgress, {
    stiffness: reduceMotion ? 1000 : 120,
    damping: reduceMotion ? 100 : 30,
    mass: reduceMotion ? 0.01 : 0.4,
  });

  return (
    <motion.div
      style={{
        scaleX,
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        transformOrigin: "left",
        background:
          "linear-gradient(to right, var(--color-accent), var(--color-cyan))",
        zIndex: 140,
        pointerEvents: "none",
      }}
    />
  );
}

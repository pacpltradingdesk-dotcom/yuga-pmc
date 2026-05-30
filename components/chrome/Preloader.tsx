"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "yuga_preloader_seen";

/**
 * Cinematic intro preloader — counter 0→100 then curtain wipes up and away.
 *
 * Behaviour rules:
 * - Plays once per browser session (sessionStorage gate). Subsequent
 *   navigations / reloads within the session skip it entirely.
 * - Reduced-motion: skipped entirely (renders nothing).
 * - Static export safe: all browser APIs guarded inside useEffect.
 * - Page content (children / siblings) renders underneath from first paint —
 *   content is NEVER gated behind this overlay.
 * - After exit animation completes, component returns null so it cannot
 *   block interaction.
 */
export function Preloader(): React.ReactElement | null {
  // null = "not yet decided" (SSR / first paint), avoids layout shift
  const [show, setShow] = useState<boolean | null>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Skip on reduced-motion
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShow(false);
      return;
    }

    // Skip if already played this session
    if (sessionStorage.getItem(SESSION_KEY)) {
      setShow(false);
      return;
    }

    // Mark played so subsequent navigations skip
    sessionStorage.setItem(SESSION_KEY, "1");
    setShow(true);

    // Animate counter 0 → 100 over ~1400 ms (cubic ease-out)
    let raf = 0;
    const start = performance.now();
    const DURATION = 1400;

    const loop = (now: number): void => {
      const p = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(loop);
      } else {
        // Brief pause at 100% before curtain lifts
        setTimeout(() => setDone(true), 350);
      }
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Not yet decided (SSR / initial client render) — render nothing to avoid
  // a flash either way.
  if (show === null) return null;
  // Already seen or reduced-motion — bail immediately.
  if (!show) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="preloader-overlay"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--color-bg)",
          }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Brand wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.25rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display-face), sans-serif",
                fontSize: "clamp(3rem, 12vw, 9rem)",
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: "-0.02em",
                background:
                  "linear-gradient(100deg, var(--color-accent) 0%, var(--color-cyan) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              YUGA
            </span>
            <span
              style={{
                fontFamily: "var(--font-body-face), sans-serif",
                fontSize: "clamp(0.65rem, 1.5vw, 0.85rem)",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--color-muted)",
              }}
            >
              PPS Anantams
            </span>
          </motion.div>

          {/* Counter + progress bar */}
          <div
            style={{
              marginTop: "1.5rem",
              width: "min(80vw, 28rem)",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.7rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--color-muted)",
              }}
            >
              <span>Bitumen &amp; Bio-Bitumen PMC</span>
              <span
                style={{
                  fontFamily: "var(--font-display-face), sans-serif",
                  color: "var(--color-accent)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {count}%
              </span>
            </div>

            {/* Track */}
            <div
              style={{
                height: "1px",
                width: "100%",
                background: "var(--color-border)",
                overflow: "hidden",
              }}
            >
              <motion.div
                style={{
                  height: "100%",
                  background:
                    "linear-gradient(to right, var(--color-accent), var(--color-cyan))",
                  width: `${count}%`,
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

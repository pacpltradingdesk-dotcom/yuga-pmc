"use client";

import { useRef } from "react";
import { useScroll, useTransform, useReducedMotion, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/assetPath";
import { stats } from "@/content/company";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Marquee } from "@/components/ui/Marquee";
import { Backdrop } from "@/components/visual/Backdrop";
import { ParticleField } from "@/components/visual/ParticleField";

interface HeroProps {
  className?: string;
}

/** Derive readable marquee labels from the stats content data. */
const marqueeItems: string[] = stats.map(
  (s) => `${s.value} ${s.label}`,
);

/**
 * Cinematic layered hero.
 *
 * Layer order (back → front):
 *  1. <Backdrop/>       — slow drifting amber/cyan gradient-mesh
 *  2. <video/img>       — real plant footage at low opacity (atmosphere only)
 *  3. Gradient scrim    — dark-to-transparent, ensures text legibility
 *  4. <ParticleField/>  — drifting ember/dust particles
 *  5. Content           — headline, sub, CTAs
 *  6. <Marquee/>        — credibility band pinned to bottom
 *
 * Parallax: uses Framer Motion useScroll({target}) + useTransform so
 * it works under static export (no window scroll listeners).
 * Reduced-motion: parallax is skipped; particles show one static faint frame.
 */
export function Hero({ className }: HeroProps): React.ReactElement {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  // Scroll parallax — tracks how far the section has scrolled out of view
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Inner content drifts up slowly as you scroll past
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={cn(
        "relative flex min-h-[100dvh] flex-col overflow-hidden",
        className,
      )}
      aria-labelledby="hero-heading"
    >
      {/* ── Layer 1: Gradient mesh backdrop ─────────────────────────── */}
      <Backdrop />

      {/* ── Layer 2: Video / poster — dimmed atmosphere ──────────────── */}
      <motion.div
        className="absolute inset-0"
        style={prefersReduced ? {} : { scale: videoScale }}
      >
        {prefersReduced ? (
          <img
            src={asset("/hero-poster.webp")}
            alt=""
            aria-hidden
            width={1920}
            height={1080}
            className="h-full w-full object-cover opacity-20"
          />
        ) : (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={asset("/hero-poster.webp")}
            className="h-full w-full object-cover opacity-[0.18]"
          >
            <source src={asset("/hero.mp4")} type="video/mp4" />
          </video>
        )}
      </motion.div>

      {/* ── Layer 3: Dark gradient scrim — legibility ────────────────── */}
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          background:
            "linear-gradient(180deg, oklch(16% 0.01 250 / 0.55) 0%, oklch(16% 0.01 250 / 0.72) 55%, oklch(16% 0.01 250 / 0.92) 100%)",
        }}
      />

      {/* ── Layer 4: Particle field ───────────────────────────────────── */}
      <ParticleField density={0.00007} className="absolute inset-0 z-[2]" />

      {/* ── Layer 5: Hero content — parallax wrapper ─────────────────── */}
      <motion.div
        className="relative z-10 flex flex-1 items-end pb-[var(--space-section)]"
        style={
          prefersReduced
            ? {}
            : { y: contentY, opacity: contentOpacity }
        }
      >
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="max-w-[42rem]">

            {/* Eyebrow */}
            <motion.p
              className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-accent"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              PMC · Technology · Capital
            </motion.p>

            {/* Main headline — real DOM text, animated word-by-word */}
            <AnimatedText
              text="India's #1 Bio-Bitumen Plant Setup Consultant"
              as="h1"
              by="word"
              delay={0.25}
              className={cn(
                "font-display mb-6 font-bold leading-[1.05]",
                "text-gradient",
              )}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-hero)",
              }}
            />

            {/* Sub-headline */}
            <motion.p
              className="mb-10 max-w-md text-lg leading-relaxed text-muted"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              From land selection to commercial production — YUGA handles
              everything.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              <MagneticButton href="/contact">
                <Button href="/contact" variant="primary">
                  Get Free Consultation
                </Button>
              </MagneticButton>
              <Button href="/pmc" variant="ghost">
                Explore PMC Services
              </Button>
            </motion.div>

          </div>
        </div>
      </motion.div>

      {/* ── Layer 6: Credibility marquee — pinned to bottom ──────────── */}
      <div className="relative z-10 mt-auto border-t border-border/40 py-4">
        <Marquee items={marqueeItems} speed={28} />
      </div>
    </section>
  );
}

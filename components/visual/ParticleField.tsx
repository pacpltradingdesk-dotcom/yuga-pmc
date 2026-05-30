"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ParticleFieldProps {
  density?: number;
  className?: string;
}

/**
 * Canvas ember/dust field — amber + cyan particles drifting on a transparent
 * background. Cinematic, lightweight, GPU-friendly.
 *
 * Safety guarantees:
 *  - DPR capped at 2 to avoid blowing up memory on HiDPI screens
 *  - Pauses the RAF loop via IntersectionObserver when scrolled offscreen
 *  - Cancels RAF + removes all listeners on unmount
 *  - No RAF loop under prefers-reduced-motion (renders a single faint static frame)
 *  - No React state inside the loop — everything lives in closure refs
 */
export function ParticleField({
  density = 0.00008,
  className,
}: ParticleFieldProps): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // --- geometry & state ---
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      hue: "amber" | "cyan";
    };

    let pts: Particle[] = [];

    const AMBER = "255, 176, 92";
    const CYAN = "120, 210, 240";
    const LINK_DIST = 110;

    const build = (): void => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width || 1;
      h = rect.height || 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(120, Math.max(24, Math.floor(w * h * density)));
      pts = Array.from({ length: count }, (): Particle => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.5,
        hue: Math.random() > 0.45 ? "amber" : "cyan",
      }));
    };

    const drawStatic = (): void => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const col = p.hue === "amber" ? AMBER : CYAN;
        ctx.fillStyle = `rgba(${col}, 0.15)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (): void => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]!;

        // drift
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.995;
        p.vy *= 0.995;

        // add tiny random jitter
        p.vx += (Math.random() - 0.5) * 0.006;
        p.vy += (Math.random() - 0.5) * 0.006;

        // bounce off walls
        if (p.x < 0) { p.vx = Math.abs(p.vx); p.x = 0; }
        if (p.x > w) { p.vx = -Math.abs(p.vx); p.x = w; }
        if (p.y < 0) { p.vy = Math.abs(p.vy); p.y = 0; }
        if (p.y > h) { p.vy = -Math.abs(p.vy); p.y = h; }

        // draw links to nearby particles
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j]!;
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK_DIST) {
            const alpha = (1 - d / LINK_DIST) * 0.3;
            const col = p.hue === "amber" ? AMBER : CYAN;
            ctx.strokeStyle = `rgba(${col}, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // draw dot
        const col = p.hue === "amber" ? AMBER : CYAN;
        ctx.fillStyle = `rgba(${col}, 0.85)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (running) raf = requestAnimationFrame(tick);
    };

    const onResize = (): void => {
      build();
      if (reducedMotion) drawStatic();
    };

    // IntersectionObserver to pause when offscreen
    const io = new IntersectionObserver(
      ([entry]) => {
        running = !!(entry?.isIntersecting);
        if (running && !reducedMotion) {
          raf = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 },
    );

    build();

    if (reducedMotion) {
      // render one static faint frame — no loop
      drawStatic();
    } else {
      io.observe(canvas);
      running = true;
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("resize", onResize, { passive: true });

    return (): void => {
      cancelAnimationFrame(raf);
      running = false;
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className,
      )}
    />
  );
}

import { cn } from "@/lib/utils";

interface BackdropProps {
  className?: string;
}

/**
 * Layered gradient-mesh background — two large radial blobs (amber + cyan)
 * on a near-black surface, blurred to soft atmospheric haze.
 *
 * The slow drift animation is gated behind `prefers-reduced-motion: no-preference`
 * via a @media query in the embedded <style> block, so it degrades cleanly to a
 * static mesh on reduced-motion devices.
 *
 * All motion is transform/opacity only — no layout properties animated.
 * Server component — no "use client" needed.
 */
export function Backdrop({ className }: BackdropProps): React.ReactElement {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      aria-hidden
    >
      {/* Amber orb — upper-left */}
      <div
        className="backdrop-orb-amber absolute -left-[15%] -top-[10%] h-[55rem] w-[55rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(74% 0.16 70 / 0.18) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Cyan orb — lower-right */}
      <div
        className="backdrop-orb-cyan absolute -bottom-[10%] -right-[10%] h-[48rem] w-[48rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(78% 0.14 210 / 0.14) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Subtle centre vignette — keeps the dark mid-section legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, oklch(16% 0.01 250 / 0.7) 100%)",
        }}
      />

      {/* Drift keyframes — only applied when reduced-motion is off */}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .backdrop-orb-amber {
            animation: backdropFloat1 22s ease-in-out infinite;
          }
          .backdrop-orb-cyan {
            animation: backdropFloat2 28s ease-in-out infinite;
          }
        }
        @keyframes backdropFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33%       { transform: translate(4%, 6%) scale(1.04); }
          66%       { transform: translate(-3%, 2%) scale(0.97); }
        }
        @keyframes backdropFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          40%       { transform: translate(-5%, -4%) scale(1.06); }
          70%       { transform: translate(3%, -2%) scale(0.98); }
        }
      `}</style>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Magnetic custom cursor: a small amber dot that tracks instantly plus a
 * lagging ring (lerp via rAF). Grows over interactive elements.
 *
 * Disabled entirely on coarse-pointer (touch) or reduced-motion devices —
 * native cursor is preserved on those. On fine-pointer devices the native
 * cursor is hidden via a class injected onto <html>.
 *
 * Cleanup: removes all listeners + rAF on unmount, restores native cursor.
 */
export function Cursor(): React.ReactElement | null {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const styleTag = useRef<HTMLStyleElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    // Inject ring active-state styles — no styled-jsx needed.
    const style = document.createElement("style");
    style.textContent = `
      .cursor-ring.cursor-active {
        width: 3.25rem !important;
        height: 3.25rem !important;
        background: color-mix(in oklch, var(--color-text) 10%, transparent);
      }
    `;
    document.head.appendChild(style);
    styleTag.current = style;

    // Hide native cursor on fine-pointer devices only.
    document.documentElement.classList.add("cursor-none-fine");

    setEnabled(true);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const move = (e: MouseEvent): void => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
      }
    };

    const loop = (): void => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const over = (e: MouseEvent): void => {
      const t = e.target as HTMLElement;
      const interactive = t.closest("a,button,[data-cursor='hover'],input,textarea");
      ring.current?.classList.toggle("cursor-active", !!interactive);
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-none-fine");
      styleTag.current?.remove();
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Tiny amber dot — snaps instantly to pointer */}
      <div
        ref={dot}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "0.375rem",
          height: "0.375rem",
          borderRadius: "9999px",
          background: "var(--color-accent)",
          mixBlendMode: "difference",
          pointerEvents: "none",
          zIndex: 150,
        }}
      />
      {/* Lagging ring */}
      <div
        ref={ring}
        className="cursor-ring"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "2.25rem",
          height: "2.25rem",
          borderRadius: "9999px",
          border: "1px solid var(--color-text)",
          mixBlendMode: "difference",
          pointerEvents: "none",
          zIndex: 150,
          transition: "width 300ms ease, height 300ms ease, background 300ms ease",
        }}
      />
    </>
  );
}

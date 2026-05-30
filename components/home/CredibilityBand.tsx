"use client";

import { useRef, useEffect } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";
import type { Stat } from "@/content/types";

interface CredibilityBandProps {
  stats: Stat[];
}

function isNumeric(value: string): boolean {
  return /^[\d,.]+[%+xX]?$/.test(value.trim());
}

function parseNumber(value: string): number {
  return parseFloat(value.replace(/[^0-9.]/g, ""));
}

function getSuffix(value: string): string {
  return value.replace(/^[\d,.]+/, "").trim();
}

function CountDisplay({
  motionVal,
}: {
  motionVal: MotionValue<string>;
}): React.ReactElement {
  return <motion.span>{motionVal}</motion.span>;
}

interface StatItemProps {
  stat: Stat;
  index: number;
}

function StatItem({ stat, index }: StatItemProps): React.ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const numeric = isNumeric(stat.value);
  const targetNumber = numeric ? parseNumber(stat.value) : 0;
  const suffix = numeric ? getSuffix(stat.value) : "";
  const motionVal = useMotionValue(0);

  const displayed = useTransform(motionVal, (v) => {
    if (!numeric) return stat.value;
    return `${Math.round(v).toLocaleString()}${suffix}`;
  });

  useEffect(() => {
    if (!numeric) return;
    if (prefersReduced || !inView) {
      motionVal.set(targetNumber);
      return;
    }
    const controls = animate(motionVal, targetNumber, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      delay: index * 0.1,
    });
    return () => controls.stop();
  }, [inView, prefersReduced, numeric, targetNumber, motionVal, index]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center gap-2 px-4 py-6"
    >
      {numeric ? (
        <span
          className="font-display text-4xl font-bold text-accent lg:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
          aria-label={stat.value}
        >
          <CountDisplay motionVal={displayed} />
        </span>
      ) : (
        <span
          className={cn(
            "font-display text-3xl font-bold text-accent lg:text-4xl transition-opacity duration-500",
            inView || prefersReduced ? "opacity-100" : "opacity-0",
          )}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {stat.value}
        </span>
      )}
      <span className="text-center text-xs font-semibold uppercase tracking-widest text-muted">
        {stat.label}
      </span>
    </div>
  );
}

export function CredibilityBand({ stats }: CredibilityBandProps): React.ReactElement {
  return (
    <div className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-2 divide-x divide-y divide-border md:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

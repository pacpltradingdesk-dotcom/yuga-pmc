"use client";

import { useReducedMotion, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ProcessStage, ServicePhase } from "@/content/types";

type Step = ProcessStage | ServicePhase;
type Accent = "amber" | "blue" | "green";

interface ProcessTimelineProps {
  steps: Step[];
  accent?: Accent;
}

const accentCircle: Record<Accent, string> = {
  amber: "bg-accent/15 text-accent border-accent/40",
  blue: "bg-accent-2/15 text-accent-2 border-accent-2/40",
  green: "bg-accent-3/15 text-accent-3 border-accent-3/40",
};

const accentLine: Record<Accent, string> = {
  amber: "bg-accent/25",
  blue: "bg-accent-2/25",
  green: "bg-accent-3/25",
};

interface StepItemProps {
  step: Step;
  index: number;
  accent: Accent;
  isLast: boolean;
  disabled: boolean;
}

function StepItem({ step, index, accent, isLast, disabled }: StepItemProps): React.ReactElement {
  const variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="relative flex gap-6"
      initial={disabled ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={
        disabled
          ? {}
          : { duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }
      }
      variants={variants}
    >
      {/* Left column: number circle + connecting line */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            "font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-sm font-bold",
            accentCircle[accent],
          )}
          style={{ fontFamily: "var(--font-display)" }}
          aria-hidden="true"
        >
          {String(step.n).padStart(2, "0")}
        </div>
        {!isLast && (
          <div
            className={cn("mt-2 w-0.5 flex-1 min-h-8", accentLine[accent])}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Right column: content */}
      <div className={cn("pb-10", isLast && "pb-0")}>
        <h3
          className="font-display mb-2 text-lg font-bold leading-tight text-text lg:text-xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {step.title}
        </h3>
        <p className="text-base leading-relaxed text-muted">{step.detail}</p>
      </div>
    </motion.div>
  );
}

export function ProcessTimeline({
  steps,
  accent = "amber",
}: ProcessTimelineProps): React.ReactElement {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <ol className="relative flex flex-col" aria-label="Process steps">
      {steps.map((step, i) => (
        <li key={step.n}>
          <StepItem
            step={step}
            index={i}
            accent={accent}
            isLast={i === steps.length - 1}
            disabled={prefersReduced}
          />
        </li>
      ))}
    </ol>
  );
}

"use client";

import { useState, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/content/types";

interface FAQAccordionProps {
  items: FaqItem[];
  defaultOpen?: number;
}

interface ItemProps {
  item: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  baseId: string;
  skipAnimation: boolean;
}

function AccordionItem({
  item,
  index,
  isOpen,
  onToggle,
  baseId,
  skipAnimation,
}: ItemProps): React.ReactElement {
  const triggerId = `${baseId}-trigger-${index}`;
  const panelId = `${baseId}-panel-${index}`;

  return (
    <div className="border-b border-border last:border-b-0">
      <button
        id={triggerId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className={cn(
          "w-full flex items-center justify-between gap-4 py-5 text-left",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm",
          "group",
        )}
      >
        <span
          className="font-display text-base font-semibold text-text leading-snug"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {item.q}
        </span>

        {/* Caret — rotates on open, compositor-friendly transform */}
        <span
          className={cn(
            "shrink-0 text-muted transition-transform duration-[var(--duration)] group-hover:text-accent",
            isOpen && "rotate-180 text-accent",
          )}
          aria-hidden="true"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.5 6.75L9 11.25L13.5 6.75"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {/* Answer panel */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            key="panel"
            initial={skipAnimation ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={skipAnimation ? {} : { opacity: 0, height: 0 }}
            transition={
              skipAnimation
                ? { duration: 0 }
                : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
            }
            style={{ overflow: "hidden" }}
          >
            <p className="text-muted text-sm leading-relaxed pb-5 pr-8">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQAccordion({
  items,
  defaultOpen,
}: FAQAccordionProps): React.ReactElement {
  const baseId = useId();
  const prefersReducedMotion = useReducedMotion();
  const skipAnimation = prefersReducedMotion ?? false;

  // Track which indices are open — multiple can be open independently
  const [openSet, setOpenSet] = useState<Set<number>>(
    () => new Set(defaultOpen !== undefined ? [defaultOpen] : []),
  );

  function toggle(index: number): void {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <div className="divide-y divide-border border border-border rounded-[var(--radius-card)] bg-surface px-6">
      {items.map((item, i) => (
        <AccordionItem
          key={item.q}
          item={item}
          index={i}
          isOpen={openSet.has(i)}
          onToggle={() => toggle(i)}
          baseId={baseId}
          skipAnimation={skipAnimation}
        />
      ))}
    </div>
  );
}

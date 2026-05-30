"use client";

import { type ElementType, type CSSProperties } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type AllowedTag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

interface AnimatedTextProps {
  text: string;
  as?: AllowedTag;
  className?: string;
  style?: CSSProperties;
  /** Split by "word" (default) or "line" (splits on \n). */
  by?: "word" | "line";
  /** Seconds before the first word/line animates in. */
  delay?: number;
}

/**
 * Masked slide-up text reveal — splits text into words (or lines on `\n`)
 * and animates each span from `translateY(110%) → 0` inside an
 * `overflow:hidden` parent clip so the text appears to "rise through" the
 * floor of each word.
 *
 * SEO: the aria-label on the container carries the full text; the visible
 * <span> elements are aria-hidden, making screen-readers read one clean string
 * instead of announcing each word individually.
 *
 * Reduced-motion: no animation, text renders fully visible on first paint.
 *
 * Descender safety: the clip wrapper has `pb-[0.18em]` to prevent g/y/p
 * being shaved by the overflow clip.
 */
export function AnimatedText({
  text,
  as: Tag = "h2",
  className,
  style,
  by = "word",
  delay = 0,
}: AnimatedTextProps): React.ReactElement {
  const prefersReduced = useReducedMotion();

  const chunks: string[] =
    by === "line" ? text.split("\n") : text.split(" ");

  // Static render for reduced-motion
  if (prefersReduced) {
    const El = Tag as ElementType;
    return <El className={className} style={style}>{text}</El>;
  }

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: by === "word" ? 0.055 : 0.1,
        delayChildren: delay,
      },
    },
  };

  const item: Variants = {
    hidden: { y: "110%", opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const MotionTag = motion[Tag as keyof typeof motion] as typeof motion.h2;

  return (
    <MotionTag
      className={cn("flex flex-wrap", className)}
      style={style}
      aria-label={text}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {chunks.map((chunk, i) => (
        <span
          key={i}
          /* overflow clip + descender padding */
          className="overflow-hidden pb-[0.18em] pr-[0.3em]"
          aria-hidden
        >
          <motion.span variants={item} className="inline-block">
            {chunk}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "accent";
type Accent = "amber" | "blue" | "green";

interface ButtonProps {
  href?: string;
  variant?: Variant;
  accent?: Accent;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-card)] px-5 py-2.5 text-sm font-semibold transition-transform duration-[var(--duration)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:scale-95 disabled:pointer-events-none disabled:opacity-50";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-accent text-bg hover:brightness-110 hover:-translate-y-0.5 focus-visible:ring-accent",
  ghost:
    "border border-border text-text hover:bg-surface hover:-translate-y-0.5 focus-visible:ring-border",
  accent: "hover:-translate-y-0.5 focus-visible:ring-accent",
};

const ACCENT_CLASSES: Record<Accent, string> = {
  amber: "bg-accent text-bg focus-visible:ring-accent",
  blue: "bg-accent-2 text-bg focus-visible:ring-accent-2",
  green: "bg-accent-3 text-bg focus-visible:ring-accent-3",
};

export function Button({
  href,
  variant = "primary",
  accent = "amber",
  external = false,
  className,
  children,
  type = "button",
  disabled,
  onClick,
}: ButtonProps): React.ReactElement {
  const classes = cn(
    BASE,
    VARIANT_CLASSES[variant],
    variant === "accent" && ACCENT_CLASSES[accent],
    className,
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
    >
      {children}
    </button>
  );
}

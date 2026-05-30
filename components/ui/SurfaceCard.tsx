import { cn } from "@/lib/utils";

interface SurfaceCardProps {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}

export function SurfaceCard({
  as: Tag = "div",
  className,
  children,
  hover = false,
}: SurfaceCardProps): React.ReactElement {
  return (
    <Tag
      className={cn(
        "bg-surface border border-border rounded-[var(--radius-card)] shadow-[0_2px_12px_rgba(0,0,0,0.35)]",
        hover &&
          "transition-transform duration-[var(--duration)] hover:-translate-y-1 hover:border-border/80 hover:shadow-[0_6px_24px_rgba(0,0,0,0.45)] cursor-pointer",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

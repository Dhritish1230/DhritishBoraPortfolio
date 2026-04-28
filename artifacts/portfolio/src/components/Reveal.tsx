import { ReactNode, ElementType } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  variant?: "up" | "fade" | "mask";
};

/**
 * Wrap any element to animate it in on scroll.
 * - up: translateY + fade
 * - fade: opacity only
 * - mask: clip-path reveal (Zera-like)
 */
export default function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className,
  variant = "up",
}: Props) {
  const { ref, shown } = useReveal<HTMLDivElement>();

  const base =
    variant === "mask"
      ? "reveal-mask"
      : variant === "fade"
      ? "reveal-fade"
      : "reveal-up";

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(base, shown && "is-shown", className)}
    >
      {children}
    </Tag>
  );
}

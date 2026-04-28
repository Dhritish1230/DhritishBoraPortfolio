import { ReactNode, useRef, MouseEvent } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Magnet strength (px of max travel) */
  strength?: number;
};

/**
 * Wrap any element to give it a magnetic cursor pull.
 * Used for headlines, links, and CTAs (Minh Pham-style).
 */
export default function MagneticText({ children, className, strength = 18 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  const handleMove = (e: MouseEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  return (
    <span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      data-cursor="hover"
      className={cn(
        "inline-block transition-transform duration-300 ease-out will-change-transform",
        className
      )}
    >
      {children}
    </span>
  );
}

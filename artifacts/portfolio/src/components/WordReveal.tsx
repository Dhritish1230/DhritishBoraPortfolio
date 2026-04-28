import { ReactNode, ElementType, useEffect, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** ms between each word */
  stagger?: number;
  /** ms before the first word starts */
  delay?: number;
  /** Trigger on mount instead of waiting for scroll */
  immediate?: boolean;
  /** Optional suffix node (e.g. punctuation, italic span) appended after words */
  suffix?: ReactNode;
};

/**
 * Splits text into words and reveals each with a clip-path mask + slide-up,
 * staggered. Auto-fires on mount (`immediate`) or when scrolled into view.
 */
export default function WordReveal({
  text,
  as: Tag = "h1",
  className,
  stagger = 90,
  delay = 0,
  immediate = false,
  suffix,
}: Props) {
  const { ref, shown } = useReveal<HTMLElement>();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!immediate) return;
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, [immediate]);

  const isShown = immediate ? mounted : shown;
  const words = text.split(" ");

  return (
    <Tag ref={ref as never} className={cn("word-reveal", className)}>
      {words.map((w, i) => (
        <span key={i} className="word-mask">
          <span
            className={cn("word-inner", isShown && "is-shown")}
            style={{ transitionDelay: `${delay + i * stagger}ms` }}
          >
            {w}
          </span>
          {i < words.length - 1 && <span className="word-space">{"\u00A0"}</span>}
        </span>
      ))}
      {suffix}
    </Tag>
  );
}

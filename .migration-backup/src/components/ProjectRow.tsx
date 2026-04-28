import { Link } from "react-router-dom";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/portfolio";

type Props = {
  project: Project;
  index: number;
  size?: "md" | "lg";
};

/**
 * Zera-style scroll-reveal row:
 * - Number wipes up
 * - Title mask-reveals (clip-path)
 * - Category & year slide in from the right (staggered)
 * - Bottom hairline draws in left → right
 * Hover/italic interactivity is preserved.
 */
export default function ProjectRow({ project, index, size = "lg" }: Props) {
  const { ref, shown } = useReveal<HTMLLIElement>();

  return (
    <li
      ref={ref}
      className={cn("row-reveal block perspective-scene", shown && "is-shown")}
    >
      <Link
        to={`/work/${project.slug}`}
        className="row-tilt group relative grid grid-cols-12 gap-6 items-center px-2 py-8 md:py-14 hover:bg-secondary/40 transition-colors"
      >
        <span
          className="row-item label-mono col-span-2 md:col-span-1"
          style={{ ["--i" as string]: 0 }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="col-span-10 md:col-span-7 overflow-hidden">
          <h3
            className={cn(
              "row-item font-display group-hover:italic transition-all",
              size === "lg"
                ? "text-4xl md:text-6xl"
                : "text-3xl md:text-5xl"
            )}
            style={{ ["--i" as string]: 1 }}
          >
            {project.title}
          </h3>
          <p
            className="row-item text-muted-foreground mt-2 md:hidden"
            style={{ ["--i" as string]: 2 }}
          >
            {project.category} · {project.year}
          </p>
        </div>

        <p
          className="row-item-x hidden md:block col-span-2 label-mono"
          style={{ ["--i" as string]: 2 }}
        >
          {project.category}
        </p>
        <p
          className="row-item-x hidden md:block col-span-2 label-mono text-right"
          style={{ ["--i" as string]: 3 }}
        >
          {project.year} →
        </p>

        {/* Drawn-in hairline */}
        <span
          aria-hidden
          className="row-line absolute left-0 right-0 bottom-0 h-px bg-[hsl(var(--hairline))]"
        />
      </Link>
    </li>
  );
}

import { useMemo } from "react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/portfolio";
import { useReducedMotion } from "./MotionProvider";

type Props = {
  projects: Project[];
};

export default function ProjectOrbit({ projects }: Props) {
  const { reduced } = useReducedMotion();

  const cards = useMemo(
    () =>
      projects.map((project, index) => ({
        project,
        angle: index * (360 / Math.max(projects.length, 1)),
      })),
    [projects]
  );

  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32 border-t hairline overflow-hidden">
      <div className="grid grid-cols-12 gap-6 mb-12 relative z-10">
        <p className="label-mono col-span-12 md:col-span-2">/ 03A — Orbital View</p>
        <div className="col-span-12 md:col-span-8 space-y-4">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.94] max-w-3xl">
            Jarvis-style project radar.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            A compact holographic world brings the projects into orbit before the detailed work list.
          </p>
        </div>
      </div>

      <div className="project-orbit-stage relative mx-auto max-w-6xl h-[82vh] min-h-[620px]">
        <div className="project-orbit-sticky sticky top-24 h-[68vh] min-h-[540px] rounded-none">
          <div className="absolute inset-0 grid place-items-center">
            <div className="project-orbit-core" aria-hidden>
              <div className="project-orbit-grid" />
              <div className="project-orbit-halo" />
              <div className="project-orbit-globe" />
            </div>
          </div>

          <div
            className={`project-orbit-rig ${reduced ? "project-orbit-rig-static" : ""}`}
          >
            {cards.map(({ project, angle }, index) => (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                className="project-orbit-card group"
                style={{
                  ["--orbit-angle" as string]: `${angle}deg`,
                  ["--orbit-depth" as string]: `${280 + index * 28}px`,
                  ["--orbit-delay" as string]: `${index * 120}ms`,
                }}
              >
                <span className="label-mono block mb-4 text-accent">{project.year}</span>
                <h3 className="font-display text-3xl md:text-4xl leading-[0.94] group-hover:italic transition-all">
                  {project.title}
                </h3>
                <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed line-clamp-3">
                  {project.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.metrics.slice(0, 2).map((metric) => (
                    <span
                      key={metric.label}
                      className="font-mono-ui text-[10px] uppercase tracking-[0.18em] border hairline px-3 py-2"
                    >
                      {metric.value} · {metric.label}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
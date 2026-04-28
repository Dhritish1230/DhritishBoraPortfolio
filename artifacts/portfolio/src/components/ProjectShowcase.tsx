import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/portfolio";
import { useReducedMotion } from "./MotionProvider";

type Props = {
  projects: Project[];
};

export default function ProjectShowcase({ projects }: Props) {
  const { reduced } = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  // Auto-cycle through projects
  useEffect(() => {
    if (reduced || hoverIndex !== null) return;
    
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % projects.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [reduced, hoverIndex, projects.length]);

  const focusedIndex = hoverIndex ?? activeIndex;
  const focused = projects[focusedIndex];

  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32 border-t hairline overflow-hidden">
      {/* Section header */}
      <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16 relative z-10">
        <p className="label-mono col-span-12 md:col-span-2">/ 03A — SHOWCASE</p>
        <div className="col-span-12 md:col-span-8 space-y-4">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.94] max-w-3xl">
            Featured work.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            A selection of recent projects demonstrating technical expertise and business impact.
          </p>
        </div>
        <div className="col-span-12 md:col-span-2 flex md:justify-end">
          <div className="text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground space-y-1 md:text-right">
            <div className="flex md:justify-end gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent)/0.8)]" />
              <span>Live preview</span>
            </div>
            <div>{projects.length} Projects</div>
            <div>Interactive</div>
          </div>
        </div>
      </div>

      {/* Project Showcase */}
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* Main Project Display */}
          <div className="col-span-12 lg:col-span-8">
            <div className="relative aspect-video w-full mx-auto bg-gradient-to-br from-background/80 via-background/40 to-background/80 rounded-2xl border hairline overflow-hidden backdrop-blur-md">
              {/* Project Image/Visual */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-foreground/5" />
              
              {/* Project Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
                    <span>{focused.year}</span>
                    <span className="opacity-40">/</span>
                    <span>{focused.client}</span>
                    <span className="opacity-40">/</span>
                    <span className="text-accent">{focused.category}</span>
                  </div>
                  
                  <h3 className="font-display text-3xl md:text-5xl leading-[0.96] text-foreground">
                    {focused.title}
                  </h3>
                  
                  <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                    {focused.summary}
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    {focused.metrics.slice(0, 3).map((m) => (
                      <div
                        key={m.label}
                        className="px-4 py-2 border hairline bg-background/60 backdrop-blur-sm"
                      >
                        <div className="font-display text-xl leading-none">
                          {m.value}
                        </div>
                        <div className="text-[9px] font-mono-ui uppercase tracking-[0.18em] text-muted-foreground leading-tight">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Link
                    to={`/work/${focused.slug}`}
                    className="inline-flex items-center gap-3 px-6 py-3 border hairline text-[11px] font-mono-ui uppercase tracking-[0.22em] hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
                  >
                    <span>View project</span>
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
              
              {/* Animated gradient overlay */}
              <div 
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at ${50 + Math.sin(Date.now() * 0.001) * 20}% ${50 + Math.cos(Date.now() * 0.001) * 20}%, hsl(var(--accent) / 0.2), transparent 50%)`
                }}
              />
            </div>
          </div>

          {/* Project Navigation */}
          <div className="col-span-12 lg:col-span-4">
            <div className="hud-panel h-full flex flex-col">
              <div className="hud-panel-header">
                <span className="label-mono text-accent">/ All projects</span>
                <span className="label-mono text-muted-foreground">
                  {String(projects.length).padStart(2, "0")} TOTAL
                </span>
              </div>
              
              <ul className="flex-1 divide-y hairline">
                {projects.map((project, i) => {
                  const isActive = i === focusedIndex;
                  return (
                    <li key={project.slug}>
                      <button
                        type="button"
                        onMouseEnter={() => setHoverIndex(i)}
                        onMouseLeave={() => setHoverIndex(null)}
                        onClick={() => setActiveIndex(i)}
                        className={`w-full text-left px-4 py-4 flex items-start gap-3 transition-all duration-200 ${
                          isActive
                            ? "bg-accent/5 text-foreground"
                            : "text-muted-foreground hover:bg-accent/5 hover:text-foreground"
                        }`}
                      >
                        <span
                          className={`mt-1 inline-flex items-center justify-center text-[9px] font-mono-ui w-7 h-7 border hairline ${
                            isActive ? "border-accent text-accent" : ""
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block font-display text-base md:text-lg leading-tight truncate">
                            {project.title}
                          </span>
                          <span className="mt-1 block text-[10px] font-mono-ui uppercase tracking-[0.18em]">
                            {project.year} · {project.client}
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className={`mt-1 text-accent transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
                        >
                          ▸
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              
              <div className="hud-panel-footer">
                <span className="label-mono">Auto-cycle</span>
                <span className="label-mono text-accent">{hoverIndex === null ? "ON" : "PAUSED"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom status bar */}
        <div className="hidden md:grid grid-cols-4 gap-6 mt-6 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_hsl(var(--accent)/0.8)]" />
            <span className="text-muted-foreground">Status</span>
            <span className="ml-auto text-foreground">ACTIVE</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Projects</span>
            <span className="ml-auto text-foreground">{projects.length}</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Mode</span>
            <span className="ml-auto text-foreground">SHOWCASE</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Display</span>
            <span className="ml-auto text-foreground">INTERACTIVE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

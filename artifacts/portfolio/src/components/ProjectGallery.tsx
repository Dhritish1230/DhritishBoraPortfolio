import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/portfolio";
import { useReducedMotion } from "./MotionProvider";

type Props = {
  projects: Project[];
};

export default function ProjectGallery({ projects }: Props) {
  const { reduced } = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Auto-cycle through projects
  useEffect(() => {
    if (reduced || hoverIndex !== null) return;
    
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % projects.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [reduced, hoverIndex, projects.length]);

  const focusedIndex = hoverIndex ?? activeIndex;
  const focused = projects[focusedIndex];

  // Get unique categories for filtering
  const categories = Array.from(new Set(projects.map(p => p.category.split(' · ')[0])));

  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32 border-t hairline overflow-hidden">
      {/* Section header */}
      <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16 relative z-10">
        <p className="label-mono col-span-12 md:col-span-2">/ 03A — GALLERY</p>
        <div className="col-span-12 md:col-span-8 space-y-4">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.94] max-w-3xl">
            Curated work.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            A selection of projects that showcase technical expertise, creative problem-solving, and measurable impact.
          </p>
        </div>
        <div className="col-span-12 md:col-span-2 flex md:justify-end">
          <div className="text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground space-y-1 md:text-right">
            <div className="flex md:justify-end gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent)/0.8)]" />
              <span>Interactive</span>
            </div>
            <div>{projects.length} Projects</div>
            <div>{categories.length} Categories</div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8 px-6 md:px-0">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-3 py-1 text-[10px] font-mono-ui uppercase tracking-[0.18em] border hairline transition-all ${
            selectedCategory === null
              ? "bg-accent text-accent-foreground border-accent"
              : "hover:bg-accent/10 hover:text-accent"
          }`}
        >
          All
        </button>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1 text-[10px] font-mono-ui uppercase tracking-[0.18em] border hairline transition-all ${
              selectedCategory === category
                ? "bg-accent text-accent-foreground border-accent"
                : "hover:bg-accent/10 hover:text-accent"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Main Gallery Grid */}
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* Featured Project */}
          <div className="col-span-12 lg:col-span-7">
            <div className="relative aspect-video lg:aspect-[4/3] bg-gradient-to-br from-background via-background/50 to-background rounded-2xl border hairline overflow-hidden group cursor-pointer"
                 onClick={() => setActiveIndex(focusedIndex)}
                 onMouseEnter={() => setHoverIndex(focusedIndex)}
                 onMouseLeave={() => setHoverIndex(null)}>
              
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-foreground/5" />
              
              {/* Animated overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent" />
              </div>
              
              {/* Project Content */}
              <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
                <div className="space-y-4 transition-transform duration-300 group-hover:translate-y-[-4px]">
                  <div className="flex items-center gap-3 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
                    <span>{focused.year}</span>
                    <span className="opacity-40">/</span>
                    <span>{focused.client}</span>
                  </div>
                  
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[0.96] text-foreground">
                    {focused.title}
                  </h3>
                  
                  <p className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed line-clamp-3">
                    {focused.summary}
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    {focused.metrics.slice(0, 3).map((m) => (
                      <div
                        key={m.label}
                        className="px-3 py-1 border hairline bg-background/60 backdrop-blur-sm"
                      >
                        <div className="font-display text-lg md:text-xl leading-none">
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
                    className="inline-flex items-center gap-2 px-4 py-2 border hairline text-[11px] font-mono-ui uppercase tracking-[0.22em] hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>View case study</span>
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
              
              {/* Hover effect gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/10 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>

          {/* Project List Sidebar */}
          <div className="col-span-12 lg:col-span-5">
            <div className="bg-background/40 backdrop-blur-md border hairline rounded-2xl p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <h4 className="label-mono text-accent">/ All projects</h4>
                <span className="label-mono text-muted-foreground">
                  {selectedCategory ? projects.filter(p => p.category.includes(selectedCategory)).length : projects.length}
                </span>
              </div>
              
              <ul className="space-y-3 max-h-[600px] overflow-y-auto">
                {projects
                  .filter(p => !selectedCategory || p.category.includes(selectedCategory))
                  .map((project, i) => {
                    const isActive = projects.indexOf(project) === focusedIndex;
                    return (
                      <li key={project.slug}>
                        <button
                          type="button"
                          onMouseEnter={() => setHoverIndex(projects.indexOf(project))}
                          onMouseLeave={() => setHoverIndex(null)}
                          onClick={() => setActiveIndex(projects.indexOf(project))}
                          className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                            isActive
                              ? "border-accent bg-accent/5 text-foreground"
                              : "border-transparent hover:border-foreground/20 hover:bg-background/60 text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-3">
                              <h5 className="font-display text-base leading-tight line-clamp-2">
                                {project.title}
                              </h5>
                              <span
                                className={`flex-shrink-0 w-6 h-6 rounded-full border text-[10px] font-mono-ui flex items-center justify-center transition-all ${
                                  isActive 
                                    ? "border-accent text-accent bg-accent/10" 
                                    : "border-foreground/20 text-foreground/40"
                                }`}
                              >
                                {projects.indexOf(project) + 1}
                              </span>
                            </div>
                            
                            <div className="flex items-center gap-2 text-[9px] font-mono-ui uppercase tracking-[0.18em] text-muted-foreground">
                              <span>{project.year}</span>
                              <span className="opacity-40">•</span>
                              <span className="line-clamp-1">{project.client}</span>
                            </div>
                            
                            <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                              {project.summary}
                            </p>
                            
                            <div className="flex flex-wrap gap-1">
                              {project.stack.slice(0, 3).map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2 py-0.5 text-[8px] font-mono-ui border hairline bg-background/60"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
              </ul>
              
              <div className="mt-6 pt-4 border-t hairline">
                <div className="flex items-center justify-between text-[10px] font-mono-ui uppercase tracking-[0.18em] text-muted-foreground">
                  <span>Auto-cycle</span>
                  <span className={hoverIndex === null ? "text-accent" : ""}>
                    {hoverIndex === null ? "ACTIVE" : "PAUSED"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === focusedIndex
                  ? "bg-accent w-8"
                  : "bg-foreground/20 hover:bg-foreground/40"
              }`}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>

        {/* Bottom Stats Bar */}
        <div className="hidden md:grid grid-cols-4 gap-6 mt-8 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_hsl(var(--accent)/0.8)]" />
            <span className="text-muted-foreground">Active</span>
            <span className="ml-auto text-foreground">{focusedIndex + 1}/{projects.length}</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Category</span>
            <span className="ml-auto text-foreground">{focused.category.split(' · ')[0]}</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Year</span>
            <span className="ml-auto text-foreground">{focused.year}</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Client</span>
            <span className="ml-auto text-foreground truncate max-w-[100px]">{focused.client}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

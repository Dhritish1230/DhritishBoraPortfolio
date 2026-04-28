import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Project } from "@/data/portfolio";
import { useReducedMotion } from "./MotionProvider";
import WordReveal from "./WordReveal";

type Props = {
  projects: Project[];
  totalCount?: number;
};

const CYCLE_MS = 6500;

export default function ProjectGallery({ projects, totalCount }: Props) {
  const total = totalCount ?? projects.length;
  const hasMore = total > projects.length;
  const { reduced } = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);

  const focusedIndex = hoverIndex ?? activeIndex;
  const focused = projects[focusedIndex];

  // Mouse parallax (smoothed)
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 80, damping: 22, mass: 0.7 });
  const smy = useSpring(my, { stiffness: 80, damping: 22, mass: 0.7 });

  const cardRotX = useTransform(smy, [0, 1], reduced ? [0, 0] : [3, -3]);
  const cardRotY = useTransform(smx, [0, 1], reduced ? [0, 0] : [-4, 4]);
  const lift = useTransform(smy, [0, 1], reduced ? [0, 0] : [6, -6]);

  // Scroll-driven number glyph
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const glyphY = useTransform(scrollYProgress, [0, 1], ["18%", "-22%"]);
  const glyphOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.85, 1],
    [0, 1, 1, 0]
  );

  // Auto-cycle
  const [cycleKey, setCycleKey] = useState(0);
  useEffect(() => {
    if (reduced || hoverIndex !== null) return;
    const id = setInterval(() => {
      setDirection(1);
      setActiveIndex((i) => (i + 1) % projects.length);
      setCycleKey((k) => k + 1);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, [reduced, hoverIndex, projects.length]);

  useEffect(() => setCycleKey((k) => k + 1), [activeIndex]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
    my.set(Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)));
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const goTo = (next: number) => {
    setDirection(next > focusedIndex ? 1 : -1);
    setActiveIndex(next);
    setHoverIndex(null);
  };
  const prev = () => goTo((focusedIndex - 1 + projects.length) % projects.length);
  const next = () => goTo((focusedIndex + 1) % projects.length);

  return (
    <section
      ref={sectionRef}
      className="relative px-6 md:px-10 py-24 md:py-32 border-t hairline overflow-hidden"
    >
      {/* faint editorial grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 78%)",
        }}
      />

      {/* Section header — matches WhatIDo pattern */}
      <div className="grid grid-cols-12 gap-6 mb-16 md:mb-20">
        <p className="label-mono col-span-12 md:col-span-2">/ 03 — Selected work</p>
        <WordReveal
          as="h2"
          className="col-span-12 md:col-span-9 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95]"
          text="Recent projects shipped at scale."
          stagger={70}
        />
        <div className="col-span-12 md:col-span-1 flex md:justify-end items-start">
          <p className="label-mono">
            <span className="text-foreground">{String(projects.length).padStart(2, "0")}</span>
            <span className="opacity-50"> / {String(total).padStart(2, "0")}</span>
          </p>
        </div>
      </div>

      <div
        ref={stageRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative grid grid-cols-12 gap-x-6 gap-y-10"
        style={{ perspective: 1600 }}
      >
        {/* GIANT INDEX NUMERAL on left — scroll parallax */}
        <motion.div
          aria-hidden
          className="hidden md:block md:col-span-5 lg:col-span-4 relative"
          style={{ y: glyphY, opacity: glyphOpacity }}
        >
          <div className="sticky top-32">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`num-${focused.slug}`}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.85, ease: [0.7, 0, 0.2, 1] }}
                  className="font-display text-[22vw] lg:text-[18vw] leading-[0.85] tracking-tight"
                  style={{
                    color: "hsl(var(--foreground) / 0.06)",
                    WebkitTextStroke: "1px hsl(var(--foreground) / 0.18)",
                    textShadow: "none",
                  }}
                >
                  {String(focusedIndex + 1).padStart(2, "0")}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Year + meta caption underneath */}
            <div className="mt-2 pl-1 space-y-1">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`year-${focused.slug}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="label-mono"
                >
                  / {focused.year} · {focused.client}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE — Stage + index list stacked */}
        <div className="col-span-12 md:col-span-7 lg:col-span-8 space-y-10">
          {/* STAGE CARD */}
          <motion.div
            className="relative aspect-[5/4] md:aspect-[16/11] border hairline overflow-hidden bg-card/50"
            style={{
              rotateX: cardRotX,
              rotateY: cardRotY,
              y: lift,
              transformStyle: "preserve-3d",
              boxShadow:
                "0 50px 120px -30px hsl(var(--background) / 0.95), inset 0 1px 0 hsl(var(--foreground) / 0.06)",
            }}
          >
            {/* Inner luminance wash that crossfades subtly */}
            <AnimatePresence mode="sync">
              <motion.div
                key={`wash-${focused.slug}`}
                aria-hidden
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
                style={{
                  background:
                    "radial-gradient(120% 80% at 80% 0%, hsl(var(--foreground) / 0.06), transparent 60%), radial-gradient(80% 60% at 0% 100%, hsl(var(--foreground) / 0.04), transparent 60%)",
                }}
              />
            </AnimatePresence>

            {/* Subtle grain */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
              }}
            />

            {/* Layered hairline crosses for depth */}
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/3 bottom-0 w-px bg-foreground/[0.05]" />
              <div className="absolute top-0 left-2/3 bottom-0 w-px bg-foreground/[0.05]" />
              <div className="absolute left-0 right-0 top-1/3 h-px bg-foreground/[0.05]" />
              <div className="absolute left-0 right-0 top-2/3 h-px bg-foreground/[0.05]" />
            </div>

            {/* Cycle progress line at top */}
            <div className="absolute top-0 inset-x-0 h-px bg-foreground/10 z-20">
              <motion.div
                key={cycleKey}
                className="h-full bg-accent origin-left"
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX: hoverIndex === null && !reduced ? 1 : 0,
                }}
                transition={{
                  duration: hoverIndex === null && !reduced ? CYCLE_MS / 1000 : 0,
                  ease: "linear",
                }}
                style={{ transformOrigin: "left" }}
              />
            </div>

            {/* Top meta row */}
            <div className="absolute top-0 inset-x-0 p-5 md:p-7 flex items-start justify-between gap-4 z-10">
              <div className="flex items-center gap-3 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
                <motion.span
                  className="inline-block w-1.5 h-1.5 rounded-full bg-accent"
                  animate={{ opacity: reduced ? 1 : [1, 0.3, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="text-foreground">{focused.year}</span>
                <span className="opacity-40">/</span>
                <span>{focused.client}</span>
              </div>
              <div className="text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
                <span className="text-foreground">
                  {String(focusedIndex + 1).padStart(2, "0")}
                </span>
                <span className="opacity-40"> / {String(projects.length).padStart(2, "0")}</span>
              </div>
            </div>

            {/* Animated content */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={focused.slug}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 24 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: -d * 24 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-x-0 bottom-0 p-5 md:p-8 lg:p-10 z-10"
                style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
              >
                <p className="label-mono mb-3 text-accent">/ {focused.category}</p>

                {/* Title with mask reveal per word */}
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[0.96] max-w-3xl">
                  {focused.title.split(" ").map((word, i) => (
                    <span
                      key={`${focused.slug}-w-${i}`}
                      className="inline-block overflow-hidden align-baseline mr-[0.22em]"
                    >
                      <motion.span
                        className="inline-block"
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{
                          duration: 0.85,
                          ease: [0.7, 0, 0.2, 1],
                          delay: 0.05 + i * 0.05,
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </h3>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="mt-4 md:mt-5 text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed line-clamp-2"
                >
                  {focused.summary}
                </motion.p>

                {/* Metrics — minimal, divided by hairlines */}
                <div className="mt-6 md:mt-8 flex flex-wrap items-stretch divide-x divide-foreground/15 border-y hairline">
                  {focused.metrics.slice(0, 3).map((m, i) => (
                    <motion.div
                      key={`${focused.slug}-m-${i}`}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.45 + i * 0.08,
                      }}
                      className="px-4 md:px-6 py-3 md:py-4 first:pl-0"
                    >
                      <div className="font-display text-2xl md:text-3xl leading-none">
                        {m.value}
                      </div>
                      <div className="text-[9px] font-mono-ui uppercase tracking-[0.2em] text-muted-foreground mt-2">
                        {m.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Stack chips + CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="mt-5 md:mt-6 flex flex-wrap items-center gap-3"
                >
                  <div className="flex flex-wrap gap-1.5">
                    {focused.stack.slice(0, 5).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-1 text-[9px] font-mono-ui uppercase tracking-[0.18em] border hairline text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                    {focused.stack.length > 5 && (
                      <span className="px-2 py-1 text-[9px] font-mono-ui uppercase tracking-[0.18em] text-muted-foreground/60">
                        +{focused.stack.length - 5}
                      </span>
                    )}
                  </div>

                  <Link
                    to={`/work/${focused.slug}`}
                    data-cursor="hover"
                    className="ml-auto inline-flex items-center gap-2 px-4 py-2.5 border hairline text-[11px] font-mono-ui uppercase tracking-[0.22em] hover:bg-foreground hover:text-background hover:border-foreground transition-colors"
                  >
                    <span>Open case</span>
                    <span aria-hidden>→</span>
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Scanline sweep on switch */}
            <motion.div
              key={`sweep-${focused.slug}`}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 -inset-x-1/4 z-20"
              style={{
                background:
                  "linear-gradient(105deg, transparent 42%, hsl(var(--foreground) / 0.08) 50%, transparent 58%)",
              }}
              initial={{ x: "-60%", opacity: 0 }}
              animate={{ x: "60%", opacity: [0, 1, 0] }}
              transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
            />
          </motion.div>

          {/* INDEX LIST under the card — editorial table */}
          <ul className="border-t hairline relative" style={{ perspective: "1400px" }}>
            {projects.map((p, i) => {
              const isActive = i === focusedIndex;
              return (
                <li
                  key={p.slug}
                  onMouseEnter={() => setHoverIndex(i)}
                  onMouseLeave={() => setHoverIndex(null)}
                  className="group relative border-b hairline cursor-pointer"
                  data-cursor="hover"
                >
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    className={`w-full text-left grid grid-cols-12 gap-3 md:gap-6 items-baseline py-4 md:py-5 px-2 md:px-4 transition-colors duration-500 ${
                      isActive ? "bg-foreground/[0.03]" : ""
                    }`}
                  >
                    <span
                      className={`label-mono col-span-2 md:col-span-1 transition-colors ${
                        isActive ? "text-accent" : "text-muted-foreground group-hover:text-accent/80"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <h4
                      className={`col-span-10 md:col-span-7 font-display text-xl md:text-3xl lg:text-4xl leading-[0.98] transition-all duration-500 ${
                        isActive
                          ? "italic font-light translate-x-1 md:translate-x-3"
                          : "group-hover:translate-x-1 md:group-hover:translate-x-2"
                      }`}
                    >
                      {p.title}
                    </h4>

                    <span
                      className={`hidden md:block md:col-span-3 text-[10px] font-mono-ui uppercase tracking-[0.2em] transition-colors ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {p.category.split(" · ")[0]}
                    </span>

                    <span
                      className={`hidden md:block md:col-span-1 text-[10px] font-mono-ui uppercase tracking-[0.2em] md:text-right transition-colors ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {p.year}
                    </span>
                  </button>

                  {/* active line indicator */}
                  <span
                    aria-hidden
                    className={`absolute left-0 top-0 bottom-0 w-[2px] bg-accent origin-top transition-transform duration-500 ${
                      isActive ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                </li>
              );
            })}
          </ul>

          {/* Show more CTA — full-width hairline row that mirrors the index list */}
          {hasMore && (
            <Link
              to="/work"
              data-cursor="hover"
              className="group block border-y hairline -mt-px hover:bg-foreground/[0.04] transition-colors"
            >
              <div className="grid grid-cols-12 gap-3 md:gap-6 items-baseline py-5 md:py-7 px-2 md:px-4">
                <span className="label-mono col-span-2 md:col-span-1 text-accent">→</span>
                <h4 className="col-span-10 md:col-span-7 font-display text-xl md:text-3xl lg:text-4xl leading-[0.98] italic font-light transition-transform duration-500 group-hover:translate-x-1 md:group-hover:translate-x-3">
                  Show all projects
                </h4>
                <span className="hidden md:block md:col-span-3 text-[10px] font-mono-ui uppercase tracking-[0.2em] text-muted-foreground">
                  Full archive
                </span>
                <span className="hidden md:block md:col-span-1 text-[10px] font-mono-ui uppercase tracking-[0.2em] md:text-right text-foreground">
                  +{total - projects.length}
                </span>
              </div>
            </Link>
          )}

          <div className="flex items-center justify-between text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
            <span>{hoverIndex === null ? "Auto-cycling" : "Held"}</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={prev}
                aria-label="Previous"
                data-cursor="hover"
                className="w-8 h-8 border hairline flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
              >
                ←
              </button>
              <button
                onClick={next}
                aria-label="Next"
                data-cursor="hover"
                className="w-8 h-8 border hairline flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

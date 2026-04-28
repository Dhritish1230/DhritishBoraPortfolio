import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import type { Project } from "@/data/portfolio";
import { useReducedMotion } from "./MotionProvider";

type Props = {
  projects: Project[];
};

const PROJECT_PALETTE: Array<{ from: string; via: string; to: string; glow: string }> = [
  { from: "210 100% 60%", via: "260 90% 60%", to: "190 100% 55%", glow: "210 100% 60%" },
  { from: "330 100% 62%", via: "20 100% 60%", to: "45 100% 58%", glow: "340 100% 62%" },
  { from: "150 90% 50%", via: "180 90% 50%", to: "210 90% 60%", glow: "160 90% 55%" },
  { from: "280 90% 65%", via: "320 90% 60%", to: "260 90% 55%", glow: "290 90% 60%" },
  { from: "40 100% 60%", via: "10 100% 60%", to: "350 100% 60%", glow: "30 100% 60%" },
  { from: "170 90% 55%", via: "200 90% 60%", to: "240 90% 65%", glow: "190 90% 60%" },
  { from: "55 100% 58%", via: "85 90% 55%", to: "150 90% 55%", glow: "70 100% 58%" },
  { from: "200 90% 55%", via: "230 90% 60%", to: "275 90% 60%", glow: "215 90% 60%" },
  { from: "0 90% 60%", via: "30 95% 55%", to: "60 95% 55%", glow: "15 95% 58%" },
];

const CYCLE_MS = 6500;

export default function ProjectGallery({ projects }: Props) {
  const { reduced } = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);

  const focusedIndex = hoverIndex ?? activeIndex;
  const focused = projects[focusedIndex];
  const palette = PROJECT_PALETTE[focusedIndex % PROJECT_PALETTE.length];

  // Mouse parallax (smoothed)
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 90, damping: 18, mass: 0.6 });
  const smy = useSpring(my, { stiffness: 90, damping: 18, mass: 0.6 });

  const orbAX = useTransform(smx, [0, 1], ["-8%", "8%"]);
  const orbAY = useTransform(smy, [0, 1], ["-6%", "6%"]);
  const orbBX = useTransform(smx, [0, 1], ["6%", "-6%"]);
  const orbBY = useTransform(smy, [0, 1], ["8%", "-8%"]);

  const cardRotX = useTransform(smy, [0, 1], reduced ? [0, 0] : [6, -6]);
  const cardRotY = useTransform(smx, [0, 1], reduced ? [0, 0] : [-8, 8]);

  // Spotlight position (px relative to stage)
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${spotX}px ${spotY}px, hsl(${palette.glow} / 0.18), transparent 60%)`;

  // Scroll-driven parallax for the year glyph
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const glyphY = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"]);
  const glyphOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0, 0.18, 0.18, 0]);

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

  // Reset cycle progress when active changes
  useEffect(() => {
    setCycleKey((k) => k + 1);
  }, [activeIndex]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(Math.max(0, Math.min(1, px)));
    my.set(Math.max(0, Math.min(1, py)));
    spotX.set(e.clientX - r.left);
    spotY.set(e.clientY - r.top);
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

  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category.split(" · ")[0]))),
    [projects]
  );

  return (
    <section
      ref={sectionRef}
      className="relative px-4 sm:px-6 md:px-10 py-24 md:py-36 border-t hairline overflow-hidden"
    >
      {/* Background grid mesh */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* Floating color orbs (parallax) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -z-10 rounded-full blur-[140px] mix-blend-screen"
        style={{
          width: 620,
          height: 620,
          top: "5%",
          left: "-10%",
          x: orbAX,
          y: orbAY,
          background: `radial-gradient(circle, hsl(${palette.from} / 0.55), transparent 60%)`,
          transition: "background 1.2s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -z-10 rounded-full blur-[160px] mix-blend-screen"
        style={{
          width: 540,
          height: 540,
          bottom: "0%",
          right: "-8%",
          x: orbBX,
          y: orbBY,
          background: `radial-gradient(circle, hsl(${palette.to} / 0.45), transparent 60%)`,
          transition: "background 1.2s cubic-bezier(0.4,0,0.2,1)",
        }}
      />

      {/* Section header */}
      <div className="grid grid-cols-12 gap-6 mb-16 md:mb-24 relative z-10">
        <p className="label-mono col-span-12 md:col-span-2">/ 03 — Atelier</p>
        <div className="col-span-12 md:col-span-8 space-y-5">
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.92] max-w-3xl">
            Selected{" "}
            <span className="italic font-light relative">
              work
              <motion.span
                aria-hidden
                className="absolute -inset-x-1 bottom-1 h-[2px] origin-left"
                style={{
                  background: `linear-gradient(90deg, hsl(${palette.from}), hsl(${palette.to}))`,
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }}
              />
            </span>
            .
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            A living archive of models, agents and dashboards shipped at scale.
            Hover the index — or let it cycle — to step through.
          </p>
        </div>
        <div className="col-span-12 md:col-span-2 flex md:justify-end">
          <div className="text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground space-y-1.5 md:text-right">
            <div className="flex md:justify-end items-center gap-2">
              <motion.span
                className="inline-block w-2 h-2 rounded-full"
                style={{
                  background: `hsl(${palette.glow})`,
                  boxShadow: `0 0 14px hsl(${palette.glow} / 0.85)`,
                }}
                animate={{ scale: reduced ? 1 : [1, 1.4, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <span>Live · {projects.length}</span>
            </div>
            <div>{categories.length} disciplines</div>
            <div className="opacity-70">2024 → 2026</div>
          </div>
        </div>
      </div>

      {/* STAGE */}
      <div
        ref={stageRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative grid grid-cols-12 gap-4 md:gap-6 max-w-[1400px] mx-auto"
        style={{ perspective: 1600 }}
      >
        {/* Spotlight follow */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[28px] -z-0"
          style={{ background: spotlight, opacity: hoverIndex === null ? 0.6 : 1, transition: "opacity 400ms" }}
        />

        {/* LEFT INDEX RAIL */}
        <div className="col-span-12 lg:col-span-4 xl:col-span-3 relative z-10">
          <div className="sticky top-24 backdrop-blur-md bg-background/40 border hairline rounded-2xl p-4 md:p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="label-mono text-foreground/80">/ Index</p>
              <p className="label-mono">
                <span className="text-foreground">{String(focusedIndex + 1).padStart(2, "0")}</span>
                <span className="opacity-50"> / {String(projects.length).padStart(2, "0")}</span>
              </p>
            </div>

            <ul className="relative">
              {/* Animated active indicator line */}
              <motion.div
                aria-hidden
                className="absolute left-0 w-[2px] rounded-full"
                style={{
                  top: 0,
                  height: `calc(100% / ${projects.length})`,
                  background: `linear-gradient(180deg, hsl(${palette.from}), hsl(${palette.to}))`,
                  boxShadow: `0 0 18px hsl(${palette.glow} / 0.6)`,
                }}
                animate={{ y: `${focusedIndex * 100}%` }}
                transition={{ type: "spring", stiffness: 220, damping: 28 }}
              />
              {projects.map((p, i) => {
                const isActive = i === focusedIndex;
                return (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onMouseEnter={() => setHoverIndex(i)}
                      onMouseLeave={() => setHoverIndex(null)}
                      onClick={() => goTo(i)}
                      data-cursor="hover"
                      className="w-full text-left pl-4 pr-2 py-3 group relative"
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono-ui text-[10px] tracking-[0.22em] transition-colors ${
                            isActive ? "text-foreground" : "text-muted-foreground/60 group-hover:text-foreground/70"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h5
                          className={`font-display text-base md:text-lg leading-tight transition-all duration-300 ${
                            isActive
                              ? "text-foreground translate-x-0"
                              : "text-foreground/55 group-hover:text-foreground/85 group-hover:translate-x-1"
                          }`}
                        >
                          {p.title}
                        </h5>
                      </div>
                      <div className="flex items-center gap-2 pl-7 mt-1.5 text-[9px] font-mono-ui uppercase tracking-[0.2em] text-muted-foreground/70">
                        <span>{p.year}</span>
                        <span className="opacity-40">•</span>
                        <span className="line-clamp-1">{p.category.split(" · ")[0]}</span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 pt-4 border-t hairline">
              {/* Cycle progress */}
              <div className="relative h-[2px] bg-foreground/10 overflow-hidden">
                <motion.div
                  key={cycleKey}
                  className="absolute inset-y-0 left-0"
                  style={{
                    background: `linear-gradient(90deg, hsl(${palette.from}), hsl(${palette.to}))`,
                  }}
                  initial={{ width: "0%" }}
                  animate={{ width: hoverIndex === null && !reduced ? "100%" : "0%" }}
                  transition={{
                    duration: hoverIndex === null && !reduced ? CYCLE_MS / 1000 : 0,
                    ease: "linear",
                  }}
                />
              </div>
              <div className="flex items-center justify-between mt-3 text-[10px] font-mono-ui uppercase tracking-[0.2em] text-muted-foreground">
                <span>{hoverIndex === null ? "Auto-cycling" : "Held"}</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={prev}
                    aria-label="Previous project"
                    data-cursor="hover"
                    className="w-7 h-7 border hairline flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
                  >
                    ←
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next project"
                    data-cursor="hover"
                    className="w-7 h-7 border hairline flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — STAGE CARD */}
        <div className="col-span-12 lg:col-span-8 xl:col-span-9 relative z-10">
          <motion.div
            className="relative aspect-[4/3] md:aspect-[16/10] rounded-[28px] border hairline overflow-hidden"
            style={{
              rotateX: cardRotX,
              rotateY: cardRotY,
              transformStyle: "preserve-3d",
              background: `linear-gradient(135deg, hsl(var(--card) / 0.7), hsl(var(--background) / 0.85))`,
              boxShadow: `0 60px 140px -20px hsl(${palette.glow} / 0.35), 0 0 0 1px hsl(var(--hairline)), inset 0 1px 0 hsl(var(--foreground) / 0.06)`,
              transition: "box-shadow 800ms cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            {/* Animated mesh background that crossfades on project switch */}
            <AnimatePresence mode="sync">
              <motion.div
                key={`mesh-${focusedIndex}`}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
                style={{
                  background: `
                    radial-gradient(circle at 20% 20%, hsl(${palette.from} / 0.35), transparent 50%),
                    radial-gradient(circle at 80% 30%, hsl(${palette.via} / 0.28), transparent 55%),
                    radial-gradient(circle at 50% 90%, hsl(${palette.to} / 0.32), transparent 55%)
                  `,
                }}
              />
            </AnimatePresence>

            {/* Subtle moving noise/grain */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
              }}
            />

            {/* Decorative big year glyph */}
            <motion.div
              aria-hidden
              className="absolute -right-4 -top-4 md:right-2 md:top-2 font-display text-[28vw] md:text-[14vw] lg:text-[11vw] leading-none select-none pointer-events-none"
              style={{
                color: `hsl(${palette.glow} / 0.16)`,
                y: glyphY,
                opacity: glyphOpacity,
                textShadow: "none",
                WebkitTextStroke: `1px hsl(${palette.glow} / 0.25)`,
              }}
            >
              {focused.year}
            </motion.div>

            {/* Inner border glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[28px]"
              style={{
                boxShadow: `inset 0 0 80px hsl(${palette.glow} / 0.12)`,
                transition: "box-shadow 800ms cubic-bezier(0.4,0,0.2,1)",
              }}
            />

            {/* Top meta row */}
            <div className="absolute top-0 inset-x-0 p-5 md:p-7 flex items-start justify-between gap-4 z-10">
              <div className="flex items-center gap-3 text-[10px] font-mono-ui uppercase tracking-[0.22em]">
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full"
                  style={{
                    background: `hsl(${palette.glow})`,
                    boxShadow: `0 0 10px hsl(${palette.glow} / 0.85)`,
                  }}
                />
                <span className="text-foreground">{focused.year}</span>
                <span className="opacity-40">/</span>
                <span className="text-muted-foreground">{focused.client}</span>
              </div>
              <div className="hidden md:flex items-center gap-2 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
                <span className="opacity-60">Case</span>
                <span className="text-foreground">
                  {String(focusedIndex + 1).padStart(2, "0")}
                </span>
                <span className="opacity-40">/</span>
                <span>{String(projects.length).padStart(2, "0")}</span>
              </div>
            </div>

            {/* Animated project content (crossfade + slide) */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={focused.slug}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 32, filter: "blur(8px)" }),
                  center: { opacity: 1, x: 0, filter: "blur(0px)" },
                  exit: (d: number) => ({ opacity: 0, x: -d * 32, filter: "blur(8px)" }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-x-0 bottom-0 p-5 md:p-8 lg:p-10 z-10"
                style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
              >
                <p className="label-mono mb-3" style={{ color: `hsl(${palette.glow})` }}>
                  / {focused.category}
                </p>

                {/* Title with mask reveal per word */}
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[0.95] max-w-3xl">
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
                          delay: 0.05 + i * 0.06,
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </h3>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  className="mt-4 md:mt-5 text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed line-clamp-3 md:line-clamp-2"
                >
                  {focused.summary}
                </motion.p>

                {/* Metrics */}
                <div className="mt-5 md:mt-7 flex flex-wrap gap-2.5 md:gap-3">
                  {focused.metrics.slice(0, 3).map((m, i) => (
                    <motion.div
                      key={`${focused.slug}-m-${i}`}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.45 + i * 0.08,
                        ease: [0.4, 0, 0.2, 1],
                      }}
                      className="relative px-3.5 py-2 border hairline backdrop-blur-md bg-background/55 group/metric"
                      style={{ transform: "translateZ(20px)" }}
                    >
                      <div className="font-display text-lg md:text-xl leading-none">
                        {m.value}
                      </div>
                      <div className="text-[9px] font-mono-ui uppercase tracking-[0.2em] text-muted-foreground leading-tight mt-1">
                        {m.label}
                      </div>
                      <div
                        aria-hidden
                        className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 group-hover/metric:scale-x-100 transition-transform duration-500"
                        style={{
                          background: `linear-gradient(90deg, hsl(${palette.from}), hsl(${palette.to}))`,
                        }}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Stack chips + CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
                  className="mt-6 md:mt-8 flex flex-wrap items-center gap-3"
                >
                  <div className="flex flex-wrap gap-1.5">
                    {focused.stack.slice(0, 5).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-1 text-[9px] font-mono-ui uppercase tracking-[0.18em] border hairline bg-background/40 text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                    {focused.stack.length > 5 && (
                      <span className="px-2 py-1 text-[9px] font-mono-ui uppercase tracking-[0.18em] text-muted-foreground/70">
                        +{focused.stack.length - 5}
                      </span>
                    )}
                  </div>

                  <Link
                    to={`/work/${focused.slug}`}
                    data-cursor="hover"
                    className="ml-auto inline-flex items-center gap-2 px-4 py-2.5 border hairline text-[11px] font-mono-ui uppercase tracking-[0.22em] hover:bg-foreground hover:text-background hover:border-foreground transition-colors"
                  >
                    <span>Open case study</span>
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
                background: `linear-gradient(105deg, transparent 40%, hsl(${palette.glow} / 0.18) 50%, transparent 60%)`,
              }}
              initial={{ x: "-60%", opacity: 0 }}
              animate={{ x: "60%", opacity: [0, 1, 0] }}
              transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
            />
          </motion.div>

          {/* Timeline scrubber */}
          <div className="mt-6 md:mt-8 flex items-stretch gap-1.5 md:gap-2">
            {projects.map((p, i) => {
              const isActive = i === focusedIndex;
              return (
                <button
                  key={`tl-${p.slug}`}
                  onClick={() => goTo(i)}
                  onMouseEnter={() => setHoverIndex(i)}
                  onMouseLeave={() => setHoverIndex(null)}
                  data-cursor="hover"
                  className="group flex-1 flex flex-col gap-1.5"
                  aria-label={`Go to ${p.title}`}
                >
                  <div
                    className="h-1 relative overflow-hidden bg-foreground/10 transition-colors group-hover:bg-foreground/15"
                  >
                    <motion.div
                      className="absolute inset-y-0 left-0"
                      initial={false}
                      animate={{ width: isActive ? "100%" : "0%" }}
                      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                      style={{
                        background: isActive
                          ? `linear-gradient(90deg, hsl(${palette.from}), hsl(${palette.to}))`
                          : "hsl(var(--foreground) / 0.4)",
                        boxShadow: isActive
                          ? `0 0 14px hsl(${palette.glow} / 0.6)`
                          : "none",
                      }}
                    />
                  </div>
                  <div
                    className={`hidden md:block text-[9px] font-mono-ui uppercase tracking-[0.18em] transition-colors text-left ${
                      isActive ? "text-foreground" : "text-muted-foreground/60 group-hover:text-foreground/80"
                    }`}
                  >
                    {p.year}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom telemetry bar */}
      <div className="relative z-10 mt-10 md:mt-14 max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 text-[10px] font-mono-ui uppercase tracking-[0.22em]">
        <Telemetry label="Active" value={`${focusedIndex + 1}/${projects.length}`} accent={palette.glow} />
        <Telemetry label="Discipline" value={focused.category.split(" · ")[0]} accent={palette.glow} />
        <Telemetry label="Client" value={focused.client} accent={palette.glow} truncate />
        <Telemetry label="Year" value={focused.year} accent={palette.glow} />
      </div>
    </section>
  );
}

function Telemetry({
  label,
  value,
  accent,
  truncate = false,
}: {
  label: string;
  value: string;
  accent: string;
  truncate?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 border hairline px-3 py-2.5 bg-background/40 backdrop-blur-md overflow-hidden">
      <span
        className="inline-block w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{
          background: `hsl(${accent})`,
          boxShadow: `0 0 8px hsl(${accent} / 0.85)`,
          transition: "background 600ms, box-shadow 600ms",
        }}
      />
      <span className="text-muted-foreground">{label}</span>
      <span
        className={`ml-auto text-foreground ${truncate ? "truncate max-w-[140px]" : ""}`}
        title={value}
      >
        {value}
      </span>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/portfolio";
import { useReducedMotion } from "./MotionProvider";

type Props = {
  projects: Project[];
};

type Blip = {
  project: Project;
  x: number; // % across radar (0-100)
  y: number; // % down radar (0-100)
  bearing: string;
  range: string;
  signal: string;
};

const SLOTS: Array<{ x: number; y: number; bearing: string; range: string; signal: string }> = [
  { x: 30, y: 32, bearing: "318°", range: "0.62 KM", signal: "-38 dBm" },
  { x: 72, y: 28, bearing: "044°", range: "1.18 KM", signal: "-44 dBm" },
  { x: 24, y: 70, bearing: "228°", range: "1.42 KM", signal: "-52 dBm" },
  { x: 76, y: 68, bearing: "126°", range: "0.84 KM", signal: "-41 dBm" },
  { x: 50, y: 18, bearing: "002°", range: "1.96 KM", signal: "-58 dBm" },
  { x: 18, y: 50, bearing: "270°", range: "1.74 KM", signal: "-49 dBm" },
];

export default function ProjectOrbit({ projects }: Props) {
  const { reduced } = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [sweepAngle, setSweepAngle] = useState(0);
  const [scanLine, setScanLine] = useState(0);
  const [clock, setClock] = useState(() => new Date());
  const radarRef = useRef<HTMLDivElement>(null);

  const blips: Blip[] = useMemo(
    () =>
      projects.map((project, i) => ({
        project,
        ...SLOTS[i % SLOTS.length],
      })),
    [projects]
  );

  // Animated radar sweep
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      // Full rotation every 4 seconds = 90 deg/s
      setSweepAngle((a) => (a + (dt / 1000) * 90) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  // Animated scan line for active project card
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setScanLine((s) => (s + 1) % 100), 40);
    return () => clearInterval(id);
  }, [reduced]);

  // Live clock
  useEffect(() => {
    const id = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Auto-cycle highlighted project (paused on hover)
  useEffect(() => {
    if (reduced || hoverIndex !== null) return;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % blips.length);
    }, 4500);
    return () => clearInterval(id);
  }, [reduced, hoverIndex, blips.length]);

  const focusedIndex = hoverIndex ?? activeIndex;
  const focused = blips[focusedIndex];

  // Detect when sweep passes a blip → trigger ping
  const blipAngle = (b: Blip) => {
    const dx = b.x - 50;
    const dy = b.y - 50;
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (angle < 0) angle += 360;
    return angle;
  };

  const timeStr = clock.toUTCString().split(" ")[4] + " UTC";
  const dateStr = `${clock.getUTCFullYear()}.${String(clock.getUTCMonth() + 1).padStart(2, "0")}.${String(clock.getUTCDate()).padStart(2, "0")}`;

  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32 border-t hairline overflow-hidden">
      {/* Section header */}
      <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16 relative z-10">
        <p className="label-mono col-span-12 md:col-span-2">/ 03A — RADAR</p>
        <div className="col-span-12 md:col-span-8 space-y-4">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.94] max-w-3xl">
            Targets acquired.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            A live tactical view of the projects in flight — sweep the radar, lock a target, open the dossier.
          </p>
        </div>
        <div className="col-span-12 md:col-span-2 flex md:justify-end">
          <div className="text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground space-y-1 md:text-right">
            <div className="flex md:justify-end gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent)/0.8)]" />
              <span>Uplink secure</span>
            </div>
            <div>{timeStr}</div>
            <div>{dateStr}</div>
          </div>
        </div>
      </div>

      {/* Console grid: HUD top row | radar + targets list | HUD bottom row */}
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top HUD strip */}
        <div className="hidden md:grid grid-cols-4 gap-6 mb-4 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
          <HudStat label="Scan mode" value="ACTIVE" accent />
          <HudStat label="Targets" value={String(blips.length).padStart(2, "0")} />
          <HudStat label="Frequency" value="60.00 Hz" />
          <HudStat label="Operator" value="DB-001" />
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* Radar */}
          <div className="col-span-12 lg:col-span-8">
            <div
              ref={radarRef}
              className="radar-frame relative aspect-square w-full mx-auto max-w-[640px]"
            >
              {/* Corner brackets */}
              <span className="radar-corner radar-corner--tl" />
              <span className="radar-corner radar-corner--tr" />
              <span className="radar-corner radar-corner--bl" />
              <span className="radar-corner radar-corner--br" />

              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <radialGradient id="radarFill" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="hsl(var(--accent) / 0.10)" />
                    <stop offset="60%" stopColor="hsl(var(--accent) / 0.04)" />
                    <stop offset="100%" stopColor="hsl(var(--background) / 0)" />
                  </radialGradient>
                  <linearGradient id="sweepGrad" x1="50%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="hsl(var(--accent) / 0.85)" />
                    <stop offset="100%" stopColor="hsl(var(--accent) / 0)" />
                  </linearGradient>
                  <pattern
                    id="radarGrid"
                    width="5"
                    height="5"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 5 0 L 0 0 0 5"
                      fill="none"
                      stroke="hsl(var(--foreground) / 0.06)"
                      strokeWidth="0.15"
                    />
                  </pattern>
                  <clipPath id="radarClip">
                    <circle cx="50" cy="50" r="48" />
                  </clipPath>
                </defs>

                {/* Outer face */}
                <circle cx="50" cy="50" r="48" fill="url(#radarFill)" stroke="hsl(var(--accent) / 0.45)" strokeWidth="0.25" />
                <g clipPath="url(#radarClip)">
                  <rect x="0" y="0" width="100" height="100" fill="url(#radarGrid)" />
                </g>

                {/* Concentric rings */}
                {[12, 24, 36, 48].map((r, i) => (
                  <circle
                    key={r}
                    cx="50"
                    cy="50"
                    r={r}
                    fill="none"
                    stroke="hsl(var(--accent) / 0.22)"
                    strokeWidth={i === 3 ? 0.18 : 0.12}
                    strokeDasharray={i === 1 ? "0.6 0.6" : undefined}
                  />
                ))}

                {/* Range labels */}
                {[12, 24, 36].map((r, i) => (
                  <text
                    key={r}
                    x="50"
                    y={50 - r - 0.6}
                    textAnchor="middle"
                    fill="hsl(var(--muted-foreground) / 0.6)"
                    fontSize="1.6"
                    fontFamily="'JetBrains Mono', monospace"
                    letterSpacing="0.15"
                  >
                    {`${(i + 1) * 0.5}KM`}
                  </text>
                ))}

                {/* Crosshairs */}
                <line x1="50" y1="2" x2="50" y2="98" stroke="hsl(var(--accent) / 0.25)" strokeWidth="0.12" />
                <line x1="2" y1="50" x2="98" y2="50" stroke="hsl(var(--accent) / 0.25)" strokeWidth="0.12" />

                {/* Diagonal guides */}
                <line x1="14.6" y1="14.6" x2="85.4" y2="85.4" stroke="hsl(var(--foreground) / 0.08)" strokeWidth="0.1" strokeDasharray="0.5 0.7" />
                <line x1="85.4" y1="14.6" x2="14.6" y2="85.4" stroke="hsl(var(--foreground) / 0.08)" strokeWidth="0.1" strokeDasharray="0.5 0.7" />

                {/* Cardinal markers */}
                {[
                  { x: 50, y: 4.6, t: "N" },
                  { x: 95.4, y: 50.8, t: "E" },
                  { x: 50, y: 97.4, t: "S" },
                  { x: 4.6, y: 50.8, t: "W" },
                ].map((c) => (
                  <text
                    key={c.t}
                    x={c.x}
                    y={c.y}
                    textAnchor="middle"
                    fill="hsl(var(--foreground) / 0.7)"
                    fontSize="2.2"
                    fontFamily="'JetBrains Mono', monospace"
                    fontWeight="600"
                  >
                    {c.t}
                  </text>
                ))}

                {/* Bearing tick marks */}
                {Array.from({ length: 36 }).map((_, i) => {
                  const a = (i * 10 * Math.PI) / 180;
                  const inner = i % 3 === 0 ? 45 : 46.5;
                  const x1 = 50 + Math.sin(a) * inner;
                  const y1 = 50 - Math.cos(a) * inner;
                  const x2 = 50 + Math.sin(a) * 48;
                  const y2 = 50 - Math.cos(a) * 48;
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="hsl(var(--accent) / 0.55)"
                      strokeWidth={i % 3 === 0 ? 0.22 : 0.12}
                    />
                  );
                })}

                {/* Sweep arc */}
                <g
                  style={{
                    transform: `rotate(${sweepAngle}deg)`,
                    transformOrigin: "50px 50px",
                    transition: reduced ? "none" : undefined,
                  }}
                >
                  <path
                    d={describeArc(50, 50, 47.5, -60, 0)}
                    fill="hsl(var(--accent) / 0.18)"
                    stroke="none"
                  />
                  <line
                    x1="50"
                    y1="50"
                    x2="97.5"
                    y2="50"
                    stroke="url(#sweepGrad)"
                    strokeWidth="0.45"
                  />
                </g>

                {/* Center hub */}
                <circle cx="50" cy="50" r="1.4" fill="hsl(var(--accent))" />
                <circle cx="50" cy="50" r="2.6" fill="none" stroke="hsl(var(--accent) / 0.6)" strokeWidth="0.18" />

                {/* Blips */}
                {blips.map((b, i) => {
                  const isActive = i === focusedIndex;
                  const a = blipAngle(b);
                  const diff = ((sweepAngle - a) % 360 + 360) % 360;
                  const lit = !reduced && diff < 60;
                  const litStrength = lit ? 1 - diff / 60 : 0;
                  return (
                    <g key={b.project.slug}>
                      {/* Sweep glow */}
                      {lit && (
                        <circle
                          cx={b.x}
                          cy={b.y}
                          r={2.2 + litStrength * 1.4}
                          fill="hsl(var(--accent))"
                          opacity={litStrength * 0.55}
                        />
                      )}
                      {/* Pulsing ring for active */}
                      {isActive && (
                        <>
                          <circle
                            cx={b.x}
                            cy={b.y}
                            r={3.5}
                            fill="none"
                            stroke="hsl(var(--accent) / 0.9)"
                            strokeWidth="0.25"
                            className={reduced ? "" : "radar-blip-pulse"}
                          />
                          <circle
                            cx={b.x}
                            cy={b.y}
                            r={5.2}
                            fill="none"
                            stroke="hsl(var(--accent) / 0.4)"
                            strokeWidth="0.18"
                            className={reduced ? "" : "radar-blip-pulse-slow"}
                          />
                        </>
                      )}
                      <circle
                        cx={b.x}
                        cy={b.y}
                        r={isActive ? 1.4 : 0.9}
                        fill={isActive ? "hsl(var(--accent))" : "hsl(var(--foreground) / 0.85)"}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Interactive blip overlay (HTML, on top of SVG) */}
              <div className="absolute inset-0">
                {blips.map((b, i) => {
                  const isActive = i === focusedIndex;
                  return (
                    <button
                      type="button"
                      key={b.project.slug}
                      onMouseEnter={() => setHoverIndex(i)}
                      onMouseLeave={() => setHoverIndex(null)}
                      onFocus={() => setActiveIndex(i)}
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Focus ${b.project.title}`}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group"
                      style={{ left: `${b.x}%`, top: `${b.y}%` }}
                    >
                      {/* Hover hit area */}
                      <span className="absolute -inset-4 rounded-full" />

                      {/* Bracket markers when active */}
                      {isActive && (
                        <>
                          <span className="radar-bracket radar-bracket--tl" />
                          <span className="radar-bracket radar-bracket--tr" />
                          <span className="radar-bracket radar-bracket--bl" />
                          <span className="radar-bracket radar-bracket--br" />
                        </>
                      )}

                      {/* Floating label */}
                      <span
                        className={`absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap text-[9px] font-mono-ui uppercase tracking-[0.18em] transition-all duration-300 ${
                          isActive
                            ? "text-accent opacity-100 translate-x-0"
                            : "text-muted-foreground opacity-60 group-hover:opacity-100"
                        }`}
                      >
                        T-{String(i + 1).padStart(2, "0")} · {b.bearing}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Faint scanlines overlay */}
              <div className="radar-scanlines pointer-events-none absolute inset-0 rounded-full" />
            </div>
          </div>

          {/* Targets list */}
          <div className="col-span-12 lg:col-span-4">
            <div className="hud-panel h-full flex flex-col">
              <div className="hud-panel-header">
                <span className="label-mono text-accent">/ Acquired targets</span>
                <span className="label-mono text-muted-foreground">{String(blips.length).padStart(2, "0")} LOCKED</span>
              </div>
              <ul className="flex-1 divide-y hairline">
                {blips.map((b, i) => {
                  const isActive = i === focusedIndex;
                  return (
                    <li key={b.project.slug}>
                      <button
                        type="button"
                        onMouseEnter={() => setHoverIndex(i)}
                        onMouseLeave={() => setHoverIndex(null)}
                        onFocus={() => setActiveIndex(i)}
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
                            {b.project.title}
                          </span>
                          <span className="mt-1 block text-[10px] font-mono-ui uppercase tracking-[0.18em]">
                            {b.bearing} · {b.range} · {b.signal}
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

        {/* Active target dossier */}
        <div className="mt-4 md:mt-6">
          <div className="hud-panel relative overflow-hidden">
            {!reduced && (
              <span
                className="pointer-events-none absolute inset-x-0 h-px bg-accent/40"
                style={{ top: `${scanLine}%` }}
                aria-hidden
              />
            )}
            <div className="hud-panel-header">
              <span className="label-mono text-accent">/ Active dossier</span>
              <span className="label-mono text-muted-foreground">
                T-{String(focusedIndex + 1).padStart(2, "0")} · {focused.bearing}
              </span>
            </div>
            <div className="grid grid-cols-12 gap-6 px-4 md:px-6 py-6 md:py-7">
              <div className="col-span-12 md:col-span-7 space-y-3">
                <div className="flex items-center gap-3 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
                  <span>{focused.project.year}</span>
                  <span className="opacity-40">/</span>
                  <span>{focused.project.client}</span>
                  <span className="opacity-40">/</span>
                  <span className="text-accent">{focused.project.category}</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl leading-[0.96]">
                  {focused.project.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-xl">
                  {focused.project.summary}
                </p>
                <Link
                  to={`/work/${focused.project.slug}`}
                  className="inline-flex items-center gap-3 mt-2 px-5 py-3 border hairline text-[11px] font-mono-ui uppercase tracking-[0.22em] hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
                >
                  <span>Open dossier</span>
                  <span aria-hidden>→</span>
                </Link>
              </div>
              <div className="col-span-12 md:col-span-5 grid grid-cols-3 gap-3">
                {focused.project.metrics.slice(0, 3).map((m) => (
                  <div
                    key={m.label}
                    className="border hairline p-3 md:p-4 bg-background/40 backdrop-blur-sm"
                  >
                    <div className="font-display text-2xl md:text-3xl leading-none">
                      {m.value}
                    </div>
                    <div className="mt-2 text-[9px] font-mono-ui uppercase tracking-[0.18em] text-muted-foreground leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom HUD strip */}
        <div className="hidden md:grid grid-cols-4 gap-6 mt-4 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
          <HudStat label="Bearing" value={focused.bearing} accent />
          <HudStat label="Range" value={focused.range} />
          <HudStat label="Signal" value={focused.signal} />
          <HudStat label="Status" value="TRACKING" accent />
        </div>
      </div>
    </section>
  );
}

function HudStat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
      <span className={`inline-block w-1.5 h-1.5 rounded-full ${accent ? "bg-accent shadow-[0_0_8px_hsl(var(--accent)/0.8)]" : "bg-muted-foreground/60"}`} />
      <span className="text-muted-foreground">{label}</span>
      <span className="ml-auto text-foreground">{value}</span>
    </div>
  );
}

// SVG arc helper
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}
function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

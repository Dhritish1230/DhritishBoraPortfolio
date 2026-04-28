import { useEffect, useState } from "react";

export default function IntroLoader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (done) return;
    let raf = 0;
    const start = performance.now();
    const dur = 650;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setPct(Math.floor(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => setDone(true), 120);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [done]);

  if (done) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col justify-between px-6 md:px-10 py-8 fade-in">
      <div className="flex justify-between font-mono-ui text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span>Dhritish Bora</span>
        <span>Portfolio · 2026</span>
      </div>

      <div className="flex flex-col items-start">
        <p className="label-mono mb-6">Loading</p>
        <div className="font-display text-[22vw] md:text-[14vw] leading-none tabular-nums">
          {String(pct).padStart(3, "0")}
        </div>
      </div>

      <div>
        <div className="h-px w-full bg-hairline overflow-hidden">
          <div
            className="h-full bg-foreground transition-[width] duration-100"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between mt-3 font-mono-ui text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>Data · ML · Product</span>
          <span>{pct}%</span>
        </div>
      </div>
    </div>
  );
}

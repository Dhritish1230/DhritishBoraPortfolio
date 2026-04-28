import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experience } from "@/data/portfolio";
import WordReveal from "./WordReveal";
import Reveal from "./Reveal";

/**
 * Experience timeline — editorial table.
 * Vertical hairline rail on left with animated dot per role.
 * Hover any row to reveal bullet detail; matches the WhatIDo + Project list pattern.
 */
export default function ExperienceTimeline() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32 border-t hairline overflow-hidden">
      {/* faint editorial grid */}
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

      <div className="grid grid-cols-12 gap-6 mb-16 md:mb-20">
        <p className="label-mono col-span-12 md:col-span-2">/ 04 — Trajectory</p>
        <WordReveal
          as="h2"
          className="col-span-12 md:col-span-9 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95]"
          text="Where I have shipped, in order."
          stagger={70}
        />
        <div className="col-span-12 md:col-span-1 flex md:justify-end items-start">
          <p className="label-mono">
            <span className="text-foreground">{String(experience.length).padStart(2, "0")}</span>
            <span className="opacity-50"> Roles</span>
          </p>
        </div>
      </div>

      <div className="relative grid grid-cols-12 gap-6">
        {/* Vertical timeline rail (left) */}
        <div className="hidden md:block md:col-span-1 relative">
          <div className="sticky top-32 h-[60vh]">
            {/* base rail */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-foreground/10" />
            {/* progress fill */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-px bg-accent origin-top"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-200px" }}
              transition={{ duration: 1.6, ease: [0.7, 0, 0.2, 1] }}
              style={{ transformOrigin: "top" }}
            />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-accent rounded-full shadow-[0_0_12px_hsl(var(--accent)/0.85)]" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 border border-accent rounded-full" />
          </div>
        </div>

        {/* Roles list */}
        <ul
          className="col-span-12 md:col-span-11 border-t hairline relative"
          style={{ perspective: "1400px" }}
        >
          {experience.map((role, i) => {
            const isActive = activeIndex === i;
            return (
              <Reveal key={`${role.org}-${i}`} delay={i * 70}>
                <li
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  data-cursor="hover"
                  className="group relative border-b hairline cursor-pointer"
                >
                  {/* active line indicator */}
                  <span
                    aria-hidden
                    className={`absolute left-0 top-0 bottom-0 w-[2px] bg-accent origin-top transition-transform duration-500 ${
                      isActive ? "scale-y-100" : "scale-y-0"
                    }`}
                  />

                  {/* Header row */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isActive ? null : i)}
                    className={`w-full text-left grid grid-cols-12 gap-3 md:gap-6 items-baseline py-7 md:py-9 px-2 md:px-5 transition-colors duration-500 ${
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

                    <div className="col-span-10 md:col-span-7">
                      <h3
                        className={`font-display text-3xl md:text-5xl lg:text-6xl leading-[0.96] transition-all duration-500 ${
                          isActive
                            ? "italic font-light translate-x-1 md:translate-x-3"
                            : "group-hover:translate-x-1 md:group-hover:translate-x-2"
                        }`}
                      >
                        {role.role}
                      </h3>
                      <p className="mt-2 md:mt-3 text-sm md:text-base text-muted-foreground">
                        {role.org}
                      </p>
                    </div>

                    <div className="hidden md:block md:col-span-3 md:text-right">
                      <p
                        className={`text-[10px] font-mono-ui uppercase tracking-[0.22em] transition-colors ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {role.period}
                      </p>
                    </div>

                    <div className="hidden md:flex md:col-span-1 md:justify-end items-center">
                      <span
                        aria-hidden
                        className={`inline-flex items-center justify-center w-7 h-7 border transition-all duration-500 ${
                          isActive
                            ? "bg-accent text-accent-foreground border-accent rotate-45"
                            : "border-foreground/20 text-muted-foreground"
                        }`}
                      >
                        <span className={`block transition-transform duration-500 ${isActive ? "-rotate-45" : ""}`}>
                          +
                        </span>
                      </span>
                    </div>
                  </button>

                  {/* Mobile period */}
                  <div className="md:hidden px-2 pb-3 -mt-2">
                    <p className="text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
                      {role.period}
                    </p>
                  </div>

                  {/* Expanded bullets */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
                          opacity: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-12 gap-3 md:gap-6 px-2 md:px-5 pb-8 md:pb-10">
                          <div className="col-span-12 md:col-span-1" />
                          <ul className="col-span-12 md:col-span-10 space-y-3">
                            {role.bullets.map((b, bi) => (
                              <motion.li
                                key={bi}
                                initial={{ opacity: 0, x: -16 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.45,
                                  delay: 0.1 + bi * 0.07,
                                  ease: [0.4, 0, 0.2, 1],
                                }}
                                className="flex gap-3 md:gap-4 text-sm md:text-base text-muted-foreground leading-relaxed"
                              >
                                <span className="font-mono-ui text-[10px] tracking-[0.22em] text-accent pt-1.5 md:pt-2 flex-shrink-0">
                                  {String(bi + 1).padStart(2, "0")}
                                </span>
                                <span className="text-foreground/85">{b}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

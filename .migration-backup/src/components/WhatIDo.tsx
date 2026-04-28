import { useState } from "react";
import { services } from "@/data/portfolio";
import WordReveal from "./WordReveal";
import Reveal from "./Reveal";

/**
 * "What I do" — large stacked rows with a 3D tilt/lift on hover.
 * No popup images. Pure typography + depth.
 */
export default function WhatIDo() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32">
      <div className="grid grid-cols-12 gap-6 mb-16">
        <p className="label-mono col-span-12 md:col-span-2">/ 02 — What I do</p>
        <WordReveal
          as="h2"
          className="col-span-12 md:col-span-9 font-display text-5xl md:text-7xl leading-[0.95]"
          text="Four ways I turn raw data into business velocity."
          stagger={70}
        />
      </div>

      <ul
        className="border-t hairline relative"
        style={{ perspective: "1400px" }}
      >
        {services.map((s, i) => {
          const isActive = activeIndex === i;
          return (
            <Reveal key={s.n} delay={i * 60}>
              <li
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
                data-cursor="hover"
                className="group relative border-b hairline cursor-pointer tilt-3d"
              >
                <div
                  className={`grid grid-cols-12 gap-6 items-baseline py-8 md:py-10 px-2 md:px-4 transition-colors duration-500 ${
                    isActive ? "bg-foreground/[0.03]" : ""
                  }`}
                >
                  <span className="label-mono col-span-2 md:col-span-1 text-muted-foreground group-hover:text-accent transition-colors">
                    {s.n}
                  </span>
                  <h3
                    className={`col-span-10 md:col-span-7 font-display text-4xl md:text-6xl lg:text-7xl leading-[0.95] transition-all duration-500 ${
                      isActive
                        ? "italic font-light translate-x-2 md:translate-x-4"
                        : ""
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p className="hidden md:block md:col-span-4 text-sm text-muted-foreground leading-relaxed">
                    {s.body}
                  </p>
                  <p className="md:hidden col-span-12 text-sm text-muted-foreground leading-relaxed mt-2">
                    {s.body}
                  </p>
                </div>
              </li>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

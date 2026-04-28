import { Link } from "react-router-dom";
import Marquee from "@/components/Marquee";
import SkillsMarquee from "@/components/SkillsMarquee";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import ProjectRow from "@/components/ProjectRow";
import WhatIDo from "@/components/WhatIDo";
import Tilt3D from "@/components/Tilt3D";
import ProjectGallery from "@/components/ProjectGallery";
import { profile, projects } from "@/data/portfolio";

export default function Home() {
  const featured = projects.slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] px-6 md:px-10 pt-24 md:pt-32 pb-20 flex flex-col justify-center">
        {/* Local readability scrim behind hero text only */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 32% 48%, hsl(var(--background) / 0.96), hsl(var(--background) / 0.85) 48%, transparent 76%)",
          }}
        />
        <div className="grid grid-cols-12 gap-6 mb-10">
          <p className="label-mono col-span-12 md:col-span-2">/ 01 — Index</p>
          <p className="label-mono col-span-12 md:col-span-3 md:col-start-10 md:text-right">
            {profile.location}
          </p>
        </div>

        <h1 className="font-display text-[13vw] md:text-[7.4vw] leading-[0.9] max-w-[11ch] drop-shadow-[0_18px_70px_hsl(var(--background))]">
          <WordReveal as="span" className="block" text="Data into" immediate stagger={110} delay={200} />
          <WordReveal as="span" className="block italic font-light" text="decisions," immediate stagger={110} delay={500} />
          <WordReveal as="span" className="block" text="models into" immediate stagger={110} delay={750} />
          <WordReveal as="span" className="block italic font-light" text="outcomes." immediate stagger={110} delay={1050} />
        </h1>

        <div className="grid grid-cols-12 gap-6 mt-10 md:mt-0 md:-translate-y-10">
          <div className="col-span-12 md:col-span-5 md:col-start-8 bg-background/72 backdrop-blur-md border hairline p-5 md:p-6 shadow-[0_30px_90px_hsl(var(--background)/0.55)]">
            <p className="label-mono mb-4">/ Currently</p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              {profile.intro}
            </p>
            <Link
              to="/work"
              className="inline-flex items-center gap-3 mt-8 font-mono-ui text-xs uppercase tracking-[0.2em] border-b hairline pb-1 hover:text-accent transition-colors"
            >
              See selected work →
            </Link>
          </div>
        </div>
      </section>

      <Marquee
        items={["Predictive Models", "NLP Systems", "Analytics", "Dashboards", "Propensity", "Segmentation"]}
      />

      {/* SKILLS MARQUEE */}
      <section className="py-10">
        <Reveal variant="fade">
          <p className="label-mono px-6 md:px-10 mb-6">/ Stack — In motion</p>
        </Reveal>
        <SkillsMarquee />
      </section>

      <WhatIDo />

      <ProjectGallery projects={featured} />

      {/* SELECTED WORK */}
      <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <p className="label-mono col-span-12 md:col-span-2">/ 03 — Selected Work</p>
          <WordReveal
            as="h2"
            className="col-span-12 md:col-span-9 font-display text-5xl md:text-7xl leading-[0.95]"
            text="Recent projects shipped at scale."
            stagger={80}
          />
        </div>

        <ul className="border-t hairline">
          {featured.map((p, i) => (
            <ProjectRow key={p.slug} project={p} index={i} size="md" />
          ))}
        </ul>

        <Reveal className="mt-12">
          <Link
            to="/work"
            className="font-mono-ui text-xs uppercase tracking-[0.2em] border-b hairline pb-1 hover:text-accent transition-colors"
          >
            View all projects →
          </Link>
        </Reveal>
      </section>

      {/* CONTACT / INQUIRE */}
      <section
        className="px-6 md:px-10 py-24 md:py-32 border-t hairline"
        style={{ perspective: "1400px" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, hsl(var(--background) / 0.25), transparent 44%), linear-gradient(to bottom, hsl(var(--background) / 0.85), hsl(var(--background) / 0.75) 24%, hsl(var(--background) / 0.9) 100%)",
          }}
        />
        <div className="grid grid-cols-12 gap-6 mb-16">
          <p className="label-mono col-span-12 md:col-span-2">/ 04 — Contact</p>
          <p className="label-mono col-span-12 md:col-span-3 md:col-start-10 md:text-right">
            Open to opportunities
          </p>
        </div>

        <WordReveal
          as="h2"
          className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.92] mb-16"
          text="Have a problem worth solving?"
          stagger={90}
        />

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6 grid sm:grid-cols-2 gap-6">
            <Tilt3D max={10} lift={20}>
              <a
                href={`mailto:${profile.email}`}
                className="block border hairline p-6 bg-card/72 backdrop-blur-md hover:border-foreground transition-colors"
                data-cursor="hover"
              >
                <p className="label-mono mb-3">/ Email</p>
                <p className="text-lg break-all">{profile.email}</p>
              </a>
            </Tilt3D>
            <Tilt3D max={10} lift={20}>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="block border hairline p-6 bg-card/72 backdrop-blur-md hover:border-foreground transition-colors"
                data-cursor="hover"
              >
                <p className="label-mono mb-3">/ Phone</p>
                <p className="text-lg">{profile.phone}</p>
              </a>
            </Tilt3D>
          </div>

          <div className="col-span-12 md:col-span-5 md:col-start-8 flex flex-col justify-between gap-8">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Currently taking on projects in predictive modeling, NLP systems
              and analytics infrastructure. Let's build something measurable.
            </p>
            <Link
              to="/contact"
              data-cursor="hover"
              className="self-start font-mono-ui text-xs uppercase tracking-[0.2em] border hairline px-8 py-4 hover:bg-foreground hover:text-background transition-colors"
            >
              Start a conversation →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

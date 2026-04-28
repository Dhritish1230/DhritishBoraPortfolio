import { profile, experience, skills, certifications, education } from "@/data/portfolio";
import WordReveal from "@/components/WordReveal";

export default function About() {
  return (
    <>
      <section className="px-6 md:px-10 pt-16 md:pt-28 pb-20">
        <div className="grid grid-cols-12 gap-6 mb-10">
          <p className="label-mono col-span-12 md:col-span-2">/ 03 — About</p>
          <p className="label-mono col-span-12 md:col-span-3 md:col-start-10 md:text-right">
            {profile.location}
          </p>
        </div>

        <h1 className="font-display text-[12vw] md:text-[9vw] leading-[0.9]">
          <WordReveal as="span" className="block" text="Hi, I'm" immediate stagger={120} delay={150} />
          <WordReveal as="span" className="block italic font-light" text="Dhritish." immediate stagger={120} delay={500} />
        </h1>

        <div className="grid grid-cols-12 gap-6 mt-16">
          <div className="col-span-12 md:col-span-6 md:col-start-6">
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>
            <p className="mt-6 text-xl md:text-2xl leading-relaxed text-muted-foreground">
              I'm currently a B.Tech IT student at MAHE Bengaluru, working as a Product & Market
              Analyst building ML systems that move real business metrics.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="px-6 md:px-10 py-24 border-t hairline">
        <div className="grid grid-cols-12 gap-6 mb-12">
          <p className="label-mono col-span-12 md:col-span-2">/ Experience</p>
          <h2 className="col-span-12 md:col-span-9 font-display text-5xl md:text-7xl leading-[0.95]">
            Where I've<br /><span className="italic">shipped.</span>
          </h2>
        </div>

        <ul className="border-t hairline">
          {experience.map((e, i) => (
            <li key={i} className="grid grid-cols-12 gap-6 py-10 border-b hairline">
              <p className="label-mono col-span-12 md:col-span-2">{e.period}</p>
              <div className="col-span-12 md:col-span-9">
                <h3 className="font-display text-3xl md:text-4xl">{e.role}</h3>
                <p className="text-muted-foreground mt-1 mb-5">{e.org}</p>
                <ul className="space-y-2">
                  {e.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-base md:text-lg leading-relaxed">
                      <span className="label-mono pt-2">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section className="px-6 md:px-10 py-24 border-t hairline">
        <div className="grid grid-cols-12 gap-6 mb-12">
          <p className="label-mono col-span-12 md:col-span-2">/ Skills</p>
          <h2 className="col-span-12 md:col-span-9 font-display text-5xl md:text-7xl leading-[0.95]">
            Toolkit.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 border-t hairline">
          {Object.entries(skills).map(([k, v]) => (
            <div key={k} className="p-8 md:p-10 border-b hairline md:[&:nth-child(odd)]:border-r">
              <p className="label-mono mb-4">{k}</p>
              <ul className="flex flex-wrap gap-2">
                {v.map((s) => (
                  <li
                    key={s}
                    className="font-mono-ui text-xs uppercase tracking-[0.18em] px-3 py-2 border hairline"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education + Certs */}
      <section className="px-6 md:px-10 py-24 border-t hairline grid md:grid-cols-2 gap-12">
        <div>
          <p className="label-mono mb-6">/ Education</p>
          <ul className="space-y-8">
            {education.map((e) => (
              <li key={e.school} className="border-b hairline pb-6">
                <p className="font-display text-2xl md:text-3xl">{e.school}</p>
                <p className="text-muted-foreground mt-1">{e.program}</p>
                <p className="label-mono mt-2">{e.period}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-mono mb-6">/ Certifications</p>
          <ul className="space-y-3">
            {certifications.map((c) => (
              <li key={c} className="border-b hairline pb-3 leading-relaxed">{c}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

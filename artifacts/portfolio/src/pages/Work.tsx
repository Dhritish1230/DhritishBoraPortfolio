import { projects } from "@/data/portfolio";
import ProjectRow from "@/components/ProjectRow";
import WordReveal from "@/components/WordReveal";

export default function Work() {
  return (
    <section className="px-6 md:px-10 pt-16 md:pt-28 pb-20">
      <div className="grid grid-cols-12 gap-6 mb-10">
        <p className="label-mono col-span-12 md:col-span-2">/ 02 — Work</p>
        <p className="label-mono col-span-12 md:col-span-3 md:col-start-10 md:text-right">
          {projects.length} projects
        </p>
      </div>

      <h1 className="font-display text-[14vw] md:text-[10vw] leading-[0.9] mb-20">
        <WordReveal as="span" className="block" text="Selected" immediate stagger={120} delay={150} />
        <WordReveal as="span" className="block italic font-light" text="work." immediate stagger={120} delay={500} />
      </h1>

      <ul className="border-t hairline">
        {projects.map((p, i) => (
          <ProjectRow key={p.slug} project={p} index={i} size="lg" />
        ))}
      </ul>
    </section>
  );
}

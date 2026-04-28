import { Link, useParams } from "react-router-dom";
import { projects } from "@/data/portfolio";

export default function ProjectDetail() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];

  if (!p) {
    return (
      <section className="px-6 md:px-10 py-32 text-center">
        <p className="label-mono mb-4">404</p>
        <h1 className="font-display text-6xl mb-8">Project not found.</h1>
        <Link to="/work" className="font-mono-ui text-xs uppercase tracking-[0.2em] border-b hairline pb-1">
          Back to work →
        </Link>
      </section>
    );
  }

  const next = projects[(idx + 1) % projects.length];

  return (
    <article>
      <header className="px-6 md:px-10 pt-16 md:pt-28 pb-20 border-b hairline">
        <div className="grid grid-cols-12 gap-6 mb-10">
          <p className="label-mono col-span-6 md:col-span-2">/ Case · {String(idx + 1).padStart(2, "0")}</p>
          <p className="label-mono col-span-6 md:col-span-2 md:col-start-11 md:text-right">{p.year}</p>
        </div>
        <h1 className="font-display text-[12vw] md:text-[8vw] leading-[0.9] reveal">
          {p.title}
        </h1>
        <div className="grid grid-cols-12 gap-6 mt-12">
          <div className="col-span-12 md:col-span-6">
            <p className="label-mono mb-3">Client</p>
            <p className="text-xl">{p.client}</p>
          </div>
          <div className="col-span-12 md:col-span-6">
            <p className="label-mono mb-3">Discipline</p>
            <p className="text-xl">{p.category}</p>
          </div>
        </div>
      </header>

      {/* Cover block - typographic */}
      <section className="px-6 md:px-10 py-24 md:py-32 border-b hairline bg-secondary/40">
        <p className="label-mono mb-4">/ Cover {p.cover}</p>
        <p className="font-display text-4xl md:text-6xl leading-[1.05] max-w-5xl">
          {p.summary}
        </p>
      </section>

      {/* Metrics */}
      <section className="grid md:grid-cols-3 border-b hairline">
        {p.metrics.map((m) => (
          <div key={m.label} className="p-10 md:p-14 border-b md:border-b-0 md:[&:not(:last-child)]:border-r hairline">
            <p className="font-display text-6xl md:text-7xl mb-3">{m.value}</p>
            <p className="label-mono">{m.label}</p>
          </div>
        ))}
      </section>

      {/* Body */}
      <section className="px-6 md:px-10 py-24 grid grid-cols-12 gap-6">
        <p className="label-mono col-span-12 md:col-span-2">/ Problem</p>
        <p className="col-span-12 md:col-span-7 text-xl md:text-2xl leading-relaxed">{p.problem}</p>
      </section>

      <section className="px-6 md:px-10 py-16 grid grid-cols-12 gap-6 border-t hairline">
        <p className="label-mono col-span-12 md:col-span-2">/ Approach</p>
        <ul className="col-span-12 md:col-span-7 space-y-4">
          {p.approach.map((a, i) => (
            <li key={i} className="flex gap-4 text-lg leading-relaxed">
              <span className="label-mono pt-2">{String(i + 1).padStart(2, "0")}</span>
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 md:px-10 py-16 grid grid-cols-12 gap-6 border-t hairline">
        <p className="label-mono col-span-12 md:col-span-2">/ Outcome</p>
        <ul className="col-span-12 md:col-span-7 space-y-4">
          {p.outcome.map((o, i) => (
            <li key={i} className="text-lg leading-relaxed border-b hairline pb-4">
              {o}
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 md:px-10 py-16 grid grid-cols-12 gap-6 border-t hairline">
        <p className="label-mono col-span-12 md:col-span-2">/ Stack</p>
        <ul className="col-span-12 md:col-span-9 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="font-mono-ui text-xs uppercase tracking-[0.18em] px-3 py-2 border hairline">
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* Next */}
      <Link
        to={`/work/${next.slug}`}
        className="block border-t hairline px-6 md:px-10 py-20 hover:bg-secondary/40 transition-colors group"
      >
        <p className="label-mono mb-6">/ Next project</p>
        <h3 className="font-display text-5xl md:text-7xl group-hover:italic transition-all">
          {next.title} →
        </h3>
      </Link>
    </article>
  );
}

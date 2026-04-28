import { Link } from "react-router-dom";
import { profile } from "@/data/portfolio";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t hairline mt-24">
      <div className="px-6 md:px-10 py-16 md:py-24 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label-mono mb-6">Let's build</p>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.92]">
            Have a dataset,<br />a problem, or<br />a wild idea?
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 mt-10 font-mono-ui text-xs uppercase tracking-[0.2em] border-b hairline pb-1 hover:text-accent transition-colors"
          >
            Start a conversation →
          </Link>
        </div>

        <div className="md:col-span-5 grid grid-cols-2 gap-8">
          <div>
            <p className="label-mono mb-4">Contact</p>
            <a href={`mailto:${profile.email}`} className="block hover:text-accent transition-colors break-all">
              {profile.email}
            </a>
            <p className="text-muted-foreground mt-2">{profile.phone}</p>
            <p className="text-muted-foreground mt-2">{profile.location}</p>
          </div>
          <div>
            <p className="label-mono mb-4">Elsewhere</p>
            <ul className="space-y-2">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="hover:text-accent transition-colors">{s.label} ↗</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t hairline px-6 md:px-10 py-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between font-mono-ui text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span>© {year} {profile.name}</span>
        <span>Built with conviction · Bengaluru</span>
      </div>
    </footer>
  );
}

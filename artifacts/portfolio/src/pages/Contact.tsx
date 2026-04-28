import { useState } from "react";
import { profile } from "@/data/portfolio";
import { toast } from "@/hooks/use-toast";
import WordReveal from "@/components/WordReveal";

export default function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");
    const message = String(fd.get("message") || "");
    setSending(true);
    const subject = encodeURIComponent(`New inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    toast({ title: "Opening your email client…", description: "Your message is ready to send." });
    setTimeout(() => setSending(false), 800);
  };

  return (
    <>
      <section className="px-6 md:px-10 pt-16 md:pt-28 pb-20">
        <div className="grid grid-cols-12 gap-6 mb-10">
          <p className="label-mono col-span-12 md:col-span-2">/ 04 — Contact</p>
          <p className="label-mono col-span-12 md:col-span-3 md:col-start-10 md:text-right">
            Open to opportunities
          </p>
        </div>

        <h1 className="font-display text-[12vw] md:text-[9vw] leading-[0.9]">
          <WordReveal as="span" className="block" text="Let's make" immediate stagger={110} delay={150} />
          <WordReveal as="span" className="block italic font-light" text="something" immediate stagger={110} delay={500} />
          <WordReveal as="span" className="block" text="measurable." immediate stagger={110} delay={750} />
        </h1>
      </section>

      <section className="px-6 md:px-10 py-16 border-t hairline grid md:grid-cols-12 gap-12" style={{ perspective: "1400px" }}>
        <div className="md:col-span-5 space-y-6">
          <div className="tilt-3d border hairline p-8 bg-card/60 backdrop-blur-sm">
            <p className="label-mono mb-3">/ Email</p>
            <a href={`mailto:${profile.email}`} className="text-xl md:text-2xl hover:text-accent transition-colors break-all">
              {profile.email}
            </a>
          </div>
          <div className="tilt-3d border hairline p-8 bg-card/60 backdrop-blur-sm">
            <p className="label-mono mb-3">/ Phone</p>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="text-xl md:text-2xl hover:text-accent transition-colors">
              {profile.phone}
            </a>
          </div>
          <div className="tilt-3d border hairline p-8 bg-card/60 backdrop-blur-sm">
            <p className="label-mono mb-3">/ Based in</p>
            <p className="text-xl md:text-2xl">{profile.location}</p>
          </div>
          <div className="tilt-3d border hairline p-8 bg-card/60 backdrop-blur-sm">
            <p className="label-mono mb-3">/ Elsewhere</p>
            <ul className="space-y-2">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="text-lg hover:text-accent transition-colors">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form onSubmit={onSubmit} className="md:col-span-7 tilt-3d border hairline p-8 md:p-10 bg-card/60 backdrop-blur-sm space-y-8 self-start">
          <Field label="Name" name="name" required />
          <Field label="Email" name="email" type="email" required />
          <div>
            <label className="label-mono block mb-3">/ Message</label>
            <textarea
              name="message"
              required
              rows={6}
              className="w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-lg resize-none transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="font-mono-ui text-xs uppercase tracking-[0.2em] border hairline px-8 py-4 hover:bg-foreground hover:text-background transition-colors disabled:opacity-50"
          >
            {sending ? "Sending…" : "Send message →"}
          </button>
        </form>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="label-mono block mb-3">/ {label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-lg transition-colors"
      />
    </div>
  );
}

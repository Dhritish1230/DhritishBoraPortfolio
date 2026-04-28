import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] px-6 md:px-10 flex flex-col justify-center">
      <p className="label-mono mb-6">/ Error 404</p>
      <h1 className="font-display text-[20vw] md:text-[12vw] leading-none">
        Lost in<br /><span className="italic font-light">space.</span>
      </h1>
      <Link
        to="/"
        className="mt-10 font-mono-ui text-xs uppercase tracking-[0.2em] border-b hairline pb-1 self-start hover:text-accent transition-colors"
      >
        Return home →
      </Link>
    </section>
  );
}

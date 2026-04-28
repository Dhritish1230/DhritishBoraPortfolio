import { Link, useLocation } from "react-router-dom";
import { profile } from "@/data/portfolio";

const rightLinks = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "Profile" },
  { to: "/", label: "Home" },
  { to: "/contact", label: "Inquire" },
];

/**
 * Zera-style fixed vertical rails on the left and right edges.
 * - Left: rotated brand string
 * - Right: rotated nav links with active state
 * Hidden on small screens to avoid crowding.
 */
export default function SideRails() {
  const { pathname } = useLocation();

  return (
    <>
      {/* LEFT RAIL — brand */}
      <div
        aria-hidden
        className="hidden lg:flex fixed left-0 top-0 bottom-0 z-30 w-8 items-center justify-center pointer-events-none"
      >
        <span
          className="font-mono-ui text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {profile.name} / Data &amp; ML Portfolio
        </span>
      </div>

      {/* RIGHT RAIL — nav */}
      <nav
        aria-label="Side navigation"
        className="hidden lg:flex fixed right-0 top-0 bottom-0 z-30 w-8 flex-col items-center justify-center gap-10"
      >
        {rightLinks.map((l) => {
          const active =
            l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
          return (
            <Link
              key={l.label}
              to={l.to}
              className={`font-mono-ui text-[10px] uppercase tracking-[0.35em] transition-colors ${
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              style={{ writingMode: "vertical-rl" }}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

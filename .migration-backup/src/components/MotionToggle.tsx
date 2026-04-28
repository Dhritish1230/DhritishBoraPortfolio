import { useReducedMotion } from "./MotionProvider";

export default function MotionToggle() {
  const { reduced, toggle } = useReducedMotion();

  return (
    <button
      type="button"
      onClick={toggle}
      data-cursor="hover"
      aria-pressed={reduced}
      title={reduced ? "Enable motion" : "Reduce motion"}
      className="fixed bottom-4 left-4 z-40 flex items-center gap-2 px-3 py-2 border hairline bg-background/70 backdrop-blur-sm font-mono-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
    >
      <span
        aria-hidden
        className={`inline-block w-1.5 h-1.5 rounded-full ${
          reduced ? "bg-muted-foreground" : "bg-accent animate-pulse"
        }`}
      />
      {reduced ? "Motion · Off" : "Motion · On"}
    </button>
  );
}

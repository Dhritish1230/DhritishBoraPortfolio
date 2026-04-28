import { useEffect, useState, useRef } from "react";
import UnicornScene from "unicornstudio-react";
import { useReducedMotion } from "./MotionProvider";

const PROJECT_ID = "hWZGCqURfqBrnk32nnyn";

export default function UnicornBackground() {
  const { reduced } = useReducedMotion();
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [key, setKey] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);
  const resizeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const initTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const update = () => {
      const newSize = { w: window.innerWidth, h: window.innerHeight };
      setSize(newSize);
      setIsInitialized(true);
      // Force re-render of UnicornScene on resize to fix animation glitches
      setKey(prev => prev + 1);
    };

    const handleResize = () => {
      // Debounce resize events to prevent excessive re-renders
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
      resizeTimeoutRef.current = setTimeout(update, 300);
    };

    // Initial setup with delay to ensure proper initialization
    if (initTimeoutRef.current) {
      clearTimeout(initTimeoutRef.current);
    }
    initTimeoutRef.current = setTimeout(() => {
      update();
      window.addEventListener("resize", handleResize);
    }, 100);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
      if (initTimeoutRef.current) {
        clearTimeout(initTimeoutRef.current);
      }
    };
  }, []);

  const showScene = !reduced && size.w > 0 && isInitialized;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ isolation: "isolate" }}
    >
      {showScene && (
        <div
          key={key}
          className="unicorn-scene absolute inset-0 opacity-80 [filter:brightness(0.7)_contrast(1.1)_saturate(1.15)] [&>div]:!h-full [&>div]:!w-full"
        >
          <UnicornScene
            projectId={PROJECT_ID}
            width={size.w}
            height={size.h}
            scale={1}
            dpi={1.5}
            fps={60}
            lazyLoad={false}
            altText="Animated background"
            ariaLabel="Animated background"
            production
          />
        </div>
      )}

      {/* Vignette + gradient overlays to keep text legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, hsl(var(--background) / 0.75), hsl(var(--background) / 0.5) 28%, hsl(var(--background) / 0.85) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 42% 46%, transparent 30%, hsl(var(--background) / 0.35) 68%, hsl(var(--background) / 0.65) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background:
            "linear-gradient(to bottom, transparent, hsl(var(--background)) 96%)",
        }}
      />

      {reduced && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 30%, hsl(var(--accent) / 0.18), transparent 28%), radial-gradient(circle at 60% 55%, hsl(var(--foreground) / 0.12), transparent 36%), linear-gradient(to bottom, hsl(var(--background) / 0.85), hsl(var(--background)))",
          }}
        />
      )}
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "./MotionProvider";

type UnicornSceneHandle = {
  destroy?: () => void;
  resize?: () => void;
  paused?: boolean;
};

declare global {
  interface Window {
    UnicornStudio?: {
      addScene: (config: {
        elementId: string;
        projectId: string;
        scale: number;
        dpi: number;
        fps: number;
        lazyLoad: boolean;
        altText: string;
        ariaLabel: string;
        production: boolean;
      }) => Promise<UnicornSceneHandle | null>;
    };
  }
}

const SDK_URL =
  "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@2.1.9/dist/unicornStudio.umd.js";
const PROJECT_ID = "hWZGCqURfqBrnk32nnyn";

let unicornSdkPromise: Promise<void> | null = null;

function loadUnicornSdk() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.UnicornStudio?.addScene) return Promise.resolve();
  if (unicornSdkPromise) return unicornSdkPromise;

  unicornSdkPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector(`script[src="${SDK_URL}"]`) as
      | HTMLScriptElement
      | null;

    const onLoad = () => resolve();
    const onError = () => reject(new Error("Failed to load Unicorn Studio SDK"));

    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve();
        return;
      }

      existing.addEventListener("load", onLoad, { once: true });
      existing.addEventListener("error", onError, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = SDK_URL;
    script.async = true;
    script.dataset.unicornStudio = "true";
    script.addEventListener(
      "load",
      () => {
        script.dataset.loaded = "true";
        resolve();
      },
      { once: true }
    );
    script.addEventListener("error", onError, { once: true });
    document.head.appendChild(script);
  });

  return unicornSdkPromise;
}

export default function UnicornBackground() {
  const { reduced } = useReducedMotion();
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<UnicornSceneHandle | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const elementId = useMemo(
    () => `unicorn-background-${Math.random().toString(36).slice(2, 10)}`,
    []
  );

  useEffect(() => {
    setFailed(true);
    setReady(false);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ isolation: "isolate" }}
    >
      <div
        ref={mountRef}
        className="absolute inset-0 opacity-75 [filter:brightness(0.62)_contrast(1.08)_saturate(1.1)] [&>*]:!h-full [&>*]:!w-full"
      />

      <div
        className={`unicorn-hologram-fallback absolute inset-0 transition-opacity duration-700 ${
          ready && !failed ? "opacity-0" : "opacity-100"
        }`}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, hsl(var(--background) / 0.45), hsl(var(--background) / 0.2) 28%, hsl(var(--background) / 0.55) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 42% 46%, transparent 30%, hsl(var(--background) / 0.18) 68%, hsl(var(--background) / 0.52) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background:
            "linear-gradient(to bottom, transparent, hsl(var(--background)) 96%)",
        }}
      />

      {(reduced || failed) && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 30%, hsl(var(--accent) / 0.14), transparent 28%), radial-gradient(circle at 60% 55%, hsl(var(--foreground) / 0.1), transparent 36%), linear-gradient(to bottom, hsl(var(--background) / 0.72), hsl(var(--background)))",
          }}
        />
      )}
    </div>
  );
}
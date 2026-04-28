import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Ctx = {
  reduced: boolean;
  toggle: () => void;
};

const MotionCtx = createContext<Ctx>({ reduced: false, toggle: () => {} });

const STORAGE_KEY = "pref:reduce-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "1") return true;
    if (stored === "0") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, reduced ? "1" : "0");
    document.documentElement.dataset.reducedMotion = reduced ? "true" : "false";
  }, [reduced]);

  return (
    <MotionCtx.Provider value={{ reduced, toggle: () => setReduced((v) => !v) }}>
      {children}
    </MotionCtx.Provider>
  );
}

export const useReducedMotion = () => useContext(MotionCtx);

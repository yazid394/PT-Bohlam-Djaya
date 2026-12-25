"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";

type ScrollMetrics = {
  velocity: number;
  progress: number;
};

type LenisContextValue = {
  lenis: Lenis | null;
  scrollMetricsRef: React.MutableRefObject<ScrollMetrics>;
};

const defaultMetrics: ScrollMetrics = { velocity: 0, progress: 0 };

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  scrollMetricsRef: { current: defaultMetrics },
});

export function useLenisInstance() {
  return useContext(LenisContext);
}

function shouldDisableSmoothScroll() {
  if (typeof window === "undefined") return true;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const noHoverFinePointer = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  return reduceMotion || coarsePointer || noHoverFinePointer;
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafRef = useRef<number | null>(null);
  const scrollMetricsRef = useRef<ScrollMetrics>({ velocity: 0, progress: 0 });

  useEffect(() => {
    const metrics = scrollMetricsRef.current;
    if (shouldDisableSmoothScroll()) {
      metrics.velocity = 0;
      metrics.progress = 0;
      return;
    }

    const instance = new Lenis({
      duration: 1.05,
      easing: (t: number) => 1 - Math.pow(2, -10 * t),
      smoothWheel: true,
    });

    const onScroll = ({
      velocity,
      progress,
    }: {
      velocity: number;
      progress: number;
    }) => {
      // Store in ref only (no DOM style writes => no global style recalculation).
      metrics.velocity = Math.max(-25, Math.min(25, velocity));
      metrics.progress = Math.max(0, Math.min(1, progress));
    };

    instance.on("scroll", onScroll);
    setLenis(instance);

    const raf = (time: number) => {
      instance.raf(time);
      rafRef.current = window.requestAnimationFrame(raf);
    };
    rafRef.current = window.requestAnimationFrame(raf);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      instance.off("scroll", onScroll);
      instance.destroy();
      setLenis(null);
      metrics.velocity = 0;
      metrics.progress = 0;
    };
  }, []);

  const value = useMemo(() => ({ lenis, scrollMetricsRef }), [lenis]);

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}

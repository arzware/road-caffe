"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollStore } from "@/lib/scroll-store";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const setProgress = useScrollStore((s) => s.setProgress);
  const setReducedMotion = useScrollStore((s) => s.setReducedMotion);
  const setQuality = useScrollStore((s) => s.setQuality);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = mql.matches;
    setReducedMotion(reduced);

    const isSmallScreen = window.innerWidth < 900;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    setQuality(reduced ? "static" : isSmallScreen || isCoarsePointer ? "reduced" : "full");

    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener("change", onChange);

    if (reduced) {
      // Keep native scroll, skip Lenis + scrub driver entirely.
      return () => mql.removeEventListener("change", onChange);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      touchMultiplier: 1.1,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Master scroll progress driver — the single source of truth for the
    // persistent 3D journey. Scrubbed against the full document height.
    let lastProgress = 0;
    let lastTime = performance.now();

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        const velocity = ((self.progress - lastProgress) / dt) * 1000;
        lastProgress = self.progress;
        lastTime = now;
        setProgress(self.progress, velocity);
      },
    });

    return () => {
      mql.removeEventListener("change", onChange);
      st.kill();
      lenis.destroy();
      gsap.ticker.remove(() => {});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <>{children}</>;
}

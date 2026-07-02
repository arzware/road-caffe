"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import SceneJourneyController from "./SceneJourneyController";
import { useScrollStore } from "@/lib/scroll-store";
import { sampleJourney } from "@/lib/journey";

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Root-level, mounted-once persistent 3D companion canvas. Sits `fixed`
 * behind/above content per z-index only — never intercepts scroll or
 * pointer events on real UI. The cup + bean field + steam are created once
 * here and live for the whole page lifetime; `SceneJourneyController` is
 * the only thing that changes their transforms, driven by scroll progress.
 */
export default function PersistentSceneCanvas() {
  const [ready, setReady] = useState(false);
  const [webglOk, setWebglOk] = useState(true);
  const reducedMotion = useScrollStore((s) => s.reducedMotion);
  const quality = useScrollStore((s) => s.quality);
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setWebglOk(detectWebGL());
    // Load after first paint / idle so it never blocks critical content.
    const idle =
      (window as any).requestIdleCallback ||
      ((cb: () => void) => setTimeout(cb, 200));
    idle(() => setReady(true));
  }, []);

  useEffect(() => {
    const onVisibility = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Drive container opacity from the journey's authored opacity value
  // without triggering React re-renders on every scroll tick.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const { progress } = useScrollStore.getState();
      const j = sampleJourney(progress);
      if (containerRef.current) {
        containerRef.current.style.opacity = String(j.opacity);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const beanCount = useMemo(() => {
    if (quality === "static") return 0;
    if (quality === "reduced") return 28;
    return 56;
  }, [quality]);

  if (reducedMotion || !webglOk) {
    return <StaticHeroFallback />;
  }

  if (!ready) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none transition-none"
      style={{ willChange: "opacity" }}
    >
      <Canvas
        dpr={[1, quality === "full" ? 1.8 : 1.3]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 32, position: [0, 0.2, 6.2], near: 0.1, far: 30 }}
        shadows={quality === "full"}
        frameloop={visible ? "always" : "never"}
        style={{ position: "absolute", inset: 0 }}
      >
        <Suspense fallback={null}>
          <SceneJourneyController beanCount={beanCount} enableAccentMotif={quality !== "reduced"} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function StaticHeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none flex items-center justify-center opacity-40"
      style={{
        background:
          "radial-gradient(60% 50% at 50% 30%, rgba(201,160,106,0.18), transparent 70%)",
      }}
    />
  );
}

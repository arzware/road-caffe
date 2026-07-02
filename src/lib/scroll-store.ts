import { create } from "zustand";

type ScrollState = {
  /** 0 -> 1 progress across the full document height */
  progress: number;
  /** signed velocity, smoothed, roughly -1..1 range */
  velocity: number;
  setProgress: (p: number, v: number) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  quality: "full" | "reduced" | "static";
  setQuality: (q: "full" | "reduced" | "static") => void;
};

export const useScrollStore = create<ScrollState>((set) => ({
  progress: 0,
  velocity: 0,
  setProgress: (progress, velocity) => set({ progress, velocity }),
  reducedMotion: false,
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  quality: "full",
  setQuality: (quality) => set({ quality }),
}));

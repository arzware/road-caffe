// ---------------------------------------------------------------------------
// ROAD CAFE — persistent 3D companion journey
// A single authored timeline of keyframes describing where the cup / bean
// field / camera / lighting sit at any given scroll progress (0 -> 1).
// Every marketing section owns a segment of this timeline. Update this data
// to retune the journey without touching the render/interpolation code.
// ---------------------------------------------------------------------------

export type Vec3 = [number, number, number];

export type JourneyKeyframe = {
  /** 0 -> 1 scroll progress across the full document */
  t: number;
  /** name of the section this keyframe represents, for readability */
  section: string;
  cupPosition: Vec3;
  cupRotation: Vec3;
  cupScale: number;
  beanCenter: Vec3;
  beanSpread: number; // radius of the loose bean cluster/orbit
  beanScale: number;
  cameraPosition: Vec3;
  cameraTarget: Vec3;
  opacity: number; // overall 3D scene opacity/prominence, 0-1
  lightIntensity: number;
  steamIntensity: number;
  fov: number;
};

export const JOURNEY_KEYFRAMES: JourneyKeyframe[] = [
  {
    t: 0.0,
    section: "hero-enter",
    cupPosition: [0, -0.4, 0],
    cupRotation: [0, 0.6, 0],
    cupScale: 0.82,
    beanCenter: [0, -0.9, 0],
    beanSpread: 2.6,
    beanScale: 1,
    cameraPosition: [0, 0.2, 6.2],
    cameraTarget: [0, 0, 0],
    opacity: 1,
    lightIntensity: 1,
    steamIntensity: 1,
    fov: 32,
  },
  {
    t: 0.045,
    section: "hero-settle",
    cupPosition: [0.4, 0, 0],
    cupRotation: [0, 1.1, 0],
    cupScale: 1,
    beanCenter: [0.4, -0.7, 0],
    beanSpread: 2.1,
    beanScale: 1,
    cameraPosition: [0, 0.1, 5.4],
    cameraTarget: [0.2, 0, 0],
    opacity: 1,
    lightIntensity: 1.15,
    steamIntensity: 1,
    fov: 30,
  },
  {
    t: 0.08,
    section: "trust-bar",
    cupPosition: [1.6, 0.2, -0.6],
    cupRotation: [0, 1.6, 0],
    cupScale: 0.68,
    beanCenter: [1.3, -0.2, -0.4],
    beanSpread: 1.5,
    beanScale: 0.9,
    cameraPosition: [0.4, 0.1, 5.6],
    cameraTarget: [0.8, 0.1, 0],
    opacity: 0.9,
    lightIntensity: 0.95,
    steamIntensity: 0.7,
    fov: 30,
  },
  {
    t: 0.14,
    section: "about-dolly",
    cupPosition: [-1.7, 0.3, -0.8],
    cupRotation: [0.1, 2.6, 0],
    cupScale: 0.62,
    beanCenter: [-1.9, 0.9, -0.6],
    beanSpread: 1.2,
    beanScale: 0.85,
    cameraPosition: [-0.3, 0.2, 5.1],
    cameraTarget: [-0.8, 0.2, 0],
    opacity: 0.8,
    lightIntensity: 0.85,
    steamIntensity: 0.5,
    fov: 28,
  },
  {
    t: 0.18,
    section: "about-exit",
    cupPosition: [-2.1, 0.2, -1.2],
    cupRotation: [0.1, 3.0, 0],
    cupScale: 0.55,
    beanCenter: [-2.3, 1.1, -0.8],
    beanSpread: 1.1,
    beanScale: 0.8,
    cameraPosition: [-0.5, 0.15, 5.2],
    cameraTarget: [-1, 0.2, 0],
    opacity: 0.68,
    lightIntensity: 0.8,
    steamIntensity: 0.4,
    fov: 28,
  },
  {
    t: 0.22,
    section: "menu-enter",
    cupPosition: [-2.4, -0.6, -1.6],
    cupRotation: [0, 3.4, 0],
    cupScale: 0.42,
    beanCenter: [0.6, -0.4, -0.4],
    beanSpread: 2.4,
    beanScale: 1.05,
    cameraPosition: [0, 0.05, 5.6],
    cameraTarget: [0, 0, 0],
    opacity: 0.6,
    lightIntensity: 0.75,
    steamIntensity: 0.25,
    fov: 30,
  },
  {
    t: 0.3,
    section: "menu-exit",
    cupPosition: [-2.5, -0.7, -1.8],
    cupRotation: [0, 3.8, 0],
    cupScale: 0.4,
    beanCenter: [0.9, -0.6, -0.3],
    beanSpread: 2.7,
    beanScale: 1.05,
    cameraPosition: [0.1, 0, 5.7],
    cameraTarget: [0.1, -0.1, 0],
    opacity: 0.55,
    lightIntensity: 0.72,
    steamIntensity: 0.2,
    fov: 30,
  },
  {
    t: 0.34,
    section: "signature-enter",
    cupPosition: [1.4, 0.3, 0.2],
    cupRotation: [0, 4.6, 0],
    cupScale: 0.9,
    beanCenter: [1.6, -0.6, -0.6],
    beanSpread: 1.6,
    beanScale: 1,
    cameraPosition: [0.5, 0.2, 5.1],
    cameraTarget: [0.9, 0.1, 0],
    opacity: 0.95,
    lightIntensity: 1.1,
    steamIntensity: 0.8,
    fov: 29,
  },
  {
    t: 0.4,
    section: "bestsellers",
    cupPosition: [-1.3, 0.1, 0.1],
    cupRotation: [0, 5.3, 0],
    cupScale: 0.75,
    beanCenter: [-1.5, -0.7, -0.5],
    beanSpread: 1.7,
    beanScale: 0.95,
    cameraPosition: [-0.4, 0.15, 5.2],
    cameraTarget: [-0.8, 0.1, 0],
    opacity: 0.85,
    lightIntensity: 1,
    steamIntensity: 0.6,
    fov: 29,
  },
  {
    t: 0.46,
    section: "offers",
    cupPosition: [1.7, -0.1, -0.4],
    cupRotation: [0, 6, 0],
    cupScale: 0.6,
    beanCenter: [1.9, 0.6, -0.5],
    beanSpread: 1.3,
    beanScale: 0.9,
    cameraPosition: [0.4, 0.05, 5.4],
    cameraTarget: [0.9, 0.05, 0],
    opacity: 0.7,
    lightIntensity: 0.85,
    steamIntensity: 0.4,
    fov: 29,
  },
  {
    t: 0.5,
    section: "gallery-enter",
    cupPosition: [2.6, -0.8, -1.8],
    cupRotation: [0, 6.4, 0],
    cupScale: 0.34,
    beanCenter: [2.8, -1, -1.6],
    beanSpread: 0.9,
    beanScale: 0.7,
    cameraPosition: [0.2, 0, 6],
    cameraTarget: [0.2, 0, 0],
    opacity: 0.28,
    lightIntensity: 0.55,
    steamIntensity: 0.15,
    fov: 32,
  },
  {
    t: 0.6,
    section: "gallery-exit",
    cupPosition: [2.6, -0.9, -1.8],
    cupRotation: [0, 6.9, 0],
    cupScale: 0.32,
    beanCenter: [2.8, -1.1, -1.6],
    beanSpread: 0.85,
    beanScale: 0.68,
    cameraPosition: [0.1, 0, 6],
    cameraTarget: [0.1, 0, 0],
    opacity: 0.22,
    lightIntensity: 0.5,
    steamIntensity: 0.1,
    fov: 32,
  },
  {
    t: 0.66,
    section: "location",
    cupPosition: [-1.8, 0.1, -0.2],
    cupRotation: [0, 7.4, 0],
    cupScale: 0.7,
    beanCenter: [-1.4, 0.8, -0.3],
    beanSpread: 1.4,
    beanScale: 0.9,
    cameraPosition: [-0.4, 0.05, 5.3],
    cameraTarget: [-0.7, 0.05, 0],
    opacity: 0.75,
    lightIntensity: 0.9,
    steamIntensity: 0.4,
    fov: 29,
  },
  {
    t: 0.72,
    section: "loyalty",
    cupPosition: [1.5, 0.2, 0],
    cupRotation: [0, 8, 0],
    cupScale: 0.82,
    beanCenter: [1.2, -0.5, -0.4],
    beanSpread: 1.5,
    beanScale: 0.95,
    cameraPosition: [0.4, 0.1, 5.1],
    cameraTarget: [0.8, 0.1, 0],
    opacity: 0.88,
    lightIntensity: 1.05,
    steamIntensity: 0.6,
    fov: 29,
  },
  {
    t: 0.82,
    section: "loyalty-exit",
    cupPosition: [1.8, -0.6, -1.4],
    cupRotation: [0, 8.4, 0],
    cupScale: 0.4,
    beanCenter: [1.9, -0.9, -1.2],
    beanSpread: 0.9,
    beanScale: 0.7,
    cameraPosition: [0.2, 0, 5.8],
    cameraTarget: [0.2, 0, 0],
    opacity: 0.4,
    lightIntensity: 0.65,
    steamIntensity: 0.2,
    fov: 30,
  },
  {
    t: 0.9,
    section: "reviews-careers",
    cupPosition: [-2.2, -0.8, -1.8],
    cupRotation: [0, 8.9, 0],
    cupScale: 0.3,
    beanCenter: [-2.4, -1, -1.6],
    beanSpread: 0.7,
    beanScale: 0.6,
    cameraPosition: [-0.1, 0, 5.9],
    cameraTarget: [-0.1, 0, 0],
    opacity: 0.24,
    lightIntensity: 0.5,
    steamIntensity: 0.12,
    fov: 30,
  },
  {
    t: 0.95,
    section: "final-cta-enter",
    cupPosition: [0.3, 0.1, 0.3],
    cupRotation: [0, 9.6, 0],
    cupScale: 1,
    beanCenter: [0.3, -0.6, 0],
    beanSpread: 2.2,
    beanScale: 1.05,
    cameraPosition: [0, 0.1, 5.2],
    cameraTarget: [0.1, 0.05, 0],
    opacity: 1,
    lightIntensity: 1.2,
    steamIntensity: 1,
    fov: 30,
  },
  {
    t: 1.0,
    section: "footer-rest",
    cupPosition: [0, -0.2, 0.2],
    cupRotation: [0, 10.2, 0],
    cupScale: 0.7,
    beanCenter: [0, -1, 0],
    beanSpread: 2,
    beanScale: 0.85,
    cameraPosition: [0, 0.05, 5.6],
    cameraTarget: [0, 0, 0],
    opacity: 0.55,
    lightIntensity: 0.8,
    steamIntensity: 0.4,
    fov: 31,
  },
];

/** Section -> approximate [start, end] scroll progress, used to drive
 * section-local reveal animations that stay in sync with the 3D journey. */
export const SECTION_RANGES: Record<string, [number, number]> = {
  hero: [0, 0.08],
  trust: [0.08, 0.14],
  about: [0.08, 0.18],
  atmosphere: [0.18, 0.22],
  menu: [0.18, 0.3],
  signature: [0.3, 0.4],
  bestsellers: [0.3, 0.4],
  offers: [0.4, 0.48],
  gallery: [0.48, 0.6],
  events: [0.48, 0.6],
  reviews: [0.82, 0.9],
  loyalty: [0.72, 0.82],
  location: [0.6, 0.72],
  instagram: [0.6, 0.72],
  whatsapp: [0.72, 0.82],
  careers: [0.82, 0.9],
  finalCta: [0.9, 1.0],
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

/** Smoothstep-ish ease for interpolation between authored keyframes */
function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

export type JourneyState = Omit<JourneyKeyframe, "t" | "section">;

/** Given a global scroll progress 0->1, interpolate between the two
 * surrounding authored keyframes to produce the current 3D journey state. */
export function sampleJourney(progress: number): JourneyState {
  const p = Math.min(1, Math.max(0, progress));
  const kfs = JOURNEY_KEYFRAMES;

  let i = 0;
  for (; i < kfs.length - 1; i++) {
    if (p >= kfs[i].t && p <= kfs[i + 1].t) break;
  }
  const a = kfs[i];
  const b = kfs[Math.min(i + 1, kfs.length - 1)];
  const span = b.t - a.t || 1;
  const localT = smooth(Math.min(1, Math.max(0, (p - a.t) / span)));

  return {
    cupPosition: lerpVec3(a.cupPosition, b.cupPosition, localT),
    cupRotation: lerpVec3(a.cupRotation, b.cupRotation, localT),
    cupScale: lerp(a.cupScale, b.cupScale, localT),
    beanCenter: lerpVec3(a.beanCenter, b.beanCenter, localT),
    beanSpread: lerp(a.beanSpread, b.beanSpread, localT),
    beanScale: lerp(a.beanScale, b.beanScale, localT),
    cameraPosition: lerpVec3(a.cameraPosition, b.cameraPosition, localT),
    cameraTarget: lerpVec3(a.cameraTarget, b.cameraTarget, localT),
    opacity: lerp(a.opacity, b.opacity, localT),
    lightIntensity: lerp(a.lightIntensity, b.lightIntensity, localT),
    steamIntensity: lerp(a.steamIntensity, b.steamIntensity, localT),
    fov: lerp(a.fov, b.fov, localT),
  };
}

import * as THREE from "three";
import { makePerlin } from "./noise";

/**
 * Procedurally sculpts a single realistic coffee bean:
 * - an oblong, slightly asymmetric ellipsoid base
 * - a modeled center crease (actual geometric indentation, not a texture)
 * - low-amplitude organic surface noise so no two beans read as identical
 *
 * Replace with a real scanned asset by loading `/models/coffee-bean.glb`
 * via `useGLTF` and swapping it in `CoffeeBeanField` — geometry/material
 * here are the placeholder that ships until that file is provided.
 */
export function createCoffeeBeanGeometry(seed = 1): THREE.BufferGeometry {
  const geometry = new THREE.SphereGeometry(1, 32, 24);
  const pos = geometry.attributes.position as THREE.BufferAttribute;
  const perlin = makePerlin(seed * 977 + 11);
  const v = new THREE.Vector3();

  const creaseWidth = 0.16 + (seed % 5) * 0.006;
  const creaseDepth = 0.46;
  const asymmetry = 0.06;

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // 1) Elongate into an oblong bean silhouette (longer on X, flatter on Z).
    v.x *= 1.55;
    v.y *= 1.02;
    v.z *= 0.72;

    // 2) Subtle per-bean asymmetry so the silhouette isn't a perfect ellipsoid.
    v.x += Math.sin(v.y * 2.1 + seed) * asymmetry * 0.5;
    v.z += Math.cos(v.x * 1.4 + seed * 0.7) * asymmetry * 0.35;

    // 3) Model the crease: a groove running along the long (X) axis on the
    // belly-facing side (+Z), fading out toward the ends and back.
    const belly = Math.max(0, v.z); // only the facing side
    const distFromCenterLine = Math.abs(v.y);
    const lengthFalloff = Math.pow(Math.cos(Math.min(1, Math.abs(v.x) / 1.5) * Math.PI * 0.5), 1.2);
    const grooveProfile = Math.exp(-(distFromCenterLine * distFromCenterLine) / (2 * creaseWidth * creaseWidth));
    const groove = belly * grooveProfile * lengthFalloff * creaseDepth;
    v.z -= groove;

    // slight ridge shoulders beside the groove for a more organic crease
    const shoulder = Math.exp(-Math.pow((distFromCenterLine - creaseWidth * 1.6), 2) / (2 * 0.02));
    v.z += belly * shoulder * 0.05 * lengthFalloff;

    // 4) Organic bumpiness via low-frequency 3D noise (roast-surface irregularity).
    const n =
      perlin(v.x * 1.8 + seed, v.y * 1.8, v.z * 1.8) * 0.03 +
      perlin(v.x * 5 + seed * 3, v.y * 5, v.z * 5) * 0.012;
    v.addScaledVector(v.clone().normalize(), n);

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geometry.computeVertexNormals();
  geometry.scale(0.16, 0.16, 0.16);
  return geometry;
}

export function makeBeanGeometries(count: number): THREE.BufferGeometry[] {
  const out: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    out.push(createCoffeeBeanGeometry(i + 1));
  }
  return out;
}

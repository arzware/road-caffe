"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

type Props = {
  intensity: number | React.MutableRefObject<number>; // 0..1+, or live ref
  origin?: [number, number, number];
};

/**
 * Lightweight soft steam using a small pool of billboarded, additively-faded
 * planes rather than a heavy particle library — keeps the persistent scene
 * cheap across the whole scroll journey.
 */
export default function SteamParticles({ intensity, origin = [0, 0.6, 0] }: Props) {
  const count = 14;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo(
    () =>
      new Array(count).fill(0).map((_, i) => ({
        offset: Math.random() * Math.PI * 2,
        speed: 0.25 + Math.random() * 0.25,
        drift: (Math.random() - 0.5) * 0.4,
        scale: 0.35 + Math.random() * 0.4,
        delay: (i / count) * 3,
      })),
    []
  );

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#f3e6d2",
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1.3, 1, 1), []);

  useFrame(({ clock, camera }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    seeds.forEach((s, i) => {
      const life = ((t * s.speed + s.delay) % 3) / 3; // 0..1 loop
      const y = origin[1] + life * 2.1;
      const x = origin[0] + Math.sin(t * 0.6 + s.offset) * (0.15 + life * 0.35) + s.drift * life;
      const z = origin[2] + Math.cos(t * 0.5 + s.offset) * 0.15;
      dummy.position.set(x, y, z);
      dummy.quaternion.copy(camera.quaternion); // billboard toward camera
      const fade = Math.sin(life * Math.PI); // fade in, fade out
      const s2 = s.scale * (0.6 + life * 0.8);
      dummy.scale.setScalar(s2);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
    const liveIntensity = typeof intensity === "number" ? intensity : intensity.current;
    material.opacity = 0.14 * Math.min(1.4, Math.max(0, liveIntensity));
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, count]}
      frustumCulled={false}
    />
  );
}

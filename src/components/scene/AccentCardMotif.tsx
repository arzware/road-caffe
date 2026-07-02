"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

type Props = {
  position: [number, number, number];
  visibility: number; // 0..1 how "in frame" this motif should be
  rotationSpeed?: number;
  color?: string;
};

/**
 * A slim, elegant 3D card motif used to represent the offers/loyalty card
 * moments in the journey (a premium reveal object, not a literal graphic).
 */
export default function AccentCardMotif({
  position,
  visibility,
  rotationSpeed = 0.15,
  color = "#d8b892",
}: Props) {
  const group = useRef<THREE.Group>(null);
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.6,
        roughness: 0.3,
        clearcoat: 0.8,
        transparent: true,
      }),
    [color]
  );

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * rotationSpeed;
    group.current.rotation.x = Math.sin(performance.now() * 0.0002) * 0.15;
    material.opacity = visibility;
    const s = 0.4 + visibility * 0.3;
    group.current.scale.setScalar(s);
  });

  return (
    <group ref={group} position={position}>
      <mesh material={material} castShadow>
        <boxGeometry args={[1.4, 0.9, 0.05]} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <ringGeometry args={[0.18, 0.22, 32]} />
        <meshBasicMaterial color="#0c0806" transparent opacity={visibility * 0.8} />
      </mesh>
    </group>
  );
}

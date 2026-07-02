"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

/**
 * Procedural ceramic coffee cup + saucer, standing in for
 * `/models/coffee-cup.glb`. To use a real scanned/authored model instead:
 *
 *   const { scene } = useGLTF("/models/coffee-cup.glb");
 *   return <primitive object={scene} ... />
 *
 * and drop this component in place. The parent `SceneJourneyController`
 * only cares about the outer group ref, so swapping internals is safe.
 */
export default function CoffeeCupModel({
  liquidColor = "#3b2313",
}: {
  liquidColor?: string;
}) {
  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#efe4d3",
        roughness: 0.28,
        metalness: 0.02,
        clearcoat: 0.6,
        clearcoatRoughness: 0.25,
        sheen: 1,
        sheenColor: new THREE.Color("#f7ead2"),
      }),
    []
  );

  const innerMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#241207",
        roughness: 0.35,
        metalness: 0,
        clearcoat: 0.2,
      }),
    []
  );

  const liquidMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: liquidColor,
        roughness: 0.18,
        metalness: 0,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      }),
    [liquidColor]
  );

  const saucerMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#e7d9c0",
        roughness: 0.35,
        metalness: 0.02,
        clearcoat: 0.4,
      }),
    []
  );

  // Lathe profile for a premium tapered ceramic cup body.
  const cupProfile = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.62),
      new THREE.Vector2(0.5, -0.62),
      new THREE.Vector2(0.56, -0.55),
      new THREE.Vector2(0.6, -0.3),
      new THREE.Vector2(0.64, 0.05),
      new THREE.Vector2(0.68, 0.35),
      new THREE.Vector2(0.7, 0.5),
      new THREE.Vector2(0.71, 0.56),
    ];
    return pts;
  }, []);

  const cupGeometry = useMemo(
    () => new THREE.LatheGeometry(cupProfile, 48),
    [cupProfile]
  );

  const innerGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.46, -0.58),
      new THREE.Vector2(0.52, -0.5),
      new THREE.Vector2(0.56, -0.2),
      new THREE.Vector2(0.6, 0.15),
      new THREE.Vector2(0.64, 0.4),
      new THREE.Vector2(0.66, 0.5),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const liquidGeometry = useMemo(
    () => new THREE.CircleGeometry(0.62, 48),
    []
  );

  const handleRef = useRef<THREE.Mesh>(null);

  return (
    <group position={[0, -0.1, 0]}>
      {/* saucer */}
      <mesh
        position={[0, -0.66, 0]}
        material={saucerMaterial}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[1.15, 1.05, 0.06, 48]} />
      </mesh>

      {/* cup outer body */}
      <mesh geometry={cupGeometry} material={bodyMaterial} castShadow receiveShadow />

      {/* cup inner wall */}
      <mesh geometry={innerGeometry} material={innerMaterial} />

      {/* liquid surface */}
      <mesh
        geometry={liquidGeometry}
        material={liquidMaterial}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.49, 0]}
      />

      {/* handle */}
      <mesh
        ref={handleRef}
        position={[0.78, -0.05, 0]}
        rotation={[0, 0, 0]}
        material={bodyMaterial}
        castShadow
      >
        <torusGeometry args={[0.28, 0.07, 16, 32, Math.PI * 1.35]} />
      </mesh>
    </group>
  );
}

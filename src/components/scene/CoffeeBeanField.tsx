"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { createCoffeeBeanGeometry } from "@/lib/coffee-bean-geometry";
import type { JourneyState } from "@/lib/journey";

type JourneyRef = React.MutableRefObject<{
  state: JourneyState;
  velocity: number;
  progress: number;
}>;

type Props = {
  count?: number;
  journeyRef: JourneyRef;
};

type BeanDatum = {
  basePos: THREE.Vector3;
  orbitAxis: THREE.Vector3;
  orbitSpeed: number;
  spinAxis: THREE.Vector3;
  spinSpeed: number;
  scaleJitter: number;
  colorMix: number;
};

/**
 * Realistic coffee beans rendered via a single InstancedMesh for
 * performance (dozens of beans, one draw call). Placeholder geometry is
 * procedurally sculpted for organic irregularity — see
 * `createCoffeeBeanGeometry`. To use a scanned bean model instead, load
 * `/models/coffee-bean.glb` with `useGLTF`, take its geometry, and pass it
 * into this InstancedMesh in place of the procedural geometry below.
 *
 * All continuously-changing driver values (journey center/spread/scale,
 * scroll velocity) are read via refs each frame rather than as React props,
 * so the persistent scroll journey never triggers React re-renders here.
 */
export default function CoffeeBeanField({ count = 56, journeyRef }: Props) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const lagged = useRef(new THREE.Vector3(0, 0, 0));
  const time = useRef(0);

  const geometry = useMemo(() => createCoffeeBeanGeometry(7), []);

  const beans = useMemo<BeanDatum[]>(() => {
    const arr: BeanDatum[] = [];
    let seed = 42;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    for (let i = 0; i < count; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const r = 0.3 + rand() * 0.7;
      const basePos = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * r,
        Math.sin(phi) * Math.sin(theta) * r * 0.6,
        Math.cos(phi) * r * 0.5
      );
      arr.push({
        basePos,
        orbitAxis: new THREE.Vector3(rand() - 0.5, 1, rand() - 0.5).normalize(),
        orbitSpeed: 0.05 + rand() * 0.12,
        spinAxis: new THREE.Vector3(rand(), rand(), rand()).normalize(),
        spinSpeed: 0.2 + rand() * 0.6,
        scaleJitter: 0.9 + rand() * 0.2,
        colorMix: rand(),
      });
    }
    return arr;
  }, [count]);

  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color("#4a2c17"),
      roughness: 0.55,
      metalness: 0.05,
    });
  }, []);

  useLayoutEffect(() => {
    if (!meshRef.current) return;
    const colorA = new THREE.Color("#6b4226"); // mid-brown roast
    const colorB = new THREE.Color("#2c1810"); // darker roast
    beans.forEach((bean, i) => {
      const c = colorA.clone().lerp(colorB, bean.colorMix);
      meshRef.current!.setColorAt(i, c);
    });
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [beans]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    time.current += delta;

    const { beanCenter: center, beanSpread: spread, beanScale: scale } = journeyRef.current.state;
    const velocity = journeyRef.current.velocity ?? 0;

    const targetCenter = new THREE.Vector3(...center);
    const lagFactor = THREE.MathUtils.clamp(1 - Math.abs(velocity) * 0.5, 0.06, 0.18);
    lagged.current.lerp(targetCenter, lagFactor);

    beans.forEach((bean, i) => {
      const angle = time.current * bean.orbitSpeed;
      const orbitOffset = bean.basePos
        .clone()
        .applyAxisAngle(bean.orbitAxis, angle * Math.PI)
        .multiplyScalar(spread);

      dummy.position.copy(lagged.current).add(orbitOffset);
      dummy.rotation.set(
        time.current * bean.spinSpeed * bean.spinAxis.x,
        time.current * bean.spinSpeed * bean.spinAxis.y,
        time.current * bean.spinSpeed * bean.spinAxis.z
      );
      const s = scale * bean.scaleJitter;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, count]}
      castShadow
      receiveShadow
      frustumCulled={false}
    />
  );
}

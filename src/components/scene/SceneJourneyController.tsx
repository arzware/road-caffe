"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import CoffeeCupModel from "./CoffeeCupModel";
import CoffeeBeanField from "./CoffeeBeanField";
import SteamParticles from "./SteamParticles";
import AccentCardMotif from "./AccentCardMotif";
import { sampleJourney, type JourneyState } from "@/lib/journey";
import { useScrollStore } from "@/lib/scroll-store";

type Props = {
  beanCount: number;
  enableAccentMotif?: boolean;
};

export type JourneyRef = React.MutableRefObject<{
  state: JourneyState;
  velocity: number;
  progress: number;
}>;

/**
 * Reads the master scroll progress imperatively (no React re-renders on
 * every scroll tick) and interpolates the authored journey keyframes each
 * frame, applying the result to the persistent cup, bean field, camera and
 * lighting rig. A subtle mouse-parallax offset and scroll-velocity based
 * lag are layered on top for organic motion.
 */
export default function SceneJourneyController({ beanCount, enableAccentMotif = true }: Props) {
  const cupGroup = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const smoothedMouse = useRef({ x: 0, y: 0 });
  const cameraTargetVec = useRef(new THREE.Vector3());
  const { camera } = useThree();

  const journeyRef: JourneyRef = useRef({
    state: sampleJourney(0),
    velocity: 0,
    progress: 0,
  });

  const boundRef = useRef(false);
  if (typeof window !== "undefined" && !boundRef.current) {
    boundRef.current = true;
    window.addEventListener("pointermove", (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    });
  }

  useFrame(() => {
    const { progress, velocity } = useScrollStore.getState();
    const j = sampleJourney(progress);
    journeyRef.current.state = j;
    journeyRef.current.velocity = velocity;
    journeyRef.current.progress = progress;

    smoothedMouse.current.x += (mouse.current.x - smoothedMouse.current.x) * 0.04;
    smoothedMouse.current.y += (mouse.current.y - smoothedMouse.current.y) * 0.04;

    if (cupGroup.current) {
      const parallaxX = smoothedMouse.current.x * 0.18;
      const parallaxY = -smoothedMouse.current.y * 0.12;

      cupGroup.current.position.set(
        j.cupPosition[0] + parallaxX,
        j.cupPosition[1] + parallaxY,
        j.cupPosition[2]
      );
      cupGroup.current.rotation.set(j.cupRotation[0], j.cupRotation[1], j.cupRotation[2]);
      cupGroup.current.scale.lerp(new THREE.Vector3(j.cupScale, j.cupScale, j.cupScale), 0.12);
    }

    camera.position.lerp(
      new THREE.Vector3(
        j.cameraPosition[0] + smoothedMouse.current.x * 0.06,
        j.cameraPosition[1] + smoothedMouse.current.y * 0.04,
        j.cameraPosition[2]
      ),
      0.08
    );
    cameraTargetVec.current.lerp(new THREE.Vector3(...j.cameraTarget), 0.08);
    camera.lookAt(cameraTargetVec.current);
    if ("fov" in camera) {
      const pcam = camera as THREE.PerspectiveCamera;
      pcam.fov = THREE.MathUtils.lerp(pcam.fov, j.fov, 0.06);
      pcam.updateProjectionMatrix();
    }

    if (lightRef.current) {
      lightRef.current.intensity = THREE.MathUtils.lerp(
        lightRef.current.intensity,
        j.lightIntensity * 2.2,
        0.08
      );
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        j.lightIntensity * 1.4,
        0.08
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} color="#3a2313" />
      <directionalLight
        ref={lightRef}
        position={[3, 4, 4]}
        intensity={2}
        color="#f4d9ab"
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />
      <pointLight ref={rimLightRef} position={[-3, 1.5, -2]} intensity={1.2} color="#c9793f" />

      <group ref={cupGroup}>
        <CoffeeCupModel />
        <SteamFromJourney journeyRef={journeyRef} />
      </group>

      <BeansFromJourney journeyRef={journeyRef} beanCount={beanCount} />

      {enableAccentMotif && <AccentFromJourney journeyRef={journeyRef} />}

      {/* soft contact shadow plane — fakes AO under the cup instead of an
          expensive full dynamic shadow map */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]} receiveShadow>
        <circleGeometry args={[3.4, 32]} />
        <shadowMaterial opacity={0.28} />
      </mesh>
    </>
  );
}

function SteamFromJourney({ journeyRef }: { journeyRef: JourneyRef }) {
  const intensityRef = useRef(1);
  useFrame(() => {
    intensityRef.current = journeyRef.current.state.steamIntensity;
  });
  return <SteamParticles intensity={intensityRef} origin={[0, 0.65, 0]} />;
}

function BeansFromJourney({ journeyRef, beanCount }: { journeyRef: JourneyRef; beanCount: number }) {
  return <CoffeeBeanField count={beanCount} journeyRef={journeyRef} />;
}

function AccentFromJourney({ journeyRef }: { journeyRef: JourneyRef }) {
  const groupRef = useRef<THREE.Group>(null);
  const matRef = useRef<{ opacity: number }>({ opacity: 0 });
  useFrame(() => {
    const progress = journeyRef.current.progress;
    const j = journeyRef.current.state;
    const offersVis = 1 - Math.min(1, Math.abs(progress - 0.44) / 0.06);
    const loyaltyVis = 1 - Math.min(1, Math.abs(progress - 0.76) / 0.08);
    const visibility = Math.max(0, Math.max(offersVis, loyaltyVis));
    matRef.current.opacity = visibility;
    if (groupRef.current) {
      groupRef.current.position.set(
        j.cupPosition[0] - 1.1,
        j.cupPosition[1] + 0.3,
        j.cupPosition[2] - 0.3
      );
      groupRef.current.visible = visibility > 0.02;
    }
  });
  return (
    <group ref={groupRef}>
      <AccentCardMotif position={[0, 0, 0]} visibility={1} />
    </group>
  );
}

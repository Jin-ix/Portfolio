"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ISLANDS, type IslandId } from "./types";

/**
 * Renders island-specific arrival light & expanding pulse ring when the visitor
 * arrives at a destination island.
 */
export function ArrivalEffects({
  activeIsland,
  active,
  reducedMotion = false,
}: {
  activeIsland: IslandId;
  active: boolean;
  reducedMotion?: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((s) => {
    if (!active || reducedMotion || !ringRef.current) return;
    const pulse = 1 + (Math.sin(s.clock.elapsedTime * 5) + 1) * 0.25;
    ringRef.current.scale.set(pulse, pulse, 1);
  });

  if (!active || activeIsland === "overview") return null;
  const meta = ISLANDS[activeIsland];

  return (
    <group position={[meta.position[0], meta.position[1] + 0.3, meta.position[2]]}>
      <pointLight position={[0, 2.2, 0]} intensity={1.8} distance={7} color={meta.accent} />
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.6, 1.85, 32]} />
        <meshStandardMaterial
          color={meta.accent}
          emissive={meta.accent}
          emissiveIntensity={0.8}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  );
}

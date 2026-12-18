"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay, InteractiveObject, IslandBase, PALETTE, Tree } from "./palette";
import type { IslandId } from "./types";
import type { PlayTownDestination } from "../playtown/types";

function MiniFerrisWheel({
  position,
  reducedMotion,
}: {
  position: [number, number, number];
  reducedMotion: boolean;
}) {
  const wheelRef = useRef<THREE.Group>(null);
  const colors = [PALETTE.coral, PALETTE.butter, PALETTE.lavender, PALETTE.pink, PALETTE.sky, PALETTE.sage];

  useFrame((_, delta) => {
    if (reducedMotion || !wheelRef.current) return;
    wheelRef.current.rotation.z += delta * 0.4;
  });

  return (
    <group position={position}>
      <RoundedBox args={[0.1, 1.6, 0.12]} radius={0.03} position={[-0.36, 0.78, 0.28]} rotation={[0.18, 0, -0.22]} castShadow>
        <Clay color={PALETTE.cream} />
      </RoundedBox>
      <RoundedBox args={[0.1, 1.6, 0.12]} radius={0.03} position={[0.36, 0.78, 0.28]} rotation={[0.18, 0, 0.22]} castShadow>
        <Clay color={PALETTE.cream} />
      </RoundedBox>
      <RoundedBox args={[0.1, 1.6, 0.12]} radius={0.03} position={[-0.36, 0.78, -0.28]} rotation={[-0.18, 0, -0.22]} castShadow>
        <Clay color={PALETTE.cream} />
      </RoundedBox>
      <RoundedBox args={[0.1, 1.6, 0.12]} radius={0.03} position={[0.36, 0.78, -0.28]} rotation={[-0.18, 0, 0.22]} castShadow>
        <Clay color={PALETTE.cream} />
      </RoundedBox>
      <group ref={wheelRef} position={[0, 1.45, 0]}>
        <mesh castShadow>
          <torusGeometry args={[0.92, 0.05, 10, 28]} />
          <Clay color={PALETTE.butter} />
        </mesh>
        {colors.map((c, i) => {
          const a = (i / colors.length) * Math.PI * 2;
          return (
            <RoundedBox
              key={i}
              args={[0.24, 0.26, 0.24]}
              radius={0.05}
              position={[Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0]}
              castShadow
            >
              <Clay color={c} />
            </RoundedBox>
          );
        })}
      </group>
    </group>
  );
}

function MiniCarousel({
  position,
  reducedMotion,
}: {
  position: [number, number, number];
  reducedMotion: boolean;
}) {
  const spinRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (reducedMotion || !spinRef.current) return;
    spinRef.current.rotation.y += delta * 0.75;
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.78, 0.84, 0.16, 18]} />
        <Clay color={PALETTE.cream} />
      </mesh>
      <group ref={spinRef}>
        <mesh position={[0, 0.52, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 0.88, 10]} />
          <Clay color={PALETTE.butterDeep} />
        </mesh>
        <mesh position={[0, 1.05, 0]} castShadow>
          <coneGeometry args={[0.86, 0.44, 16]} />
          <Clay color={PALETTE.pink} />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return (
            <RoundedBox
              key={i}
              args={[0.16, 0.15, 0.24]}
              radius={0.04}
              position={[Math.cos(a) * 0.5, 0.36, Math.sin(a) * 0.5]}
              castShadow
            >
              <Clay color={[PALETTE.sky, PALETTE.coral, PALETTE.lavender, PALETTE.butter][i]} />
            </RoundedBox>
          );
        })}
      </group>
    </group>
  );
}

/**
 * ISLAND 1 — PLAY TOWN inside the Main Portfolio Archipelago.
 * Houses the Ferris Wheel, Carousel, and all 5 destinations
 * (3 games + Chill Garden + Avatar Studio).
 */
export function PlayTownWorldIsland({
  position,
  reducedMotion = false,
  onFocusIsland,
  onOpenActivity,
}: {
  position: [number, number, number];
  reducedMotion?: boolean;
  onFocusIsland: (id: IslandId) => void;
  onOpenActivity: (activity: Exclude<PlayTownDestination, "overview">) => void;
}) {
  return (
    <group position={position}>
      <IslandBase size={[6.8, 6.2]} color="#92DFCA" onClick={() => onFocusIsland("playtown")} />

      {/* Amusement Plaza */}
      <RoundedBox args={[5.2, 0.05, 4.4]} radius={0.14} position={[0, 0.25, 0]} receiveShadow>
        <Clay color={PALETTE.stone} />
      </RoundedBox>

      {/* Entrance Gateway on West Edge */}
      <group position={[-2.6, 0.26, 0]}>
        <RoundedBox args={[0.14, 0.78, 0.14]} radius={0.03} position={[0, 0.39, -0.45]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
        <RoundedBox args={[0.14, 0.78, 0.14]} radius={0.03} position={[0, 0.39, 0.45]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
        <RoundedBox args={[0.22, 0.24, 1.18]} radius={0.06} position={[0, 0.85, 0]} castShadow>
          <Clay color={PALETTE.coral} />
        </RoundedBox>
      </group>

      {/* Ferris Wheel & Carousel */}
      <MiniFerrisWheel position={[-1.4, 0.26, -1.35]} reducedMotion={reducedMotion} />
      <MiniCarousel position={[1.45, 0.26, -1.25]} reducedMotion={reducedMotion} />

      {/* 1. Penalty Shootout Pitch */}
      <InteractiveObject
        label="1. Penalty Shootout"
        position={[-1.35, 0.26, 1.25]}
        tooltipOffset={[0, 0.9, 0]}
        onClick={() => onOpenActivity("penalty")}
      >
        <RoundedBox args={[1.45, 0.08, 1.05]} radius={0.03} receiveShadow>
          <Clay color={PALETTE.emerald} />
        </RoundedBox>
        <RoundedBox args={[0.62, 0.34, 0.05]} radius={0.01} position={[0, 0.21, -0.42]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <mesh position={[0, 0.12, 0.18]} castShadow>
          <sphereGeometry args={[0.09, 10, 10]} />
          <Clay color={PALETTE.white} />
        </mesh>
      </InteractiveObject>

      {/* 2. Memory Match Arcade Booth */}
      <InteractiveObject
        label="2. Memory Match"
        position={[0.25, 0.26, 1.35]}
        tooltipOffset={[0, 1.25, 0]}
        onClick={() => onOpenActivity("memory")}
      >
        <RoundedBox args={[1.0, 0.72, 0.85]} radius={0.06} position={[0, 0.36, 0]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <RoundedBox args={[1.08, 0.18, 0.92]} radius={0.05} position={[0, 0.76, 0]} castShadow>
          <Clay color={PALETTE.sky} />
        </RoundedBox>
        <RoundedBox args={[0.58, 0.32, 0.05]} radius={0.02} position={[0, 0.4, 0.44]}>
          <Clay color={PALETTE.butter} emissive={PALETTE.butter} emissiveIntensity={0.45} />
        </RoundedBox>
      </InteractiveObject>

      {/* 3. Treasure Hunt Pedestal */}
      <InteractiveObject
        label="3. Treasure Hunt"
        position={[0.1, 0.26, -0.15]}
        tooltipOffset={[0, 1.1, 0]}
        onClick={() => onOpenActivity("treasure")}
      >
        <RoundedBox args={[0.56, 0.36, 0.48]} radius={0.05} position={[0, 0.18, 0]} castShadow>
          <Clay color={PALETTE.coral} />
        </RoundedBox>
        <mesh position={[0, 0.56, 0]} castShadow>
          <octahedronGeometry args={[0.2, 0]} />
          <Clay color={PALETTE.butter} emissive={PALETTE.butterDeep} emissiveIntensity={0.45} />
        </mesh>
      </InteractiveObject>

      {/* 4. Chill Garden Pond */}
      <InteractiveObject
        label="4. Chill Garden"
        position={[1.85, 0.26, 0.15]}
        tooltipOffset={[0, 0.9, 0]}
        onClick={() => onOpenActivity("garden")}
      >
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.72, 20]} />
          <Clay color={PALETTE.turquoise} roughness={0.2} />
        </mesh>
      </InteractiveObject>

      {/* 5. Avatar Studio */}
      <InteractiveObject
        label="5. Avatar Studio"
        position={[1.75, 0.26, 1.45]}
        tooltipOffset={[0, 1.25, 0]}
        onClick={() => onOpenActivity("studio")}
      >
        <RoundedBox args={[1.05, 0.68, 0.85]} radius={0.06} position={[0, 0.34, 0]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
        <RoundedBox args={[1.12, 0.18, 0.92]} radius={0.05} position={[0, 0.72, 0]} castShadow>
          <Clay color={PALETTE.lavender} />
        </RoundedBox>
      </InteractiveObject>

      <Tree position={[-2.55, 0.24, 2.0]} scale={0.85} foliageColor={PALETTE.pink} />
      <Tree position={[2.55, 0.24, -2.1]} scale={0.85} foliageColor={PALETTE.sage} />
    </group>
  );
}

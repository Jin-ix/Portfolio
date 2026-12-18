"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay, PALETTE } from "../world/palette";
import type { Vec3 } from "../world/pathGraph";
import type { AvatarCustomization } from "./types";

/**
 * Custom colourful miniature Adventure Buggy for Jinix inside Play Town.
 * Drives smoothly along bridge waypoints with spinning wheels, front-wheel
 * steering, headlights, and Jinix seated inside when driving.
 */
export function AdventureBuggy({
  waypoints,
  seated,
  customization,
  reducedMotion = false,
  onPositionChange,
  onArrive,
}: {
  waypoints: Vec3[];
  seated: boolean;
  customization: AvatarCustomization;
  reducedMotion?: boolean;
  onPositionChange?: (pos: Vec3) => void;
  onArrive?: () => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<Array<THREE.Mesh | null>>([]);
  const posRef = useRef<Vec3>([0, 0.35, 0.6]);
  const wpIdx = useRef(0);
  const arrivedRef = useRef(true);

  useEffect(() => {
    if (waypoints.length > 0) {
      wpIdx.current = 0;
      arrivedRef.current = false;
    }
  }, [waypoints]);

  useFrame((s, delta) => {
    if (!rootRef.current) return;
    const dt = Math.min(delta, 0.05);
    let driving = false;

    if (waypoints.length > 0 && wpIdx.current < waypoints.length) {
      const target = waypoints[wpIdx.current];
      const dx = target[0] - posRef.current[0];
      const dz = target[2] - posRef.current[2];
      const dist = Math.hypot(dx, dz);

      if (dist < 0.16) {
        posRef.current = [...target];
        wpIdx.current += 1;
        if (wpIdx.current >= waypoints.length && !arrivedRef.current) {
          arrivedRef.current = true;
          onArrive?.();
        }
      } else {
        driving = true;
        const targetYaw = Math.atan2(dx, dz);
        const diff = ((targetYaw - rootRef.current.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
        const signed = diff < -Math.PI ? diff + Math.PI * 2 : diff;
        rootRef.current.rotation.y += signed * Math.min(1, dt * 7);

        const speed = reducedMotion ? 18 : 6.2;
        const step = Math.min(dist, speed * dt);
        const nx = posRef.current[0] + (dx / dist) * step;
        const nz = posRef.current[2] + (dz / dist) * step;
        const ny = THREE.MathUtils.lerp(posRef.current[1], target[1], step / Math.max(dist, 0.01));
        posRef.current = [nx, ny, nz];
      }
    }

    rootRef.current.position.set(posRef.current[0], posRef.current[1], posRef.current[2]);
    onPositionChange?.(posRef.current);

    if (!reducedMotion) {
      if (bodyRef.current) {
        bodyRef.current.position.y = driving ? Math.sin(s.clock.elapsedTime * 22) * 0.018 : 0;
      }
      if (driving) {
        wheelRefs.current.forEach((w) => {
          if (w) w.rotation.x += dt * 10;
        });
      }
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.35, 0.6]}>
      <group ref={bodyRef}>
        {/* Main Coral Chassis */}
        <RoundedBox args={[0.78, 0.28, 1.18]} radius={0.09} position={[0, 0.24, 0]} castShadow>
          <Clay color={PALETTE.coral} />
        </RoundedBox>
        {/* Sunshine Yellow Hood & Roll Bar */}
        <RoundedBox args={[0.64, 0.14, 0.42]} radius={0.06} position={[0, 0.38, 0.32]} castShadow>
          <Clay color={PALETTE.butter} />
        </RoundedBox>
        <RoundedBox args={[0.68, 0.08, 0.08]} radius={0.02} position={[0, 0.64, -0.28]} castShadow>
          <Clay color={PALETTE.butter} />
        </RoundedBox>
        <RoundedBox args={[0.08, 0.32, 0.08]} radius={0.02} position={[-0.3, 0.48, -0.28]} castShadow>
          <Clay color={PALETTE.butter} />
        </RoundedBox>
        <RoundedBox args={[0.08, 0.32, 0.08]} radius={0.02} position={[0.3, 0.48, -0.28]} castShadow>
          <Clay color={PALETTE.butter} />
        </RoundedBox>
        {/* Windshield */}
        <RoundedBox args={[0.58, 0.24, 0.05]} radius={0.02} position={[0, 0.48, 0.18]} rotation={[-0.3, 0, 0]}>
          <Clay color={PALETTE.sky} emissive={PALETTE.sky} emissiveIntensity={0.25} />
        </RoundedBox>
        {/* Headlights */}
        {[-0.24, 0.24].map((x, i) => (
          <mesh key={i} position={[x, 0.28, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.04, 12]} />
            <Clay color={PALETTE.butter} emissive={PALETTE.butter} emissiveIntensity={0.8} />
          </mesh>
        ))}

        {/* Seated Jinix Avatar when driving */}
        {seated && (
          <group position={[0, 0.36, -0.05]}>
            <RoundedBox args={[0.34, 0.34, 0.22]} radius={0.07} position={[0, 0.16, 0]} castShadow>
              <Clay color={customization.jacketColor} />
            </RoundedBox>
            <RoundedBox args={[0.32, 0.32, 0.3]} radius={0.1} position={[0, 0.48, 0]} castShadow>
              <Clay color="#EFCFB8" />
            </RoundedBox>
            <RoundedBox args={[0.35, 0.13, 0.33]} radius={0.06} position={[0, 0.62, -0.02]} castShadow>
              <Clay color="#2D2522" />
            </RoundedBox>
            <mesh position={[-0.07, 0.5, 0.155]}>
              <sphereGeometry args={[0.025, 8, 8]} />
              <Clay color="#30343B" />
            </mesh>
            <mesh position={[0.07, 0.5, 0.155]}>
              <sphereGeometry args={[0.025, 8, 8]} />
              <Clay color="#30343B" />
            </mesh>
          </group>
        )}
      </group>

      {/* 4 Animated Wheels */}
      {[
        [-0.42, 0.15, 0.36],
        [0.42, 0.15, 0.36],
        [-0.42, 0.15, -0.36],
        [0.42, 0.15, -0.36],
      ].map((p, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            wheelRefs.current[idx] = el;
          }}
          position={p as [number, number, number]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.15, 0.15, 0.12, 16]} />
          <Clay color={PALETTE.ink} />
        </mesh>
      ))}
    </group>
  );
}

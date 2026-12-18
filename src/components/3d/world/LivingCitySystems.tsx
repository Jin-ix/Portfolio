"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay, PALETTE } from "./palette";

/**
 * Stylized Miniature Town NPC walking or sitting with varied timing.
 */
function CityNPC({
  path,
  speed,
  shirtColor,
  phase,
  reducedMotion,
}: {
  path: Array<[number, number, number]>;
  speed: number;
  shirtColor: string;
  phase: number;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Mesh>(null);
  const legR = useRef<THREE.Mesh>(null);
  const [waved, setWaved] = useState(false);

  useFrame((s) => {
    if (reducedMotion || !ref.current || path.length < 2) return;
    const t = s.clock.elapsedTime * speed + phase;
    const total = path.length;
    const segFloat = t % total;
    const idx = Math.floor(segFloat);
    const nextIdx = (idx + 1) % total;
    const frac = segFloat - idx;

    const a = path[idx];
    const b = path[nextIdx];
    const x = THREE.MathUtils.lerp(a[0], b[0], frac);
    const y = THREE.MathUtils.lerp(a[1], b[1], frac);
    const z = THREE.MathUtils.lerp(a[2], b[2], frac);
    ref.current.position.set(x, y, z);
    ref.current.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]);

    const stride = Math.sin(s.clock.elapsedTime * 7 + phase) * 0.35;
    if (legL.current && legR.current) {
      legL.current.rotation.x = stride;
      legR.current.rotation.x = -stride;
    }
  });

  return (
    <group
      ref={ref}
      position={path[0]}
      onClick={(e) => {
        e.stopPropagation();
        setWaved(true);
        setTimeout(() => setWaved(false), 1800);
      }}
    >
      <mesh ref={legL} position={[-0.06, 0.14, 0]} castShadow>
        <boxGeometry args={[0.08, 0.24, 0.08]} />
        <Clay color={PALETTE.ink} />
      </mesh>
      <mesh ref={legR} position={[0.06, 0.14, 0]} castShadow>
        <boxGeometry args={[0.08, 0.24, 0.08]} />
        <Clay color={PALETTE.ink} />
      </mesh>
      <RoundedBox args={[0.24, 0.3, 0.16]} radius={0.05} position={[0, 0.38, 0]} castShadow>
        <Clay color={shirtColor} />
      </RoundedBox>
      <mesh position={[0, 0.64, 0]} castShadow>
        <sphereGeometry args={[0.13, 12, 12]} />
        <Clay color="#EFCFB8" />
      </mesh>
      {waved && (
        <Html position={[0, 1.0, 0]} center style={{ pointerEvents: "none" }}>
          <div style={{ background: "#fff", color: "#30343B", padding: "3px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700, boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
            Hello!
          </div>
        </Html>
      )}
    </group>
  );
}

export function CityNPCs({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <group>
      <CityNPC
        path={[
          [-2.3, 0.25, 1.6],
          [2.3, 0.25, 1.6],
          [2.3, 0.25, -1.2],
          [-2.3, 0.25, -1.2],
        ]}
        speed={0.28}
        shirtColor={PALETTE.coral}
        phase={0}
        reducedMotion={reducedMotion}
      />
      <CityNPC
        path={[
          [-1.5, 0.25, 2.7],
          [1.6, 0.25, 2.7],
          [1.6, 0.25, 1.4],
          [-1.5, 0.25, 1.4],
        ]}
        speed={0.22}
        shirtColor={PALETTE.lavender}
        phase={1.8}
        reducedMotion={reducedMotion}
      />
      <CityNPC
        path={[
          [-10.2, 0.05, 2.2],
          [-8.8, 0.05, 0.6],
          [-10.5, 0.05, -0.5],
        ]}
        speed={0.2}
        shirtColor={PALETTE.butter}
        phase={0.7}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}

/**
 * Tiny Town Car travelling along road perimeter + parked car.
 */
function MovingCar({
  center,
  rx,
  rz,
  y,
  speed,
  phase,
  color,
  reducedMotion,
}: {
  center: [number, number];
  rx: number;
  rz: number;
  y: number;
  speed: number;
  phase: number;
  color: string;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (reducedMotion || !ref.current) return;
    const a = s.clock.elapsedTime * speed + phase;
    const x = center[0] + Math.cos(a) * rx;
    const z = center[1] + Math.sin(a) * rz;
    const nx = center[0] + Math.cos(a + 0.05) * rx;
    const nz = center[1] + Math.sin(a + 0.05) * rz;
    ref.current.position.set(x, y, z);
    ref.current.rotation.y = Math.atan2(nx - x, nz - z);
  });

  return (
    <group ref={ref} position={[center[0] + rx, y, center[1]]}>
      <RoundedBox args={[0.38, 0.16, 0.62]} radius={0.05} position={[0, 0.14, 0]} castShadow>
        <Clay color={color} />
      </RoundedBox>
      <RoundedBox args={[0.3, 0.13, 0.34]} radius={0.04} position={[0, 0.25, -0.04]} castShadow>
        <Clay color={PALETTE.white} />
      </RoundedBox>
      {[
        [-0.2, 0.07, 0.18],
        [0.2, 0.07, 0.18],
        [-0.2, 0.07, -0.18],
        [0.2, 0.07, -0.18],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 0.06, 10]} />
          <Clay color={PALETTE.ink} />
        </mesh>
      ))}
    </group>
  );
}

export function TownTraffic({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <group>
      <MovingCar center={[0, 0.35]} rx={2.5} rz={2.5} y={0.26} speed={0.45} phase={0} color={PALETTE.sky} reducedMotion={reducedMotion} />
      <MovingCar center={[0, 0.35]} rx={2.5} rz={2.5} y={0.26} speed={0.45} phase={Math.PI} color={PALETTE.blushPink} reducedMotion={reducedMotion} />
    </group>
  );
}

/**
 * Miniature Train Station + Oval Track + Animated Train (with station pauses).
 */
export function MiniatureTrain({
  center = [0, 0.26, 0.35] as [number, number, number],
  rx = 4.2,
  rz = 3.7,
  reducedMotion = false,
  onClickTrain,
}: {
  center?: [number, number, number];
  rx?: number;
  rz?: number;
  reducedMotion?: boolean;
  onClickTrain?: () => void;
}) {
  const locoRef = useRef<THREE.Group>(null);
  const angleRef = useRef(0);

  useFrame((_, delta) => {
    if (reducedMotion || !locoRef.current) return;
    // Brief station stop near angle ~ 0
    const mod = angleRef.current % (Math.PI * 2);
    const nearStation = mod < 0.14 && mod > 0.02;
    const speed = nearStation ? 0.12 : 0.42;
    angleRef.current += Math.min(delta, 0.05) * speed;

    const a = angleRef.current;
    const x = center[0] + Math.cos(a) * rx;
    const z = center[2] + Math.sin(a) * rz;
    const nx = center[0] + Math.cos(a + 0.05) * rx;
    const nz = center[2] + Math.sin(a + 0.05) * rz;
    locoRef.current.position.set(x, center[1], z);
    locoRef.current.rotation.y = Math.atan2(nx - x, nz - z);
  });

  return (
    <group>
      {/* Track ring */}
      <mesh position={[center[0], center[1] + 0.01, center[2]]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[rx - 0.12, rx + 0.12, 48]} />
        <Clay color={PALETTE.ink} />
      </mesh>
      {/* Miniature Train Station Platform */}
      <group position={[center[0] + rx + 0.55, center[1], center[2]]}>
        <RoundedBox args={[0.7, 0.18, 1.3]} radius={0.04} position={[0, 0.09, 0]} castShadow>
          <Clay color={PALETTE.stone} />
        </RoundedBox>
        <RoundedBox args={[0.75, 0.12, 1.35]} radius={0.03} position={[0, 0.68, 0]} castShadow>
          <Clay color={PALETTE.coral} />
        </RoundedBox>
        <RoundedBox args={[0.08, 0.5, 0.08]} radius={0.02} position={[-0.25, 0.4, -0.5]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
        <RoundedBox args={[0.08, 0.5, 0.08]} radius={0.02} position={[-0.25, 0.4, 0.5]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
      </group>

      {/* Moving Train */}
      <group
        ref={locoRef}
        position={[center[0] + rx, center[1], center[2]]}
        onClick={(e) => {
          if (onClickTrain) {
            e.stopPropagation();
            onClickTrain();
          }
        }}
      >
        {/* Locomotive */}
        <RoundedBox args={[0.34, 0.28, 0.58]} radius={0.06} position={[0, 0.2, 0]} castShadow>
          <Clay color={PALETTE.coral} />
        </RoundedBox>
        <RoundedBox args={[0.3, 0.2, 0.24]} radius={0.04} position={[0, 0.36, -0.1]} castShadow>
          <Clay color={PALETTE.butter} />
        </RoundedBox>
        <mesh position={[0, 0.4, 0.16]} castShadow>
          <cylinderGeometry args={[0.05, 0.06, 0.16, 10]} />
          <Clay color={PALETTE.ink} />
        </mesh>
        {/* Carriage */}
        <RoundedBox args={[0.32, 0.24, 0.52]} radius={0.05} position={[0, 0.18, -0.66]} castShadow>
          <Clay color={PALETTE.sky} />
        </RoundedBox>
      </group>
    </group>
  );
}

/**
 * Floating Hot-Air Balloons drifting slowly across the sky.
 */
export function FloatingBalloons({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const b1 = useRef<THREE.Group>(null);
  const b2 = useRef<THREE.Group>(null);

  useFrame((s) => {
    if (reducedMotion) return;
    const t = s.clock.elapsedTime;
    if (b1.current) {
      b1.current.position.y = 5.8 + Math.sin(t * 0.8) * 0.35;
      b1.current.position.x = -7.5 + Math.sin(t * 0.15) * 1.6;
    }
    if (b2.current) {
      b2.current.position.y = 6.4 + Math.cos(t * 0.7) * 0.3;
      b2.current.position.x = 8.5 + Math.cos(t * 0.14) * 1.8;
    }
  });

  return (
    <group>
      <group ref={b1} position={[-7.5, 5.8, -6]}>
        <mesh castShadow>
          <sphereGeometry args={[0.55, 16, 16]} />
          <Clay color={PALETTE.coral} />
        </mesh>
        <RoundedBox args={[0.24, 0.2, 0.24]} radius={0.04} position={[0, -0.82, 0]} castShadow>
          <Clay color={PALETTE.wood} />
        </RoundedBox>
      </group>
      <group ref={b2} position={[8.5, 6.4, -7]}>
        <mesh castShadow>
          <sphereGeometry args={[0.48, 16, 16]} />
          <Clay color={PALETTE.lavender} />
        </mesh>
        <RoundedBox args={[0.22, 0.18, 0.22]} radius={0.04} position={[0, -0.74, 0]} castShadow>
          <Clay color={PALETTE.wood} />
        </RoundedBox>
      </group>
    </group>
  );
}

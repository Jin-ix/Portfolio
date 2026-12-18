"use client";

import { useRef, useState } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export const PALETTE = {
  cream: "#F5E9C9",
  sky: "#53B9E8",
  skyDeep: "#3699CC",
  turquoise: "#35BDB0",
  deepTeal: "#267D83",
  emerald: "#369B78",
  mint: "#8CD7C6",
  sage: "#7CCB91",
  sageDeep: "#57A86D",
  peach: "#F3A36F",
  peachDeep: "#E0844D",
  coral: "#F17F67",
  orange: "#F3A36F",
  lavender: "#A78BE0",
  lavenderDeep: "#8668C8",
  violet: "#8668C8",
  blushPink: "#ED8FB8",
  pink: "#ED8FB8",
  butter: "#F5CB59",
  butterDeep: "#DFAC2D",
  ink: "#30343B",
  white: "#FFFFFF",
  grass: "#7CCB91",
  grassDark: "#5CB073",
  wood: "#D8AE7E",
  woodDark: "#A97C50",
  stone: "#EFE6D4",
  dirtTop: "#C99B72",
  dirtBottom: "#9E7452",
  rock: "#8B847E",
  metalLight: "#D7DCE2",
  metalMid: "#9EA7B5",
};

export function Clay({
  color,
  roughness = 0.86,
  metalness = 0.03,
  emissive,
  emissiveIntensity = 0,
}: {
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      emissive={emissive ?? "#000000"}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

/**
 * Rounded floating island base with layered earth & grass plinth.
 */
export function IslandBase({
  size = [6, 6] as [number, number],
  color = PALETTE.grass,
  onClick,
  onHover,
}: {
  size?: [number, number];
  color?: string;
  onClick?: () => void;
  onHover?: (hovered: boolean) => void;
}) {
  const [w, d] = size;
  return (
    <group
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick();
        }
      }}
      onPointerOver={(e) => {
        if (onHover) {
          e.stopPropagation();
          onHover(true);
        }
      }}
      onPointerOut={() => {
        if (onHover) onHover(false);
      }}
    >
      {/* Top grass/surface layer */}
      <RoundedBox args={[w, 0.48, d]} radius={0.22} smoothness={4} position={[0, 0, 0]} castShadow receiveShadow>
        <Clay color={color} />
      </RoundedBox>
      {/* Upper earth collar */}
      <RoundedBox args={[w * 0.92, 0.5, d * 0.92]} radius={0.2} smoothness={4} position={[0, -0.4, 0]} castShadow receiveShadow>
        <Clay color={PALETTE.dirtTop} />
      </RoundedBox>
      {/* Lower earth */}
      <RoundedBox args={[w * 0.78, 0.58, d * 0.78]} radius={0.26} smoothness={4} position={[0, -0.86, 0]} castShadow receiveShadow>
        <Clay color={PALETTE.dirtBottom} />
      </RoundedBox>
      {/* Tapered rocky underbelly */}
      <RoundedBox args={[w * 0.56, 0.52, d * 0.56]} radius={0.24} smoothness={4} position={[0, -1.28, 0]} castShadow>
        <Clay color={PALETTE.rock} />
      </RoundedBox>
    </group>
  );
}

/**
 * Interactive 3D wrapper: handles pointer cursor, subtle lift + scale on hover,
 * and floating pill tooltip.
 */
export function InteractiveObject({
  children,
  label,
  position = [0, 0, 0],
  tooltipOffset = [0, 1.1, 0],
  onClick,
  scaleOnHover = 1.05,
  liftOnHover = 0.06,
}: {
  children: React.ReactNode;
  label: string;
  position?: [number, number, number];
  tooltipOffset?: [number, number, number];
  onClick: () => void;
  scaleOnHover?: number;
  liftOnHover?: number;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const targetScale = useRef(1);
  const targetLift = useRef(0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    targetScale.current = hovered ? scaleOnHover : 1;
    targetLift.current = hovered ? liftOnHover : 0;
    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale.current, Math.min(1, delta * 12));
    groupRef.current.scale.setScalar(s);
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      position[1] + targetLift.current,
      Math.min(1, delta * 12),
    );
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  };

  const handleOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = "auto";
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      {children}
      {hovered && (
        <Html position={tooltipOffset} center style={{ pointerEvents: "none" }}>
          <div
            style={{
              background: "rgba(255, 255, 255, 0.96)",
              color: "#30343B",
              padding: "6px 12px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 600,
              whiteSpace: "nowrap",
              boxShadow: "0 8px 22px rgba(48, 52, 59, 0.14)",
              border: "1px solid rgba(48, 52, 59, 0.08)",
            }}
          >
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}

export function Tree({
  position = [0, 0, 0],
  scale = 1,
  foliageColor = PALETTE.sage,
}: {
  position?: [number, number, number];
  scale?: number;
  foliageColor?: string;
}) {
  const canopyRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((s) => {
    if (!canopyRef.current) return;
    const t = s.clock.elapsedTime;
    const amp = hovered ? 0.09 : 0.025;
    const freq = hovered ? 4.2 : 1.3;
    canopyRef.current.rotation.z = Math.sin(t * freq + position[0]) * amp;
  });

  return (
    <group
      position={position}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 0.65, 10]} />
        <Clay color={PALETTE.woodDark} />
      </mesh>
      <group ref={canopyRef}>
        <mesh position={[0, 0.98, 0]} castShadow>
          <sphereGeometry args={[0.48, 16, 16]} />
          <Clay color={foliageColor} />
        </mesh>
        <mesh position={[0.24, 0.82, 0.12]} castShadow>
          <sphereGeometry args={[0.3, 14, 14]} />
          <Clay color={PALETTE.grassDark} />
        </mesh>
        <mesh position={[-0.2, 0.78, -0.14]} castShadow>
          <sphereGeometry args={[0.28, 14, 14]} />
          <Clay color="#A8C79E" />
        </mesh>
      </group>
    </group>
  );
}

export function Cloud({
  position = [0, 0, 0],
  scale = 1,
  speed = 0.14,
}: {
  position?: [number, number, number];
  scale?: number;
  speed?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.position.x = position[0] + Math.sin(s.clock.elapsedTime * speed + position[2]) * 0.45;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial color={PALETTE.white} roughness={1} />
      </mesh>
      <mesh position={[0.7, -0.1, 0]} castShadow>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshStandardMaterial color={PALETTE.white} roughness={1} />
      </mesh>
      <mesh position={[-0.7, -0.05, 0.1]} castShadow>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial color={PALETTE.white} roughness={1} />
      </mesh>
    </group>
  );
}

export function Bridge({
  from,
  to,
  planks = 5,
}: {
  from: [number, number, number];
  to: [number, number, number];
  planks?: number;
}) {
  const mid: [number, number, number] = [
    (from[0] + to[0]) / 2,
    (from[1] + to[1]) / 2 - 0.05,
    (from[2] + to[2]) / 2,
  ];
  const dx = to[0] - from[0];
  const dz = to[2] - from[2];
  const len = Math.sqrt(dx * dx + dz * dz);
  const angle = Math.atan2(dx, dz);

  return (
    <group position={mid} rotation={[0, angle, 0]}>
      {/* Side rails */}
      <RoundedBox args={[0.06, 0.08, len * 0.62]} radius={0.02} position={[-0.36, 0.12, 0]} castShadow>
        <Clay color={PALETTE.woodDark} />
      </RoundedBox>
      <RoundedBox args={[0.06, 0.08, len * 0.62]} radius={0.02} position={[0.36, 0.12, 0]} castShadow>
        <Clay color={PALETTE.woodDark} />
      </RoundedBox>
      {/* Planks */}
      {Array.from({ length: planks }).map((_, i) => {
        const z = ((i / (planks - 1 || 1)) - 0.5) * len * 0.54;
        return (
          <RoundedBox key={i} args={[0.68, 0.09, len * 0.08]} radius={0.03} position={[0, 0, z]} castShadow receiveShadow>
            <Clay color={i % 2 === 0 ? "#EAE0CE" : "#E2D5BF"} />
          </RoundedBox>
        );
      })}
    </group>
  );
}

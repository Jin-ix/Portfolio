"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay, PALETTE } from "./palette";
import type { IslandId } from "./types";

/**
 * 3D Sky Gradient Dome — crisp sky-blue daytime gradient or twilight night sky.
 */
export function SkyGradientDome({ isNight = false }: { isNight?: boolean }) {
  const shaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(isNight ? "#1D2A4A" : "#53B9E8") },
        midColor: { value: new THREE.Color(isNight ? "#2F4574" : "#9BD6F2") },
        bottomColor: { value: new THREE.Color(isNight ? "#5B6D9A" : "#DFF2FB") },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition).y;
          vec3 col = mix(bottomColor, midColor, smoothstep(-0.15, 0.25, h));
          col = mix(col, topColor, smoothstep(0.25, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, [isNight]);

  useEffect(() => {
    return () => shaderMat.dispose();
  }, [shaderMat]);

  return (
    <mesh material={shaderMat}>
      <sphereGeometry args={[85, 24, 16]} />
    </mesh>
  );
}

/**
 * Distant stylized mountains and rolling hills forming the outer horizon layer.
 */
export function DistantMountains() {
  const peaks: Array<{
    pos: [number, number, number];
    radius: number;
    height: number;
    color: string;
    hasCap?: boolean;
  }> = [
    { pos: [-24, -1.8, -24], radius: 6.2, height: 8.5, color: "#9CC9B0", hasCap: true },
    { pos: [-16, -1.8, -28], radius: 5.0, height: 6.5, color: "#8EC3A8" },
    { pos: [18, -1.8, -27], radius: 6.5, height: 9.2, color: "#A9CBE0", hasCap: true },
    { pos: [26, -1.8, -20], radius: 5.4, height: 7.0, color: "#93C7B6" },
    { pos: [-29, -1.8, 12], radius: 5.8, height: 6.8, color: "#9FD1B8" },
    { pos: [28, -1.8, 16], radius: 6.0, height: 7.4, color: "#B1C5E0", hasCap: true },
    { pos: [-14, -1.8, 28], radius: 5.2, height: 5.5, color: "#88BE96" },
    { pos: [16, -1.8, 26], radius: 5.6, height: 6.0, color: "#96CDBF" },
  ];

  return (
    <group>
      {peaks.map((p, i) => (
        <group key={i} position={p.pos}>
          <mesh position={[0, p.height * 0.48, 0]} receiveShadow>
            <coneGeometry args={[p.radius, p.height, 14]} />
            <Clay color={p.color} roughness={0.95} />
          </mesh>
          {p.hasCap && (
            <mesh position={[0, p.height * 0.82, 0]}>
              <coneGeometry args={[p.radius * 0.34, p.height * 0.34, 14]} />
              <Clay color={PALETTE.cream} roughness={0.9} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

/**
 * Animated turquoise water sea beneath the floating archipelago.
 */
export function WaterSurface({
  reducedMotion = false,
  isNight = false,
}: {
  reducedMotion?: boolean;
  isNight?: boolean;
}) {
  const geoRef = useRef<THREE.PlaneGeometry>(null);

  useFrame((s) => {
    if (reducedMotion || !geoRef.current) return;
    const pos = geoRef.current.attributes.position;
    const t = s.clock.elapsedTime * 1.05;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, Math.sin(x * 0.3 + t) * 0.09 + Math.cos(y * 0.26 + t * 0.85) * 0.08);
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh position={[0, -1.78, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry ref={geoRef} args={[110, 110, 32, 32]} />
      <meshStandardMaterial
        color={isNight ? "#1E5C70" : "#35BDB0"}
        roughness={0.3}
        metalness={0.12}
        transparent
        opacity={0.92}
      />
    </mesh>
  );
}

/**
 * Scenic waterfall island with flowing turquoise ribbons and splash rings.
 */
export function WaterfallFeature({
  position,
  reducedMotion = false,
}: {
  position: [number, number, number];
  reducedMotion?: boolean;
}) {
  const streamRef = useRef<THREE.Mesh>(null);
  const foamRef = useRef<THREE.Mesh>(null);

  useFrame((s) => {
    if (reducedMotion) return;
    const t = s.clock.elapsedTime;
    if (streamRef.current) {
      streamRef.current.scale.x = 1 + Math.sin(t * 5) * 0.05;
    }
    if (foamRef.current) {
      const pulse = 1 + Math.sin(t * 3.5) * 0.14;
      foamRef.current.scale.set(pulse, 1, pulse);
    }
  });

  return (
    <group position={position}>
      {/* Cliff rock */}
      <RoundedBox args={[1.9, 1.35, 1.7]} radius={0.28} position={[0, 0.35, 0]} castShadow receiveShadow>
        <Clay color={PALETTE.grass} />
      </RoundedBox>
      <RoundedBox args={[1.7, 0.9, 1.5]} radius={0.24} position={[0, -0.5, 0]} castShadow>
        <Clay color={PALETTE.dirtBottom} />
      </RoundedBox>
      {/* Top pond */}
      <mesh position={[0.1, 1.04, 0.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.56, 18]} />
        <Clay color={PALETTE.turquoise} roughness={0.25} />
      </mesh>
      {/* Falling water ribbon */}
      <mesh ref={streamRef} position={[0.1, 0.0, 0.86]}>
        <boxGeometry args={[0.48, 2.1, 0.12]} />
        <Clay color="#7CD8D3" emissive="#7CD8D3" emissiveIntensity={0.2} roughness={0.25} />
      </mesh>
      {/* Splash foam ring on the sea */}
      <mesh ref={foamRef} position={[0.1, -1.72, 0.95]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.32, 0.58, 20]} />
        <Clay color={PALETTE.white} roughness={0.9} />
      </mesh>
    </group>
  );
}

/**
 * Instanced colourful flowers & grass tufts across the islands (1 draw call per mesh).
 */
export function InstancedFlora({ isMobile = false }: { isMobile?: boolean }) {
  const flowerMeshRef = useRef<THREE.InstancedMesh>(null);
  const stemMeshRef = useRef<THREE.InstancedMesh>(null);

  const spots = useMemo(() => {
    const all: Array<{ pos: [number, number, number]; color: string; scale: number }> = [
      // Origin
      { pos: [-2.2, 0.25, 1.3], color: PALETTE.coral, scale: 1.0 },
      { pos: [-1.8, 0.25, 2.3], color: PALETTE.butter, scale: 0.9 },
      { pos: [2.1, 0.25, 1.5], color: PALETTE.blushPink, scale: 1.05 },
      { pos: [2.4, 0.25, -0.7], color: PALETTE.lavender, scale: 0.95 },
      { pos: [-2.5, 0.25, -1.1], color: PALETTE.butter, scale: 0.9 },
      // Research Citadel
      { pos: [-2.7, 0.45, 0.9], color: PALETTE.lavender, scale: 1.1 },
      { pos: [2.7, 0.45, 0.9], color: PALETTE.blushPink, scale: 1.0 },
      { pos: [-1.4, 0.45, 2.2], color: PALETTE.butter, scale: 0.95 },
      { pos: [1.4, 0.45, 2.2], color: PALETTE.coral, scale: 1.05 },
      // Prehab
      { pos: [6.8, 0.45, -1.8], color: PALETTE.butter, scale: 0.95 },
      { pos: [10.1, 0.45, -1.9], color: PALETTE.coral, scale: 0.95 },
      // MyMoney
      { pos: [-10.2, 0.45, 3.0], color: PALETTE.butter, scale: 1.0 },
      // Experience
      { pos: [-1.8, 0.45, 10.6], color: PALETTE.blushPink, scale: 1.0 },
      { pos: [1.8, 0.45, 10.6], color: PALETTE.coral, scale: 0.95 },
      // Companion
      { pos: [4.2, 0.55, -9.6], color: PALETTE.lavender, scale: 0.9 },
      { pos: [6.1, 0.55, -7.4], color: PALETTE.blushPink, scale: 0.95 },
    ];
    return isMobile ? all.slice(0, 8) : all;
  }, [isMobile]);

  useEffect(() => {
    if (!flowerMeshRef.current || !stemMeshRef.current) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    spots.forEach((s, i) => {
      dummy.position.set(s.pos[0], s.pos[1] + 0.08, s.pos[2]);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      stemMeshRef.current!.setMatrixAt(i, dummy.matrix);

      dummy.position.set(s.pos[0], s.pos[1] + 0.19, s.pos[2]);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      flowerMeshRef.current!.setMatrixAt(i, dummy.matrix);

      color.set(s.color);
      flowerMeshRef.current!.setColorAt(i, color);
    });

    stemMeshRef.current.instanceMatrix.needsUpdate = true;
    flowerMeshRef.current.instanceMatrix.needsUpdate = true;
    if (flowerMeshRef.current.instanceColor) flowerMeshRef.current.instanceColor.needsUpdate = true;
  }, [spots]);

  return (
    <group>
      <instancedMesh ref={stemMeshRef} args={[undefined, undefined, spots.length]} castShadow>
        <cylinderGeometry args={[0.025, 0.035, 0.16, 6]} />
        <Clay color={PALETTE.sageDeep} />
      </instancedMesh>
      <instancedMesh ref={flowerMeshRef} args={[undefined, undefined, spots.length]} castShadow>
        <dodecahedronGeometry args={[0.095, 0]} />
        <meshStandardMaterial roughness={0.8} />
      </instancedMesh>
    </group>
  );
}

/**
 * Interactive Birdhouse: click for a playful wobble + chime!
 */
export function Birdhouse({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  const [wobbleUntil, setWobbleUntil] = useState(0);
  const [hovered, setHovered] = useState(false);

  useFrame((s) => {
    if (!ref.current) return;
    if (s.clock.elapsedTime < wobbleUntil) {
      ref.current.rotation.z = Math.sin(s.clock.elapsedTime * 18) * 0.12;
    } else {
      ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, 0, 0.15);
    }
  });

  return (
    <group
      ref={ref}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        setWobbleUntil(performance.now() / 1000 + 1.2);
      }}
    >
      <mesh position={[0, 0.34, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.035, 0.68, 8]} />
        <Clay color={PALETTE.woodDark} />
      </mesh>
      <RoundedBox args={[0.26, 0.24, 0.24]} radius={0.03} position={[0, 0.72, 0]} castShadow>
        <Clay color={PALETTE.blushPink} />
      </RoundedBox>
      <mesh position={[0, 0.9, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.22, 0.16, 4]} />
        <Clay color={PALETTE.butter} />
      </mesh>
      <mesh position={[0, 0.72, 0.125]}>
        <circleGeometry args={[0.04, 10]} />
        <Clay color={PALETTE.ink} />
      </mesh>
      {hovered && (
        <Html position={[0, 1.15, 0]} center style={{ pointerEvents: "none" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.95)",
              color: "#30343B",
              padding: "4px 10px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 600,
              whiteSpace: "nowrap",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            Birdhouse (click!)
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Interactive Destination Signpost.
 */
export function Signpost({
  position,
  label,
  targetIsland,
  onSelectIsland,
}: {
  position: [number, number, number];
  label: string;
  targetIsland: IslandId;
  onSelectIsland: (id: IslandId) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelectIsland(targetIsland);
      }}
    >
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.035, 0.56, 8]} />
        <Clay color={PALETTE.woodDark} />
      </mesh>
      <RoundedBox args={[0.56, 0.16, 0.06]} radius={0.03} position={[0, 0.5, 0]} castShadow>
        <Clay color={hovered ? PALETTE.butter : PALETTE.cream} />
      </RoundedBox>
      {hovered && (
        <Html position={[0, 0.8, 0]} center style={{ pointerEvents: "none" }}>
          <div
            style={{
              background: "#30343B",
              color: "#fff",
              padding: "4px 10px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            {label} →
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Parallax Cloud: drifts slowly, responds subtly to cursor position,
 * and gently displaces upward on hover.
 */
export function LivingCloud({
  position,
  scale = 1,
  speed = 0.12,
  reducedMotion = false,
}: {
  position: [number, number, number];
  scale?: number;
  speed?: number;
  reducedMotion?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((s, delta) => {
    if (!ref.current || reducedMotion) return;
    const t = s.clock.elapsedTime;
    const parallaxX = s.pointer.x * 0.55;
    const parallaxY = s.pointer.y * 0.26;
    const targetX = position[0] + Math.sin(t * speed + position[2]) * 0.65 + parallaxX;
    const targetY = position[1] + parallaxY + (hovered ? 0.35 : 0);
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetX, Math.min(1, delta * 3));
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, Math.min(1, delta * 4));
  });

  return (
    <group
      ref={ref}
      position={position}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh castShadow>
        <sphereGeometry args={[0.8, 14, 14]} />
        <meshStandardMaterial color={PALETTE.white} roughness={1} />
      </mesh>
      <mesh position={[0.7, -0.1, 0]} castShadow>
        <sphereGeometry args={[0.55, 14, 14]} />
        <meshStandardMaterial color={PALETTE.white} roughness={1} />
      </mesh>
      <mesh position={[-0.7, -0.05, 0.1]} castShadow>
        <sphereGeometry args={[0.6, 14, 14]} />
        <meshStandardMaterial color={PALETTE.white} roughness={1} />
      </mesh>
    </group>
  );
}

function StylizedBird({
  center,
  radius,
  speed,
  phase,
  reducedMotion,
}: {
  center: [number, number, number];
  radius: number;
  speed: number;
  phase: number;
  reducedMotion: boolean;
}) {
  const birdRef = useRef<THREE.Group>(null);
  const wingL = useRef<THREE.Mesh>(null);
  const wingR = useRef<THREE.Mesh>(null);
  const dirRef = useRef(1);
  const angleRef = useRef(phase);

  useFrame((s, delta) => {
    if (reducedMotion || !birdRef.current) return;
    const dt = Math.min(delta, 0.05);
    angleRef.current += speed * dirRef.current * dt;
    const a = angleRef.current;
    const x = center[0] + Math.cos(a) * radius;
    const z = center[2] + Math.sin(a) * radius;
    const y = center[1] + Math.sin(s.clock.elapsedTime * 1.6 + phase) * 0.25;
    birdRef.current.position.set(x, y, z);
    birdRef.current.rotation.y = -a + (dirRef.current > 0 ? 0 : Math.PI);

    const flap = Math.sin(s.clock.elapsedTime * 9 + phase) * 0.45;
    if (wingL.current && wingR.current) {
      wingL.current.rotation.z = flap;
      wingR.current.rotation.z = -flap;
    }
  });

  return (
    <group
      ref={birdRef}
      position={[center[0] + radius, center[1], center[2]]}
      onPointerOver={(e) => {
        e.stopPropagation();
        dirRef.current *= -1;
      }}
    >
      <mesh>
        <sphereGeometry args={[0.075, 8, 8]} />
        <Clay color={PALETTE.white} />
      </mesh>
      <mesh ref={wingL} position={[-0.09, 0.01, 0]}>
        <boxGeometry args={[0.16, 0.02, 0.06]} />
        <Clay color={PALETTE.coral} />
      </mesh>
      <mesh ref={wingR} position={[0.09, 0.01, 0]}>
        <boxGeometry args={[0.16, 0.02, 0.06]} />
        <Clay color={PALETTE.coral} />
      </mesh>
    </group>
  );
}

export function FlockBirds({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <group>
      <StylizedBird center={[0, 5.8, -4]} radius={9.5} speed={0.26} phase={0} reducedMotion={reducedMotion} />
      <StylizedBird center={[2, 6.4, -3]} radius={11} speed={0.22} phase={2.1} reducedMotion={reducedMotion} />
      <StylizedBird center={[-3, 5.4, 2]} radius={8.5} speed={0.28} phase={4.2} reducedMotion={reducedMotion} />
    </group>
  );
}

export function StreetLamp({ position }: { position: [number, number, number] }) {
  const [lit, setLit] = useState(true);
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        setLit((v) => !v);
      }}
    >
      <mesh position={[0, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.04, 0.72, 8]} />
        <Clay color={PALETTE.ink} />
      </mesh>
      <mesh position={[0, 0.76, 0]} castShadow>
        <sphereGeometry args={[0.1, 12, 12]} />
        <Clay
          color={lit ? PALETTE.butter : "#D6D8DC"}
          emissive={lit ? "#FFE28A" : "#000000"}
          emissiveIntensity={lit ? 0.95 : 0}
        />
      </mesh>
      {lit && <pointLight position={[0, 0.76, 0]} intensity={0.5} distance={2.8} color="#FFE9A3" />}
      {hovered && (
        <Html position={[0, 1.05, 0]} center style={{ pointerEvents: "none" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.95)",
              color: "#30343B",
              padding: "4px 10px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 600,
              whiteSpace: "nowrap",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            {lit ? "Lamp On (click to toggle)" : "Lamp Off (click to toggle)"}
          </div>
        </Html>
      )}
    </group>
  );
}

export function Windmill({
  position,
  reducedMotion = false,
}: {
  position: [number, number, number];
  reducedMotion?: boolean;
}) {
  const bladesRef = useRef<THREE.Group>(null);
  const [boost, setBoost] = useState(false);

  useFrame((_, delta) => {
    if (reducedMotion || !bladesRef.current) return;
    bladesRef.current.rotation.z -= delta * (boost ? 4.5 : 1.1);
  });

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        setBoost(true);
        setTimeout(() => setBoost(false), 2200);
      }}
    >
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 0.9, 12]} />
        <Clay color={PALETTE.cream} />
      </mesh>
      <mesh position={[0, 0.98, 0]} castShadow>
        <coneGeometry args={[0.2, 0.25, 12]} />
        <Clay color={PALETTE.coral} />
      </mesh>
      <group ref={bladesRef} position={[0, 0.78, 0.2]}>
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((rot, i) => (
          <group key={i} rotation={[0, 0, rot]}>
            <RoundedBox args={[0.08, 0.46, 0.02]} radius={0.01} position={[0, 0.25, 0]} castShadow>
              <Clay color={PALETTE.butter} />
            </RoundedBox>
          </group>
        ))}
      </group>
    </group>
  );
}

export function ParkBench({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <RoundedBox args={[0.52, 0.05, 0.2]} radius={0.02} position={[0, 0.16, 0]} castShadow>
        <Clay color={PALETTE.wood} />
      </RoundedBox>
      <RoundedBox args={[0.52, 0.16, 0.04]} radius={0.015} position={[0, 0.26, -0.09]} castShadow>
        <Clay color={PALETTE.wood} />
      </RoundedBox>
      <RoundedBox args={[0.05, 0.15, 0.16]} radius={0.01} position={[-0.2, 0.08, 0]} castShadow>
        <Clay color={PALETTE.ink} />
      </RoundedBox>
      <RoundedBox args={[0.05, 0.15, 0.16]} radius={0.01} position={[0.2, 0.08, 0]} castShadow>
        <Clay color={PALETTE.ink} />
      </RoundedBox>
    </group>
  );
}

/**
 * Animated miniature sailboat cruising gracefully around the archipelago sea.
 */
export function Sailboat({
  center = [0, -1.68, 0] as [number, number, number],
  radius = 18,
  speed = 0.09,
  reducedMotion = false,
}: {
  center?: [number, number, number];
  radius?: number;
  speed?: number;
  reducedMotion?: boolean;
}) {
  const boatRef = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (reducedMotion || !boatRef.current) return;
    const a = s.clock.elapsedTime * speed;
    boatRef.current.position.set(
      center[0] + Math.cos(a) * radius,
      center[1] + Math.sin(s.clock.elapsedTime * 2) * 0.04,
      center[2] + Math.sin(a) * radius,
    );
    boatRef.current.rotation.y = -a;
  });

  return (
    <group ref={boatRef} position={[center[0] + radius, center[1], center[2]]}>
      <RoundedBox args={[0.55, 0.18, 0.95]} radius={0.06} castShadow>
        <Clay color={PALETTE.coral} />
      </RoundedBox>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.025, 0.85, 8]} />
        <Clay color={PALETTE.woodDark} />
      </mesh>
      <RoundedBox args={[0.03, 0.55, 0.42]} radius={0.01} position={[0.05, 0.52, -0.05]} castShadow>
        <Clay color={PALETTE.white} />
      </RoundedBox>
    </group>
  );
}

export function useAmbientAudio() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const chirpTimerRef = useRef<number | null>(null);

  const toggle = () => {
    if (!enabled) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 0.18;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 340;

      const gain = ctx.createGain();
      gain.gain.value = 0.12;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();

      chirpTimerRef.current = window.setInterval(() => {
        if (!ctxRef.current) return;
        const osc = ctxRef.current.createOscillator();
        const g = ctxRef.current.createGain();
        osc.type = "sine";
        const now = ctxRef.current.currentTime;
        osc.frequency.setValueAtTime(1600 + Math.random() * 500, now);
        osc.frequency.exponentialRampToValueAtTime(2200, now + 0.09);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.025, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(g);
        g.connect(ctxRef.current.destination);
        osc.start(now);
        osc.stop(now + 0.14);
      }, 5500);

      setEnabled(true);
    } else {
      if (chirpTimerRef.current) clearInterval(chirpTimerRef.current);
      void ctxRef.current?.close();
      ctxRef.current = null;
      setEnabled(false);
    }
  };

  useEffect(() => {
    return () => {
      if (chirpTimerRef.current) clearInterval(chirpTimerRef.current);
      void ctxRef.current?.close();
    };
  }, []);

  return useMemo(() => ({ enabled, toggle }), [enabled]);
}

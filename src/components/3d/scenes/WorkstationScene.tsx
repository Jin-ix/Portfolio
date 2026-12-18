"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { LabLighting } from "@/components/3d/elements/LabLighting";
import { Desk } from "@/components/3d/elements/WorkstationElements";
import { Keyboard } from "@/components/3d/elements/WorkstationElements";
import { Mouse } from "@/components/3d/elements/WorkstationElements";
import { Tower } from "@/components/3d/elements/WorkstationElements";
import { Chair } from "@/components/3d/elements/WorkstationElements";
import { HolographicDisplay } from "@/components/3d/elements/WorkstationElements";
import { Accessories } from "@/components/3d/elements/WorkstationElements";
import { DeskParticles } from "@/components/3d/elements/WorkstationElements";
import { gsap } from "gsap";
/**
 * Mouse position for interactive camera targeting.
 */
let mouse = new THREE.Vector2(0, 0);

/**
 * Interactive monitor — raycastable via usePointerEvents.
 * Hover reveals a project preview glow; click transitions into that project.
 */
function InteractiveMonitor({
  x,
  projectSlug,
  projectLabel,
  onProjectSelect = () => {},
}: {
  x: number;
  projectSlug: string;
  projectLabel: string;
  onProjectSelect?: (slug: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  return (
    <group position={[x, 2.55, 0]}>
      <mesh
        castShadow
        receiveShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
          gsap.to(camera.position, {
            x: x * 1.6,
            y: 4,
            z: 6,
            duration: 1.2,
            ease: "power2.inOut",
            onComplete: () => onProjectSelect(projectSlug),
          });
        }}
      >
        <boxGeometry args={[1.9, 1.15, 0.14]} />
        <meshStandardMaterial
          color={0x22262e}
          roughness={0.3}
          metalness={0.95}
        />
      </mesh>
      {/* Frost emissive rim — brighter on hover */}
      <mesh
        position={[0, 0, 0.08]}
        rotation={[0, 0, 0]}
      >
        <boxGeometry args={[1.98, 1.23, 0.02]} />
        <meshStandardMaterial
          color={0x8ad4f8}
          emissive={0x8ad4f8}
          emissiveIntensity={hovered ? 8 : 3}
          transparent
          opacity={0.7}
        />
      </mesh>
      {/* Glowing screen */}
      <mesh position={[0, 0, 0.135]}>
        <boxGeometry args={[1.8, 1.05, 0.001]} />
        <meshStandardMaterial
          color={0x050506}
          emissive={hovered ? 0xff5c1a : 0x1a2e4a}
          emissiveIntensity={hovered ? 6 : 4}
          roughness={0.1}
          metalness={0.4}
        />
      </mesh>
      <Html
        as="div"
        position={[0, 1.1, 0.2]}
        style={{
          pointerEvents: "none",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
          textAlign: "center",
          color: hovered ? "#ff5c1a" : "#8ad4f8",
          fontWeight: 600,
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          textShadow: "0 0 10px rgba(255,92,26,0.6)",
        }}
      >
        {projectLabel}
      </Html>
    </group>
  );
}

/**
 * Central AI core — clicking opens Echo.
 */
function CoreSphere({ onEcho }: { onEcho: () => void }) {
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  return (
    <group position={[0, 3.2, 1.6]} rotation={[-0.3, 0, 0]}>
      <mesh
        castShadow
        receiveShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
          gsap.to(camera.position, {
            x: 0,
            y: 5,
            z: 10,
            duration: 1.2,
            ease: "power2.inOut",
            onComplete: onEcho,
          });
        }}
      >
        <sphereGeometry args={[1.1, 32, 32]} />
        <meshStandardMaterial
          color={0x8ad4f8}
          emissive={0x8ad4f8}
          emissiveIntensity={hovered ? 10 : 6}
          roughness={0.1}
          metalness={0.2}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.01]}>
        <ringGeometry args={[1.15, 1.35, 64]} />
        <meshBasicMaterial
          color={0xff5c1a}
          transparent
          opacity={0.35}
        />
      </mesh>
      <Html
        as="div"
        position={[0, 1.3, 0.2]}
        style={{
          pointerEvents: "none",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
          textAlign: "center",
          color: "#ff5c1a",
          fontWeight: 600,
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          textShadow: "0 0 10px rgba(255,92,26,0.6)",
        }}
      >
        Open ECHO
      </Html>
    </group>
  );
}

interface WorkstationSceneProps {
  onProjectSelect?: (slug: string) => void;
  onEcho: () => void;
  onResearch: () => void;
  reducedMotion: boolean;
}

/**
 * WorkstationScene — the first immersive environment.
 * A cinematic futuristic AI research workstation built from real 3D geometry.
 * All objects are added imperatively via <primitive> so Three.js groups render
 * inside the React Three Fiber canvas.
 */
export function WorkstationScene({
  onProjectSelect,
  onEcho,
  onResearch,
  reducedMotion,
}: WorkstationSceneProps) {
  const { camera, scene } = useThree();
  const particlesRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  /* Atmospheric fog for depth */
  useEffect(() => {
    scene.fog = new THREE.Fog(0x050506, 6, 28);
    return () => {
      scene.fog = null;
    };
  }, [scene]);

  /* Memoized procedural objects so they aren't recreated every render */
  const desk = useMemo(() => Desk(), []);
  const keyboard = useMemo(() => Keyboard(), []);
  const mouseObj = useMemo(() => Mouse(), []);
  const tower = useMemo(() => Tower(), []);
  const chair = useMemo(() => Chair(), []);
  const accessories = useMemo(() => Accessories(), []);
  const particles = useMemo(() => DeskParticles(), []);
  particlesRef.current = particles;

  /* Rotate particles slowly */
  useFrame((state, delta) => {
    timeRef.current += delta;

    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.05 * delta;
      particlesRef.current.rotation.x += 0.02 * delta;
      const positions = particlesRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      for (let i = 0; i < positions.count; i++) {
        positions.setY(
          i,
          positions.getY(i) +
            Math.sin(timeRef.current + i) * 0.005
        );
      }
      positions.needsUpdate = true;
    }

    /* Subtle camera drift based on mouse (only when not in reduced motion) */
    if (!reducedMotion) {
      const targetX = (mouse.x * 0.5 - 0.25) * 0.5;
      const targetY = (mouse.y * 0.5 - 0.25) * 0.3;
      camera.position.x += (targetX - camera.position.x) * 0.02 * delta * 60;
      camera.position.y += (targetY - camera.position.y) * 0.02 * delta * 60;
      camera.lookAt(0, 1, 0);
    }
  });

  /* Track mouse for camera targeting */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <LabLighting />

      {/* Charcoal floor platform — slightly lighter than obsidian for depth */}
      <primitive
        object={(
          () => {
            const mesh = new THREE.Mesh(
              new THREE.PlaneGeometry(32, 32),
              new THREE.MeshStandardMaterial({
                color: 0x14161b,
                roughness: 0.5,
                metalness: 0.7,
              })
            );
            mesh.rotation.x = -Math.PI / 2;
            mesh.position.y = 0.65;
            mesh.receiveShadow = true;
            return mesh;
          }
        )()}
      />

      {/* Floor grid for depth perception */}
      <primitive
        object={(
          () => {
            const grid = new THREE.GridHelper(32, 32, 0x14161b, 0x050506);
            grid.position.y = 0.66;
            return grid;
          }
        )()}
      />

      {/* All procedural workstation objects */}
      <primitive object={desk} />
      <primitive object={keyboard} />
      <primitive object={mouseObj} />
      <primitive object={tower} />
      <primitive object={chair} />
      <primitive object={accessories} />

      {/* Interactive monitors — raycastable, hover reveals project, click transitions */}
      <InteractiveMonitor
        x={-1.05}
        projectSlug="prehab"
        projectLabel="PREHAB — Sports AI"
        onProjectSelect={onProjectSelect}
      />
      <InteractiveMonitor
        x={1.05}
        projectSlug="indian-catholic-matrimony"
        projectLabel="Indian Catholic Matrimony"
        onProjectSelect={onProjectSelect}
      />

      {/* Central AI core — click opens Echo */}
      <CoreSphere onEcho={onEcho} />

      {/* Floating holographic displays (non-interactive decor) */}
      <primitive
        object={HolographicDisplay({
          x: 1.8,
          y: 2.4,
          z: 0.5,
          rx: 0,
          ry: -0.4,
          scale: 0.9,
        })}
      />
      <primitive
        object={HolographicDisplay({
          x: -2.2,
          y: 2.2,
          z: 0.8,
          rx: 0,
          ry: 0.4,
          scale: 0.8,
        })}
      />

      {/* Particles above desk */}
      <primitive object={particles} />

      {/* HTML overlay for scene controls (accessible, non-3D) */}
      <Html
        as="div"
        position={[0, 4.5, 2]}
        style={{
          pointerEvents: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: 0.9,
        }}
      >
        <button
          onClick={() => onEcho()}
          className="px-6 py-3 bg-ember text-obsidian font-semibold rounded-full hover:bg-[#ff6f36] transition-colors"
        >
          Open ECHO
        </button>
        <button
          onClick={() => onResearch()}
          className="px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors"
        >
          Research Archive
        </button>
      </Html>

      {/* Floor glow beneath desk */}
      <primitive
        object={(
          () => {
            const mesh = new THREE.Mesh(
              new THREE.PlaneGeometry(26, 26),
              new THREE.MeshStandardMaterial({
                color: 0xff5c1a,
                transparent: true,
                opacity: 0.04,
                side: THREE.BackSide,
              })
            );
            mesh.rotation.x = -Math.PI / 2;
            mesh.position.y = 0.66;
            return mesh;
          }
        )()}
      />
    </>
  );
}

/**
 * R3F wrapper that mounts the WorkstationScene inside a Canvas.
 */
export function WorkstationSceneCanvas(props: WorkstationSceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 4, 8], fov: 45, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      }}
      style={{ position: "fixed", inset: 0, zIndex: 0 }}
    >
      <WorkstationScene {...props} />
    </Canvas>
  );
}

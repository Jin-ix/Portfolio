"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Html } from "@react-three/drei";

/**
 * PrehabScene — futuristic football analytics arena.
 * Football pitch, player movement visualizations, holographic biomechanics
 * displays and injury-risk analysis. Distinctive from the workstation.
 */

let prehabMouse = new THREE.Vector2(0, 0);

interface PrehabSceneProps {
  onWorkstation: () => void;
  onEcho: () => void;
  onResearch: () => void;
  reducedMotion: boolean;
}

const PITCH_GREEN = 0x0b1a0f;
const PITCH_LINE = 0x2d4a2e;

export function PrehabScene({
  onWorkstation,
  onEcho,
  onResearch,
  reducedMotion,
}: PrehabSceneProps) {
  const { camera } = useThree();
  const timeRef = useRef(0);
  const ballRef = useRef<THREE.Mesh>(null);

  /* Football pitch */
  const pitch = useMemo(() => {
    const group = new THREE.Group();

    // Pitch surface
    const surface = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 14),
      new THREE.MeshStandardMaterial({
        color: PITCH_GREEN,
        roughness: 0.8,
        metalness: 0.1,
      })
    );
    surface.rotation.x = -Math.PI / 2;
    surface.receiveShadow = true;
    group.add(surface);

    // Pitch lines
    const lineMat = new THREE.MeshBasicMaterial({ color: PITCH_LINE });
    const lineGeo = (w: number, h: number) =>
      new THREE.BoxGeometry(w, 0.02, h);

    // Outer rectangle
    const outer = new THREE.Mesh(lineGeo(22.1, 14.1), lineMat);
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = 0.02;
    group.add(outer);

    // Center line
    const center = new THREE.Mesh(lineGeo(0.02, 14.1), lineMat);
    center.rotation.x = -Math.PI / 2;
    center.position.y = 0.021;
    group.add(center);

    // Center circle
    const circleGeo = new THREE.RingGeometry(1.1, 1.16, 64);
    const circle = new THREE.Mesh(circleGeo, lineMat);
    circle.rotation.x = -Math.PI / 2;
    circle.position.y = 0.022;
    group.add(circle);

    // Penalty areas
    const penArea = new THREE.Mesh(lineGeo(6, 4), lineMat);
    penArea.rotation.x = -Math.PI / 2;
    penArea.position.set(-7.6, 0.021, 0);
    group.add(penArea);

    const penArea2 = new THREE.Mesh(lineGeo(6, 4), lineMat);
    penArea2.rotation.x = -Math.PI / 2;
    penArea2.position.set(7.6, 0.021, 0);
    group.add(penArea2);

    return group;
  }, []);

  /* Football — holographic biomechanics ball */
  const ball = useMemo(() => {
    const group = new THREE.Group();

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 32, 32),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xff5c1a,
        emissiveIntensity: 4,
        roughness: 0.1,
        metalness: 0.2,
      })
    );
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    ballRef.current = sphere;
    group.add(sphere);

    // Holographic rings around ball
    const ringGeo = new THREE.RingGeometry(0.32, 0.38, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x8ad4f8,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2;
    group.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.x = Math.PI / 2;
    ring2.rotation.z = Math.PI / 3;
    ring2.scale.setScalar(1.1);
    group.add(ring2);

    return group;
  }, []);

  /* Player movement visualization — floating nodes with connecting lines */
  const playerVizRef = useRef<THREE.Points>(null);

  const playerVizGeo = useMemo(() => {
    const count = 60;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 12;
      const radius = 2 + Math.sin(i * 0.3) * 4;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = 0.6 + Math.sin(angle * 2) * 1.5;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      colors[i * 3] = 255 / 255;
      colors[i * 3 + 1] = 92 / 255;
      colors[i * 3 + 2] = 26 / 255;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  const playerVizMat = new THREE.PointsMaterial({
    size: 0.08,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    sizeAttenuation: true,
  });

  /* Biomechanics holographic display */
  const holoDisplay = useMemo(() => {
    const group = new THREE.Group();

    // Hologram plane
    const holo = new THREE.Mesh(
      new THREE.BoxGeometry(3, 2, 0.02),
      new THREE.MeshBasicMaterial({
        color: 0x8ad4f8,
        transparent: true,
        opacity: 0.25,
      })
    );
    holo.position.set(0, 2.5, -6);
    group.add(holo);

    // Frost border
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(3.04, 2.04, 0.04),
      new THREE.MeshBasicMaterial({
        color: 0x8ad4f8,
        transparent: true,
        opacity: 0.6,
      })
    );
    frame.position.set(0, 2.5, -6);
    group.add(frame);

    // Title text placeholder (geometric)
    const titleBar = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.1, 0.02),
      new THREE.MeshBasicMaterial({ color: 0xff5c1a })
    );
    titleBar.position.set(-0.9, 3.45, -6);
    group.add(titleBar);

    return group;
  }, []);

  /* Injury-risk heatmap zones on pitch */
  const heatmapRef = useRef<THREE.Points>(null);

  const heatmapGeo = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = 0.03;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      const risk = Math.random();
      colors[i * 3] = risk; // red channel = risk level
      colors[i * 3 + 1] = 1 - risk;
      colors[i * 3 + 2] = 0.1;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  const heatmapMat = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.5,
    sizeAttenuation: false,
  });

  useFrame((state, delta) => {
    timeRef.current += delta;

    /* Ball bobbing + rotation */
    if (ballRef.current) {
      ballRef.current.position.y = 0.4 + Math.sin(timeRef.current * 3) * 0.15;
      ballRef.current.rotation.y += 0.02 * delta * 60;
      ballRef.current.rotation.z += 0.02 * delta * 60;
    }

    /* Player viz rotation */
    if (playerVizRef.current) {
      playerVizRef.current.rotation.y += 0.04 * delta;
      const positions = playerVizRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      for (let i = 0; i < positions.count; i++) {
        positions.setY(
          i,
          0.6 +
            Math.sin(timeRef.current * 2 + i) * 0.8 +
            Math.cos(timeRef.current + i * 0.5) * 0.4
        );
      }
      positions.needsUpdate = true;
    }

    /* Heatmap pulse */
    if (heatmapRef.current) {
      heatmapRef.current.rotation.y += 0.02 * delta;
    }

    /* Camera drift */
    if (!reducedMotion) {
      const targetX = (prehabMouse.x * 0.5 - 0.25) * 1.5;
      const targetY = (prehabMouse.y * 0.5 - 0.25) * 0.8;
      camera.position.x += (targetX - camera.position.x) * 0.015 * delta * 60;
      camera.position.y += (targetY - camera.position.y) * 0.015 * delta * 60;
      camera.lookAt(0, 1, -2);
    }
  });

  /* Track mouse */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      prehabMouse.x = e.clientX / window.innerWidth;
      prehabMouse.y = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      {/* Arena fog */}
      <primitive
        object={(
          () => {
            const sceneObj = new THREE.Scene();
            sceneObj.fog = new THREE.FogExp2(0x050506, 0.04);
            return sceneObj;
          }
        )()}
      />

      {/* Stadium-style ambient base light */}
      <ambientLight intensity={0.2} />

      {/* Overhead arena lights */}
      <directionalLight
        color={0xffffff}
        intensity={1.5}
        position={[-6, 12, 4]}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight
        color={0xffffff}
        intensity={1.5}
        position={[6, 12, 4]}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight
        color={0xff5c1a}
        intensity={2}
        distance={20}
        position={[0, 8, -4]}
      />

      {/* Pitch */}
      <primitive object={pitch} />

      {/* Injury-risk heatmap zones */}
      <primitive
        object={new THREE.Points(heatmapGeo, heatmapMat)}
        ref={heatmapRef}
      />

      {/* Player movement visualization */}
      <primitive
        object={new THREE.Points(playerVizGeo, playerVizMat)}
        ref={playerVizRef}
      />

      {/* Football with biomechanics rings */}
      <primitive object={ball} />

      {/* Holographic biomechanics display */}
      <primitive object={holoDisplay} />

      {/* HTML overlay */}
      <Html
        as="div"
        position={[0, 5.5, 2]}
        style={{
          pointerEvents: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: 0.95,
        }}
      >
        <h2 className="font-display text-2xl font-bold text-bone md:text-3xl">
          PREHAB
        </h2>
        <p className="max-w-md text-center text-ash md:text-lg">
          Football injury-risk prediction &amp; player digital twin.
          Biomechanics visualised in real time.
        </p>
        <div className="flex flex-wrap items-center gap-3 justify-center">
          <button
            onClick={onEcho}
            className="px-6 py-3 bg-ember text-obsidian font-semibold rounded-full hover:bg-[#ff6f36] transition-colors"
          >
            Ask ECHO about PREHAB
          </button>
          <button
            onClick={onWorkstation}
            className="px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors"
          >
            Return to Workstation
          </button>
          <button
            onClick={onResearch}
            className="px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors"
          >
            Related Research
          </button>
        </div>
      </Html>
    </>
  );
}

export function PrehabSceneCanvas(props: PrehabSceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 9, 12], fov: 45, near: 0.1, far: 80 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ position: "fixed", inset: 0, zIndex: 0 }}
    >
      <PrehabScene {...props} />
    </Canvas>
  );
}

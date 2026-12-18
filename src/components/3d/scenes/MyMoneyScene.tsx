"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Html } from "@react-three/drei";

/**
 * MyMoneyScene — financial intelligence environment.
 * Dimensional data visualizations, transaction flows, interconnected
 * financial structures.
 */

let mymoneyMouse = new THREE.Vector2(0, 0);

interface MyMoneySceneProps {
  onWorkstation: () => void;
  onEcho: () => void;
  onResearch: () => void;
  reducedMotion: boolean;
}

export function MyMoneyScene({
  onWorkstation,
  onEcho,
  onResearch,
  reducedMotion,
}: MyMoneySceneProps) {
  const { camera } = useThree();
  const timeRef = useRef(0);

  /* Floor — dark reflective plane */
  const floor = useMemo(() => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshStandardMaterial({
        color: 0x0b0c0f,
        roughness: 0.25,
        metalness: 0.95,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.receiveShadow = true;
    return mesh;
  }, []);

  /* Connected financial structures — floating prisms of varying height */
  const structuresRef = useRef<THREE.Group>(null);

  const structures = useMemo(() => {
    const group = new THREE.Group();
    const structureMat = new THREE.MeshStandardMaterial({
      color: 0x1a1d24,
      roughness: 0.3,
      metalness: 0.9,
    });
    const topMat = new THREE.MeshStandardMaterial({
      color: 0x8ad4f8,
      emissive: 0x8ad4f8,
      emissiveIntensity: 3,
    });

    // Generate a grid of structures with varying heights
    for (let i = -4; i <= 4; i++) {
      for (let j = -4; j <= 4; j++) {
        const height = 1 + Math.random() * 5;
        const structure = new THREE.Group();

        const prism = new THREE.Mesh(
          new THREE.BoxGeometry(1.4, height, 1.4),
          structureMat
        );
        prism.position.y = height / 2;
        prism.castShadow = true;
        prism.receiveShadow = true;
        structure.add(prism);

        // Frost top cap
        const cap = new THREE.Mesh(
          new THREE.BoxGeometry(1.44, 0.08, 1.44),
          topMat
        );
        cap.position.y = height + 0.04;
        structure.add(cap);

        // Ember accent band at middle
        const band = new THREE.Mesh(
          new THREE.BoxGeometry(1.46, 0.06, 1.46),
          new THREE.MeshStandardMaterial({
            color: 0xff5c1a,
            emissive: 0xff5c1a,
            emissiveIntensity: 4,
          })
        );
        band.position.y = height / 2 + 0.03;
        structure.add(band);

        structure.position.set(i * 3.2, 0, j * 3.2);
        (structure as any).userData = { baseHeight: height, offset: i * 0.3 + j * 0.2 };
        group.add(structure);
      }
    }

    structuresRef.current = group;
    return group;
  }, []);

  /* Transaction flows — moving particle streams between structures */
  const flowsRef = useRef<THREE.Points>(null);

  const flowsGeo = useMemo(() => {
    const count = 700;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Random positions in a sphere flow pattern
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const r = 3 + Math.random() * 12;
      positions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.cos(phi) * r * 0.5 + 2;
      positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
      const ember = Math.random() < 0.35;
      colors[i * 3] = ember ? 1 : 138 / 255;
      colors[i * 3 + 1] = ember ? 92 / 255 : 212 / 255;
      colors[i * 3 + 2] = ember ? 26 / 255 : 248 / 255;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  const flowsMat = new THREE.PointsMaterial({
    size: 0.06,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });

  /* Central net worth node — largest structure */
  const centralNode = useMemo(() => {
    const group = new THREE.Group();

    const core = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 4.5, 2.2),
      new THREE.MeshStandardMaterial({
        color: 0x1a1d24,
        roughness: 0.2,
        metalness: 0.95,
      })
    );
    core.position.y = 2.25;
    core.castShadow = true;
    core.receiveShadow = true;
    group.add(core);

    const top = new THREE.Mesh(
      new THREE.BoxGeometry(2.26, 0.1, 2.26),
      new THREE.MeshStandardMaterial({
        color: 0xff5c1a,
        emissive: 0xff5c1a,
        emissiveIntensity: 6,
      })
    );
    top.position.y = 4.55;
    group.add(top);

    // Orbiting transaction cubes
    const cubeGeo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
    const cubeMat = new THREE.MeshStandardMaterial({
      color: 0x8ad4f8,
      emissive: 0x8ad4f8,
      emissiveIntensity: 3,
    });
    const angles = [0, 90, 180, 270].map((a) => (a * Math.PI) / 180);
    angles.forEach((a, i) => {
      const cube = new THREE.Mesh(cubeGeo, cubeMat);
      const offset = new THREE.Vector3(
        Math.cos(a) * 3.5,
        2.25,
        Math.sin(a) * 3.5
      );
      cube.position.copy(offset);
      (cube as any).userData = { base: offset, speed: 0.6 + i * 0.1, angle: a };
      group.add(cube);
    });

    return group;
  }, []);

  /* Calendar grid — floating dates */
  const calendarRef = useRef<THREE.Mesh>(null);

  const calendar = useMemo(() => {
    const group = new THREE.Group();
    const cellMat = new THREE.MeshStandardMaterial({
      color: 0x14161b,
      roughness: 0.4,
      metalness: 0.6,
    });

    // 7x5 grid of cells
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 5; j++) {
        const cell = new THREE.Mesh(
          new THREE.BoxGeometry(0.7, 0.7, 0.02),
          cellMat
        );
        cell.position.set(
          -2.1 + i * 0.75,
          2.5 + j * 0.75,
          -10
        );
        // Ember cells = scheduled transactions
        if ((i + j) % 3 === 0) {
          (cell.material as THREE.MeshStandardMaterial).color.setHex(0xff5c1a);
          (cell.material as THREE.MeshStandardMaterial).emissive.setHex(0xff5c1a);
          (cell.material as THREE.MeshStandardMaterial).emissiveIntensity = 2;
        }
        cell.castShadow = true;
        group.add(cell);
      }
    }

    calendarRef.current = group.children[0] as THREE.Mesh;
    return group;
  }, []);

  useFrame((state, delta) => {
    timeRef.current += delta;

    /* Structures breathe */
    if (structuresRef.current) {
      structuresRef.current.traverse((child: any) => {
        if (child.userData && child.userData.baseHeight !== undefined) {
          const pulse =
            1 + Math.sin(timeRef.current * 1.5 + child.userData.offset) * 0.08;
          child.scale.set(pulse, pulse, pulse);
          child.position.y = Math.sin(timeRef.current * 0.8 + child.userData.offset) * 0.1;
        }
      });
    }

    /* Central node pulse */
    (centralNode as any).traverse((child: any) => {
      if (child.userData && child.userData.base) {
        const t = timeRef.current * child.userData.speed + child.userData.angle;
        child.position.x = child.userData.base.x + Math.cos(t) * 0.4;
        child.position.z = child.userData.base.z + Math.sin(t) * 0.4;
        child.rotation.y += 0.02 * delta * 60;
      }
    });

    /* Transaction flow rotation */
    if (flowsRef.current) {
      flowsRef.current.rotation.y += 0.05 * delta;
      flowsRef.current.rotation.x += 0.02 * delta;
    }

    /* Calendar subtle pulse */
    calendar.position.y = 2.5 + Math.sin(timeRef.current * 1.2) * 0.05;

    /* Camera drift */
    if (!reducedMotion) {
      const targetX = (mymoneyMouse.x * 0.5 - 0.25) * 1.5;
      const targetY = (mymoneyMouse.y * 0.5 - 0.25) * 0.8;
      camera.position.x += (targetX - camera.position.x) * 0.015 * delta * 60;
      camera.position.y += (targetY - camera.position.y) * 0.015 * delta * 60;
      camera.lookAt(0, 2, 0);
    }
  });

  /* Track mouse */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mymoneyMouse.x = e.clientX / window.innerWidth;
      mymoneyMouse.y = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <primitive
        object={(
          () => {
            const sceneObj = new THREE.Scene();
            sceneObj.fog = new THREE.FogExp2(0x050506, 0.025);
            return sceneObj;
          }
        )()}
      />

      <ambientLight intensity={0.25} />
      <hemisphereLight color={0x22262e} groundColor={0x0a0b0f} intensity={0.5} />
      <directionalLight
        color={0xffffff}
        intensity={1.8}
        position={[-8, 14, 6]}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight
        color={0xff5c1a}
        intensity={4}
        distance={30}
        position={[0, 6, -4]}
      />
      <pointLight
        color={0x8ad4f8}
        intensity={3}
        distance={30}
        position={[8, 6, 4]}
      />

      <primitive object={floor} />
      <primitive object={structures} />
      <primitive
        object={new THREE.Points(flowsGeo, flowsMat)}
        ref={flowsRef}
      />
      <primitive object={centralNode} />
      <primitive object={calendar} />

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
          MYMONEY
        </h2>
        <p className="max-w-md text-center text-ash md:text-lg">
          Personal finance intelligence — income, expenses, budgets and net
          worth in a connected dimensional model.
        </p>
        <div className="flex flex-wrap items-center gap-3 justify-center">
          <button
            onClick={onEcho}
            className="px-6 py-3 bg-ember text-obsidian font-semibold rounded-full hover:bg-[#ff6f36] transition-colors"
          >
            Ask ECHO about MYMONEY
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

export function MyMoneySceneCanvas(props: MyMoneySceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 10, 16], fov: 45, near: 0.1, far: 100 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ position: "fixed", inset: 0, zIndex: 0 }}
    >
      <MyMoneyScene {...props} />
    </Canvas>
  );
}

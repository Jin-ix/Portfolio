"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls, OrthographicCamera, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Bridge, Clay, InteractiveObject, IslandBase, PALETTE, Tree } from "../world/palette";
import {
  DistantMountains,
  LivingCloud,
  ParkBench,
  Sailboat,
  SkyGradientDome,
  StreetLamp,
  useAmbientAudio,
  WaterSurface,
} from "../world/LivingEnvironment";
import { CartoonAvatar, type AvatarMood } from "../world/CartoonAvatar";
import type { Vec3 } from "../world/pathGraph";
import { AdventureBuggy } from "./AdventureBuggy";
import {
  findPlayTownDrivePath,
  loadAvatarCustomization,
  PLAYTOWN_DESTINATIONS,
  TREASURE_ITEMS,
  type AvatarCustomization,
  type PlayTownDestination,
} from "./types";

const PenaltyShootoutGame = dynamic(() => import("./PenaltyShootoutGame"), { ssr: false });
const MemoryMatchGame = dynamic(() => import("./MemoryMatchGame"), { ssr: false });
const MiniKartRaceGame = dynamic(() => import("./MiniKartRaceGame"), { ssr: false });
const ReactionRushGame = dynamic(() => import("./ReactionRushGame"), { ssr: false });
const PuzzleIslandGame = dynamic(() => import("./PuzzleIslandGame"), { ssr: false });
const ChillGardenPanel = dynamic(() => import("./ChillGardenPanel"), { ssr: false });
const AvatarStudioPanel = dynamic(() => import("./AvatarStudioPanel"), { ssr: false });

const TREASURE_STORAGE_KEY = "jinix_playtown_treasure_v1";

function Butterfly({
  center,
  phase,
  color,
  reducedMotion,
}: {
  center: [number, number, number];
  phase: number;
  color: string;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (reducedMotion || !ref.current) return;
    const t = s.clock.elapsedTime + phase;
    ref.current.position.set(
      center[0] + Math.sin(t * 1.4) * 0.55,
      center[1] + Math.sin(t * 3.1) * 0.14,
      center[2] + Math.cos(t * 1.2) * 0.55,
    );
    ref.current.rotation.y = t * 1.3;
  });

  return (
    <group ref={ref} position={center}>
      <mesh position={[-0.04, 0, 0]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.08, 0.015, 0.06]} />
        <Clay color={color} />
      </mesh>
      <mesh position={[0.04, 0, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.08, 0.015, 0.06]} />
        <Clay color={color} />
      </mesh>
    </group>
  );
}

function CollectibleStar({
  item,
  collected,
  reducedMotion,
  onCollect,
}: {
  item: (typeof TREASURE_ITEMS)[number];
  collected: boolean;
  reducedMotion: boolean;
  onCollect: (id: string) => void;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (collected || reducedMotion || !ref.current) return;
    ref.current.rotation.y = s.clock.elapsedTime * 2.1;
    ref.current.position.y = Math.sin(s.clock.elapsedTime * 2.6 + item.position[0]) * 0.08;
  });

  if (collected) return null;

  return (
    <InteractiveObject
      label={item.isSecret ? `Secret: ${item.label}` : `Collect ${item.label}`}
      position={item.position}
      tooltipOffset={[0, 0.6, 0]}
      onClick={() => onCollect(item.id)}
    >
      <mesh ref={ref} castShadow>
        <octahedronGeometry args={[0.2, 0]} />
        <Clay
          color={item.isSecret ? PALETTE.pink : PALETTE.butter}
          emissive={item.isSecret ? PALETTE.pink : PALETTE.butterDeep}
          emissiveIntensity={0.45}
        />
      </mesh>
    </InteractiveObject>
  );
}

function PlayTownCameraRig({
  activeDest,
  driving,
  buggyPosRef,
  reducedMotion,
}: {
  activeDest: PlayTownDestination;
  driving: boolean;
  buggyPosRef: React.MutableRefObject<Vec3>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const desiredPos = useRef(new THREE.Vector3(24, 19, 24));
  const desiredTarget = useRef(new THREE.Vector3(0, 0.5, 0));
  const desiredZoom = useRef(24);
  const transitioning = useRef(false);

  useEffect(() => {
    const meta = PLAYTOWN_DESTINATIONS[activeDest];
    const [tx, ty, tz] = meta.islandPos;
    desiredTarget.current.set(tx, ty + 0.4, tz);
    desiredPos.current.set(
      tx + meta.cameraOffset[0],
      ty + meta.cameraOffset[1],
      tz + meta.cameraOffset[2],
    );
    desiredZoom.current = meta.zoom;
    transitioning.current = true;
  }, [activeDest]);

  useFrame((_, delta) => {
    if (!controlsRef.current) return;
    const ortho = camera as THREE.OrthographicCamera;

    if (driving && !reducedMotion) {
      const [bx, by, bz] = buggyPosRef.current;
      const target = new THREE.Vector3(bx, by + 0.4, bz);
      const pos = new THREE.Vector3(bx + 10, by + 8.5, bz + 10);
      const alpha = Math.min(1, delta * 4.5);
      controlsRef.current.target.lerp(target, alpha);
      camera.position.lerp(pos, alpha);
      ortho.zoom = THREE.MathUtils.lerp(ortho.zoom, 62, alpha);
      ortho.updateProjectionMatrix();
      controlsRef.current.update();
      return;
    }

    if (!transitioning.current) return;
    if (reducedMotion) {
      camera.position.copy(desiredPos.current);
      controlsRef.current.target.copy(desiredTarget.current);
      ortho.zoom = desiredZoom.current;
      ortho.updateProjectionMatrix();
      controlsRef.current.update();
      transitioning.current = false;
      return;
    }
    const alpha = Math.min(1, delta * 3.8);
    camera.position.lerp(desiredPos.current, alpha);
    controlsRef.current.target.lerp(desiredTarget.current, alpha);
    ortho.zoom = THREE.MathUtils.lerp(ortho.zoom, desiredZoom.current, alpha);
    ortho.updateProjectionMatrix();
    controlsRef.current.update();
    if (camera.position.distanceTo(desiredPos.current) < 0.08) {
      transitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      enablePan={!driving}
      minZoom={18}
      maxZoom={110}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.35}
      onStart={() => {
        transitioning.current = false;
      }}
    />
  );
}

export default function PlayTownScene({
  onReturnToMain,
}: {
  onReturnToMain: () => void;
}) {
  const [activeDest, setActiveDest] = useState<PlayTownDestination>("overview");
  const [currentIsland, setCurrentIsland] = useState<PlayTownDestination>("hub");
  const [openModal, setOpenModal] = useState<Exclude<PlayTownDestination, "overview" | "hub"> | null>(null);
  const [driveWaypoints, setDriveWaypoints] = useState<Vec3[]>([]);
  const [driving, setDriving] = useState(false);
  const [seated, setSeated] = useState(false);
  const [avatarWaypoints, setAvatarWaypoints] = useState<Vec3[]>([]);
  const [avatarMood, setAvatarMood] = useState<AvatarMood>("wave");
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [sitting, setSitting] = useState(false);
  const [isNight, setIsNight] = useState(false);
  const [custom, setCustom] = useState<AvatarCustomization>(() => loadAvatarCustomization());
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const buggyPosRef = useRef<Vec3>([0, 0.35, 0.6]);
  const pendingDestRef = useRef<PlayTownDestination | null>(null);
  const audio = useAmbientAudio();

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(TREASURE_STORAGE_KEY) || "[]") as string[];
      if (Array.isArray(saved)) setCollectedIds(saved);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      mq.removeEventListener("change", handler);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setAvatarMood("idle"), 2600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openModal) setOpenModal(null);
        else if (activeDest !== "overview") setActiveDest("overview");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openModal, activeDest]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2600);
  }, []);

  const collectStar = useCallback(
    (id: string) => {
      if (collectedIds.includes(id)) return;
      const next = [...collectedIds, id];
      setCollectedIds(next);
      try {
        localStorage.setItem(TREASURE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      const item = TREASURE_ITEMS.find((t) => t.id === id);
      setAvatarMood("celebrate");
      setTimeout(() => setAvatarMood("idle"), 1600);
      showToast(
        next.length === TREASURE_ITEMS.length
          ? "All 7 Treasure Stars found!"
          : `Found ${item?.label ?? "Star"} (${next.length}/${TREASURE_ITEMS.length})`,
      );
    },
    [collectedIds, showToast],
  );

  const navigateTo = useCallback(
    (dest: PlayTownDestination) => {
      setSitting(false);
      setOpenModal(null);
      setActiveDest(dest);

      if (dest === "overview") {
        pendingDestRef.current = null;
        return;
      }

      if (dest === "garden" || dest === "studio") {
        // Walk on Hub to Chill Garden or Avatar Studio
        pendingDestRef.current = dest;
        if (currentIsland !== "hub") {
          setSeated(true);
          setDriving(true);
          setDriveWaypoints(findPlayTownDrivePath(currentIsland, "hub"));
        } else {
          setSeated(false);
          setAvatarWaypoints([PLAYTOWN_DESTINATIONS[dest].avatarSpot]);
        }
        return;
      }

      if (dest === currentIsland) {
        if (dest !== "hub") setOpenModal(dest);
        return;
      }

      // Board Adventure Buggy and drive along bridges!
      pendingDestRef.current = dest;
      setSeated(true);
      setDriving(true);
      setDriveWaypoints(findPlayTownDrivePath(currentIsland, dest));
    },
    [currentIsland],
  );

  const handleBuggyArrive = useCallback(() => {
    setDriving(false);
    setSeated(false);
    const dest = pendingDestRef.current;
    if (!dest) return;
    setCurrentIsland(dest === "garden" || dest === "studio" ? "hub" : dest);
    setAvatarWaypoints([PLAYTOWN_DESTINATIONS[dest].avatarSpot]);
    setAvatarMood("point");

    if (dest !== "hub" && dest !== "overview") {
      setTimeout(() => {
        setOpenModal(dest);
      }, 380);
    }
    pendingDestRef.current = null;
  }, []);

  const handleAvatarArrive = useCallback(() => {
    const dest = pendingDestRef.current;
    if (dest === "garden" || dest === "studio") {
      pendingDestRef.current = null;
      setOpenModal(dest);
    }
  }, []);

  const resetTreasure = useCallback(() => {
    setCollectedIds([]);
    try {
      localStorage.removeItem(TREASURE_STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast("Treasure Hunt reset — find all 7 stars!");
  }, [showToast]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.35] : [1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[isNight ? "#1D2A4A" : "#9BD6F2"]} />
        <fog attach="fog" args={[isNight ? "#2F4574" : "#CBEBFA", 46, 98]} />
        <OrthographicCamera makeDefault position={[24, 19, 24]} zoom={isMobile ? 16 : 24} near={-60} far={240} />
        <PlayTownCameraRig
          activeDest={activeDest}
          driving={driving}
          buggyPosRef={buggyPosRef}
          reducedMotion={reducedMotion}
        />

        <SkyGradientDome isNight={isNight} />
        <ambientLight intensity={isNight ? 0.42 : 0.76} color={isNight ? "#9FB8E8" : "#FFF8EA"} />
        <directionalLight
          position={[16, 24, 14]}
          intensity={isNight ? 0.55 : 1.35}
          color={isNight ? "#A8C5FF" : "#FFF2D6"}
          castShadow
          shadow-mapSize={isMobile ? [1024, 1024] : [2048, 2048]}
          shadow-camera-left={-26}
          shadow-camera-right={26}
          shadow-camera-top={26}
          shadow-camera-bottom={-26}
        />
        <hemisphereLight args={[isNight ? "#304878" : "#53B9E8", "#7CCB91", 0.52]} />
        <DistantMountains />
        <WaterSurface reducedMotion={reducedMotion} isNight={isNight} />
        <Sailboat center={[0, -1.68, 0]} radius={20} speed={0.08} reducedMotion={reducedMotion} />

        <LivingCloud position={[-14, 8.2, -13]} scale={1.3} reducedMotion={reducedMotion} />
        <LivingCloud position={[13, 9.0, -14]} scale={1.5} reducedMotion={reducedMotion} />

        {/* =============================================================== */}
        {/* TRANSPORT HUB ISLAND ([0, 0.1, 0])                              */}
        {/* =============================================================== */}
        <group position={[0, 0.1, 0]}>
          <IslandBase size={[6.8, 6.4]} color={PALETTE.cream} onClick={() => navigateTo("hub")} />
          <mesh position={[0, 0.255, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[2.1, 28]} />
            <Clay color={PALETTE.stone} />
          </mesh>
          {/* Central Fountain */}
          <mesh position={[0, 0.36, -1.35]} castShadow>
            <cylinderGeometry args={[0.58, 0.64, 0.22, 18]} />
            <Clay color={PALETTE.white} />
          </mesh>
          <mesh position={[0, 0.48, -1.35]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.48, 18]} />
            <Clay color={PALETTE.turquoise} roughness={0.2} />
          </mesh>

          {/* Chill Garden Corner on Hub */}
          <InteractiveObject
            label="Chill Garden · Pond & Bench"
            position={[-2.1, 0.26, 1.9]}
            tooltipOffset={[0, 1.1, 0]}
            onClick={() => navigateTo("garden")}
          >
            <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.85, 20]} />
              <Clay color={PALETTE.turquoise} roughness={0.2} />
            </mesh>
            <ParkBench position={[0.9, 0, 0.4]} rotationY={-0.6} />
            <Butterfly center={[0, 0.55, 0]} phase={0} color={PALETTE.butter} reducedMotion={reducedMotion} />
          </InteractiveObject>

          {/* Avatar Studio on Hub */}
          <InteractiveObject
            label="Avatar Studio · Customize"
            position={[2.1, 0.26, 1.9]}
            tooltipOffset={[0, 1.45, 0]}
            onClick={() => navigateTo("studio")}
          >
            <RoundedBox args={[1.35, 0.82, 1.05]} radius={0.07} position={[0, 0.41, 0]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[1.45, 0.2, 1.15]} radius={0.05} position={[0, 0.88, 0]} castShadow>
              <Clay color={PALETTE.lavender} />
            </RoundedBox>
          </InteractiveObject>

          <StreetLamp position={[-1.5, 0.25, -1.5]} />
          <StreetLamp position={[1.5, 0.25, -1.5]} />
          <Tree position={[-2.6, 0.24, -2.2]} scale={0.85} foliageColor={PALETTE.sage} />
          <Tree position={[2.6, 0.24, -2.2]} scale={0.85} foliageColor={PALETTE.pink} />
        </group>

        {/* Bridges from Transport Hub to all 6 Game Islands */}
        <Bridge from={[-2.8, 0.35, -1.8]} to={[-7.6, 0.65, -4.6]} planks={6} />
        <Bridge from={[2.8, 0.35, -1.8]} to={[7.6, 0.75, -4.6]} planks={6} />
        <Bridge from={[-3.2, 0.35, 0.8]} to={[-9.4, 0.45, 2.0]} planks={7} />
        <Bridge from={[3.2, 0.35, 0.8]} to={[9.4, 0.6, 2.0]} planks={7} />
        <Bridge from={[-1.8, 0.35, 2.8]} to={[-4.8, 0.95, 8.0]} planks={6} />
        <Bridge from={[1.8, 0.35, 2.8]} to={[4.8, 0.9, 8.0]} planks={6} />

        {/* =============================================================== */}
        {/* GAME ISLAND 1 — PENALTY SHOOTOUT ([-9.5, 0.4, -5.8])            */}
        {/* =============================================================== */}
        <group position={PLAYTOWN_DESTINATIONS.penalty.islandPos}>
          <InteractiveObject
            label="1. Penalty Shootout Stadium"
            position={[0, 0, 0]}
            tooltipOffset={[0, 1.8, 0]}
            onClick={() => navigateTo("penalty")}
          >
            <IslandBase size={[5.4, 4.8]} color={PALETTE.emerald} />
            <RoundedBox args={[3.4, 0.08, 2.2]} radius={0.04} position={[0, 0.26, 0.2]} receiveShadow>
              <Clay color="#74C482" />
            </RoundedBox>
            {/* Stadium Stands */}
            <RoundedBox args={[3.4, 0.36, 0.65]} radius={0.05} position={[0, 0.44, -1.35]} castShadow>
              <Clay color={PALETTE.coral} />
            </RoundedBox>
            {/* Goalpost */}
            <RoundedBox args={[0.06, 0.5, 0.06]} radius={0.01} position={[-0.6, 0.5, -0.7]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[0.06, 0.5, 0.06]} radius={0.01} position={[0.6, 0.5, -0.7]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[1.26, 0.06, 0.06]} radius={0.01} position={[0, 0.75, -0.7]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <mesh position={[0, 0.38, 0.45]} castShadow>
              <sphereGeometry args={[0.14, 12, 12]} />
              <Clay color={PALETTE.white} />
            </mesh>
          </InteractiveObject>
        </group>

        {/* =============================================================== */}
        {/* GAME ISLAND 2 — MEMORY MATCH ([9.5, 0.5, -5.8])                 */}
        {/* =============================================================== */}
        <group position={PLAYTOWN_DESTINATIONS.memory.islandPos}>
          <InteractiveObject
            label="2. Memory Match Arena"
            position={[0, 0, 0]}
            tooltipOffset={[0, 1.9, 0]}
            onClick={() => navigateTo("memory")}
          >
            <IslandBase size={[5.4, 4.8]} color={PALETTE.sky} />
            <RoundedBox args={[3.8, 0.06, 3.2]} radius={0.08} position={[0, 0.25, 0]} receiveShadow>
              <Clay color={PALETTE.cream} />
            </RoundedBox>
            {/* Large Decorative Matching Cards */}
            {[
              { x: -0.95, z: -0.5, col: PALETTE.coral },
              { x: 0.95, z: -0.5, col: PALETTE.butter },
              { x: -0.95, z: 0.75, col: PALETTE.lavender },
              { x: 0.95, z: 0.75, col: PALETTE.pink },
            ].map((c, i) => (
              <RoundedBox key={i} args={[0.72, 0.95, 0.12]} radius={0.05} position={[c.x, 0.74, c.z]} castShadow>
                <Clay color={c.col} />
              </RoundedBox>
            ))}
          </InteractiveObject>
        </group>

        {/* =============================================================== */}
        {/* GAME ISLAND 3 — TREASURE HUNT ([-11.8, 0.2, 2.4])               */}
        {/* =============================================================== */}
        <group position={PLAYTOWN_DESTINATIONS.treasure.islandPos}>
          <InteractiveObject
            label={`3. Treasure Hunt (${collectedIds.length}/${TREASURE_ITEMS.length})`}
            position={[0, 0, 0]}
            tooltipOffset={[0, 1.9, 0]}
            onClick={() => navigateTo("treasure")}
          >
            <IslandBase size={[5.6, 5.0]} color={PALETTE.grass} />
            {/* Cave / Ruins Arch */}
            <RoundedBox args={[1.6, 1.05, 1.2]} radius={0.22} position={[-0.8, 0.65, -0.9]} castShadow>
              <Clay color={PALETTE.rock} />
            </RoundedBox>
            {/* Treasure Chest */}
            <RoundedBox args={[0.76, 0.44, 0.54]} radius={0.06} position={[0.75, 0.48, 0.2]} castShadow>
              <Clay color={PALETTE.woodDark} />
            </RoundedBox>
            <RoundedBox args={[0.8, 0.16, 0.58]} radius={0.05} position={[0.75, 0.74, 0.2]} castShadow>
              <Clay color={PALETTE.butterDeep} />
            </RoundedBox>
            <Tree position={[-1.6, 0.24, 1.2]} scale={0.95} foliageColor={PALETTE.emerald} />
            <Tree position={[1.5, 0.24, -1.2]} scale={0.9} foliageColor={PALETTE.sageDeep} />
          </InteractiveObject>
        </group>

        {/* =============================================================== */}
        {/* GAME ISLAND 4 — MINI KART RACE ([11.8, 0.35, 2.4])              */}
        {/* =============================================================== */}
        <group position={PLAYTOWN_DESTINATIONS.kart.islandPos}>
          <InteractiveObject
            label="4. Mini Kart Race Track"
            position={[0, 0, 0]}
            tooltipOffset={[0, 1.9, 0]}
            onClick={() => navigateTo("kart")}
          >
            <IslandBase size={[5.8, 5.2]} color={PALETTE.orange} />
            {/* Winding Track Ring */}
            <mesh position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <ringGeometry args={[1.05, 1.95, 28]} />
              <Clay color={PALETTE.ink} />
            </mesh>
            {/* Start/Finish Arch */}
            <RoundedBox args={[0.14, 0.85, 0.14]} radius={0.02} position={[0, 0.65, -1.05]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[0.14, 0.85, 0.14]} radius={0.02} position={[0, 0.65, -1.95]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[0.2, 0.2, 1.1]} radius={0.03} position={[0, 1.1, -1.5]} castShadow>
              <Clay color={PALETTE.coral} />
            </RoundedBox>
            {/* Pit Stop Booth */}
            <RoundedBox args={[1.1, 0.55, 0.7]} radius={0.05} position={[0, 0.52, 0]} castShadow>
              <Clay color={PALETTE.butter} />
            </RoundedBox>
          </InteractiveObject>
        </group>

        {/* =============================================================== */}
        {/* GAME ISLAND 5 — REACTION RUSH ([-6.0, 0.7, 9.8])                */}
        {/* =============================================================== */}
        <group position={PLAYTOWN_DESTINATIONS.reaction.islandPos}>
          <InteractiveObject
            label="5. Reaction Rush Arena"
            position={[0, 0, 0]}
            tooltipOffset={[0, 1.9, 0]}
            onClick={() => navigateTo("reaction")}
          >
            <IslandBase size={[5.0, 4.6]} color={PALETTE.pink} />
            <RoundedBox args={[3.4, 0.08, 3.0]} radius={0.12} position={[0, 0.26, 0]} receiveShadow>
              <Clay color={PALETTE.cream} />
            </RoundedBox>
            {[
              [-0.85, 0.68, -0.65, PALETTE.coral],
              [0.85, 0.68, -0.65, PALETTE.sky],
              [0, 0.88, 0.7, PALETTE.butter],
            ].map(([x, y, z, col], i) => (
              <mesh key={i} position={[x as number, y as number, z as number]} castShadow>
                <cylinderGeometry args={[0.38, 0.38, 0.22, 16]} />
                <Clay color={col as string} emissive={col as string} emissiveIntensity={0.25} />
              </mesh>
            ))}
          </InteractiveObject>
        </group>

        {/* =============================================================== */}
        {/* GAME ISLAND 6 — PUZZLE ISLAND ([6.0, 0.65, 9.8])                */}
        {/* =============================================================== */}
        <group position={PLAYTOWN_DESTINATIONS.puzzle.islandPos}>
          <InteractiveObject
            label="6. Puzzle Island Garden"
            position={[0, 0, 0]}
            tooltipOffset={[0, 1.9, 0]}
            onClick={() => navigateTo("puzzle")}
          >
            <IslandBase size={[5.0, 4.6]} color={PALETTE.lavender} />
            {/* Maze & Logic Blocks */}
            <RoundedBox args={[0.9, 0.65, 0.35]} radius={0.05} position={[-0.9, 0.56, -0.6]} castShadow>
              <Clay color={PALETTE.butter} />
            </RoundedBox>
            <RoundedBox args={[0.35, 0.85, 0.9]} radius={0.05} position={[0.9, 0.66, -0.4]} castShadow>
              <Clay color={PALETTE.sky} />
            </RoundedBox>
            <RoundedBox args={[0.75, 1.15, 0.75]} radius={0.06} position={[0, 0.82, 0.6]} castShadow>
              <Clay color={PALETTE.coral} />
            </RoundedBox>
          </InteractiveObject>
        </group>

        {/* 7 Hidden Treasure Stars across the archipelago */}
        {TREASURE_ITEMS.map((item) => (
          <CollectibleStar
            key={item.id}
            item={item}
            collected={collectedIds.includes(item.id)}
            reducedMotion={reducedMotion}
            onCollect={collectStar}
          />
        ))}

        {/* Jinix's Adventure Buggy (drives along bridges!) */}
        <AdventureBuggy
          waypoints={driveWaypoints}
          seated={seated}
          customization={custom}
          reducedMotion={reducedMotion}
          onPositionChange={(pos) => {
            buggyPosRef.current = pos;
          }}
          onArrive={handleBuggyArrive}
        />

        {/* Jinix Avatar (visible when exited from buggy) */}
        {!seated && (
          <CartoonAvatar
            initialPosition={PLAYTOWN_DESTINATIONS.overview.avatarSpot}
            waypoints={avatarWaypoints}
            mood={sitting ? "idle" : avatarMood}
            customization={custom}
            reducedMotion={reducedMotion}
            onArrive={handleAvatarArrive}
          />
        )}

        <ContactShadows position={[0, -1.72, 0]} opacity={0.26} scale={46} blur={2.4} far={8} color="#7F7A72" />
      </Canvas>

      {/* Top Left Header & Treasure Counter */}
      <div className="pointer-events-none fixed top-20 left-4 z-20 flex flex-col gap-2 md:top-24 md:left-8">
        <div className="glass pointer-events-auto inline-flex items-center gap-3 rounded-full px-4 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-coral" />
          <div>
            <p className="font-display text-xs font-bold tracking-wider text-ink uppercase">
              JINIX PLAY TOWN · 6 ISLANDS
            </p>
            <p className="text-[11px] text-ash">
              {driving
                ? "Driving Adventure Buggy…"
                : `${PLAYTOWN_DESTINATIONS[activeDest].label} · ★ ${collectedIds.length}/${TREASURE_ITEMS.length}`}
            </p>
          </div>
        </div>
        {toast && (
          <div className="glass pointer-events-auto rounded-2xl px-4 py-2 text-xs font-semibold text-ink">
            {toast}
          </div>
        )}
      </div>

      {/* Top Right Controls */}
      <div className="pointer-events-none fixed top-20 right-4 z-20 flex flex-wrap items-center justify-end gap-2 md:top-24 md:right-8">
        {currentIsland !== "hub" && (
          <button
            type="button"
            onClick={() => navigateTo("hub")}
            className="glass pointer-events-auto rounded-full bg-butter/90 px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:bg-butter cursor-pointer"
          >
            Drive to Hub
          </button>
        )}
        <button
          type="button"
          onClick={() => setIsNight((v) => !v)}
          className="glass pointer-events-auto rounded-full px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
        >
          {isNight ? "Daylight" : "Twilight"}
        </button>
        <button
          type="button"
          onClick={onReturnToMain}
          className="glass pointer-events-auto rounded-full px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
        >
          ← Jinix Town
        </button>
        <button
          type="button"
          onClick={audio.toggle}
          className="glass pointer-events-auto rounded-full px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
        >
          {audio.enabled ? "Sound On" : "Sound Off"}
        </button>
      </div>

      {/* Bottom 6-Island + Hub Switcher */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center px-3 md:bottom-6">
        <nav
          aria-label="Play Town Game Islands"
          className="glass pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5 custom-scrollbar"
        >
          {(Object.keys(PLAYTOWN_DESTINATIONS) as PlayTownDestination[]).map((id) => {
            const meta = PLAYTOWN_DESTINATIONS[id];
            const active = activeDest === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigateTo(id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active ? "bg-ink text-white" : "text-ash hover:bg-white/85 hover:text-ink"
                }`}
              >
                {meta.shortLabel}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Active Game / Area Modal */}
      {openModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/20 p-4 backdrop-blur-[2px]">
          {openModal === "penalty" && <PenaltyShootoutGame onClose={() => setOpenModal(null)} />}
          {openModal === "memory" && <MemoryMatchGame onClose={() => setOpenModal(null)} />}
          {openModal === "kart" && <MiniKartRaceGame onClose={() => setOpenModal(null)} />}
          {openModal === "reaction" && <ReactionRushGame onClose={() => setOpenModal(null)} />}
          {openModal === "puzzle" && <PuzzleIslandGame onClose={() => setOpenModal(null)} />}
          {openModal === "garden" && (
            <ChillGardenPanel
              sitting={sitting}
              onToggleSit={() => setSitting((s) => !s)}
              audioEnabled={audio.enabled}
              onToggleAudio={audio.toggle}
              onClose={() => setOpenModal(null)}
            />
          )}
          {openModal === "studio" && (
            <AvatarStudioPanel
              custom={custom}
              onChange={setCustom}
              onClose={() => setOpenModal(null)}
            />
          )}
          {openModal === "treasure" && (
            <div className="glass w-full max-w-md rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-display text-[10px] font-bold tracking-[0.25em] text-butterDeep uppercase">
                    Game Island 03
                  </span>
                  <h2 className="font-display text-xl font-bold text-ink">Treasure Hunt</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenModal(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <p className="mt-2 text-xs text-ash">
                Explore the 6 Play Town islands and collect all {TREASURE_ITEMS.length} hidden stars (including 2 secret gems)!
              </p>
              <ul className="mt-4 space-y-2">
                {TREASURE_ITEMS.map((item) => {
                  const found = collectedIds.includes(item.id);
                  return (
                    <li
                      key={item.id}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-xs ${
                        found ? "bg-sage/40 text-ink font-semibold" : "bg-white/80 text-ash"
                      }`}
                    >
                      <span>{found ? `★ ${item.label}` : item.hint}</span>
                      <span>{found ? "Found" : "Hidden"}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={resetTreasure}
                  className="text-xs font-semibold text-ash hover:text-ink cursor-pointer"
                >
                  Reset Progress
                </button>
                <button
                  type="button"
                  onClick={() => setOpenModal(null)}
                  className="rounded-full bg-ink px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Keep Exploring
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

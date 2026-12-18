"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls, OrthographicCamera } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Bridge, IslandBase, PALETTE } from "../world/palette";
import {
  assertAllIslandsConfigured,
  getIslandMeta,
  ISLANDS,
  type IslandId,
  type WorldPanelData,
} from "../world/types";
import { CartoonAvatar, type AvatarMood } from "../world/CartoonAvatar";
import { OriginWorkspace } from "../world/OriginWorkspace";
import { PrehabIsland, MatrimonyIsland } from "../world/PrehabTrackerIslands";
import { MyMoneyIsland, ParkinsonsVoiceIsland } from "../world/MyMoneyReynBotIslands";
import { ResearchCitadel } from "../world/ResearchCitadel";
import { PlayTownWorldIsland } from "../world/PlayTownWorldIsland";
import {
  CompanionGarden,
  ContactIsland,
  ExperienceIsland,
  SkillsObservatory,
} from "../world/SecondaryIslands";
import {
  Birdhouse,
  DistantMountains,
  FlockBirds,
  InstancedFlora,
  LivingCloud,
  ParkBench,
  Sailboat,
  Signpost,
  StreetLamp,
  useAmbientAudio,
  WaterSurface,
  WaterfallFeature,
  Windmill,
} from "../world/LivingEnvironment";
import { FloatingBalloons } from "../world/LivingCitySystems";
import {
  AtmosphereRig,
  WeatherControlPanel,
  type TimeOfDay,
  type WeatherType,
} from "../world/WeatherAtmosphere";
import { WorldDiscoveryMap } from "../world/WorldDiscoveryMap";
import { PhotoModeOverlay } from "../world/PhotoModeOverlay";
import {
  DiscoveriesPanel,
  WORLD_DISCOVERIES,
  WorldCollectibles,
} from "../world/DiscoveriesSystem";
import { ProjectHologram } from "../world/ProjectHologram";
import { ArrivalEffects } from "../world/ArrivalEffects";
import { findWaypointPath, islandToNodeId, nearestNodeId, type Vec3 } from "../world/pathGraph";
import { WorldContentPanel, WorldHud, WorldLoadingScreen } from "../world/WorldOverlay";
import {
  loadAvatarCustomization,
  type AvatarCustomization,
  type PlayTownDestination,
} from "../playtown/types";

const PenaltyShootoutGame = dynamic(() => import("../playtown/PenaltyShootoutGame"), { ssr: false });
const MemoryMatchGame = dynamic(() => import("../playtown/MemoryMatchGame"), { ssr: false });
const ChillGardenPanel = dynamic(() => import("../playtown/ChillGardenPanel"), { ssr: false });
const AvatarStudioPanel = dynamic(() => import("../playtown/AvatarStudioPanel"), { ssr: false });

const VISITED_KEY = "jinix_visited_islands_v1";
const DISCOVERIES_KEY = "jinix_world_discoveries_v1";

function CameraRig({
  activeIsland,
  freeMode,
  avatarPosRef,
  reducedMotion,
}: {
  activeIsland: IslandId;
  freeMode: boolean;
  avatarPosRef: React.MutableRefObject<Vec3>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const desiredPos = useRef(new THREE.Vector3(26, 20, 26));
  const desiredTarget = useRef(new THREE.Vector3(0, 0, 0));
  const desiredZoom = useRef(25);
  const isTransitioning = useRef(false);

  useEffect(() => {
    const meta = ISLANDS[activeIsland];
    desiredTarget.current.set(meta.position[0], meta.position[1] + 0.4, meta.position[2]);
    desiredPos.current.set(
      meta.position[0] + meta.cameraOffset[0],
      meta.position[1] + meta.cameraOffset[1],
      meta.position[2] + meta.cameraOffset[2],
    );
    desiredZoom.current = meta.zoom;
    isTransitioning.current = true;
  }, [activeIsland]);

  useFrame((_, delta) => {
    const ortho = camera as THREE.OrthographicCamera;

    if (freeMode && controlsRef.current) {
      const [ax, ay, az] = avatarPosRef.current;
      const followTarget = new THREE.Vector3(ax, ay + 0.4, az);
      const followPos = new THREE.Vector3(ax + 10, ay + 9, az + 10);
      const alpha = Math.min(1, delta * 4.5);
      controlsRef.current.target.lerp(followTarget, alpha);
      camera.position.lerp(followPos, alpha);
      ortho.zoom = THREE.MathUtils.lerp(ortho.zoom, 80, alpha);
      ortho.updateProjectionMatrix();
      controlsRef.current.update();
      return;
    }

    if (!isTransitioning.current) return;
    if (reducedMotion) {
      camera.position.copy(desiredPos.current);
      if (controlsRef.current) controlsRef.current.target.copy(desiredTarget.current);
      ortho.zoom = desiredZoom.current;
      ortho.updateProjectionMatrix();
      controlsRef.current?.update();
      isTransitioning.current = false;
      return;
    }

    const alpha = Math.min(1, delta * 3.8);
    camera.position.lerp(desiredPos.current, alpha);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, alpha);
      controlsRef.current.update();
    }
    ortho.zoom = THREE.MathUtils.lerp(ortho.zoom, desiredZoom.current, alpha);
    ortho.updateProjectionMatrix();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.08 &&
      Math.abs(ortho.zoom - desiredZoom.current) < 0.3
    ) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      enablePan
      minZoom={18}
      maxZoom={140}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.35}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}

function WorldContent({
  activeIsland,
  arrivedGlow,
  showHologram,
  waypoints,
  avatarMood,
  freeMode,
  freeInput,
  reducedMotion,
  isMobile,
  timeOfDay,
  weather,
  foundDiscoveries,
  avatarPosRef,
  onArrive,
  onSelectIsland,
  onSelectPanel,
  onOpenCompanion,
  onOpenPlayActivity,
  onDiscover,
  onClickAvatar,
}: {
  activeIsland: IslandId;
  arrivedGlow: boolean;
  showHologram: boolean;
  waypoints: Vec3[];
  avatarMood: AvatarMood;
  freeMode: boolean;
  freeInput: { x: number; z: number };
  reducedMotion: boolean;
  isMobile: boolean;
  timeOfDay: TimeOfDay;
  weather: WeatherType;
  foundDiscoveries: string[];
  avatarPosRef: React.MutableRefObject<Vec3>;
  onArrive: () => void;
  onSelectIsland: (id: IslandId) => void;
  onSelectPanel: (panel: WorldPanelData) => void;
  onOpenCompanion: () => void;
  onOpenPlayActivity: (activity: Exclude<PlayTownDestination, "overview">) => void;
  onDiscover: (id: string) => void;
  onClickAvatar: () => void;
}) {
  const isNight = timeOfDay === "night";
  assertAllIslandsConfigured();

  return (
    <>
      <AtmosphereRig
        timeOfDay={timeOfDay}
        weather={weather}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <DistantMountains />

      <LivingCloud position={[-14, 8.5, -15]} scale={1.4} reducedMotion={reducedMotion} />
      <LivingCloud position={[14, 9.2, -16]} scale={1.6} reducedMotion={reducedMotion} />
      <LivingCloud position={[0, 10.5, -19]} scale={1.2} reducedMotion={reducedMotion} />
      <LivingCloud position={[-19, 7.2, 2]} scale={1.1} reducedMotion={reducedMotion} />
      <LivingCloud position={[19, 7.8, 1]} scale={1.2} reducedMotion={reducedMotion} />
      {weather === "cloudy" && (
        <>
          <LivingCloud position={[-6, 8.5, -6]} scale={1.4} reducedMotion={reducedMotion} />
          <LivingCloud position={[6, 9.0, 4]} scale={1.3} reducedMotion={reducedMotion} />
        </>
      )}
      {!isMobile && <FlockBirds reducedMotion={reducedMotion} />}
      <FloatingBalloons reducedMotion={reducedMotion} />

      <WaterSurface reducedMotion={reducedMotion} isNight={isNight} />
      <Sailboat center={[0, -1.68, 0]} radius={21} speed={0.08} reducedMotion={reducedMotion} />
      <WaterfallFeature position={[-5.6, 0.25, 8.2]} reducedMotion={reducedMotion} />

      <InstancedFlora isMobile={isMobile} />
      <WorldCollectibles
        foundIds={foundDiscoveries}
        reducedMotion={reducedMotion}
        onDiscover={onDiscover}
      />

      {/* Central Origin Island */}
      <Float speed={reducedMotion ? 0 : 1} rotationIntensity={0} floatIntensity={reducedMotion ? 0 : 0.06}>
        <group position={ISLANDS.origin.position}>
          <IslandBase size={[6.4, 6.4]} color={PALETTE.grass} onClick={() => onSelectIsland("origin")} />
          <OriginWorkspace onSelectPanel={onSelectPanel} onFocusIsland={onSelectIsland} />
          <StreetLamp position={[-0.75, 0.25, 2.55]} />
          <ParkBench position={[1.45, 0.25, 2.45]} rotationY={-0.3} />
          <Birdhouse position={[2.25, 0.25, 1.9]} />
          <Signpost
            position={[-0.95, 0.25, -2.55]}
            label="Research Citadel"
            targetIsland="research"
            onSelectIsland={onSelectIsland}
          />
        </group>
      </Float>

      {/* Articulated Explorer Avatar */}
      <CartoonAvatar
        initialPosition={[0.85, 0.35, 0.95]}
        waypoints={waypoints}
        mood={avatarMood}
        freeMode={freeMode}
        freeInput={freeInput}
        reducedMotion={reducedMotion}
        onPositionChange={(pos) => {
          avatarPosRef.current = pos;
        }}
        onArrive={onArrive}
        onClick={onClickAvatar}
      />

      {/* Archipelago Bridges */}
      <Bridge from={[0, 0.35, -3.2]} to={[0, 0.95, -8.3]} planks={6} />
      <Bridge from={[0, 0.35, 3.2]} to={[0, 0.25, 8.6]} planks={6} />
      <Bridge from={[3.2, 0.35, -1.6]} to={[7.2, 0.6, -4.1]} planks={5} />
      <Bridge from={[3.2, 0.35, 1.6]} to={[7.2, 0.45, 4.1]} planks={5} />
      <Bridge from={[-3.2, 0.35, 1.6]} to={[-7.2, 0.7, 4.1]} planks={5} />
      <Bridge from={[-3.2, 0.35, -1.6]} to={[-7.2, 0.75, -4.1]} planks={5} />
      <Bridge from={[3.2, 0.35, 0]} to={[12.5, 0.95, 0.2]} planks={8} />
      <Bridge from={[3.2, 0.9, -10.8]} to={[4.5, 0.9, -10.8]} planks={3} />
      <Bridge from={[-9.5, 0.6, 7.2]} to={[-11.0, 0.2, 8.6]} planks={4} />
      <Bridge from={[9.5, 0.4, 7.2]} to={[11.0, 0.2, 8.6]} planks={4} />

      {/* 4 Engineering Project Dioramas */}
      <PrehabIsland
        position={getIslandMeta("prehab").position}
        onSelectPanel={onSelectPanel}
        onFocusIsland={onSelectIsland}
        reducedMotion={reducedMotion}
      />
      <MatrimonyIsland
        position={getIslandMeta("matrimony").position}
        onSelectPanel={onSelectPanel}
        onFocusIsland={onSelectIsland}
        reducedMotion={reducedMotion}
      />
      <MyMoneyIsland
        position={getIslandMeta("mymoney").position}
        onSelectPanel={onSelectPanel}
        onFocusIsland={onSelectIsland}
        reducedMotion={reducedMotion}
      />
      <ParkinsonsVoiceIsland
        position={getIslandMeta("parkinsons").position}
        onSelectPanel={onSelectPanel}
        onFocusIsland={onSelectIsland}
        reducedMotion={reducedMotion}
      />

      {/* Play Town Island */}
      <PlayTownWorldIsland
        position={ISLANDS.playtown.position}
        reducedMotion={reducedMotion}
        onFocusIsland={onSelectIsland}
        onOpenActivity={onOpenPlayActivity}
      />

      {/* Signature Research Citadel */}
      <ResearchCitadel
        position={ISLANDS.research.position}
        onSelectPanel={onSelectPanel}
        onFocusIsland={onSelectIsland}
        reducedMotion={reducedMotion}
      />

      {/* Remaining Islands */}
      <SkillsObservatory
        position={ISLANDS.skills.position}
        onSelectPanel={onSelectPanel}
        onFocusIsland={onSelectIsland}
      />
      <ExperienceIsland
        position={ISLANDS.experience.position}
        onSelectPanel={onSelectPanel}
        onFocusIsland={onSelectIsland}
      />
      <CompanionGarden
        position={ISLANDS.companion.position}
        onOpenCompanion={onOpenCompanion}
        onFocusIsland={onSelectIsland}
        reducedMotion={reducedMotion}
      />
      <ContactIsland
        position={ISLANDS.contact.position}
        onSelectPanel={onSelectPanel}
        onFocusIsland={onSelectIsland}
      />

      {/* Arrival Effects & Floating Project Hologram */}
      <ArrivalEffects
        activeIsland={activeIsland}
        active={arrivedGlow}
        reducedMotion={reducedMotion}
      />
      <ProjectHologram activeIsland={activeIsland} visible={showHologram} />

      {/* Scenic Windmill Island */}
      <group position={[-6.2, 0.5, -10.8]}>
        <IslandBase size={[2.4, 2.4]} color={PALETTE.emerald} />
        <Windmill position={[0, 0.25, 0]} reducedMotion={reducedMotion} />
      </group>

      <ContactShadows position={[0, -1.72, 0]} opacity={0.26} scale={48} blur={2.4} far={8} color="#7F7A72" />
    </>
  );
}

export default function IsometricWorldScene({
  onOpenCompanion,
  onReturnToTown,
  onSwitchWorld,
}: {
  onOpenCompanion?: () => void;
  onReturnToTown?: () => void;
  onSwitchWorld?: (world: "town" | "portfolio" | "playtown") => void;
}) {
  const [loading, setLoading] = useState(true);
  const [activeIsland, setActiveIsland] = useState<IslandId>("overview");
  const [avatarMood, setAvatarMood] = useState<AvatarMood>("wave");
  const [waypoints, setWaypoints] = useState<Vec3[]>([]);
  const [isArriving, setIsArriving] = useState(false);
  const [arrivedGlow, setArrivedGlow] = useState(false);
  const [showIntroCard, setShowIntroCard] = useState(true);
  const [activePanel, setActivePanel] = useState<WorldPanelData | null>(null);
  const [playActivity, setPlayActivity] = useState<Exclude<PlayTownDestination, "overview"> | null>(null);
  const [sitting, setSitting] = useState(false);
  const [custom, setCustom] = useState<AvatarCustomization>(() => loadAvatarCustomization());
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("day");
  const [weather, setWeather] = useState<WeatherType>("sunny");
  const [freeMode, setFreeMode] = useState(false);
  const [freeInput, setFreeInput] = useState<{ x: number; z: number }>({ x: 0, z: 0 });

  // Toolbar popovers & modes
  const [mapOpen, setMapOpen] = useState(false);
  const [weatherOpen, setWeatherOpen] = useState(false);
  const [discoveriesOpen, setDiscoveriesOpen] = useState(false);
  const [photoMode, setPhotoMode] = useState(false);
  const [visitedIslands, setVisitedIslands] = useState<string[]>(["origin"]);
  const [foundDiscoveries, setFoundDiscoveries] = useState<string[]>([]);
  const avatarClicksRef = useRef(0);
  const avatarPosRef = useRef<Vec3>([0.85, 0.35, 0.95]);
  const keysRef = useRef<Record<string, boolean>>({});
  const audio = useAmbientAudio();

  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(VISITED_KEY) || '["origin"]') as string[];
      if (Array.isArray(v)) setVisitedIslands(v);
      const d = JSON.parse(localStorage.getItem(DISCOVERIES_KEY) || "[]") as string[];
      if (Array.isArray(d)) setFoundDiscoveries(d);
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
    const loadTimer = setTimeout(() => setLoading(false), 2300);
    const waveTimer = setTimeout(() => setAvatarMood("idle"), 5000);
    return () => {
      clearTimeout(loadTimer);
      clearTimeout(waveTimer);
    };
  }, []);

  useEffect(() => {
    if (!freeMode) {
      setFreeInput({ x: 0, z: 0 });
      return;
    }
    const recompute = () => {
      const k = keysRef.current;
      let x = 0;
      let z = 0;
      if (k["KeyW"] || k["ArrowUp"]) z -= 1;
      if (k["KeyS"] || k["ArrowDown"]) z += 1;
      if (k["KeyA"] || k["ArrowLeft"]) x -= 1;
      if (k["KeyD"] || k["ArrowRight"]) x += 1;
      setFreeInput({ x, z });
    };
    const onDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
      keysRef.current[e.code] = true;
      recompute();
    };
    const onUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
      recompute();
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [freeMode]);

  const markVisited = useCallback((id: IslandId) => {
    if (id === "overview") return;
    setVisitedIslands((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(VISITED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleDiscover = useCallback((id: string) => {
    setFoundDiscoveries((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(DISCOVERIES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setAvatarMood("celebrate");
    setTimeout(() => setAvatarMood("idle"), 1500);
  }, []);

  const handleSelectIsland = useCallback(
    (id: IslandId) => {
      setFreeMode(false);
      setActiveIsland(id);
      setShowIntroCard(false);
      setActivePanel(null);
      setArrivedGlow(false);
      markVisited(id);

      const fromNode = nearestNodeId(avatarPosRef.current);
      const toNode = islandToNodeId(id);
      const path = findWaypointPath(fromNode, toNode);
      setWaypoints(path);
      setIsArriving(id !== "overview" && path.length > 0);
      setAvatarMood(id === "overview" ? "point" : "idle");
    },
    [markVisited],
  );

  const handleArrive = useCallback(() => {
    setIsArriving(false);
    setArrivedGlow(true);
    setAvatarMood("celebrate");
    setTimeout(() => setAvatarMood("point"), 1400);
    setTimeout(() => setArrivedGlow(false), 3200);
  }, []);

  const handleSkipArrival = useCallback(() => {
    setIsArriving(false);
    setWaypoints([]);
    setArrivedGlow(true);
    setAvatarMood("point");
    setTimeout(() => setArrivedGlow(false), 2000);
  }, []);

  const handleExploreWorld = useCallback(() => {
    setShowIntroCard(false);
    setActiveIsland("overview");
    setAvatarMood("point");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (photoMode) setPhotoMode(false);
        else if (playActivity) setPlayActivity(null);
        else if (activePanel) setActivePanel(null);
        else if (mapOpen) setMapOpen(false);
        else if (weatherOpen) setWeatherOpen(false);
        else if (discoveriesOpen) setDiscoveriesOpen(false);
        else if (activeIsland !== "overview") setActiveIsland("overview");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePanel, activeIsland, playActivity, photoMode, mapOpen, weatherOpen, discoveriesOpen]);

  const handleCompanion = useCallback(() => {
    if (onOpenCompanion) onOpenCompanion();
    else window.location.assign("/echo");
  }, [onOpenCompanion]);

  const handleAvatarClick = useCallback(() => {
    avatarClicksRef.current += 1;
    if (avatarClicksRef.current >= 3) {
      handleDiscover("disc-jinix-dance");
      avatarClicksRef.current = 0;
    } else {
      setAvatarMood("wave");
      setTimeout(() => setAvatarMood("idle"), 1500);
    }
  }, [handleDiscover]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <WorldLoadingScreen visible={loading} />

      <Canvas
        shadows
        dpr={isMobile ? [1, 1.35] : [1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: true }}
      >
        <OrthographicCamera makeDefault position={[26, 20, 26]} zoom={isMobile ? 16 : 25} near={-60} far={240} />
        <CameraRig
          activeIsland={activeIsland}
          freeMode={freeMode}
          avatarPosRef={avatarPosRef}
          reducedMotion={reducedMotion}
        />
        <WorldContent
          activeIsland={activeIsland}
          arrivedGlow={arrivedGlow}
          showHologram={!photoMode && !activePanel && !playActivity && !isArriving}
          waypoints={waypoints}
          avatarMood={avatarMood}
          freeMode={freeMode}
          freeInput={freeInput}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          timeOfDay={timeOfDay}
          weather={weather}
          foundDiscoveries={foundDiscoveries}
          avatarPosRef={avatarPosRef}
          onArrive={handleArrive}
          onSelectIsland={handleSelectIsland}
          onSelectPanel={setActivePanel}
          onOpenCompanion={handleCompanion}
          onOpenPlayActivity={(act) => {
            setActiveIsland("playtown");
            setPlayActivity(act);
          }}
          onDiscover={handleDiscover}
          onClickAvatar={handleAvatarClick}
        />
      </Canvas>

      {!photoMode && (
        <WorldHud
          activeIsland={activeIsland}
          onSelectIsland={handleSelectIsland}
          onExploreWorld={handleExploreWorld}
          showIntroCard={showIntroCard}
          onDismissIntro={() => setShowIntroCard(false)}
          onShowIntro={() => setShowIntroCard(true)}
          onOpenCompanion={handleCompanion}
          freeMode={freeMode}
          onToggleFreeMode={() => setFreeMode((v) => !v)}
          onMobileMove={(x, z) => setFreeInput({ x, z })}
          onReturnToTown={onReturnToTown}
          onToggleMap={() => {
            setMapOpen((v) => !v);
            setWeatherOpen(false);
            setDiscoveriesOpen(false);
          }}
          onToggleWeather={() => {
            setWeatherOpen((v) => !v);
            setMapOpen(false);
            setDiscoveriesOpen(false);
          }}
          onTogglePhoto={() => {
            setPhotoMode(true);
            setMapOpen(false);
            setWeatherOpen(false);
            setDiscoveriesOpen(false);
            setActivePanel(null);
          }}
          onToggleDiscoveries={() => {
            setDiscoveriesOpen((v) => !v);
            setMapOpen(false);
            setWeatherOpen(false);
          }}
          discoveredCount={foundDiscoveries.length}
          totalDiscoveries={WORLD_DISCOVERIES.length}
          isArriving={isArriving}
          onSkipArrival={handleSkipArrival}
        />
      )}

      {/* Toolbar Popovers */}
      {mapOpen && !photoMode && (
        <div className="fixed top-32 right-4 z-30 md:top-36 md:right-8">
          <WorldDiscoveryMap
            currentWorld="portfolio"
            activeIsland={activeIsland}
            visitedIslands={visitedIslands}
            discoveredCount={foundDiscoveries.length}
            totalDiscoveries={WORLD_DISCOVERIES.length}
            onSelectIsland={handleSelectIsland}
            onSwitchWorld={(w) => onSwitchWorld?.(w)}
            onClose={() => setMapOpen(false)}
          />
        </div>
      )}

      {weatherOpen && !photoMode && (
        <div className="fixed top-32 right-4 z-30 md:top-36 md:right-8">
          <WeatherControlPanel
            timeOfDay={timeOfDay}
            onChangeTime={setTimeOfDay}
            weather={weather}
            onChangeWeather={setWeather}
            audioEnabled={audio.enabled}
            onToggleAudio={audio.toggle}
            onClose={() => setWeatherOpen(false)}
          />
        </div>
      )}

      {discoveriesOpen && !photoMode && (
        <div className="fixed top-32 right-4 z-30 md:top-36 md:right-8">
          <DiscoveriesPanel
            foundIds={foundDiscoveries}
            onClose={() => setDiscoveriesOpen(false)}
          />
        </div>
      )}

      {photoMode && (
        <PhotoModeOverlay
          activeIsland={activeIsland}
          avatarMood={avatarMood}
          onSelectMood={setAvatarMood}
          onSelectIsland={handleSelectIsland}
          onExit={() => setPhotoMode(false)}
        />
      )}

      <WorldContentPanel
        panel={activePanel}
        onClose={() => setActivePanel(null)}
        onSelectIsland={handleSelectIsland}
      />

      {playActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/20 p-4 backdrop-blur-[2px]">
          {playActivity === "penalty" && <PenaltyShootoutGame onClose={() => setPlayActivity(null)} />}
          {playActivity === "memory" && <MemoryMatchGame onClose={() => setPlayActivity(null)} />}
          {playActivity === "garden" && (
            <ChillGardenPanel
              sitting={sitting}
              onToggleSit={() => setSitting((s) => !s)}
              audioEnabled={audio.enabled}
              onToggleAudio={audio.toggle}
              onClose={() => setPlayActivity(null)}
            />
          )}
          {playActivity === "studio" && (
            <AvatarStudioPanel
              custom={custom}
              onChange={setCustom}
              onClose={() => setPlayActivity(null)}
            />
          )}
          {playActivity === "treasure" && (
            <div className="glass w-full max-w-md rounded-3xl p-6 shadow-2xl">
              <h2 className="font-display text-xl font-bold text-ink">Play Town Treasure Hunt</h2>
              <p className="mt-2 text-xs leading-relaxed text-ash">
                Want to explore the full 6-island Play Town with Jinix&apos;s Adventure Buggy and all 7 hidden stars?
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPlayActivity(null)}
                  className="rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => window.location.assign("/?world=playtown")}
                  className="rounded-full bg-ink px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Open Full Play Town →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

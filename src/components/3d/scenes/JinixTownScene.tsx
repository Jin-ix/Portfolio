"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, OrthographicCamera } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { CartoonAvatar, type AvatarMood } from "../world/CartoonAvatar";
import { JinixTownContent } from "../world/JinixTownContent";
import { useAmbientAudio } from "../world/LivingEnvironment";
import {
  WeatherControlPanel,
  type TimeOfDay,
  type WeatherType,
} from "../world/WeatherAtmosphere";
import { WorldContentPanel } from "../world/WorldOverlay";
import type { Vec3 } from "../world/pathGraph";
import type { WorldPanelData } from "../world/types";
import { PROFILE } from "@/data/profile";

const PATROL_ROUTE: Vec3[] = [
  [1.2, 0.26, 1.6],
  [-1.2, 0.26, 1.6],
  [-1.2, 0.26, -0.7],
  [1.2, 0.26, -0.7],
];

const GATEWAY_PATH: Vec3[] = [
  [0, 0.26, -1.4],
  [0, 0.26, -3.55],
];

const ADVENTURE_BRIDGE_PATH: Vec3[] = [
  [2.5, 0.26, -0.3],
  [4.8, 0.26, -0.9],
  [7.6, 0.68, -0.9],
];

const NATURE_BRIDGE_PATH: Vec3[] = [
  [-2.5, 0.26, 0.5],
  [-4.8, 0.26, 0.8],
  [-7.5, 0.3, 0.8],
];

function TownCameraRig({
  entering,
  focusArea,
  avatarPosRef,
  reducedMotion,
  isMobile,
}: {
  entering: boolean;
  focusArea: "overview" | "nature";
  avatarPosRef: React.MutableRefObject<Vec3>;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const transitioning = useRef(false);

  useEffect(() => {
    transitioning.current = true;
  }, [focusArea]);

  useFrame((_, delta) => {
    if (!controlsRef.current) return;
    const ortho = camera as THREE.OrthographicCamera;

    if (entering && !reducedMotion) {
      const [ax, ay, az] = avatarPosRef.current;
      const target = new THREE.Vector3(ax, ay + 0.8, az - 0.8);
      const pos = new THREE.Vector3(ax + 5, ay + 5.5, az + 6.5);
      const alpha = Math.min(1, delta * 3.2);
      controlsRef.current.target.lerp(target, alpha);
      camera.position.lerp(pos, alpha);
      ortho.zoom = THREE.MathUtils.lerp(ortho.zoom, 68, alpha);
      ortho.updateProjectionMatrix();
      controlsRef.current.update();
      return;
    }

    if (!transitioning.current) return;
    const target =
      focusArea === "nature"
        ? new THREE.Vector3(-10.2, 0.4, 1.0)
        : new THREE.Vector3(0, 0.4, -0.3);
    const pos =
      focusArea === "nature"
        ? new THREE.Vector3(-1.5, 9.5, 10.5)
        : new THREE.Vector3(20, 16, 21);
    const desiredZoom = focusArea === "nature" ? (isMobile ? 38 : 58) : isMobile ? 17 : 26;

    if (reducedMotion) {
      controlsRef.current.target.copy(target);
      camera.position.copy(pos);
      ortho.zoom = desiredZoom;
      ortho.updateProjectionMatrix();
      controlsRef.current.update();
      transitioning.current = false;
      return;
    }

    const alpha = Math.min(1, delta * 3.5);
    controlsRef.current.target.lerp(target, alpha);
    camera.position.lerp(pos, alpha);
    ortho.zoom = THREE.MathUtils.lerp(ortho.zoom, desiredZoom, alpha);
    ortho.updateProjectionMatrix();
    controlsRef.current.update();
    if (camera.position.distanceTo(pos) < 0.1) transitioning.current = false;
  });

  return (
    <OrbitControls
      ref={controlsRef}
      target={[0, 0.4, -0.3]}
      enableDamping
      dampingFactor={0.07}
      enablePan={!entering}
      enableZoom={!entering}
      enableRotate={!entering}
      minZoom={20}
      maxZoom={95}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.35}
      onStart={() => {
        transitioning.current = false;
      }}
    />
  );
}

export default function JinixTownScene({
  onEnterPortfolio,
  onEnterPlayTown,
}: {
  onEnterPortfolio: () => void;
  onEnterPlayTown: () => void;
}) {
  const [entering, setEntering] = useState(false);
  const [showWelcomeCard, setShowWelcomeCard] = useState(true);
  const [enterTarget, setEnterTarget] = useState<"portfolio" | "playtown">("portfolio");
  const [focusArea, setFocusArea] = useState<"overview" | "nature">("overview");
  const [patrolIdx, setPatrolIdx] = useState(0);
  const [waypoints, setWaypoints] = useState<Vec3[]>([]);
  const [avatarMood, setAvatarMood] = useState<AvatarMood>("wave");
  const [activePanel, setActivePanel] = useState<WorldPanelData | null>(null);
  const [collectedStars, setCollectedStars] = useState<string[]>([]);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("day");
  const [weather, setWeather] = useState<WeatherType>("sunny");
  const [weatherOpen, setWeatherOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const avatarPosRef = useRef<Vec3>([1.2, 0.26, 1.6]);
  const audio = useAmbientAudio();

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
    const timer = setTimeout(() => {
      setAvatarMood("idle");
      setWaypoints([PATROL_ROUTE[1]]);
      setPatrolIdx(1);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  const handleArrive = useCallback(() => {
    if (entering) {
      if (enterTarget === "playtown") onEnterPlayTown();
      else onEnterPortfolio();
      return;
    }
    if (focusArea === "nature") {
      setAvatarMood("point");
      return;
    }
    const nextIdx = (patrolIdx + 1) % PATROL_ROUTE.length;
    setPatrolIdx(nextIdx);
    const pauseTimer = setTimeout(() => {
      if (!entering && focusArea === "overview") setWaypoints([PATROL_ROUTE[nextIdx]]);
    }, 900);
    return () => clearTimeout(pauseTimer);
  }, [enterTarget, entering, focusArea, onEnterPlayTown, onEnterPortfolio, patrolIdx]);

  const handleEnterWorld = useCallback(() => {
    if (entering) return;
    setActivePanel(null);
    setEnterTarget("portfolio");
    setEntering(true);
    setAvatarMood("point");
    if (reducedMotion) {
      onEnterPortfolio();
      return;
    }
    setWaypoints(GATEWAY_PATH);
  }, [entering, onEnterPortfolio, reducedMotion]);

  const handleEnterPlayTown = useCallback(() => {
    if (entering) return;
    setActivePanel(null);
    setEnterTarget("playtown");
    setEntering(true);
    setAvatarMood("celebrate");
    if (reducedMotion) {
      onEnterPlayTown();
      return;
    }
    setWaypoints(ADVENTURE_BRIDGE_PATH);
  }, [entering, onEnterPlayTown, reducedMotion]);

  const handleFocusNature = useCallback(() => {
    if (entering) return;
    setFocusArea((cur) => {
      const next = cur === "nature" ? "overview" : "nature";
      setWaypoints(next === "nature" ? NATURE_BRIDGE_PATH : [PATROL_ROUTE[0]]);
      return next;
    });
  }, [entering]);

  const handleSkipIntro = useCallback(() => {
    if (entering) return;
    setEntering(true);
    onEnterPortfolio();
  }, [entering, onEnterPortfolio]);

  const handleCollectStar = useCallback((id: string) => {
    setCollectedStars((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setAvatarMood("celebrate");
    setTimeout(() => setAvatarMood("idle"), 1400);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.35] : [1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: true }}
      >
        <OrthographicCamera makeDefault position={[20, 16, 21]} zoom={isMobile ? 17 : 26} near={-60} far={220} />
        <TownCameraRig
          entering={entering}
          focusArea={focusArea}
          avatarPosRef={avatarPosRef}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />

        <JinixTownContent
          entering={entering}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          timeOfDay={timeOfDay}
          weather={weather}
          collectedStars={collectedStars}
          onCollectStar={handleCollectStar}
          onEnterWorld={handleEnterWorld}
          onEnterPlayTown={handleEnterPlayTown}
          onFocusNature={handleFocusNature}
          onSkipToPortfolio={handleSkipIntro}
          onOpenPanel={setActivePanel}
        />

        <CartoonAvatar
          initialPosition={[1.2, 0.26, 1.6]}
          waypoints={waypoints}
          mood={avatarMood}
          reducedMotion={reducedMotion}
          onPositionChange={(pos) => {
            avatarPosRef.current = pos;
          }}
          onArrive={handleArrive}
          onClick={() => {
            if (entering) return;
            setActivePanel({
              id: "town-avatar",
              islandId: "overview",
              badge: "JINIX CHACKO · GUIDE",
              title: "Hi, I'm Jinix!",
              subtitle: "AI/ML Engineer & Research-Oriented Developer",
              summary:
                "Welcome to Jinix Town! Explore the Central Square, Adventure Island (with Ferris wheel, carousel & Play Town), and Nature Island — or click Enter My World to step into my full 3D portfolio.",
              primaryAction: { label: "Download Resume PDF", href: PROFILE.resumePath, download: true },
            });
          }}
        />
      </Canvas>

      {/* Compact Welcome Card (never obscures the 3 islands) */}
      <AnimatePresence>
        {!entering && showWelcomeCard && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute top-20 left-4 z-20 max-w-[23rem] md:top-24 md:left-8"
          >
            <div className="glass pointer-events-auto relative rounded-3xl p-5 md:p-6">
              <button
                type="button"
                onClick={() => setShowWelcomeCard(false)}
                aria-label="Hide welcome card"
                className="absolute top-4 right-4 rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold text-ash transition-colors hover:bg-peach/40 hover:text-ink cursor-pointer"
              >
                Hide ✕
              </button>
              <p className="mb-1.5 flex items-center gap-2 font-display text-[10px] font-bold tracking-[0.28em] text-ash uppercase">
                <span className="inline-block h-px w-5 bg-peachDeep" aria-hidden />
                Welcome to Jinix Town
              </p>
              <h1 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl leading-[1.08]">
                A little world. A lot of ideas.
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-ash md:text-sm">
                An interactive universe of AI, engineering and research.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleEnterWorld}
                  className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  ENTER MY WORLD →
                </button>
                <button
                  type="button"
                  onClick={handleEnterPlayTown}
                  className="rounded-full bg-butter px-4 py-2.5 text-xs font-bold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  PLAY TOWN ★
                </button>
                <button
                  type="button"
                  onClick={handleSkipIntro}
                  className="rounded-full border border-ink/15 bg-white/85 px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
                >
                  SKIP INTRO
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!entering && !showWelcomeCard && (
        <div className="pointer-events-none absolute top-20 left-4 z-20 md:top-24 md:left-8">
          <button
            type="button"
            onClick={() => setShowWelcomeCard(true)}
            className="glass pointer-events-auto rounded-full px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
          >
            Show Card
          </button>
        </div>
      )}

      {/* Top-right controls */}
      <div className="pointer-events-none fixed top-20 right-4 z-20 flex flex-wrap items-center justify-end gap-2 md:top-24 md:right-8">
        {collectedStars.length > 0 && (
          <span className="glass pointer-events-auto rounded-full bg-butter/85 px-3 py-1.5 text-[11px] font-bold text-ink">
            ★ {collectedStars.length}/3
          </span>
        )}
        <button
          type="button"
          onClick={handleFocusNature}
          className="glass pointer-events-auto rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
        >
          {focusArea === "nature" ? "← All 3 Islands" : "Nature Island"}
        </button>
        <button
          type="button"
          onClick={() => setWeatherOpen((v) => !v)}
          className="glass pointer-events-auto rounded-full px-3 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
        >
          Atmosphere
        </button>
        <button
          type="button"
          onClick={audio.toggle}
          aria-pressed={audio.enabled}
          className="glass pointer-events-auto rounded-full px-3 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
        >
          {audio.enabled ? "Sound On" : "Sound Off"}
        </button>
      </div>

      {weatherOpen && (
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

      {/* Town attraction panel */}
      <WorldContentPanel
        panel={activePanel}
        onClose={() => setActivePanel(null)}
        onSelectIsland={() => handleEnterWorld()}
      />
    </div>
  );
}

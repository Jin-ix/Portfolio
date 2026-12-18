"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Bridge, Clay, InteractiveObject, IslandBase, PALETTE, Tree } from "./palette";
import {
  Birdhouse,
  DistantMountains,
  FlockBirds,
  LivingCloud,
  ParkBench,
  Sailboat,
  StreetLamp,
  WaterSurface,
  WaterfallFeature,
} from "./LivingEnvironment";
import {
  CityNPCs,
  FloatingBalloons,
  MiniatureTrain,
  TownTraffic,
} from "./LivingCitySystems";
import { AtmosphereRig, type TimeOfDay, type WeatherType } from "./WeatherAtmosphere";
import type { WorldPanelData } from "./types";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { PAPERS } from "@/data/research";

function TownFountain({
  position,
  reducedMotion = false,
  onClick,
}: {
  position: [number, number, number];
  reducedMotion?: boolean;
  onClick: () => void;
}) {
  const jetRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((s) => {
    if (reducedMotion) return;
    const t = s.clock.elapsedTime;
    if (jetRef.current) jetRef.current.scale.y = 1 + Math.sin(t * 4) * 0.14;
    if (ringRef.current) {
      const p = 1 + Math.sin(t * 3.2) * 0.12;
      ringRef.current.scale.set(p, 1, p);
    }
  });

  return (
    <InteractiveObject
      label="Town Fountain · Central Plaza"
      position={position}
      tooltipOffset={[0, 1.35, 0]}
      onClick={onClick}
    >
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.92, 1.0, 0.28, 22]} />
        <Clay color={PALETTE.stone} />
      </mesh>
      <mesh position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.78, 22]} />
        <Clay color={PALETTE.turquoise} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.22, 0.56, 14]} />
        <Clay color={PALETTE.white} />
      </mesh>
      <mesh position={[0, 0.68, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.18, 0.14, 16]} />
        <Clay color={PALETTE.stone} />
      </mesh>
      <mesh ref={jetRef} position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.05, 0.1, 0.38, 12]} />
        <Clay color="#A7ECE9" emissive="#7CD8D3" emissiveIntensity={0.25} roughness={0.2} />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.32, 0.46, 20]} />
        <Clay color={PALETTE.white} roughness={0.8} />
      </mesh>
    </InteractiveObject>
  );
}

function MainGateway({
  position,
  entering,
  reducedMotion,
  onEnter,
}: {
  position: [number, number, number];
  entering: boolean;
  reducedMotion?: boolean;
  onEnter: () => void;
}) {
  const portalRef = useRef<THREE.Mesh>(null);
  const archRingRef = useRef<THREE.Mesh>(null);

  useFrame((s, delta) => {
    if (!portalRef.current || !archRingRef.current || reducedMotion) return;
    const t = s.clock.elapsedTime;
    const mat = portalRef.current.material as THREE.MeshStandardMaterial;
    const targetIntensity = entering ? 1.4 : 0.55 + Math.sin(t * 2.2) * 0.12;
    mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetIntensity, Math.min(1, delta * 5));
    const targetScale = entering ? 1.18 : 1;
    archRingRef.current.scale.setScalar(
      THREE.MathUtils.lerp(archRingRef.current.scale.x, targetScale, Math.min(1, delta * 4)),
    );
  });

  return (
    <InteractiveObject
      label="Enter My World →"
      position={position}
      tooltipOffset={[0, 2.75, 0]}
      scaleOnHover={1.03}
      liftOnHover={0.02}
      onClick={onEnter}
    >
      <RoundedBox args={[3.1, 0.18, 1.3]} radius={0.06} position={[0, 0.09, 0]} castShadow receiveShadow>
        <Clay color={PALETTE.stone} />
      </RoundedBox>
      {[-1.08, 1.08].map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          <RoundedBox args={[0.48, 1.75, 0.56]} radius={0.08} position={[0, 0.96, 0]} castShadow receiveShadow>
            <Clay color={PALETTE.cream} />
          </RoundedBox>
          <RoundedBox args={[0.56, 0.18, 0.64]} radius={0.05} position={[0, 1.88, 0]} castShadow>
            <Clay color={PALETTE.coral} />
          </RoundedBox>
          <mesh position={[0, 2.12, 0]} castShadow>
            <sphereGeometry args={[0.14, 14, 14]} />
            <Clay color={PALETTE.butter} emissive={PALETTE.butterDeep} emissiveIntensity={0.75} />
          </mesh>
        </group>
      ))}
      <mesh ref={archRingRef} position={[0, 1.75, 0]} castShadow>
        <torusGeometry args={[1.08, 0.24, 16, 32, Math.PI]} />
        <Clay color={PALETTE.cream} />
      </mesh>
      <RoundedBox args={[0.92, 0.24, 0.34]} radius={0.06} position={[0, 2.76, 0]} castShadow>
        <Clay color={PALETTE.coral} />
      </RoundedBox>
      <mesh ref={portalRef} position={[0, 1.28, 0]}>
        <circleGeometry args={[0.92, 28]} />
        <meshStandardMaterial
          color="#7CE0EC"
          emissive="#53B9E8"
          emissiveIntensity={0.55}
          roughness={0.2}
          transparent
          opacity={0.84}
          side={THREE.DoubleSide}
        />
      </mesh>
    </InteractiveObject>
  );
}

/**
 * Animated Ferris Wheel for Adventure Island
 */
function FerrisWheel({
  position,
  reducedMotion = false,
}: {
  position: [number, number, number];
  reducedMotion?: boolean;
}) {
  const wheelRef = useRef<THREE.Group>(null);
  const cabinColors = [PALETTE.coral, PALETTE.butter, PALETTE.lavender, PALETTE.blushPink, PALETTE.sky, PALETTE.sage];

  useFrame((_, delta) => {
    if (reducedMotion || !wheelRef.current) return;
    wheelRef.current.rotation.z += delta * 0.38;
  });

  return (
    <group position={position}>
      {/* Support A-frame */}
      <RoundedBox args={[0.12, 1.9, 0.14]} radius={0.03} position={[-0.45, 0.9, 0.35]} rotation={[0.18, 0, -0.22]} castShadow>
        <Clay color={PALETTE.cream} />
      </RoundedBox>
      <RoundedBox args={[0.12, 1.9, 0.14]} radius={0.03} position={[0.45, 0.9, 0.35]} rotation={[0.18, 0, 0.22]} castShadow>
        <Clay color={PALETTE.cream} />
      </RoundedBox>
      <RoundedBox args={[0.12, 1.9, 0.14]} radius={0.03} position={[-0.45, 0.9, -0.35]} rotation={[-0.18, 0, -0.22]} castShadow>
        <Clay color={PALETTE.cream} />
      </RoundedBox>
      <RoundedBox args={[0.12, 1.9, 0.14]} radius={0.03} position={[0.45, 0.9, -0.35]} rotation={[-0.18, 0, 0.22]} castShadow>
        <Clay color={PALETTE.cream} />
      </RoundedBox>

      {/* Rotating Wheel */}
      <group ref={wheelRef} position={[0, 1.7, 0]}>
        <mesh castShadow>
          <torusGeometry args={[1.1, 0.06, 10, 32]} />
          <Clay color={PALETTE.butter} />
        </mesh>
        {cabinColors.map((col, idx) => {
          const angle = (idx / cabinColors.length) * Math.PI * 2;
          const x = Math.cos(angle) * 1.1;
          const y = Math.sin(angle) * 1.1;
          return (
            <group key={idx} position={[x, y, 0]}>
              <RoundedBox args={[0.3, 0.32, 0.3]} radius={0.06} castShadow>
                <Clay color={col} />
              </RoundedBox>
            </group>
          );
        })}
      </group>
    </group>
  );
}

/**
 * Animated Carousel for Adventure Island
 */
function Carousel({
  position,
  reducedMotion = false,
}: {
  position: [number, number, number];
  reducedMotion?: boolean;
}) {
  const spinRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (reducedMotion || !spinRef.current) return;
    spinRef.current.rotation.y += delta * 0.7;
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.92, 0.98, 0.16, 20]} />
        <Clay color={PALETTE.cream} />
      </mesh>
      <group ref={spinRef}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 1.0, 12]} />
          <Clay color={PALETTE.butterDeep} />
        </mesh>
        <mesh position={[0, 1.2, 0]} castShadow>
          <coneGeometry args={[1.0, 0.52, 16]} />
          <Clay color={PALETTE.blushPink} />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return (
            <group key={i} position={[Math.cos(a) * 0.6, 0.48, Math.sin(a) * 0.6]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.025, 0.025, 0.68, 8]} />
                <Clay color={PALETTE.butter} />
              </mesh>
              <RoundedBox args={[0.2, 0.18, 0.28]} radius={0.05} position={[0, -0.1, 0]} castShadow>
                <Clay color={[PALETTE.sky, PALETTE.coral, PALETTE.lavender, PALETTE.butter][i]} />
              </RoundedBox>
            </group>
          );
        })}
      </group>
    </group>
  );
}

/**
 * Animated Miniature Cable Car gliding between Central Town Square & Adventure Island
 */
function CableCar({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const carRef = useRef<THREE.Group>(null);
  const start = new THREE.Vector3(3.8, 2.35, -2.55);
  const end = new THREE.Vector3(8.2, 2.75, -2.55);

  useFrame((s) => {
    if (reducedMotion || !carRef.current) return;
    const t = (Math.sin(s.clock.elapsedTime * 0.45) + 1) * 0.5;
    carRef.current.position.lerpVectors(start, end, t);
  });

  return (
    <group>
      {/* Cable towers */}
      <RoundedBox args={[0.14, 2.2, 0.14]} radius={0.03} position={[3.8, 1.35, -2.55]} castShadow>
        <Clay color={PALETTE.ink} />
      </RoundedBox>
      <RoundedBox args={[0.14, 2.2, 0.14]} radius={0.03} position={[8.2, 1.75, -2.55]} castShadow>
        <Clay color={PALETTE.ink} />
      </RoundedBox>
      {/* Cable wire */}
      <mesh position={[6.0, 2.55, -2.55]} rotation={[0, 0, Math.PI / 2 - 0.09]}>
        <cylinderGeometry args={[0.02, 0.02, 4.5, 6]} />
        <Clay color={PALETTE.ink} />
      </mesh>
      {/* Moving Cabin */}
      <group ref={carRef} position={[6.0, 2.55, -2.55]}>
        <RoundedBox args={[0.48, 0.42, 0.42]} radius={0.08} position={[0, -0.35, 0]} castShadow>
          <Clay color={PALETTE.coral} />
        </RoundedBox>
        <RoundedBox args={[0.34, 0.16, 0.44]} radius={0.02} position={[0, -0.32, 0]}>
          <Clay color={PALETTE.sky} emissive={PALETTE.sky} emissiveIntensity={0.35} />
        </RoundedBox>
      </group>
    </group>
  );
}

/**
 * Butterfly for Nature Island
 */
function TownButterfly({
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
      center[0] + Math.sin(t * 1.4) * 0.65,
      center[1] + Math.sin(t * 3.0) * 0.15,
      center[2] + Math.cos(t * 1.2) * 0.65,
    );
    ref.current.rotation.y = t * 1.2;
  });

  return (
    <group ref={ref} position={center}>
      <mesh position={[-0.045, 0, 0]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.09, 0.015, 0.06]} />
        <Clay color={color} />
      </mesh>
      <mesh position={[0.045, 0, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.09, 0.015, 0.06]} />
        <Clay color={color} />
      </mesh>
    </group>
  );
}

export function JinixTownContent({
  entering,
  reducedMotion,
  isMobile,
  timeOfDay = "day",
  weather = "sunny",
  collectedStars,
  onCollectStar,
  onEnterWorld,
  onEnterPlayTown,
  onFocusNature,
  onSkipToPortfolio,
  onOpenPanel,
}: {
  entering: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  timeOfDay?: TimeOfDay;
  weather?: WeatherType;
  collectedStars: string[];
  onCollectStar: (id: string) => void;
  onEnterWorld: () => void;
  onEnterPlayTown: () => void;
  onFocusNature: () => void;
  onSkipToPortfolio: (route?: string) => void;
  onOpenPanel: (panel: WorldPanelData) => void;
}) {
  const isNight = timeOfDay === "night";
  const starSpots: Array<{ id: string; label: string; pos: [number, number, number] }> = [
    { id: "town-star-1", label: "Plaza Star", pos: [1.8, 0.72, 1.9] },
    { id: "town-star-2", label: "Adventure Star", pos: [11.9, 1.15, 0.6] },
    { id: "town-star-3", label: "Waterfall Star", pos: [-11.5, 0.65, 2.5] },
  ];

  return (
    <>
      <AtmosphereRig
        timeOfDay={timeOfDay}
        weather={weather}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <DistantMountains />

      {/* Layered Clouds, Balloons & Birds */}
      <LivingCloud position={[-14, 8.2, -13]} scale={1.3} reducedMotion={reducedMotion} />
      <LivingCloud position={[12, 8.8, -14]} scale={1.5} reducedMotion={reducedMotion} />
      <LivingCloud position={[0, 10.0, -17]} scale={1.15} reducedMotion={reducedMotion} />
      <LivingCloud position={[-17, 6.5, 3]} scale={1.0} reducedMotion={reducedMotion} />
      <LivingCloud position={[17, 7.2, 2]} scale={1.15} reducedMotion={reducedMotion} />
      {weather === "cloudy" && (
        <>
          <LivingCloud position={[-5, 8.0, -4]} scale={1.4} reducedMotion={reducedMotion} />
          <LivingCloud position={[5, 8.5, 3]} scale={1.35} reducedMotion={reducedMotion} />
        </>
      )}
      {!isMobile && <FlockBirds reducedMotion={reducedMotion} />}
      <FloatingBalloons reducedMotion={reducedMotion} />

      <WaterSurface reducedMotion={reducedMotion} isNight={isNight} />
      <Sailboat center={[0, -1.68, 0]} radius={18} speed={0.09} reducedMotion={reducedMotion} />

      {/* Living City: NPCs, Town Cars & Miniature Train */}
      {!isMobile && <CityNPCs reducedMotion={reducedMotion} />}
      <TownTraffic reducedMotion={reducedMotion} />
      <MiniatureTrain center={[0, 0.26, 0.35]} rx={4.25} rz={3.75} reducedMotion={reducedMotion} />

      {/* ================================================================= */}
      {/* ISLAND A — CENTRAL TOWN SQUARE ([0, 0.25, 0])                     */}
      {/* ================================================================= */}
      <IslandBase size={[10.4, 9.6]} color={PALETTE.grass} />

      {/* Curved Stone Plaza & Pathways */}
      <mesh position={[0, 0.255, 0.35]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.95, 32]} />
        <Clay color={PALETTE.stone} />
      </mesh>
      <RoundedBox args={[1.3, 0.04, 4.1]} radius={0.02} position={[0, 0.26, -1.75]} receiveShadow>
        <Clay color={PALETTE.stone} />
      </RoundedBox>
      <RoundedBox args={[9.4, 0.04, 0.85]} radius={0.02} position={[0, 0.26, 0.35]} receiveShadow>
        <Clay color={PALETTE.stone} />
      </RoundedBox>

      {/* Fountain & Main Gateway */}
      <TownFountain
        position={[0, 0.25, 0.35]}
        reducedMotion={reducedMotion}
        onClick={() =>
          onOpenPanel({
            id: "town-fountain",
            islandId: "overview",
            badge: "ISLAND A · CENTRAL SQUARE",
            title: "Welcome to Jinix Town",
            subtitle: "A little world. A lot of ideas.",
            summary:
              "Explore Central Town Square, Adventure Island (with Ferris wheel, carousel & Play Town), and Nature Island — or walk through the archway into Jinix's full 3D portfolio.",
            primaryAction: { label: "Enter My World", href: "#enter" },
          })
        }
      />

      <MainGateway
        position={[0, 0.25, -3.75]}
        entering={entering}
        reducedMotion={reducedMotion}
        onEnter={onEnterWorld}
      />

      {/* Town Library (Lavender Dome) */}
      <InteractiveObject
        label="Town Library · Research"
        position={[-3.3, 0.25, -1.9]}
        tooltipOffset={[0, 1.85, 0]}
        onClick={() =>
          onOpenPanel({
            id: "town-library",
            islandId: "research",
            badge: "TOWN LIBRARY · RESEARCH",
            title: "Research & Publications",
            subtitle: `${PAPERS.length} verified manuscripts (2025–2026)`,
            summary:
              "Explore Jinix's work across explainable AI, sports injury-risk modelling, Parkinson's voice biomarkers and clinical heart failure evaluation.",
            bullets: PAPERS.map((p) => `${p.venueShort} (${p.status}) — ${p.title}`),
            primaryAction: { label: "Open Research Archive", href: "/research" },
          })
        }
      >
        <RoundedBox args={[1.65, 0.95, 1.3]} radius={0.06} position={[0, 0.48, 0]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
        <mesh position={[0, 1.05, 0]} castShadow>
          <sphereGeometry args={[0.62, 18, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <Clay color={PALETTE.lavender} />
        </mesh>
        {[-0.45, 0, 0.45].map((x, i) => (
          <mesh key={i} position={[x, 0.48, 0.66]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.88, 10]} />
            <Clay color={PALETTE.white} />
          </mesh>
        ))}
      </InteractiveObject>

      {/* Creative Studio / Gallery (Coral Roof) */}
      <InteractiveObject
        label="Creative Studio · Projects"
        position={[3.3, 0.25, -1.9]}
        tooltipOffset={[0, 1.65, 0]}
        onClick={() =>
          onOpenPanel({
            id: "town-gallery",
            islandId: "prehab",
            badge: "CREATIVE STUDIO · PROJECTS",
            title: "Featured Engineering Worlds",
            subtitle: "Prehab · Matrimony · MyMoney · Parkinson's AI",
            summary:
              "Inside the main portfolio, each project lives on its own interactive 3D island alongside complete technical case studies.",
            bullets: PROJECTS.map((p) => `${p.title} — ${p.category}`),
            primaryAction: { label: "View All Projects", href: "/projects" },
          })
        }
      >
        <RoundedBox args={[1.65, 0.92, 1.25]} radius={0.06} position={[0, 0.46, 0]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <RoundedBox args={[1.78, 0.24, 1.36]} radius={0.06} position={[0, 1.0, 0]} castShadow>
          <Clay color={PALETTE.coral} />
        </RoundedBox>
        <RoundedBox args={[0.92, 0.44, 0.05]} radius={0.02} position={[0, 0.54, 0.63]}>
          <Clay color={PALETTE.sky} emissive={PALETTE.sky} emissiveIntensity={isNight ? 0.9 : 0.35} />
        </RoundedBox>
      </InteractiveObject>

      {/* Cozy Café (Butter Yellow & Pink Awning) */}
      <group position={[-3.3, 0.25, 2.35]}>
        <RoundedBox args={[1.5, 0.88, 1.15]} radius={0.06} position={[0, 0.44, 0]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
        <RoundedBox args={[1.64, 0.22, 1.26]} radius={0.05} position={[0, 0.95, 0]} castShadow>
          <Clay color={PALETTE.butter} />
        </RoundedBox>
        <RoundedBox args={[1.2, 0.08, 0.44]} radius={0.03} position={[0, 0.68, 0.7]} rotation={[0.25, 0, 0]} castShadow>
          <Clay color={PALETTE.blushPink} />
        </RoundedBox>
        <mesh position={[0.2, 0.22, 1.02]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.05, 14]} />
          <Clay color={PALETTE.white} />
        </mesh>
      </group>

      {/* Colourful House (Deep Teal Roof) */}
      <group position={[3.3, 0.25, 2.35]}>
        <RoundedBox args={[1.35, 0.85, 1.15]} radius={0.06} position={[0, 0.42, 0]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <mesh position={[0, 1.08, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.05, 0.56, 4]} />
          <Clay color={PALETTE.deepTeal} />
        </mesh>
        <RoundedBox args={[0.35, 0.32, 0.05]} radius={0.02} position={[0, 0.52, 0.58]}>
          <Clay color={PALETTE.butter} emissive={PALETTE.butter} emissiveIntensity={isNight ? 0.9 : 0.25} />
        </RoundedBox>
      </group>

      {/* Noticeboard -> About Me */}
      <InteractiveObject
        label="Noticeboard · About Jinix"
        position={[-1.75, 0.25, 2.25]}
        tooltipOffset={[0, 1.15, 0]}
        onClick={() =>
          onOpenPanel({
            id: "town-about",
            islandId: "origin",
            badge: "NOTICEBOARD · ABOUT ME",
            title: PROFILE.name,
            subtitle: "AI/ML Engineer · Research-Oriented Developer",
            summary: PROFILE.summary,
            bullets: [
              "Integrated M.Sc. Computer Science (Data Science), 2021–2026",
              "AI/ML Engineer Intern at Meganous Innovations Pvt. Ltd.",
              "Focus: Explainable AI, Sports Science, Healthcare ML & RAG",
            ],
            primaryAction: { label: "Open Full About Page", href: "/about" },
          })
        }
      >
        <RoundedBox args={[0.08, 0.85, 0.08]} radius={0.02} position={[-0.36, 0.42, 0]} castShadow>
          <Clay color={PALETTE.woodDark} />
        </RoundedBox>
        <RoundedBox args={[0.08, 0.85, 0.08]} radius={0.02} position={[0.36, 0.42, 0]} castShadow>
          <Clay color={PALETTE.woodDark} />
        </RoundedBox>
        <RoundedBox args={[0.88, 0.56, 0.09]} radius={0.03} position={[0, 0.68, 0]} castShadow>
          <Clay color={PALETTE.wood} />
        </RoundedBox>
        <RoundedBox args={[0.74, 0.42, 0.11]} radius={0.02} position={[0, 0.68, 0]}>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
      </InteractiveObject>

      {/* Mailbox -> Contact */}
      <InteractiveObject
        label="Town Mailbox · Contact"
        position={[1.8, 0.25, 2.35]}
        tooltipOffset={[0, 1.05, 0]}
        onClick={() =>
          onOpenPanel({
            id: "town-contact",
            islandId: "contact",
            badge: "MAILBOX · CONNECT",
            title: "Contact Jinix",
            subtitle: PROFILE.email,
            summary: "Open to AI/ML engineering roles, research collaborations, and applied-AI projects.",
            bullets: [
              `Email: ${PROFILE.email}`,
              `LinkedIn: ${PROFILE.socials[0].href}`,
              `GitHub: ${PROFILE.socials[1].href}`,
            ],
            primaryAction: { label: "Open Contact Page", href: "/contact" },
          })
        }
      >
        <mesh position={[0, 0.26, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.52, 10]} />
          <Clay color={PALETTE.woodDark} />
        </mesh>
        <RoundedBox args={[0.42, 0.28, 0.3]} radius={0.08} position={[0, 0.56, 0]} castShadow>
          <Clay color={PALETTE.sky} />
        </RoundedBox>
        <RoundedBox args={[0.05, 0.18, 0.05]} radius={0.01} position={[0.24, 0.62, 0]} castShadow>
          <Clay color={PALETTE.coral} />
        </RoundedBox>
      </InteractiveObject>

      {/* Signpost -> Skip to Portfolio */}
      <InteractiveObject
        label="Signpost · Main Portfolio"
        position={[1.45, 0.25, -1.65]}
        tooltipOffset={[0, 1.0, 0]}
        onClick={() => onSkipToPortfolio()}
      >
        <mesh position={[0, 0.38, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.05, 0.76, 8]} />
          <Clay color={PALETTE.woodDark} />
        </mesh>
        <RoundedBox args={[0.66, 0.16, 0.06]} radius={0.02} position={[0.1, 0.66, 0]} castShadow>
          <Clay color={PALETTE.butter} />
        </RoundedBox>
        <RoundedBox args={[0.58, 0.16, 0.06]} radius={0.02} position={[-0.06, 0.46, 0]} castShadow>
          <Clay color={PALETTE.coral} />
        </RoundedBox>
      </InteractiveObject>

      <StreetLamp position={[-1.95, 0.25, -0.55]} />
      <StreetLamp position={[1.95, 0.25, -0.55]} />
      <ParkBench position={[-1.6, 0.25, 0.35]} rotationY={Math.PI / 2} />
      <ParkBench position={[1.6, 0.25, 0.35]} rotationY={-Math.PI / 2} />
      <Tree position={[-4.3, 0.24, 0.1]} scale={0.95} foliageColor={PALETTE.sage} />
      <Tree position={[4.3, 0.24, 0.1]} scale={0.95} foliageColor={PALETTE.mint} />

      {/* ================================================================= */}
      {/* BRIDGE A <-> B & ANIMATED CABLE CAR                               */}
      {/* ================================================================= */}
      <Bridge from={[4.8, 0.25, -0.9]} to={[7.4, 0.65, -0.9]} planks={5} />
      <CableCar reducedMotion={reducedMotion} />

      {/* ================================================================= */}
      {/* ISLAND B — ADVENTURE ISLAND ([10.2, 0.65, -1.2])                  */}
      {/* ================================================================= */}
      <group position={[10.2, 0.65, -1.2]}>
        <InteractiveObject
          label="Adventure Island · Ferris Wheel, Carousel & Play Town ★"
          position={[0, 0, 0]}
          tooltipOffset={[0, 3.2, 0]}
          scaleOnHover={1.02}
          liftOnHover={0.03}
          onClick={onEnterPlayTown}
        >
          <IslandBase size={[6.8, 6.2]} color="#95DFC9" />
          {/* Plaza */}
          <RoundedBox args={[5.2, 0.05, 4.4]} radius={0.12} position={[0, 0.25, 0]} receiveShadow>
            <Clay color={PALETTE.stone} />
          </RoundedBox>

          {/* Animated Ferris Wheel & Carousel */}
          <FerrisWheel position={[-1.35, 0.26, -1.15]} reducedMotion={reducedMotion} />
          <Carousel position={[1.45, 0.26, -1.05]} reducedMotion={reducedMotion} />

          {/* Arcade / Game Booth */}
          <group position={[-1.3, 0.26, 1.35]}>
            <RoundedBox args={[1.3, 0.78, 0.95]} radius={0.06} position={[0, 0.39, 0]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[1.4, 0.22, 1.05]} radius={0.05} position={[0, 0.84, 0]} castShadow>
              <Clay color={PALETTE.sky} />
            </RoundedBox>
            <RoundedBox args={[0.76, 0.38, 0.05]} radius={0.02} position={[0, 0.44, 0.49]}>
              <Clay color={PALETTE.butter} emissive={PALETTE.butter} emissiveIntensity={0.45} />
            </RoundedBox>
          </group>

          {/* Play Town Entrance Archway */}
          <group position={[1.3, 0.26, 1.35]}>
            <RoundedBox args={[0.16, 0.82, 0.16]} radius={0.03} position={[-0.45, 0.41, 0]} castShadow>
              <Clay color={PALETTE.cream} />
            </RoundedBox>
            <RoundedBox args={[0.16, 0.82, 0.16]} radius={0.03} position={[0.45, 0.41, 0]} castShadow>
              <Clay color={PALETTE.cream} />
            </RoundedBox>
            <RoundedBox args={[1.22, 0.26, 0.22]} radius={0.06} position={[0, 0.88, 0]} castShadow>
              <Clay color={PALETTE.coral} />
            </RoundedBox>
          </group>

          {/* Decorative Flagpoles */}
          {[-2.6, 2.6].map((x, i) => (
            <group key={i} position={[x, 0.26, -2.2]}>
              <mesh position={[0, 0.55, 0]} castShadow>
                <cylinderGeometry args={[0.03, 0.035, 1.1, 8]} />
                <Clay color={PALETTE.ink} />
              </mesh>
              <RoundedBox args={[0.38, 0.22, 0.04]} radius={0.01} position={[0.19, 0.96, 0]} castShadow>
                <Clay color={i === 0 ? PALETTE.blushPink : PALETTE.butter} />
              </RoundedBox>
            </group>
          ))}
        </InteractiveObject>
      </group>

      {/* ================================================================= */}
      {/* BRIDGE A <-> C                                                    */}
      {/* ================================================================= */}
      <Bridge from={[-4.8, 0.25, 0.8]} to={[-7.2, 0.05, 0.8]} planks={5} />

      {/* ================================================================= */}
      {/* ISLAND C — NATURE ISLAND ([-10.2, 0.05, 1.0])                     */}
      {/* ================================================================= */}
      <group position={[-10.2, 0.05, 1.0]}>
        <InteractiveObject
          label="Nature Island · Waterfall, Pond & Butterflies"
          position={[0, 0, 0]}
          tooltipOffset={[0, 2.3, 0]}
          scaleOnHover={1.02}
          liftOnHover={0.03}
          onClick={onFocusNature}
        >
          <IslandBase size={[6.8, 6.2]} color={PALETTE.sage} />

          {/* Winding River & Pond */}
          <mesh position={[-0.3, 0.26, 0.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[1.45, 24]} />
            <Clay color={PALETTE.turquoise} roughness={0.2} />
          </mesh>
          <RoundedBox args={[2.4, 0.04, 0.95]} radius={0.03} position={[1.4, 0.25, 0.5]} rotation={[0, -0.3, 0]}>
            <Clay color={PALETTE.turquoise} roughness={0.2} />
          </RoundedBox>
          {/* Wooden Footbridge over stream */}
          <RoundedBox args={[0.75, 0.14, 1.25]} radius={0.04} position={[1.35, 0.34, 0.5]} rotation={[0, -0.3, 0]} castShadow>
            <Clay color={PALETTE.wood} />
          </RoundedBox>

          {/* Waterfall cliff on Nature Island edge */}
          <WaterfallFeature position={[-1.9, 0.15, 2.1]} reducedMotion={reducedMotion} />

          {/* Rolling Hill & Trees */}
          <mesh position={[-1.6, 0.22, -1.6]} castShadow>
            <sphereGeometry args={[1.25, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <Clay color={PALETTE.sageDeep} />
          </mesh>
          <Tree position={[-2.1, 0.24, -0.2]} scale={1.05} foliageColor={PALETTE.sageDeep} />
          <Tree position={[1.9, 0.24, -1.6]} scale={0.95} foliageColor={PALETTE.sage} />
          <Tree position={[1.8, 0.24, 1.9]} scale={0.85} foliageColor={PALETTE.blushPink} />

          {/* Relaxing Bench & Birdhouse */}
          <ParkBench position={[0.4, 0.25, -1.55]} rotationY={0.2} />
          <Birdhouse position={[1.1, 0.25, -1.55]} />

          {/* Butterflies */}
          <TownButterfly center={[-0.3, 0.72, 0.2]} phase={0} color={PALETTE.butter} reducedMotion={reducedMotion} />
          <TownButterfly center={[0.5, 0.8, 0.8]} phase={2.2} color={PALETTE.blushPink} reducedMotion={reducedMotion} />

          {/* Colourful Flower Field */}
          {[
            [0.8, 0.26, 1.7, PALETTE.coral],
            [1.1, 0.26, 1.9, PALETTE.butter],
            [-1.3, 0.26, 1.4, PALETTE.blushPink],
            [-0.9, 0.26, -1.4, PALETTE.lavender],
            [0.1, 0.26, 1.8, PALETTE.butter],
          ].map(([x, y, z, col], i) => (
            <mesh key={i} position={[x as number, (y as number) + 0.08, z as number]} castShadow>
              <dodecahedronGeometry args={[0.11, 0]} />
              <Clay color={col as string} />
            </mesh>
          ))}
        </InteractiveObject>
      </group>

      {/* Collectible Hidden Stars across the 5 Islands */}
      {starSpots.map((s) =>
        collectedStars.includes(s.id) ? null : (
          <InteractiveObject
            key={s.id}
            label={`Collect ${s.label} ★`}
            position={s.pos}
            tooltipOffset={[0, 0.65, 0]}
            onClick={() => onCollectStar(s.id)}
          >
            <mesh castShadow>
              <octahedronGeometry args={[0.2, 0]} />
              <Clay color={PALETTE.butter} emissive={PALETTE.butterDeep} emissiveIntensity={0.5} />
            </mesh>
          </InteractiveObject>
        ),
      )}

      {/* ================================================================= */}
      {/* BRIDGES TO ISLAND D (TRANSPORT HUB) & ISLAND E (SECRET DISCOVERY) */}
      {/* ================================================================= */}
      <Bridge from={[3.4, 0.25, 4.2]} to={[5.6, 0.4, 5.6]} planks={4} />
      <Bridge from={[9.8, 0.65, 1.8]} to={[8.6, 0.4, 4.8]} planks={4} />
      <Bridge from={[-3.2, 0.25, -4.4]} to={[-5.4, 0.55, -6.1]} planks={4} />

      {/* ================================================================= */}
      {/* ISLAND D — PLAY TOWN TRANSPORT HUB ([8.0, 0.4, 7.2])              */}
      {/* ================================================================= */}
      <group position={[8.0, 0.4, 7.2]}>
        <InteractiveObject
          label="Play Town Transport Hub · Board Buggy ★"
          position={[0, 0, 0]}
          tooltipOffset={[0, 2.2, 0]}
          scaleOnHover={1.02}
          liftOnHover={0.03}
          onClick={onEnterPlayTown}
        >
          <IslandBase size={[5.8, 5.2]} color="#F5DC93" />
          {/* Boarding Plaza */}
          <RoundedBox args={[4.4, 0.05, 3.8]} radius={0.12} position={[0, 0.25, 0]} receiveShadow>
            <Clay color={PALETTE.stone} />
          </RoundedBox>
          {/* Vehicle Station Canopy */}
          <RoundedBox args={[2.1, 0.14, 1.4]} radius={0.05} position={[-0.9, 1.12, -0.9]} castShadow>
            <Clay color={PALETTE.coral} />
          </RoundedBox>
          <RoundedBox args={[0.12, 0.88, 0.12]} radius={0.02} position={[-1.8, 0.68, -1.45]} castShadow>
            <Clay color={PALETTE.cream} />
          </RoundedBox>
          <RoundedBox args={[0.12, 0.88, 0.12]} radius={0.02} position={[0.0, 0.68, -1.45]} castShadow>
            <Clay color={PALETTE.cream} />
          </RoundedBox>
          {/* Miniature Parked Adventure Buggy */}
          <group position={[-0.9, 0.32, -0.8]}>
            <RoundedBox args={[0.72, 0.24, 0.48]} radius={0.08} position={[0, 0.16, 0]} castShadow>
              <Clay color={PALETTE.coral} />
            </RoundedBox>
            <RoundedBox args={[0.38, 0.18, 0.42]} radius={0.06} position={[-0.05, 0.32, 0]} castShadow>
              <Clay color={PALETTE.butter} />
            </RoundedBox>
            {[
              [-0.22, 0.09, 0.25],
              [0.22, 0.09, 0.25],
              [-0.22, 0.09, -0.25],
              [0.22, 0.09, -0.25],
            ].map((p, i) => (
              <mesh key={i} position={p as [number, number, number]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.1, 0.1, 0.08, 12]} />
                <Clay color={PALETTE.ink} />
              </mesh>
            ))}
          </group>
          {/* Illustrated Town Map Board */}
          <RoundedBox args={[1.15, 0.78, 0.1]} radius={0.03} position={[1.25, 0.72, -1.0]} castShadow>
            <Clay color={PALETTE.sky} />
          </RoundedBox>
          <RoundedBox args={[0.1, 0.5, 0.1]} radius={0.02} position={[1.25, 0.36, -1.0]} castShadow>
            <Clay color={PALETTE.woodDark} />
          </RoundedBox>
          {/* Route Signposts */}
          <RoundedBox args={[0.85, 0.2, 0.08]} radius={0.03} position={[1.1, 0.72, 1.0]} castShadow>
            <Clay color={PALETTE.lavender} />
          </RoundedBox>
        </InteractiveObject>
      </group>

      {/* ================================================================= */}
      {/* ISLAND E — SECRET DISCOVERY ISLAND ([-7.2, 0.55, -7.8])           */}
      {/* ================================================================= */}
      <group position={[-7.2, 0.55, -7.8]}>
        <InteractiveObject
          label="Secret Discovery Island · Magical Garden & Chest ★"
          position={[0, 0, 0]}
          tooltipOffset={[0, 2.1, 0]}
          scaleOnHover={1.03}
          liftOnHover={0.04}
          onClick={() =>
            onOpenPanel({
              id: "town-secret-island",
              islandId: "overview",
              badge: "SECRET DISCOVERY ISLAND",
              title: "Hidden Magical Garden",
              subtitle: "You found Jinix Town's secret island!",
              summary:
                "Tucked across the north-west bridge lies a quiet lavender garden with a hidden treasure chest and glowing crystals. Look out for even more secret discoveries inside Play Town!",
              primaryAction: { label: "Visit Play Town (6 Games)", href: "/?world=playtown" },
            })
          }
        >
          <IslandBase size={[5.2, 4.8]} color="#D2C2F0" />
          {/* Magical Stone Circle */}
          <mesh position={[0, 0.255, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[1.6, 24]} />
            <Clay color={PALETTE.stone} />
          </mesh>
          {/* Treasure Chest */}
          <RoundedBox args={[0.72, 0.42, 0.52]} radius={0.06} position={[0, 0.46, 0]} castShadow>
            <Clay color={PALETTE.woodDark} />
          </RoundedBox>
          <RoundedBox args={[0.76, 0.16, 0.56]} radius={0.05} position={[0, 0.72, 0]} castShadow>
            <Clay color={PALETTE.butterDeep} />
          </RoundedBox>
          {/* Glowing Crystal */}
          <mesh position={[1.2, 0.62, -0.8]} castShadow>
            <octahedronGeometry args={[0.26, 0]} />
            <Clay color={PALETTE.blushPink} emissive={PALETTE.blushPink} emissiveIntensity={0.6} />
          </mesh>
          <Tree position={[-1.5, 0.24, -1.2]} scale={0.95} foliageColor={PALETTE.blushPink} />
          <Tree position={[1.4, 0.24, 1.1]} scale={0.9} foliageColor={PALETTE.lavender} />
        </InteractiveObject>
      </group>

      <ContactShadows position={[0, -1.72, 0]} opacity={0.26} scale={42} blur={2.4} far={8} color="#7F7A72" />
    </>
  );
}

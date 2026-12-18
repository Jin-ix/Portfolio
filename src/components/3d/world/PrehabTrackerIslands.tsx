"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay, InteractiveObject, IslandBase, PALETTE } from "./palette";
import type { IslandId, WorldPanelData } from "./types";

/**
 * 1. PREHAB — Sports AI & Athlete Digital Twin Stadium Diorama
 */
export function PrehabIsland({
  position,
  onSelectPanel,
  onFocusIsland,
  reducedMotion = false,
}: {
  position: [number, number, number];
  onSelectPanel: (panel: WorldPanelData) => void;
  onFocusIsland: (id: IslandId) => void;
  reducedMotion?: boolean;
}) {
  const ballRef = useRef<THREE.Mesh>(null);
  const playerRef = useRef<THREE.Group>(null);

  useFrame((s) => {
    if (reducedMotion) return;
    const t = s.clock.elapsedTime;
    if (ballRef.current) {
      ballRef.current.position.y = 0.36 + Math.abs(Math.sin(t * 2.5)) * 0.14;
      ballRef.current.position.x = 0.1 + Math.sin(t * 1.1) * 0.35;
    }
    if (playerRef.current) {
      playerRef.current.position.z = Math.sin(t * 1.2) * 0.22;
    }
  });

  return (
    <group position={position}>
      <IslandBase size={[4.8, 4.4]} color="#D6E8D1" onClick={() => onFocusIsland("prehab")} />

      {/* Stadium seating tiers */}
      <group position={[0, 0.24, -1.55]}>
        <RoundedBox args={[3.4, 0.32, 0.55]} radius={0.05} position={[0, 0.16, 0]} castShadow>
          <Clay color="#E6E1D6" />
        </RoundedBox>
        <RoundedBox args={[3.4, 0.32, 0.38]} radius={0.05} position={[0, 0.44, -0.14]} castShadow>
          <Clay color={PALETTE.peach} />
        </RoundedBox>
      </group>

      {/* Football Pitch -> Project Overview */}
      <InteractiveObject
        label="PREHAB · Football Pitch"
        position={[0, 0.26, 0.2]}
        tooltipOffset={[0, 0.75, 0]}
        scaleOnHover={1.02}
        liftOnHover={0.02}
        onClick={() =>
          onSelectPanel({
            id: "prehab-overview",
            islandId: "prehab",
            badge: "PROJECT 01 · SPORTS AI",
            title: "PREHAB — Athlete Digital Twin",
            subtitle: "Explainable Football Injury-Risk Prediction",
            summary:
              "A research-oriented framework that models an athlete's evolving state from workload, recovery and movement data, producing injury-risk estimates that coaches and clinicians can interpret.",
            bullets: [
              "Training-load analysis & Acute:Chronic Workload Ratio (ACWR)",
              "Fatigue, recovery and return-to-play decision support",
              "Distinguishes synthetic pipeline validation from real-world clinical validation",
            ],
            tags: ["Sports AI", "Digital Twin", "Explainable AI", "Return-to-Play"],
            note: "Experiments include synthetic-data runs used for pipeline validation. No unverified accuracy percentages are published.",
            primaryAction: { label: "Open full Prehab Case Study", href: "/projects/prehab" },
          })
        }
      >
        <RoundedBox args={[2.8, 0.08, 1.9]} radius={0.03} receiveShadow>
          <Clay color="#8EC286" />
        </RoundedBox>
        {/* Pitch lines */}
        <RoundedBox args={[2.6, 0.085, 0.03]} radius={0.005} position={[0, 0.005, 0.85]}>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <RoundedBox args={[2.6, 0.085, 0.03]} radius={0.005} position={[0, 0.005, -0.85]}>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <RoundedBox args={[0.03, 0.085, 1.72]} radius={0.005} position={[0, 0.005, 0]}>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <mesh position={[0, 0.048, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.26, 0.29, 24]} />
          <meshStandardMaterial color={PALETTE.white} />
        </mesh>
        {/* Goalposts */}
        {[-1.32, 1.32].map((x, idx) => (
          <group key={idx} position={[x, 0.22, 0]}>
            <RoundedBox args={[0.04, 0.36, 0.04]} radius={0.01} position={[0, 0, -0.35]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[0.04, 0.36, 0.04]} radius={0.01} position={[0, 0, 0.35]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[0.04, 0.04, 0.74]} radius={0.01} position={[0, 0.17, 0]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
          </group>
        ))}
      </InteractiveObject>

      {/* Animated Football */}
      <mesh ref={ballRef} position={[0.1, 0.36, 0.2]} castShadow>
        <sphereGeometry args={[0.11, 14, 14]} />
        <Clay color={PALETTE.white} />
      </mesh>

      {/* Stylized Player -> Injury-Risk Modeling */}
      <InteractiveObject
        label="Player · Injury-Risk Modeling"
        position={[-0.45, 0.32, 0.35]}
        tooltipOffset={[0, 0.85, 0]}
        onClick={() =>
          onSelectPanel({
            id: "prehab-player",
            islandId: "prehab",
            badge: "PREHAB · BIOMECHANICS",
            title: "Player Digital Twin & Injury-Risk",
            subtitle: "Per-athlete workload + pose state modelling",
            summary:
              "Models individual athlete risk trajectories across training sessions rather than static population averages, combining wearable load with pose-derived movement cues.",
            bullets: [
              "YOLOv8 pose estimation extracts joint-angle and movement features",
              "SHAP attribution highlights which workload or recovery factors drove a risk flag",
              "Designed for coaches and physiotherapists to audit every prediction",
            ],
            tags: ["YOLOv8 Pose", "SHAP", "Digital Twin"],
            primaryAction: { label: "View Prehab Case Study", href: "/projects/prehab" },
          })
        }
      >
        <group ref={playerRef}>
          <RoundedBox args={[0.16, 0.28, 0.12]} radius={0.04} position={[0, 0.28, 0]} castShadow>
            <Clay color={PALETTE.skyDeep} />
          </RoundedBox>
          <mesh position={[0, 0.5, 0]} castShadow>
            <sphereGeometry args={[0.1, 12, 12]} />
            <Clay color="#EFCFB8" />
          </mesh>
          <RoundedBox args={[0.06, 0.18, 0.07]} radius={0.02} position={[-0.045, 0.09, 0]} castShadow>
            <Clay color={PALETTE.ink} />
          </RoundedBox>
          <RoundedBox args={[0.06, 0.18, 0.07]} radius={0.02} position={[0.045, 0.09, 0]} castShadow>
            <Clay color={PALETTE.ink} />
          </RoundedBox>
        </group>
      </InteractiveObject>

      {/* Analytics Structure -> Model Architecture */}
      <InteractiveObject
        label="Analytics · Model Architecture"
        position={[1.45, 0.3, -1.15]}
        tooltipOffset={[0, 1.05, 0]}
        onClick={() =>
          onSelectPanel({
            id: "prehab-arch",
            islandId: "prehab",
            badge: "PREHAB · ARCHITECTURE",
            title: "Multi-Modal ML Pipeline",
            subtitle: "Sequence, Graph & Explainability Layers",
            summary:
              "Combines tabular gradient-boosted baselines with Bidirectional GRU temporal windows, Graph Neural Network physiological relationships and a FastAPI + Next.js serving layer.",
            bullets: [
              "Baselines: Random Forest & gradient-boosted classifiers",
              "Temporal & structural: BiGRU sequence models + GNN components",
              "Serving: FastAPI endpoints + Supabase storage + Next.js interface",
            ],
            tags: ["Random Forest", "BiGRU", "GNN", "FastAPI", "Next.js", "Supabase"],
            primaryAction: { label: "View Prehab Case Study", href: "/projects/prehab" },
          })
        }
      >
        <RoundedBox args={[0.68, 0.72, 0.1]} radius={0.04} position={[0, 0.42, 0]} castShadow>
          <Clay color={PALETTE.ink} />
        </RoundedBox>
        <RoundedBox args={[0.58, 0.54, 0.04]} radius={0.02} position={[0, 0.44, 0.05]}>
          <Clay color="#D6ECF8" emissive={PALETTE.sky} emissiveIntensity={0.45} />
        </RoundedBox>
        {/* Mini bar chart inside screen */}
        {[-0.14, 0, 0.14].map((x, i) => (
          <RoundedBox key={i} args={[0.08, 0.14 + i * 0.09, 0.03]} radius={0.01} position={[x, 0.36 + i * 0.04, 0.075]}>
            <Clay color={[PALETTE.peachDeep, PALETTE.sageDeep, PALETTE.skyDeep][i]} />
          </RoundedBox>
        ))}
      </InteractiveObject>

      {/* Training Equipment -> Workload & Recovery */}
      <InteractiveObject
        label="Training · Workload & Recovery"
        position={[-1.55, 0.28, -0.95]}
        tooltipOffset={[0, 0.7, 0]}
        onClick={() =>
          onSelectPanel({
            id: "prehab-training",
            islandId: "prehab",
            badge: "PREHAB · WORKLOAD",
            title: "Training-Load & Recovery",
            subtitle: "Acute:Chronic Workload Ratio & Fatigue",
            summary:
              "Tracks acute vs. chronic training loads so sudden spikes in intensity or insufficient recovery windows are surfaced before soft-tissue strain escalates.",
            bullets: [
              "Acute:Chronic Workload Ratio (ACWR) temporal windows",
              "Session RPE, wellness and recovery readiness tracking",
              "Return-to-play progression support",
            ],
            tags: ["ACWR", "Fatigue Analysis", "Return-to-Play"],
            primaryAction: { label: "View Prehab Case Study", href: "/projects/prehab" },
          })
        }
      >
        {/* Training cones + hurdle */}
        {[-0.22, 0.22].map((x, i) => (
          <mesh key={i} position={[x, 0.12, 0.15]} castShadow>
            <coneGeometry args={[0.09, 0.22, 12]} />
            <Clay color={PALETTE.peachDeep} />
          </mesh>
        ))}
        <RoundedBox args={[0.52, 0.04, 0.04]} radius={0.01} position={[0, 0.24, -0.15]} castShadow>
          <Clay color={PALETTE.butterDeep} />
        </RoundedBox>
        <RoundedBox args={[0.04, 0.24, 0.04]} radius={0.01} position={[-0.22, 0.12, -0.15]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <RoundedBox args={[0.04, 0.24, 0.04]} radius={0.01} position={[0.22, 0.12, -0.15]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
      </InteractiveObject>
    </group>
  );
}

/**
 * 2. INDIAN CATHOLIC MATRIMONY — Matchmaking, Digital Twin & Community Town Diorama
 */
export function MatrimonyIsland({
  position,
  onSelectPanel,
  onFocusIsland,
  reducedMotion = false,
}: {
  position: [number, number, number];
  onSelectPanel: (panel: WorldPanelData) => void;
  onFocusIsland: (id: IslandId) => void;
  reducedMotion?: boolean;
}) {
  const ringRef = useRef<THREE.Group>(null);

  useFrame((s) => {
    if (reducedMotion || !ringRef.current) return;
    ringRef.current.rotation.y = s.clock.elapsedTime * 0.45;
  });

  return (
    <group position={position}>
      <IslandBase size={[4.8, 4.4]} color="#F5D8E4" onClick={() => onFocusIsland("matrimony")} />

      {/* Central Connection Landmark -> Project Overview */}
      <InteractiveObject
        label="Matrimony · Matchmaking & Digital Twin"
        position={[0, 0.26, -0.35]}
        tooltipOffset={[0, 1.55, 0]}
        onClick={() =>
          onSelectPanel({
            id: "matrimony-overview",
            islandId: "matrimony",
            badge: "PROJECT 02 · REAL-TIME SOCIAL",
            title: "Indian Catholic Matrimony",
            subtitle: "Real-Time Matchmaking & Digital Twin Application",
            summary:
              "A welcoming, real-time matchmaking platform built with React 19, TypeScript, TailwindCSS, Vite, Node.js, Express and Socket.IO — bringing profile discovery, live chat and kitchen-table discussions together.",
            bullets: [
              "Real-time matchmaking & interactive user profiles",
              "Live Socket.IO chat rooms & presence updates",
              "Collaborative kitchen-table discussions for families",
            ],
            tags: ["React 19", "TypeScript", "TailwindCSS", "Vite", "Node.js", "Express", "Socket.IO"],
            primaryAction: { label: "Open Matrimony Case Study", href: "/projects/indian-catholic-matrimony" },
          })
        }
      >
        <RoundedBox args={[1.45, 0.14, 1.1]} radius={0.04} position={[0, 0.07, 0]} castShadow>
          <Clay color={PALETTE.stone} />
        </RoundedBox>
        <RoundedBox args={[0.16, 0.85, 0.16]} radius={0.03} position={[-0.48, 0.5, 0]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
        <RoundedBox args={[0.16, 0.85, 0.16]} radius={0.03} position={[0.48, 0.5, 0]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
        <mesh position={[0, 0.92, 0]} castShadow>
          <torusGeometry args={[0.48, 0.11, 12, 24, Math.PI]} />
          <Clay color={PALETTE.pink} />
        </mesh>
        <group ref={ringRef} position={[0, 0.62, 0]}>
          <mesh rotation={[0, 0.3, 0]}>
            <torusGeometry args={[0.24, 0.035, 10, 24]} />
            <Clay color={PALETTE.butter} />
          </mesh>
          <mesh rotation={[0, -0.3, 0]} position={[0.14, 0, 0]}>
            <torusGeometry args={[0.24, 0.035, 10, 24]} />
            <Clay color={PALETTE.coral} />
          </mesh>
        </group>
      </InteractiveObject>

      {/* Connected Community Houses & Profile Discovery */}
      <InteractiveObject
        label="Profiles · Discovery & Matching"
        position={[-1.35, 0.26, 0.75]}
        tooltipOffset={[0, 1.2, 0]}
        onClick={() =>
          onSelectPanel({
            id: "matrimony-profiles",
            islandId: "matrimony",
            badge: "MATRIMONY · DISCOVERY",
            title: "Interactive Profiles & Matching",
            subtitle: "Digital Twin compatibility & profile exploration",
            summary:
              "Allows users to browse rich interactive profiles, explore shared values and discover compatible matches in real time.",
            bullets: [
              "Interactive user profile cards",
              "Real-time matchmaking state",
              "Responsive React 19 + TailwindCSS interface",
            ],
            tags: ["React 19", "TypeScript", "TailwindCSS"],
            primaryAction: { label: "Open Matrimony Case Study", href: "/projects/indian-catholic-matrimony" },
          })
        }
      >
        <RoundedBox args={[0.92, 0.68, 0.8]} radius={0.06} position={[0, 0.34, 0]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <mesh position={[0, 0.88, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[0.74, 0.42, 4]} />
          <Clay color={PALETTE.coral} />
        </mesh>
      </InteractiveObject>

      {/* Kitchen-Table Discussion Gazebo */}
      <InteractiveObject
        label="Kitchen Table · Live Discussions"
        position={[1.35, 0.26, 0.75]}
        tooltipOffset={[0, 1.2, 0]}
        onClick={() =>
          onSelectPanel({
            id: "matrimony-chat",
            islandId: "matrimony",
            badge: "MATRIMONY · SOCKET.IO",
            title: "Real-Time Chat & Kitchen-Table Rooms",
            subtitle: "Multi-participant conversations powered by Socket.IO",
            summary:
              "Supports both one-to-one real-time chat and shared kitchen-table discussion rooms coordinated via Node.js, Express and Socket.IO.",
            bullets: [
              "Instant message delivery & room presence",
              "Dedicated kitchen-table discussion spaces",
              "Clean Node.js + Express + Socket.IO architecture",
            ],
            tags: ["Node.js", "Express", "Socket.IO", "Vite"],
            primaryAction: { label: "Open Matrimony Case Study", href: "/projects/indian-catholic-matrimony" },
          })
        }
      >
        <RoundedBox args={[0.92, 0.68, 0.8]} radius={0.06} position={[0, 0.34, 0]} castShadow>
          <Clay color={PALETTE.cream} />
        </RoundedBox>
        <mesh position={[0, 0.88, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[0.74, 0.42, 4]} />
          <Clay color={PALETTE.sky} />
        </mesh>
      </InteractiveObject>

      {/* Connecting Walkway */}
      <RoundedBox args={[2.2, 0.04, 0.4]} radius={0.02} position={[0, 0.26, 0.75]} receiveShadow>
        <Clay color={PALETTE.stone} />
      </RoundedBox>
    </group>
  );
}

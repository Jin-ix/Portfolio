"use client";

import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay, InteractiveObject, PALETTE, Tree } from "./palette";
import type { IslandId, WorldPanelData } from "./types";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { PAPERS } from "@/data/research";

/**
 * Origin — Jinix's miniature modern creative workspace.
 * Includes architectural corner walls + window, detailed desk, monitor,
 * project laptop, keyboard & mouse, ergonomic chair, bookshelf, potted plants,
 * warm desk lamp, resume document, AI companion device, and stepping-stone pathway.
 */
export function OriginWorkspace({
  onSelectPanel,
  onFocusIsland,
}: {
  onSelectPanel: (panel: WorldPanelData) => void;
  onFocusIsland: (id: IslandId) => void;
}) {
  return (
    <group position={[0, 0.25, 0]}>
      {/* Architectural corner walls + framed window */}
      <group position={[-0.2, 0, -1.65]}>
        <RoundedBox args={[4.4, 2.35, 0.14]} radius={0.04} position={[0, 1.15, 0]} castShadow receiveShadow>
          <Clay color="#F7F1E6" />
        </RoundedBox>
        {/* Window frame */}
        <RoundedBox args={[1.45, 1.15, 0.18]} radius={0.04} position={[0.45, 1.35, 0.01]} castShadow>
          <Clay color={PALETTE.wood} />
        </RoundedBox>
        <RoundedBox args={[1.25, 0.95, 0.2]} radius={0.02} position={[0.45, 1.35, 0.02]}>
          <meshStandardMaterial color={PALETTE.sky} emissive={PALETTE.sky} emissiveIntensity={0.35} roughness={0.2} />
        </RoundedBox>
        {/* Window mullion */}
        <RoundedBox args={[0.05, 0.95, 0.22]} radius={0.01} position={[0.45, 1.35, 0.02]}>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <RoundedBox args={[1.25, 0.05, 0.22]} radius={0.01} position={[0.45, 1.35, 0.02]}>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        {/* Wall shelf */}
        <RoundedBox args={[1.1, 0.06, 0.28]} radius={0.02} position={[-1.1, 1.65, 0.15]} castShadow>
          <Clay color={PALETTE.woodDark} />
        </RoundedBox>
        <RoundedBox args={[0.18, 0.24, 0.16]} radius={0.03} position={[-1.35, 1.8, 0.16]} castShadow>
          <Clay color={PALETTE.peach} />
        </RoundedBox>
        <mesh position={[-0.9, 1.82, 0.16]} castShadow>
          <sphereGeometry args={[0.13, 12, 12]} />
          <Clay color={PALETTE.sage} />
        </mesh>
      </group>

      {/* Studio rug */}
      <RoundedBox args={[2.9, 0.04, 2.1]} radius={0.02} position={[0, 0.02, 0.35]} receiveShadow>
        <Clay color="#E9E0D2" />
      </RoundedBox>

      {/* Main Desk */}
      <group position={[0, 0, -0.35]}>
        <RoundedBox args={[2.55, 0.11, 1.1]} radius={0.04} position={[0, 0.76, 0]} castShadow receiveShadow>
          <Clay color={PALETTE.wood} />
        </RoundedBox>
        {/* Drawer unit */}
        <RoundedBox args={[0.55, 0.64, 0.92]} radius={0.04} position={[-0.9, 0.36, 0]} castShadow receiveShadow>
          <Clay color="#EAE3D6" />
        </RoundedBox>
        <RoundedBox args={[0.28, 0.04, 0.04]} radius={0.01} position={[-0.9, 0.52, 0.47]}>
          <Clay color={PALETTE.woodDark} />
        </RoundedBox>
        <RoundedBox args={[0.28, 0.04, 0.04]} radius={0.01} position={[-0.9, 0.26, 0.47]}>
          <Clay color={PALETTE.woodDark} />
        </RoundedBox>
        {/* Right legs */}
        {[
          [1.08, 0.36, -0.4],
          [1.08, 0.36, 0.4],
        ].map((pos, i) => (
          <RoundedBox key={i} args={[0.09, 0.72, 0.09]} radius={0.03} position={pos as [number, number, number]} castShadow>
            <Clay color={PALETTE.woodDark} />
          </RoundedBox>
        ))}

        {/* 1. Computer Monitor -> About Me */}
        <InteractiveObject
          label="About Jinix"
          position={[0, 1.24, -0.18]}
          tooltipOffset={[0, 0.52, 0]}
          onClick={() =>
            onSelectPanel({
              id: "origin-about",
              islandId: "origin",
              badge: "01 · ABOUT ME",
              title: PROFILE.name,
              subtitle: "AI/ML Engineer · Research-Oriented Developer",
              summary: PROFILE.summary,
              bullets: [
                "Integrated M.Sc. Computer Science (Data Science) — St. Joseph's College (Autonomous), Moolamattom (2021–2026)",
                "AI/ML Engineer Intern at Meganous Innovations Pvt. Ltd. (Dec 2025 – May 2026)",
                "Focused on explainable AI, sports injury-risk prediction, healthcare ML and RAG systems",
              ],
              tags: ["Explainable AI", "Sports Science", "Healthcare ML", "RAG"],
              primaryAction: { label: "Open full About page", href: "/about" },
            })
          }
        >
          <RoundedBox args={[1.02, 0.58, 0.06]} radius={0.04} castShadow>
            <Clay color="#383D46" />
          </RoundedBox>
          <RoundedBox args={[0.92, 0.48, 0.02]} radius={0.02} position={[0, 0, 0.035]}>
            <Clay color="#D6ECF8" emissive={PALETTE.sky} emissiveIntensity={0.45} />
          </RoundedBox>
          <RoundedBox args={[0.09, 0.28, 0.08]} radius={0.02} position={[0, -0.38, 0]} castShadow>
            <Clay color={PALETTE.metalMid} />
          </RoundedBox>
          <RoundedBox args={[0.36, 0.04, 0.22]} radius={0.02} position={[0, -0.49, 0.04]} castShadow>
            <Clay color={PALETTE.metalLight} />
          </RoundedBox>
        </InteractiveObject>

        {/* 2. Project Laptop Display -> Featured Projects */}
        <InteractiveObject
          label="Featured Projects"
          position={[0.88, 0.84, 0.08]}
          tooltipOffset={[0, 0.55, 0]}
          onClick={() =>
            onSelectPanel({
              id: "origin-projects",
              islandId: "origin",
              badge: "02 · ENGINEERING",
              title: "Featured Projects",
              subtitle: "Four distinct 3D islands across the bridge",
              summary:
                "Explore PREHAB (Sports AI), Indian Catholic Matrimony (Real-Time Matchmaking), MYMONEY (Personal Finance) and Parkinson's Disease Detection Using Voice Biomarkers (Healthcare AI).",
              bullets: PROJECTS.map((p) => `${p.title} — ${p.category}`),
              primaryAction: { label: "View all Projects", href: "/projects" },
              secondaryAction: { label: "Fly to Prehab Island", islandId: "prehab" },
            })
          }
        >
          <RoundedBox args={[0.52, 0.04, 0.36]} radius={0.02} castShadow>
            <Clay color={PALETTE.metalLight} />
          </RoundedBox>
          <RoundedBox args={[0.48, 0.33, 0.03]} radius={0.02} position={[0, 0.18, -0.16]} rotation={[-0.22, 0, 0]} castShadow>
            <Clay color="#F7E4D8" emissive={PALETTE.peach} emissiveIntensity={0.35} />
          </RoundedBox>
        </InteractiveObject>

        {/* Keyboard & Mouse */}
        <RoundedBox args={[0.68, 0.035, 0.24]} radius={0.015} position={[-0.02, 0.835, 0.24]} castShadow>
          <Clay color="#EDE9E0" />
        </RoundedBox>
        <RoundedBox args={[0.11, 0.038, 0.16]} radius={0.04} position={[0.46, 0.835, 0.24]} castShadow>
          <Clay color="#F7F3EA" />
        </RoundedBox>

        {/* 3. Resume Document -> Download / View CV */}
        <InteractiveObject
          label="Resume (PDF)"
          position={[-0.54, 0.825, 0.26]}
          tooltipOffset={[0, 0.35, 0]}
          onClick={() =>
            onSelectPanel({
              id: "origin-resume",
              islandId: "origin",
              badge: "DOCUMENT · CV",
              title: "Jinix Chacko — Resume",
              subtitle: "Verified academic, research & engineering profile",
              summary:
                "Download the official PDF resume covering Integrated M.Sc. Computer Science (Data Science), Meganous Innovations internship, conference publications and technical stack.",
              primaryAction: {
                label: "Download Resume PDF",
                href: PROFILE.resumePath,
                download: true,
              },
              secondaryAction: { label: "View Experience", islandId: "experience" },
            })
          }
        >
          <group rotation={[0, 0.18, 0]}>
            <RoundedBox args={[0.26, 0.016, 0.34]} radius={0.006} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[0.16, 0.018, 0.025]} radius={0.004} position={[0, 0.003, -0.09]}>
              <Clay color={PALETTE.peachDeep} />
            </RoundedBox>
            <RoundedBox args={[0.18, 0.018, 0.015]} radius={0.004} position={[0, 0.003, -0.02]}>
              <Clay color={PALETTE.metalMid} />
            </RoundedBox>
            <RoundedBox args={[0.14, 0.018, 0.015]} radius={0.004} position={[-0.02, 0.003, 0.04]}>
              <Clay color={PALETTE.metalMid} />
            </RoundedBox>
          </group>
        </InteractiveObject>

        {/* 4. Desk AI Companion Device -> Echo AI */}
        <InteractiveObject
          label="Ask Echo AI"
          position={[-0.95, 0.96, 0.18]}
          tooltipOffset={[0, 0.45, 0]}
          onClick={() => onFocusIsland("companion")}
        >
          <RoundedBox args={[0.26, 0.26, 0.2]} radius={0.08} castShadow>
            <Clay color={PALETTE.sky} />
          </RoundedBox>
          <mesh position={[0, 0.18, 0]} castShadow>
            <sphereGeometry args={[0.045, 10, 10]} />
            <Clay color={PALETTE.peachDeep} />
          </mesh>
          <mesh position={[-0.055, 0.02, 0.105]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshStandardMaterial color={PALETTE.ink} />
          </mesh>
          <mesh position={[0.055, 0.02, 0.105]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshStandardMaterial color={PALETTE.ink} />
          </mesh>
        </InteractiveObject>

        {/* Desk Lamp */}
        <group position={[-0.92, 0.82, -0.32]}>
          <mesh position={[0, 0.03, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 0.04, 14]} />
            <Clay color={PALETTE.butter} />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.018, 0.018, 0.32, 8]} />
            <Clay color="#B8B09A" />
          </mesh>
          <mesh position={[0.04, 0.36, 0.04]} rotation={[0.25, 0, -0.2]} castShadow>
            <coneGeometry args={[0.12, 0.18, 16, 1, true]} />
            <meshStandardMaterial color={PALETTE.butter} side={THREE.DoubleSide} />
          </mesh>
          <pointLight position={[0.05, 0.28, 0.05]} intensity={0.45} distance={2.8} color="#FFF0C2" />
        </group>

        {/* Coffee mug */}
        <mesh position={[0.62, 0.87, 0.24]} castShadow>
          <cylinderGeometry args={[0.055, 0.05, 0.11, 14]} />
          <Clay color={PALETTE.peach} />
        </mesh>
      </group>

      {/* Ergonomic Chair */}
      <group position={[0, 0, 0.55]}>
        <RoundedBox args={[0.56, 0.1, 0.54]} radius={0.05} position={[0, 0.5, 0]} castShadow>
          <Clay color={PALETTE.lavender} />
        </RoundedBox>
        <RoundedBox args={[0.5, 0.58, 0.1]} radius={0.05} position={[0, 0.86, 0.22]} castShadow>
          <Clay color={PALETTE.lavender} />
        </RoundedBox>
        <mesh position={[0, 0.26, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.42, 10]} />
          <Clay color={PALETTE.metalMid} />
        </mesh>
        <mesh position={[0, 0.05, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 16]} />
          <Clay color={PALETTE.metalMid} />
        </mesh>
      </group>

      {/* 5. Bookshelf -> Research Citadel */}
      <InteractiveObject
        label="Research Archive"
        position={[-1.95, 0, -0.55]}
        tooltipOffset={[0, 1.85, 0]}
        onClick={() =>
          onSelectPanel({
            id: "origin-research",
            islandId: "origin",
            badge: "03 · RESEARCH",
            title: "Research & Publications",
            subtitle: `${PAPERS.length} verified manuscripts & conference papers`,
            summary:
              "Research spanning explainable sports injury-risk assessment, wearable training-load modelling, Parkinson's voice biomarkers and clinical heart failure evaluation.",
            bullets: PAPERS.map((p) => `${p.venueShort} (${p.status}) — ${p.title}`),
            primaryAction: { label: "Open Research page", href: "/research" },
            secondaryAction: { label: "Visit Research Citadel", islandId: "research" },
          })
        }
      >
        <RoundedBox args={[0.78, 1.65, 0.36]} radius={0.04} position={[0, 0.82, 0]} castShadow receiveShadow>
          <Clay color={PALETTE.wood} />
        </RoundedBox>
        {[-0.22, -0.07, 0.08, 0.23].map((x, i) => (
          <RoundedBox key={i} args={[0.08, 0.27, 0.22]} radius={0.015} position={[x, 1.28, 0.02]} castShadow>
            <Clay color={[PALETTE.sky, PALETTE.peach, PALETTE.butter, PALETTE.sage][i]} />
          </RoundedBox>
        ))}
        {[-0.16, 0, 0.16].map((x, i) => (
          <RoundedBox key={`b2-${i}`} args={[0.09, 0.24, 0.22]} radius={0.015} position={[x, 0.82, 0.02]} castShadow>
            <Clay color={[PALETTE.lavender, PALETTE.peach, PALETTE.sky][i]} />
          </RoundedBox>
        ))}
      </InteractiveObject>

      {/* Potted Plant */}
      <group position={[1.75, 0, -0.5]}>
        <RoundedBox args={[0.3, 0.32, 0.3]} radius={0.06} position={[0, 0.16, 0]} castShadow>
          <Clay color={PALETTE.peach} />
        </RoundedBox>
        <mesh position={[0, 0.48, 0]} castShadow>
          <sphereGeometry args={[0.26, 14, 14]} />
          <Clay color={PALETTE.sageDeep} />
        </mesh>
        <mesh position={[0.1, 0.64, 0.06]} castShadow>
          <sphereGeometry args={[0.17, 14, 14]} />
          <Clay color={PALETTE.sage} />
        </mesh>
      </group>

      {/* Trees framing the Origin island */}
      <Tree position={[-2.6, 0, -2.1]} scale={0.9} />
      <Tree position={[2.6, 0, -1.9]} scale={1.0} />
      <Tree position={[2.4, 0, 2.2]} scale={0.78} />
      <Tree position={[-2.4, 0, 2.1]} scale={0.86} />

      {/* Stepping stones leading out to the bridges */}
      {[0, 0.55, 1.1, 1.65, 2.2].map((z, i) => (
        <mesh key={i} position={[0.15, 0.01, z + 1.05]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[0.18, 14]} />
          <Clay color={PALETTE.stone} />
        </mesh>
      ))}
    </group>
  );
}

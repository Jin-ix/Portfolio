"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay, InteractiveObject, IslandBase, PALETTE, Tree } from "./palette";
import type { IslandId, WorldPanelData } from "./types";
import { PAPERS } from "@/data/research";

/**
 * THE RESEARCH CITADEL — Signature miniature research campus.
 * Features a monumental research library, modern scientific lab,
 * conference auditorium, central AI visualization sculpture,
 * connected stone pathways, and 4 floating paper displays.
 */
export function ResearchCitadel({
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
  const sculptureRef = useRef<THREE.Group>(null);
  const paperRefs = useRef<Array<THREE.Group | null>>([]);

  useFrame((s) => {
    if (reducedMotion) return;
    const t = s.clock.elapsedTime;
    if (sculptureRef.current) {
      sculptureRef.current.rotation.y = t * 0.45;
    }
    paperRefs.current.forEach((el, idx) => {
      if (el) {
        el.position.y = 0.62 + Math.sin(t * 1.8 + idx * 1.1) * 0.055;
      }
    });
  });

  return (
    <group position={position}>
      {/* Larger monumental island plinth */}
      <IslandBase size={[6.8, 5.8]} color="#E6DCF2" onClick={() => onFocusIsland("research")} />

      {/* Connected stone pathways */}
      <RoundedBox args={[0.75, 0.04, 4.4]} radius={0.02} position={[0, 0.25, 0.35]} receiveShadow>
        <Clay color={PALETTE.stone} />
      </RoundedBox>
      <RoundedBox args={[4.6, 0.04, 0.65]} radius={0.02} position={[0, 0.25, 0.35]} receiveShadow>
        <Clay color={PALETTE.stone} />
      </RoundedBox>

      {/* 1. Central Monumental Research Library */}
      <InteractiveObject
        label="Monumental Research Library · Archive"
        position={[0, 0.26, -1.55]}
        tooltipOffset={[0, 2.05, 0]}
        onClick={() =>
          onSelectPanel({
            id: "research-library",
            islandId: "research",
            badge: "SIGNATURE · RESEARCH CITADEL",
            title: "The Research Archive",
            subtitle: `${PAPERS.length} verified manuscripts & conference papers`,
            summary:
              "Jinix's research spans explainable AI for sports medicine, wearable training-load modelling, Parkinson's voice biomarkers, and clinical heart failure evaluation.",
            bullets: PAPERS.map((p) => `${p.venueShort} (${p.status}) — ${p.title}`),
            note: "Statuses (Accepted, Published, Under Review) are stated strictly as verified. No DOIs or unverified metrics are invented.",
            primaryAction: { label: "Open full Research Archive", href: "/research" },
          })
        }
      >
        {/* Stepped plinth */}
        <RoundedBox args={[2.35, 0.14, 1.55]} radius={0.04} position={[0, 0.07, 0]} castShadow receiveShadow>
          <Clay color={PALETTE.stone} />
        </RoundedBox>
        {/* Main library hall */}
        <RoundedBox args={[2.0, 0.98, 1.25]} radius={0.06} position={[0, 0.63, 0]} castShadow receiveShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        {/* Classical columns */}
        {[-0.72, -0.28, 0.28, 0.72].map((x, i) => (
          <mesh key={i} position={[x, 0.63, 0.64]} castShadow>
            <cylinderGeometry args={[0.065, 0.075, 0.92, 12]} />
            <Clay color="#EDE7DC" />
          </mesh>
        ))}
        {/* Arched glowing doorway */}
        <RoundedBox args={[0.38, 0.62, 0.08]} radius={0.04} position={[0, 0.45, 0.62]}>
          <Clay color={PALETTE.sky} emissive={PALETTE.sky} emissiveIntensity={0.4} />
        </RoundedBox>
        {/* Grand pastel dome */}
        <mesh position={[0, 1.15, 0]} castShadow>
          <sphereGeometry args={[0.72, 22, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <Clay color={PALETTE.lavenderDeep} />
        </mesh>
        {/* Finial */}
        <mesh position={[0, 1.92, 0]} castShadow>
          <octahedronGeometry args={[0.1, 0]} />
          <Clay color={PALETTE.butterDeep} />
        </mesh>
      </InteractiveObject>

      {/* 2. Modern Scientific Laboratory */}
      <InteractiveObject
        label="Scientific Laboratory · Methodology & XAI"
        position={[2.05, 0.26, -0.95]}
        tooltipOffset={[0, 1.45, 0]}
        onClick={() =>
          onSelectPanel({
            id: "research-lab",
            islandId: "research",
            badge: "RESEARCH LAB · METHODOLOGY",
            title: "Experimental & Explainability Lab",
            subtitle: "SHAP attribution, ensembles & clinical evaluation",
            summary:
              "Focuses on interpretable, reproducible ML pipelines across wearable sensors, acoustic biomarkers and clinical tabular records.",
            bullets: [
              "SHAP-based feature attribution for clinical & coaching trust (ICASET 2026)",
              "Multi-model stacked ensemble for Parkinson's voice biomarkers (NSCETIT)",
              "Comparative ML vs. DL evaluation for heart failure risk (AIST 2025)",
            ],
            tags: ["SHAP", "Stacked Ensembles", "BiGRU", "Clinical AI"],
            primaryAction: { label: "Explore Research Archive", href: "/research" },
          })
        }
      >
        <RoundedBox args={[1.3, 0.78, 1.05]} radius={0.08} position={[0, 0.39, 0]} castShadow>
          <Clay color="#EDF5FA" />
        </RoundedBox>
        <RoundedBox args={[1.1, 0.35, 0.06]} radius={0.02} position={[0, 0.45, 0.52]}>
          <Clay color={PALETTE.sky} emissive={PALETTE.sky} emissiveIntensity={0.35} />
        </RoundedBox>
        {/* Twin lab domes */}
        <mesh position={[-0.28, 0.82, 0]} castShadow>
          <sphereGeometry args={[0.26, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <Clay color={PALETTE.skyDeep} />
        </mesh>
        <mesh position={[0.28, 0.82, 0]} castShadow>
          <sphereGeometry args={[0.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <Clay color={PALETTE.sage} />
        </mesh>
      </InteractiveObject>

      {/* 3. Miniature Conference Auditorium */}
      <InteractiveObject
        label="Conference Auditorium · Venues"
        position={[-2.05, 0.26, -0.95]}
        tooltipOffset={[0, 1.35, 0]}
        onClick={() =>
          onSelectPanel({
            id: "research-auditorium",
            islandId: "research",
            badge: "CONFERENCE AUDITORIUM",
            title: "Conferences & Academic Venues",
            subtitle: "Springer & national conference tracks",
            summary:
              "Verified conference venues and manuscript statuses across 2025–2026, distinguishing accepted, published and under-review work.",
            bullets: [
              "ICSDSA 2026, Chennai (Springer) — Accepted",
              "ICASET 2026, Bangalore — Published",
              "NSCETIT 2026 — Published",
              "AIST 2025 (Springer) — Under Review",
            ],
            primaryAction: { label: "View all Conference Papers", href: "/research" },
          })
        }
      >
        {/* Tiered amphitheater */}
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.78, 0.84, 0.28, 18]} />
          <Clay color={PALETTE.peach} />
        </mesh>
        <mesh position={[0, 0.34, -0.1]} castShadow>
          <cylinderGeometry args={[0.58, 0.64, 0.2, 18, 1, false, 0, Math.PI]} />
          <Clay color={PALETTE.white} />
        </mesh>
        {/* Speaker podium */}
        <RoundedBox args={[0.22, 0.36, 0.18]} radius={0.03} position={[0, 0.42, 0.32]} castShadow>
          <Clay color={PALETTE.woodDark} />
        </RoundedBox>
      </InteractiveObject>

      {/* 4. Central Scientific Visualization Monument */}
      <InteractiveObject
        label="Research Monument · Explainable AI"
        position={[0, 0.28, 0.35]}
        tooltipOffset={[0, 1.3, 0]}
        onClick={() =>
          onSelectPanel({
            id: "research-monument",
            islandId: "research",
            badge: "RESEARCH DIRECTION",
            title: "Explainable & Applied AI",
            subtitle: "Making predictive models legible in high-stakes domains",
            summary:
              "Across healthcare and sports science, model accuracy alone is insufficient. This research program pairs temporal and ensemble models with faithful explanations.",
            bullets: [
              "Healthcare AI & clinical risk assessment",
              "Sports AI & athlete digital twin modelling",
              "Voice & biomedical signal processing",
            ],
            primaryAction: { label: "Open Research Archive", href: "/research" },
          })
        }
      >
        <mesh position={[0, 0.12, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.48, 0.22, 16]} />
          <Clay color={PALETTE.stone} />
        </mesh>
        <group ref={sculptureRef} position={[0, 0.65, 0]}>
          <mesh castShadow>
            <octahedronGeometry args={[0.22, 0]} />
            <Clay color={PALETTE.peachDeep} emissive={PALETTE.peachDeep} emissiveIntensity={0.25} />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[0.38, 0.02, 8, 32]} />
            <Clay color={PALETTE.skyDeep} />
          </mesh>
          <mesh rotation={[-Math.PI / 3, -0.2, 0]}>
            <torusGeometry args={[0.38, 0.02, 8, 32]} />
            <Clay color={PALETTE.lavenderDeep} />
          </mesh>
        </group>
      </InteractiveObject>

      {/* 5. Four Floating Paper Displays */}
      {PAPERS.map((paper, idx) => {
        const xPositions = [-2.25, -0.85, 0.85, 2.25];
        const x = xPositions[idx] ?? 0;
        return (
          <InteractiveObject
            key={paper.slug}
            label={`${paper.venueShort} · ${paper.status}`}
            position={[x, 0.26, 1.75]}
            tooltipOffset={[0, 1.1, 0]}
            onClick={() =>
              onSelectPanel({
                id: `paper-${paper.slug}`,
                islandId: "research",
                badge: `${paper.venueShort} · ${paper.status.toUpperCase()}`,
                title: paper.title,
                subtitle: `${paper.venue} (${paper.year})`,
                summary: paper.abstract,
                bullets: [
                  `Problem: ${paper.problem}`,
                  `Methodology: ${paper.methodology}`,
                  `Limitations: ${paper.limitations}`,
                ],
                tags: paper.algorithms,
                primaryAction: { label: "Read Full Paper Entry", href: `/research/${paper.slug}` },
              })
            }
          >
            {/* Pedestal */}
            <RoundedBox args={[0.42, 0.36, 0.42]} radius={0.05} position={[0, 0.18, 0]} castShadow>
              <Clay color={PALETTE.stone} />
            </RoundedBox>
            {/* Floating document */}
            <group
              ref={(el) => {
                paperRefs.current[idx] = el;
              }}
              position={[0, 0.62, 0]}
            >
              <RoundedBox args={[0.34, 0.42, 0.035]} radius={0.015} rotation={[-0.25, 0, 0]} castShadow>
                <Clay color={PALETTE.white} />
              </RoundedBox>
              <RoundedBox args={[0.22, 0.04, 0.04]} radius={0.01} position={[0, 0.1, 0.01]} rotation={[-0.25, 0, 0]}>
                <Clay
                  color={
                    paper.status === "Accepted"
                      ? PALETTE.peachDeep
                      : paper.status === "Published"
                        ? PALETTE.skyDeep
                        : PALETTE.lavenderDeep
                  }
                />
              </RoundedBox>
            </group>
          </InteractiveObject>
        );
      })}

      {/* Framing trees */}
      <Tree position={[-2.9, 0.22, 1.9]} scale={0.72} foliageColor={PALETTE.sage} />
      <Tree position={[2.9, 0.22, 1.9]} scale={0.72} foliageColor={PALETTE.lavender} />
    </group>
  );
}

"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay, InteractiveObject, IslandBase, PALETTE, Tree } from "./palette";
import type { IslandId, WorldPanelData } from "./types";
import { PAPERS } from "@/data/research";
import { SKILLS } from "@/data/skills";
import { CERTIFICATIONS, EXPERIENCE } from "@/data/experience";
import { PROFILE } from "@/data/profile";

/**
 * C. RESEARCH CITADEL — Verified papers, conference hall & lab
 */
export function ResearchCitadel({
  position,
  onSelectPanel,
  onFocusIsland,
}: {
  position: [number, number, number];
  onSelectPanel: (panel: WorldPanelData) => void;
  onFocusIsland: (id: IslandId) => void;
}) {
  return (
    <group position={position}>
      <IslandBase size={[4.6, 4.2]} color="#E6DCF2" onClick={() => onFocusIsland("research")} />

      {/* Conference Hall */}
      <InteractiveObject
        label="Conference Hall · Publications"
        position={[-0.75, 0.26, -0.7]}
        tooltipOffset={[0, 1.35, 0]}
        onClick={() =>
          onSelectPanel({
            id: "research-conferences",
            islandId: "research",
            badge: "RESEARCH · CONFERENCES",
            title: "Conference & Publication Record",
            subtitle: "4 verified research works (2025–2026)",
            summary:
              "Research spans sports injury-risk prediction, SHAP explainability in clinical sports medicine, Parkinson's voice biomarkers and heart failure evaluation.",
            bullets: PAPERS.map((p) => `${p.venueShort} · ${p.status} — ${p.title}`),
            note: "Statuses are recorded strictly as verified: Accepted, Published, or Under Review. No DOIs or unverified metrics are invented.",
            primaryAction: { label: "Open Research Archive", href: "/research" },
          })
        }
      >
        <RoundedBox args={[1.4, 0.72, 1.0]} radius={0.05} position={[0, 0.36, 0]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <mesh position={[0, 0.88, 0]} castShadow>
          <sphereGeometry args={[0.52, 18, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <Clay color={PALETTE.lavenderDeep} />
        </mesh>
      </InteractiveObject>

      {/* Research Lab */}
      <InteractiveObject
        label="Research Lab · Methodology"
        position={[1.05, 0.26, -0.6]}
        tooltipOffset={[0, 1.15, 0]}
        onClick={() =>
          onSelectPanel({
            id: "research-lab",
            islandId: "research",
            badge: "RESEARCH · METHODOLOGY",
            title: "Experimental & Explainability Lab",
            subtitle: "From wearable & voice signals to interpretable models",
            summary:
              "Focuses on rigorous evaluation protocols, feature attribution with SHAP, stacked ensembles for biomedical voice signals and honest reporting of dataset limitations.",
            bullets: [
              "SHAP attribution for clinical & coaching legibility (ICASET 2026)",
              "Stacked ensemble learning on acoustic Parkinson's biomarkers (NSCETIT)",
              "ML vs. DL comparative evaluation for heart failure risk (AIST 2025)",
            ],
            primaryAction: { label: "Explore all Papers", href: "/research" },
          })
        }
      >
        <RoundedBox args={[1.0, 0.78, 0.85]} radius={0.05} position={[0, 0.39, 0]} castShadow>
          <Clay color={PALETTE.sky} />
        </RoundedBox>
        <mesh position={[0, 0.92, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.22, 0.32, 12]} />
          <Clay color={PALETTE.white} />
        </mesh>
      </InteractiveObject>

      {/* Paper Display Pedestals */}
      {PAPERS.slice(0, 3).map((paper, idx) => (
        <InteractiveObject
          key={paper.slug}
          label={`${paper.venueShort} (${paper.status})`}
          position={[-1.1 + idx * 1.1, 0.26, 0.85]}
          tooltipOffset={[0, 0.85, 0]}
          onClick={() =>
            onSelectPanel({
              id: `paper-${paper.slug}`,
              islandId: "research",
              badge: `${paper.venueShort} · ${paper.status.toUpperCase()}`,
              title: paper.title,
              subtitle: `${paper.venue} (${paper.year})`,
              summary: paper.abstract,
              bullets: [
                `Methodology: ${paper.methodology}`,
                `Limitations: ${paper.limitations}`,
              ],
              tags: paper.algorithms,
              primaryAction: { label: "Read Paper Details", href: `/research/${paper.slug}` },
            })
          }
        >
          <RoundedBox args={[0.36, 0.34, 0.36]} radius={0.04} position={[0, 0.17, 0]} castShadow>
            <Clay color={PALETTE.stone} />
          </RoundedBox>
          <RoundedBox args={[0.28, 0.04, 0.34]} radius={0.01} position={[0, 0.4, 0]} rotation={[0.3, 0, 0]} castShadow>
            <Clay color={PALETTE.white} />
          </RoundedBox>
        </InteractiveObject>
      ))}
    </group>
  );
}

/**
 * D. SKILLS OBSERVATORY — 7 interactive domain structures (no percentage bars)
 */
const SKILL_NODES: Array<{
  id: string;
  label: string;
  categories: string[];
  pos: [number, number, number];
  color: string;
  height: number;
}> = [
  { id: "prog", label: "Programming", categories: ["Programming"], pos: [-1.2, 0.26, -0.9], color: PALETTE.skyDeep, height: 0.75 },
  { id: "ml", label: "Machine Learning", categories: ["Machine Learning"], pos: [-0.2, 0.26, -1.1], color: PALETTE.peachDeep, height: 0.95 },
  { id: "dl", label: "Deep Learning", categories: ["Deep Learning"], pos: [0.95, 0.26, -0.9], color: PALETTE.lavenderDeep, height: 0.85 },
  { id: "data", label: "Data Engineering", categories: ["Data"], pos: [-1.25, 0.26, 0.2], color: PALETTE.sageDeep, height: 0.68 },
  { id: "ai", label: "LLMs & RAG", categories: ["AI Systems"], pos: [0, 0.26, 0.15], color: PALETTE.butterDeep, height: 1.1 },
  { id: "cloud", label: "Cloud & Deployment", categories: ["Backend", "Deployment"], pos: [1.2, 0.26, 0.25], color: PALETTE.sky, height: 0.8 },
  { id: "viz", label: "Analytics & Viz", categories: ["Visualization"], pos: [0, 0.26, 1.15], color: PALETTE.peach, height: 0.65 },
];

export function SkillsObservatory({
  position,
  onSelectPanel,
  onFocusIsland,
}: {
  position: [number, number, number];
  onSelectPanel: (panel: WorldPanelData) => void;
  onFocusIsland: (id: IslandId) => void;
}) {
  return (
    <group position={position}>
      <IslandBase size={[4.5, 4.2]} color="#D6E6D2" onClick={() => onFocusIsland("skills")} />

      {SKILL_NODES.map((node) => {
        const matched = SKILLS.filter((s) => node.categories.includes(s.category));
        return (
          <InteractiveObject
            key={node.id}
            label={node.label}
            position={node.pos}
            tooltipOffset={[0, node.height + 0.45, 0]}
            onClick={() =>
              onSelectPanel({
                id: `skills-${node.id}`,
                islandId: "skills",
                badge: "SKILLS OBSERVATORY",
                title: node.label,
                subtitle: `${matched.length} verified technologies mapped to real projects`,
                summary:
                  "Every technology listed here is backed by documented coursework, internship work, research or shipped projects — never arbitrary percentage bars.",
                bullets: matched.map((s) =>
                  s.relatedProjects.length > 0
                    ? `${s.name} — used in ${s.relatedProjects.map((p) => p.toUpperCase()).join(", ")}`
                    : s.name,
                ),
                tags: matched.map((s) => s.name),
                primaryAction: { label: "Open full Skills Matrix", href: "/skills" },
              })
            }
          >
            <mesh position={[0, node.height / 2, 0]} castShadow>
              <cylinderGeometry args={[0.24, 0.28, node.height, 14]} />
              <Clay color={node.color} />
            </mesh>
            <mesh position={[0, node.height + 0.14, 0]} castShadow>
              <sphereGeometry args={[0.18, 14, 14]} />
              <Clay color={PALETTE.white} />
            </mesh>
          </InteractiveObject>
        );
      })}
    </group>
  );
}

/**
 * E. EXPERIENCE ISLAND — Career Journey Timeline
 */
export function ExperienceIsland({
  position,
  onSelectPanel,
  onFocusIsland,
}: {
  position: [number, number, number];
  onSelectPanel: (panel: WorldPanelData) => void;
  onFocusIsland: (id: IslandId) => void;
}) {
  const stages: Array<{ pos: [number, number, number]; color: string; expIndex: number }> = [
    { pos: [-1.2, 0.26, -0.3], color: PALETTE.peachDeep, expIndex: 0 },
    { pos: [0, 0.26, 0.15], color: PALETTE.skyDeep, expIndex: 1 },
    { pos: [1.2, 0.26, -0.3], color: PALETTE.sageDeep, expIndex: 2 },
  ];

  return (
    <group position={position}>
      <IslandBase size={[4.6, 4.0]} color="#F2DFD3" onClick={() => onFocusIsland("experience")} />

      {/* Connecting timeline path */}
      <RoundedBox args={[2.8, 0.04, 0.35]} radius={0.02} position={[0, 0.26, 0.1]} receiveShadow>
        <Clay color={PALETTE.stone} />
      </RoundedBox>

      {stages.map((s) => {
        const exp = EXPERIENCE[s.expIndex];
        return (
          <InteractiveObject
            key={exp.id}
            label={`${exp.role} · ${exp.organization}`}
            position={s.pos}
            tooltipOffset={[0, 1.15, 0]}
            onClick={() =>
              onSelectPanel({
                id: `exp-${exp.id}`,
                islandId: "experience",
                badge: exp.period.toUpperCase(),
                title: exp.role,
                subtitle: `${exp.organization} · ${exp.type}`,
                summary: exp.highlights[0],
                bullets: exp.highlights,
                primaryAction: { label: "Open Career Timeline", href: "/experience" },
              })
            }
          >
            <RoundedBox args={[0.72, 0.72, 0.68]} radius={0.05} position={[0, 0.36, 0]} castShadow>
              <Clay color={PALETTE.white} />
            </RoundedBox>
            <RoundedBox args={[0.78, 0.16, 0.74]} radius={0.04} position={[0, 0.76, 0]} castShadow>
              <Clay color={s.color} />
            </RoundedBox>
          </InteractiveObject>
        );
      })}

      {/* Certifications Pillar */}
      <InteractiveObject
        label={`Certifications (${CERTIFICATIONS.length})`}
        position={[0, 0.26, -1.05]}
        tooltipOffset={[0, 1.0, 0]}
        onClick={() =>
          onSelectPanel({
            id: "exp-certs",
            islandId: "experience",
            badge: "CERTIFICATIONS",
            title: "Verified Certifications",
            subtitle: `${CERTIFICATIONS.length} industry credentials`,
            summary: "Completed professional certificates across data analytics, Power BI, Python and machine learning.",
            bullets: CERTIFICATIONS.map((c) => `${c.name} — ${c.issuer}`),
            primaryAction: { label: "View Experience & Certs", href: "/experience" },
          })
        }
      >
        <RoundedBox args={[0.48, 0.65, 0.48]} radius={0.05} position={[0, 0.32, 0]} castShadow>
          <Clay color={PALETTE.butter} />
        </RoundedBox>
        <mesh position={[0, 0.76, 0]} castShadow>
          <octahedronGeometry args={[0.2, 0]} />
          <Clay color={PALETTE.butterDeep} />
        </mesh>
      </InteractiveObject>
    </group>
  );
}

/**
 * F. AI COMPANION — Intelligence Garden
 */
export function CompanionGarden({
  position,
  onOpenCompanion,
  onFocusIsland,
  reducedMotion = false,
}: {
  position: [number, number, number];
  onOpenCompanion: () => void;
  onFocusIsland: (id: IslandId) => void;
  reducedMotion?: boolean;
}) {
  const botRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((s) => {
    if (reducedMotion) return;
    const t = s.clock.elapsedTime;
    if (botRef.current) {
      botRef.current.position.y = 0.42 + Math.sin(t * 2.2) * 0.08;
      botRef.current.rotation.y = Math.sin(t * 0.9) * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.9;
    }
  });

  return (
    <group position={position}>
      <IslandBase size={[3.6, 3.6]} color="#D6ECF8" onClick={() => onFocusIsland("companion")} />

      <Tree position={[-1.1, 0.22, -0.9]} scale={0.72} foliageColor={PALETTE.sage} />
      <Tree position={[1.1, 0.22, -0.8]} scale={0.65} foliageColor={PALETTE.lavender} />

      <InteractiveObject
        label="Echo AI · Ask me anything"
        position={[0, 0.24, 0.1]}
        tooltipOffset={[0, 1.55, 0]}
        onClick={onOpenCompanion}
      >
        <group ref={botRef} position={[0, 0.42, 0]}>
          {/* Body */}
          <RoundedBox args={[0.54, 0.56, 0.44]} radius={0.14} position={[0, 0.35, 0]} castShadow>
            <Clay color={PALETTE.white} />
          </RoundedBox>
          {/* Visor */}
          <RoundedBox args={[0.42, 0.22, 0.06]} radius={0.05} position={[0, 0.42, 0.21]}>
            <Clay color={PALETTE.ink} />
          </RoundedBox>
          {/* Glowing eyes */}
          <mesh position={[-0.1, 0.42, 0.245]}>
            <sphereGeometry args={[0.036, 10, 10]} />
            <Clay color={PALETTE.sky} emissive={PALETTE.sky} emissiveIntensity={0.8} />
          </mesh>
          <mesh position={[0.1, 0.42, 0.245]}>
            <sphereGeometry args={[0.036, 10, 10]} />
            <Clay color={PALETTE.sky} emissive={PALETTE.sky} emissiveIntensity={0.8} />
          </mesh>
          {/* Antenna */}
          <mesh position={[0, 0.72, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.2, 8]} />
            <Clay color={PALETTE.metalMid} />
          </mesh>
          <mesh position={[0, 0.84, 0]}>
            <sphereGeometry args={[0.065, 12, 12]} />
            <Clay color={PALETTE.peachDeep} emissive={PALETTE.peachDeep} emissiveIntensity={0.4} />
          </mesh>
          {/* Floating halo ring */}
          <mesh ref={ringRef} position={[0, 0.35, 0]} rotation={[Math.PI / 2.2, 0, 0]}>
            <torusGeometry args={[0.52, 0.024, 10, 36]} />
            <Clay color={PALETTE.skyDeep} />
          </mesh>
        </group>
      </InteractiveObject>
    </group>
  );
}

/**
 * G. CONTACT ISLAND — Connect
 */
export function ContactIsland({
  position,
  onSelectPanel,
  onFocusIsland,
}: {
  position: [number, number, number];
  onSelectPanel: (panel: WorldPanelData) => void;
  onFocusIsland: (id: IslandId) => void;
}) {
  return (
    <group position={position}>
      <IslandBase size={[3.8, 3.6]} color="#F5DDD0" onClick={() => onFocusIsland("contact")} />

      {/* Mailbox -> Contact Form / Email */}
      <InteractiveObject
        label="Send a Message / Email"
        position={[0, 0.26, 0.2]}
        tooltipOffset={[0, 1.1, 0]}
        onClick={() =>
          onSelectPanel({
            id: "contact-main",
            islandId: "contact",
            badge: "CONNECT",
            title: "Get in Touch with Jinix",
            subtitle: `${PROFILE.email} · ${PROFILE.location}`,
            summary:
              "Open to AI/ML engineering roles, research collaborations and interesting applied-AI builds.",
            bullets: [
              `Email: ${PROFILE.email}`,
              `LinkedIn: ${PROFILE.socials[0].href}`,
              `GitHub: ${PROFILE.socials[1].href}`,
            ],
            primaryAction: { label: "Open Contact Page", href: "/contact" },
            secondaryAction: { label: "Download Resume", href: PROFILE.resumePath },
          })
        }
      >
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 0.56, 10]} />
          <Clay color={PALETTE.woodDark} />
        </mesh>
        <RoundedBox args={[0.54, 0.36, 0.38]} radius={0.1} position={[0, 0.62, 0]} castShadow>
          <Clay color={PALETTE.skyDeep} />
        </RoundedBox>
        <RoundedBox args={[0.06, 0.24, 0.06]} radius={0.01} position={[0.3, 0.68, 0]} castShadow>
          <Clay color={PALETTE.peachDeep} />
        </RoundedBox>
      </InteractiveObject>

      {/* LinkedIn & GitHub markers */}
      <InteractiveObject
        label="LinkedIn Profile"
        position={[-0.95, 0.26, -0.65]}
        tooltipOffset={[0, 0.85, 0]}
        onClick={() => window.open(PROFILE.socials[0].href, "_blank", "noopener,noreferrer")}
      >
        <RoundedBox args={[0.45, 0.5, 0.2]} radius={0.06} position={[0, 0.25, 0]} castShadow>
          <Clay color={PALETTE.sky} />
        </RoundedBox>
      </InteractiveObject>

      <InteractiveObject
        label="GitHub Repositories"
        position={[0.95, 0.26, -0.65]}
        tooltipOffset={[0, 0.85, 0]}
        onClick={() => window.open(PROFILE.socials[1].href, "_blank", "noopener,noreferrer")}
      >
        <RoundedBox args={[0.45, 0.5, 0.2]} radius={0.06} position={[0, 0.25, 0]} castShadow>
          <Clay color={PALETTE.ink} />
        </RoundedBox>
      </InteractiveObject>
    </group>
  );
}

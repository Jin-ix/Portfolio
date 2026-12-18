export type IslandId =
  | "overview"
  | "origin"
  | "prehab"
  | "matrimony"
  | "mymoney"
  | "parkinsons"
  | "playtown"
  | "research"
  | "skills"
  | "experience"
  | "companion"
  | "contact";

export interface IslandMeta {
  id: IslandId;
  label: string;
  shortLabel: string;
  subtitle: string;
  position: [number, number, number];
  cameraOffset: [number, number, number];
  zoom: number;
  accent: string;
  route?: string;
}

export interface WorldPanelData {
  id: string;
  islandId: IslandId;
  badge: string;
  title: string;
  subtitle?: string;
  summary: string;
  bullets?: string[];
  tags?: string[];
  note?: string;
  primaryAction?: {
    label: string;
    href: string;
    external?: boolean;
    download?: boolean;
  };
  secondaryAction?: {
    label: string;
    islandId?: IslandId;
    href?: string;
  };
}

/**
 * Expanded floating archipelago layout with varied heights,
 * diagonal spacing, and two new substantial islands: Play Town & Innovation Island.
 */
export const ISLANDS: Record<IslandId, IslandMeta> = {
  overview: {
    id: "overview",
    label: "World Overview",
    shortLabel: "World",
    subtitle: "Explore the 3D archipelago",
    position: [0, 0, 0],
    cameraOffset: [26, 20, 26],
    zoom: 25,
    accent: "#F17F67",
  },
  origin: {
    id: "origin",
    label: "My Workspace",
    shortLabel: "Origin",
    subtitle: "Jinix's creative studio",
    position: [0, 0.1, 0],
    cameraOffset: [10, 8.5, 10],
    zoom: 88,
    accent: "#F3A36F",
    route: "/about",
  },
  prehab: {
    id: "prehab",
    label: "PREHAB",
    shortLabel: "Prehab",
    subtitle: "Sports AI & Digital Twin",
    position: [9.5, 0.35, -5.2],
    cameraOffset: [10, 8.5, 10],
    zoom: 86,
    accent: "#369B78",
    route: "/projects/prehab",
  },
  matrimony: {
    id: "matrimony",
    label: "Indian Catholic Matrimony",
    shortLabel: "Matrimony",
    subtitle: "Real-Time Matchmaking & Digital Twin",
    position: [9.5, 0.2, 5.2],
    cameraOffset: [10, 8.5, 10],
    zoom: 86,
    accent: "#ED8FB8",
    route: "/projects/indian-catholic-matrimony",
  },
  mymoney: {
    id: "mymoney",
    label: "MYMONEY",
    shortLabel: "MyMoney",
    subtitle: "Financial Intelligence",
    position: [-9.5, 0.45, 5.2],
    cameraOffset: [10, 8.5, 10],
    zoom: 86,
    accent: "#F5CB59",
    route: "/projects/mymoney",
  },
  parkinsons: {
    id: "parkinsons",
    label: "Parkinson's Voice AI",
    shortLabel: "Parkinson's",
    subtitle: "Voice Biomarkers & Stacked Ensemble",
    position: [-9.5, 0.5, -5.2],
    cameraOffset: [10, 8.5, 10],
    zoom: 86,
    accent: "#53B9E8",
    route: "/projects/parkinsons-voice-biomarkers",
  },
  playtown: {
    id: "playtown",
    label: "Play Town",
    shortLabel: "Play Town",
    subtitle: "6 game islands & buggy hub",
    position: [15.8, 0.75, 0.2],
    cameraOffset: [11, 9.5, 11],
    zoom: 68,
    accent: "#ED8FB8",
  },
  research: {
    id: "research",
    label: "Research Citadel",
    shortLabel: "Research",
    subtitle: "Signature AI & ML research campus",
    position: [0, 0.7, -11.2],
    cameraOffset: [11, 9.5, 11],
    zoom: 70,
    accent: "#A78BE0",
    route: "/research",
  },
  skills: {
    id: "skills",
    label: "Skills Observatory",
    shortLabel: "Skills",
    subtitle: "Technical capabilities",
    position: [-11.8, -0.05, 10.2],
    cameraOffset: [10, 8.5, 10],
    zoom: 84,
    accent: "#369B78",
    route: "/skills",
  },
  experience: {
    id: "experience",
    label: "Career Journey",
    shortLabel: "Experience",
    subtitle: "Internships, freelance & leadership",
    position: [0, 0.0, 10.6],
    cameraOffset: [10, 8.5, 10],
    zoom: 84,
    accent: "#F17F67",
    route: "/experience",
  },
  companion: {
    id: "companion",
    label: "Intelligence Garden",
    shortLabel: "Echo AI",
    subtitle: "Ask Jinix's AI companion",
    position: [6.0, 0.65, -10.8],
    cameraOffset: [8.5, 7.5, 8.5],
    zoom: 98,
    accent: "#53B9E8",
    route: "/echo",
  },
  contact: {
    id: "contact",
    label: "Connect",
    shortLabel: "Contact",
    subtitle: "Reach out & links",
    position: [11.8, -0.05, 10.2],
    cameraOffset: [9, 8, 9],
    zoom: 88,
    accent: "#ED8FB8",
    route: "/contact",
  },
};

export const ISLAND_ORDER: IslandId[] = [
  "overview",
  "origin",
  "research",
  "prehab",
  "matrimony",
  "mymoney",
  "parkinsons",
  "playtown",
  "skills",
  "experience",
  "companion",
  "contact",
];

/**
 * Defensive island configuration lookup & validation.
 * Throws an explicit error in development if an island entry or position is missing.
 */
export function getIslandMeta(id: IslandId): IslandMeta {
  const meta = ISLANDS[id];
  if (!meta || !Array.isArray(meta.position) || meta.position.length !== 3) {
    throw new Error(`Missing or invalid island configuration for "${id}" in ISLANDS.`);
  }
  return meta;
}

export function assertAllIslandsConfigured(): void {
  for (const id of ISLAND_ORDER) {
    getIslandMeta(id);
  }
}

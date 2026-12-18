import type { Vec3 } from "../world/pathGraph";

export type PlayTownDestination =
  | "overview"
  | "hub"
  | "penalty"
  | "memory"
  | "treasure"
  | "kart"
  | "reaction"
  | "puzzle"
  | "garden"
  | "studio";

export interface AvatarCustomization {
  jacketColor: string;
  shirtColor: string;
  hat: "none" | "cap" | "beanie";
  glasses: "none" | "round" | "square";
  accessory: "none" | "backpack" | "scarf";
}

export const DEFAULT_AVATAR_CUSTOMIZATION: AvatarCustomization = {
  jacketColor: "#5B7FA8",
  shirtColor: "#F7F3EA",
  hat: "none",
  glasses: "none",
  accessory: "none",
};

const AVATAR_STORAGE_KEY = "jinix_avatar_customization_v1";

export function loadAvatarCustomization(): AvatarCustomization {
  if (typeof window === "undefined") return DEFAULT_AVATAR_CUSTOMIZATION;
  try {
    const raw = localStorage.getItem(AVATAR_STORAGE_KEY);
    if (!raw) return DEFAULT_AVATAR_CUSTOMIZATION;
    return { ...DEFAULT_AVATAR_CUSTOMIZATION, ...(JSON.parse(raw) as Partial<AvatarCustomization>) };
  } catch {
    return DEFAULT_AVATAR_CUSTOMIZATION;
  }
}

export function saveAvatarCustomization(custom: AvatarCustomization) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(AVATAR_STORAGE_KEY, JSON.stringify(custom));
    window.dispatchEvent(new CustomEvent("jinix-avatar-updated", { detail: custom }));
  } catch {
    // Ignore storage quota errors
  }
}

export interface TreasureItem {
  id: string;
  label: string;
  hint: string;
  position: [number, number, number];
  isSecret?: boolean;
}

export const TREASURE_ITEMS: TreasureItem[] = [
  { id: "star-hub", label: "Hub Star", hint: "Near the Transport Hub fountain", position: [0.8, 0.72, -0.9] },
  { id: "star-penalty", label: "Stadium Star", hint: "Behind the Penalty Shootout goal", position: [-10.8, 0.85, -7.2] },
  { id: "star-memory", label: "Arena Star", hint: "Beside the Memory Match cards", position: [10.8, 0.95, -7.0] },
  { id: "star-treasure", label: "Ruins Star", hint: "Inside the Treasure Hunt island forest", position: [-12.6, 0.65, 3.4] },
  { id: "star-kart", label: "Pit Stop Star", hint: "By the Mini Kart Race pit stop", position: [12.8, 0.8, 3.4] },
  { id: "secret-reaction", label: "Secret: Arcade Gem", hint: "A secret behind Reaction Rush", position: [-7.2, 1.15, 11.0], isSecret: true },
  { id: "secret-puzzle", label: "Secret: Maze Gem", hint: "A secret beside Puzzle Island tower", position: [7.2, 1.1, 11.0], isSecret: true },
];

export interface PlayTownMeta {
  id: PlayTownDestination;
  label: string;
  shortLabel: string;
  subtitle: string;
  islandPos: Vec3;
  parkSpot: Vec3;
  avatarSpot: Vec3;
  cameraOffset: Vec3;
  zoom: number;
  accent: string;
}

export const PLAYTOWN_DESTINATIONS: Record<PlayTownDestination, PlayTownMeta> = {
  overview: {
    id: "overview",
    label: "Play Town Archipelago",
    shortLabel: "Overview",
    subtitle: "6 Game Islands + Transport Hub",
    islandPos: [0, 0, 0],
    parkSpot: [0, 0.28, 0.6],
    avatarSpot: [1.1, 0.28, 0.6],
    cameraOffset: [24, 19, 24],
    zoom: 24,
    accent: "#F17F67",
  },
  hub: {
    id: "hub",
    label: "Transport Hub",
    shortLabel: "Hub",
    subtitle: "Board Jinix's Adventure Buggy",
    islandPos: [0, 0.1, 0],
    parkSpot: [0, 0.35, 0.6],
    avatarSpot: [1.1, 0.35, 0.6],
    cameraOffset: [10, 9, 10],
    zoom: 70,
    accent: "#F5CB59",
  },
  penalty: {
    id: "penalty",
    label: "Penalty Shootout",
    shortLabel: "1. Penalty",
    subtitle: "Football Stadium Island",
    islandPos: [-9.5, 0.4, -5.8],
    parkSpot: [-7.6, 0.65, -4.6],
    avatarSpot: [-9.0, 0.65, -5.2],
    cameraOffset: [10, 8.5, 10],
    zoom: 74,
    accent: "#369B78",
  },
  memory: {
    id: "memory",
    label: "Memory Match",
    shortLabel: "2. Memory",
    subtitle: "Tech Memory Arena",
    islandPos: [9.5, 0.5, -5.8],
    parkSpot: [7.6, 0.75, -4.6],
    avatarSpot: [9.0, 0.75, -5.2],
    cameraOffset: [10, 8.5, 10],
    zoom: 74,
    accent: "#53B9E8",
  },
  treasure: {
    id: "treasure",
    label: "Treasure Hunt",
    shortLabel: "3. Treasure",
    subtitle: "Forest, Cave & Ruins Island",
    islandPos: [-11.8, 0.2, 2.4],
    parkSpot: [-9.4, 0.45, 2.0],
    avatarSpot: [-11.2, 0.45, 2.4],
    cameraOffset: [10, 8.5, 10],
    zoom: 74,
    accent: "#7CCB91",
  },
  kart: {
    id: "kart",
    label: "Mini Kart Race",
    shortLabel: "4. Kart Race",
    subtitle: "Winding Track Island",
    islandPos: [11.8, 0.35, 2.4],
    parkSpot: [9.4, 0.6, 2.0],
    avatarSpot: [11.2, 0.6, 2.4],
    cameraOffset: [10, 8.5, 10],
    zoom: 74,
    accent: "#F3A36F",
  },
  reaction: {
    id: "reaction",
    label: "Reaction Rush",
    shortLabel: "5. Reaction",
    subtitle: "Arcade Target Arena",
    islandPos: [-6.0, 0.7, 9.8],
    parkSpot: [-4.8, 0.95, 8.0],
    avatarSpot: [-5.8, 0.95, 9.2],
    cameraOffset: [10, 8.5, 10],
    zoom: 74,
    accent: "#ED8FB8",
  },
  puzzle: {
    id: "puzzle",
    label: "Puzzle Island",
    shortLabel: "6. Puzzle",
    subtitle: "Maze & Logic Garden",
    islandPos: [6.0, 0.65, 9.8],
    parkSpot: [4.8, 0.9, 8.0],
    avatarSpot: [5.8, 0.9, 9.2],
    cameraOffset: [10, 8.5, 10],
    zoom: 74,
    accent: "#A78BE0",
  },
  garden: {
    id: "garden",
    label: "Chill Garden",
    shortLabel: "Garden",
    subtitle: "Relaxing pond & butterflies",
    islandPos: [0, 0.1, 0],
    parkSpot: [-2.0, 0.35, 1.8],
    avatarSpot: [-2.3, 0.35, 2.1],
    cameraOffset: [9, 8, 9],
    zoom: 80,
    accent: "#35BDB0",
  },
  studio: {
    id: "studio",
    label: "Avatar Studio",
    shortLabel: "Studio",
    subtitle: "Customize Jinix's outfit",
    islandPos: [0, 0.1, 0],
    parkSpot: [2.0, 0.35, 1.8],
    avatarSpot: [2.3, 0.35, 2.1],
    cameraOffset: [9, 8, 9],
    zoom: 82,
    accent: "#8668C8",
  },
};

const DRIVE_GRAPH: Record<string, { pos: Vec3; neighbors: string[] }> = {
  hub: { pos: [0, 0.35, 0.6], neighbors: ["hub_nw", "hub_ne", "hub_w", "hub_e", "hub_sw", "hub_se"] },
  hub_nw: { pos: [-2.8, 0.35, -1.8], neighbors: ["hub", "penalty"] },
  hub_ne: { pos: [2.8, 0.35, -1.8], neighbors: ["hub", "memory"] },
  hub_w: { pos: [-3.2, 0.35, 0.8], neighbors: ["hub", "treasure"] },
  hub_e: { pos: [3.2, 0.35, 0.8], neighbors: ["hub", "kart"] },
  hub_sw: { pos: [-1.8, 0.35, 2.8], neighbors: ["hub", "reaction"] },
  hub_se: { pos: [1.8, 0.35, 2.8], neighbors: ["hub", "puzzle"] },

  penalty: { pos: [-7.6, 0.65, -4.6], neighbors: ["hub_nw"] },
  memory: { pos: [7.6, 0.75, -4.6], neighbors: ["hub_ne"] },
  treasure: { pos: [-9.4, 0.45, 2.0], neighbors: ["hub_w"] },
  kart: { pos: [9.4, 0.6, 2.0], neighbors: ["hub_e"] },
  reaction: { pos: [-4.8, 0.95, 8.0], neighbors: ["hub_sw"] },
  puzzle: { pos: [4.8, 0.9, 8.0], neighbors: ["hub_se"] },
};

export function findPlayTownDrivePath(fromDest: PlayTownDestination, toDest: PlayTownDestination): Vec3[] {
  const startId = fromDest === "overview" || fromDest === "garden" || fromDest === "studio" ? "hub" : fromDest;
  const endId = toDest === "overview" || toDest === "garden" || toDest === "studio" ? "hub" : toDest;
  if (startId === endId) return [DRIVE_GRAPH[endId].pos];

  const queue: string[][] = [[startId]];
  const visited = new Set<string>([startId]);
  while (queue.length > 0) {
    const path = queue.shift()!;
    const cur = path[path.length - 1];
    for (const next of DRIVE_GRAPH[cur]?.neighbors ?? []) {
      if (next === endId) {
        return [...path, next].slice(1).map((id) => DRIVE_GRAPH[id].pos);
      }
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return [DRIVE_GRAPH[endId].pos];
}

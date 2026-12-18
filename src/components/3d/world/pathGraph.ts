import type { IslandId } from "./types";

export type Vec3 = [number, number, number];

export interface WalkNode {
  id: string;
  pos: Vec3;
  neighbors: string[];
}

export const WALK_NODES: Record<string, WalkNode> = {
  origin: {
    id: "origin",
    pos: [0.85, 0.35, 0.95],
    neighbors: ["origin_n", "origin_s", "origin_w", "origin_e", "origin_ne", "origin_se", "origin_sw", "origin_nw"],
  },
  origin_n: { id: "origin_n", pos: [0, 0.35, -3.0], neighbors: ["origin", "research_entry"] },
  origin_s: { id: "origin_s", pos: [0, 0.35, 3.0], neighbors: ["origin", "experience_entry"] },
  origin_w: { id: "origin_w", pos: [-3.0, 0.35, 0], neighbors: ["origin", "parkinsons_entry"] },
  origin_e: { id: "origin_e", pos: [3.0, 0.35, 0], neighbors: ["origin", "playtown_entry"] },
  origin_ne: { id: "origin_ne", pos: [3.0, 0.35, -1.6], neighbors: ["origin", "prehab_entry"] },
  origin_se: { id: "origin_se", pos: [3.0, 0.35, 1.6], neighbors: ["origin", "matrimony_entry"] },
  origin_sw: { id: "origin_sw", pos: [-3.0, 0.35, 1.6], neighbors: ["origin", "mymoney_entry"] },
  origin_nw: { id: "origin_nw", pos: [-3.0, 0.35, -1.6], neighbors: ["origin", "parkinsons_entry"] },

  research_entry: { id: "research_entry", pos: [0, 0.95, -8.3], neighbors: ["origin_n", "research", "research_to_comp"] },
  research: { id: "research", pos: [0.3, 0.95, -9.2], neighbors: ["research_entry", "research_to_comp"] },
  research_to_comp: { id: "research_to_comp", pos: [3.2, 0.95, -10.8], neighbors: ["research", "research_entry", "companion_entry"] },
  companion_entry: { id: "companion_entry", pos: [4.4, 0.9, -10.8], neighbors: ["research_to_comp", "companion"] },
  companion: { id: "companion", pos: [5.6, 0.9, -10.0], neighbors: ["companion_entry"] },

  prehab_entry: { id: "prehab_entry", pos: [7.2, 0.6, -4.1], neighbors: ["origin_ne", "prehab"] },
  prehab: { id: "prehab", pos: [8.4, 0.6, -3.5], neighbors: ["prehab_entry"] },

  matrimony_entry: { id: "matrimony_entry", pos: [7.2, 0.45, 4.1], neighbors: ["origin_se", "matrimony", "contact_entry"] },
  matrimony: { id: "matrimony", pos: [8.4, 0.45, 3.8], neighbors: ["matrimony_entry"] },

  mymoney_entry: { id: "mymoney_entry", pos: [-7.2, 0.7, 4.1], neighbors: ["origin_sw", "mymoney", "skills_entry"] },
  mymoney: { id: "mymoney", pos: [-8.4, 0.7, 3.8], neighbors: ["mymoney_entry"] },

  parkinsons_entry: { id: "parkinsons_entry", pos: [-7.2, 0.75, -4.1], neighbors: ["origin_nw", "parkinsons"] },
  parkinsons: { id: "parkinsons", pos: [-8.4, 0.75, -3.5], neighbors: ["parkinsons_entry"] },

  playtown_entry: { id: "playtown_entry", pos: [12.5, 1.0, 0.2], neighbors: ["origin_e", "playtown"] },
  playtown: { id: "playtown", pos: [14.6, 1.0, 0.8], neighbors: ["playtown_entry"] },

  skills_entry: { id: "skills_entry", pos: [-10.6, 0.2, 8.2], neighbors: ["mymoney_entry", "skills"] },
  skills: { id: "skills", pos: [-11.2, 0.2, 9.4], neighbors: ["skills_entry"] },

  experience_entry: { id: "experience_entry", pos: [0, 0.25, 8.6], neighbors: ["origin_s", "experience"] },
  experience: { id: "experience", pos: [0.3, 0.25, 9.6], neighbors: ["experience_entry"] },

  contact_entry: { id: "contact_entry", pos: [10.6, 0.2, 8.2], neighbors: ["matrimony_entry", "contact"] },
  contact: { id: "contact", pos: [11.2, 0.2, 9.4], neighbors: ["contact_entry"] },
};

export function islandToNodeId(island: IslandId): string {
  if (island === "overview") return "origin";
  return island;
}

export function findWaypointPath(fromNodeId: string, toNodeId: string): Vec3[] {
  if (fromNodeId === toNodeId) {
    return [WALK_NODES[toNodeId]?.pos ?? WALK_NODES.origin.pos];
  }
  const queue: string[][] = [[fromNodeId]];
  const visited = new Set<string>([fromNodeId]);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const current = path[path.length - 1];
    const node = WALK_NODES[current];
    if (!node) continue;

    for (const next of node.neighbors) {
      if (next === toNodeId) {
        const full = [...path, next];
        return full.slice(1).map((id) => WALK_NODES[id].pos);
      }
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return [WALK_NODES[toNodeId]?.pos ?? WALK_NODES.origin.pos];
}

export function nearestNodeId(pos: Vec3): string {
  let best = "origin";
  let bestDist = Infinity;
  for (const [id, node] of Object.entries(WALK_NODES)) {
    const d = Math.hypot(pos[0] - node.pos[0], pos[2] - node.pos[2]);
    if (d < bestDist) {
      bestDist = d;
      best = id;
    }
  }
  return best;
}

interface WalkableBox {
  cx: number;
  cz: number;
  hw: number;
  hd: number;
  y: number;
}

const WALKABLE_SURFACES: WalkableBox[] = [
  { cx: 0, cz: 0, hw: 3.1, hd: 3.1, y: 0.35 },
  { cx: 9.5, cz: -5.2, hw: 2.3, hd: 2.1, y: 0.6 },
  { cx: 9.5, cz: 5.2, hw: 2.3, hd: 2.1, y: 0.45 },
  { cx: -9.5, cz: 5.2, hw: 2.3, hd: 2.1, y: 0.7 },
  { cx: -9.5, cz: -5.2, hw: 2.3, hd: 2.1, y: 0.75 },
  { cx: 15.8, cz: 0.2, hw: 3.2, hd: 2.9, y: 1.0 },
  { cx: 0, cz: -11.2, hw: 3.3, hd: 2.8, y: 0.95 },
  { cx: -11.8, cz: 10.2, hw: 2.1, hd: 1.9, y: 0.2 },
  { cx: 0, cz: 10.6, hw: 2.2, hd: 1.9, y: 0.25 },
  { cx: 6.0, cz: -10.8, hw: 1.7, hd: 1.7, y: 0.9 },
  { cx: 11.8, cz: 10.2, hw: 1.8, hd: 1.7, y: 0.2 },
];

const BRIDGES: Array<{ a: [number, number]; b: [number, number]; yA: number; yB: number; halfWidth: number }> = [
  { a: [0, -3.0], b: [0, -8.3], yA: 0.35, yB: 0.95, halfWidth: 0.5 },
  { a: [0, 3.0], b: [0, 8.6], yA: 0.35, yB: 0.25, halfWidth: 0.5 },
  { a: [3.0, 0], b: [12.5, 0.2], yA: 0.35, yB: 1.0, halfWidth: 0.5 },
  { a: [3.0, -1.6], b: [7.2, -4.1], yA: 0.35, yB: 0.6, halfWidth: 0.5 },
  { a: [3.0, 1.6], b: [7.2, 4.1], yA: 0.35, yB: 0.45, halfWidth: 0.5 },
  { a: [-3.0, 1.6], b: [-7.2, 4.1], yA: 0.35, yB: 0.7, halfWidth: 0.5 },
  { a: [-3.0, -1.6], b: [-7.2, -4.1], yA: 0.35, yB: 0.75, halfWidth: 0.5 },
  { a: [3.2, -10.8], b: [4.4, -10.8], yA: 0.95, yB: 0.9, halfWidth: 0.5 },
];

export function getWalkableGroundY(x: number, z: number): number | null {
  for (const s of WALKABLE_SURFACES) {
    if (Math.abs(x - s.cx) <= s.hw && Math.abs(z - s.cz) <= s.hd) {
      return s.y;
    }
  }
  for (const br of BRIDGES) {
    const dx = br.b[0] - br.a[0];
    const dz = br.b[1] - br.a[1];
    const lenSq = dx * dx + dz * dz;
    if (lenSq === 0) continue;
    const t = ((x - br.a[0]) * dx + (z - br.a[1]) * dz) / lenSq;
    if (t >= -0.05 && t <= 1.05) {
      const clampedT = Math.max(0, Math.min(1, t));
      const px = br.a[0] + clampedT * dx;
      const pz = br.a[1] + clampedT * dz;
      const dist = Math.hypot(x - px, z - pz);
      if (dist <= br.halfWidth) {
        return br.yA + (br.yB - br.yA) * clampedT;
      }
    }
  }
  return null;
}

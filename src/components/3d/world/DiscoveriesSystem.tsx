"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Clay, InteractiveObject, PALETTE } from "./palette";

export interface DiscoveryItem {
  id: string;
  label: string;
  hint: string;
  position: [number, number, number];
}

export const WORLD_DISCOVERIES: DiscoveryItem[] = [
  { id: "disc-origin-roof", label: "Origin Window Star", hint: "Glowing behind Origin's studio wall", position: [-0.2, 2.75, -1.65] },
  { id: "disc-research-dome", label: "Citadel Finial Gem", hint: "Atop Research Citadel's library dome", position: [0, 2.8, -12.75] },
  { id: "disc-prehab-corner", label: "Stadium Corner Star", hint: "Near Prehab's football pitch", position: [10.9, 0.75, -4.1] },
  { id: "disc-mymoney-vault", label: "Vault Coin Star", hint: "Tucked behind MyMoney's bank", position: [-10.5, 0.95, 4.0] },
  { id: "disc-waterfall-cave", label: "Waterfall Secret Gem", hint: "Hidden beside the waterfall cliff", position: [-5.6, 1.45, 8.2] },
  { id: "disc-jinix-dance", label: "Jinix's Happy Dance", hint: "Click Jinix's avatar 3 times!", position: [0, -99, 0] },
];

export function WorldCollectibles({
  foundIds,
  reducedMotion = false,
  onDiscover,
}: {
  foundIds: string[];
  reducedMotion?: boolean;
  onDiscover: (id: string) => void;
}) {
  const refs = useRef<Array<THREE.Mesh | null>>([]);
  useFrame((s) => {
    if (reducedMotion) return;
    refs.current.forEach((m, i) => {
      if (m) m.rotation.y = s.clock.elapsedTime * 1.8 + i;
    });
  });

  return (
    <group>
      {WORLD_DISCOVERIES.filter((d) => d.position[1] > -10 && !foundIds.includes(d.id)).map((d, idx) => (
        <InteractiveObject
          key={d.id}
          label={`Discover: ${d.label} ★`}
          position={d.position}
          tooltipOffset={[0, 0.65, 0]}
          onClick={() => onDiscover(d.id)}
        >
          <mesh
            ref={(el) => {
              refs.current[idx] = el;
            }}
            castShadow
          >
            <octahedronGeometry args={[0.18, 0]} />
            <Clay color={PALETTE.butter} emissive={PALETTE.butterDeep} emissiveIntensity={0.55} />
          </mesh>
        </InteractiveObject>
      ))}
    </group>
  );
}

export function DiscoveriesPanel({
  foundIds,
  onClose,
}: {
  foundIds: string[];
  onClose: () => void;
}) {
  return (
    <div className="glass w-72 rounded-2xl p-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-ink/10 pb-2">
        <span className="font-display text-[11px] font-bold tracking-wider text-ink uppercase">
          Secret Discoveries ({foundIds.length}/{WORLD_DISCOVERIES.length})
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-bold text-ash hover:text-ink cursor-pointer"
          aria-label="Close discoveries"
        >
          ✕
        </button>
      </div>
      <ul className="mt-2.5 space-y-1.5">
        {WORLD_DISCOVERIES.map((d) => {
          const found = foundIds.includes(d.id);
          return (
            <li
              key={d.id}
              className={`rounded-xl px-3 py-2 text-[11px] ${
                found ? "bg-butter/45 font-semibold text-ink" : "bg-white/75 text-ash"
              }`}
            >
              {found ? `★ ${d.label}` : `• ${d.hint}`}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

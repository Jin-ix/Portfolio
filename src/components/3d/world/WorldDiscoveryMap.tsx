"use client";

import { useState } from "react";
import { ISLANDS, ISLAND_ORDER, type IslandId } from "./types";

export function WorldDiscoveryMap({
  currentWorld,
  activeIsland,
  visitedIslands,
  discoveredCount,
  totalDiscoveries,
  onSelectIsland,
  onSwitchWorld,
  onClose,
}: {
  currentWorld: "town" | "portfolio" | "playtown";
  activeIsland: IslandId;
  visitedIslands: string[];
  discoveredCount: number;
  totalDiscoveries: number;
  onSelectIsland: (id: IslandId) => void;
  onSwitchWorld: (world: "town" | "portfolio" | "playtown") => void;
  onClose: () => void;
}) {
  const [hoveredId, setHoveredId] = useState<IslandId | null>(null);
  const preview = hoveredId ? ISLANDS[hoveredId] : ISLANDS[activeIsland];

  return (
    <div className="glass w-[min(23rem,calc(100vw-2rem))] rounded-3xl p-4 shadow-2xl">
      <div className="flex items-center justify-between border-b border-ink/10 pb-2.5">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.22em] text-peachDeep uppercase">
            World Discovery Map
          </span>
          <p className="text-[11px] text-ash">
            Visited: {visitedIslands.length}/{ISLAND_ORDER.length - 1} · Secrets: {discoveredCount}/{totalDiscoveries}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink cursor-pointer"
          aria-label="Close World Map"
        >
          ✕
        </button>
      </div>

      {/* World Layer Switcher */}
      <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-xl bg-white/75 p-1">
        {(
          [
            { id: "town", label: "Jinix Town" },
            { id: "portfolio", label: "Portfolio" },
            { id: "playtown", label: "Play Town" },
          ] as const
        ).map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => onSwitchWorld(w.id)}
            className={`rounded-lg py-1.5 text-[11px] font-semibold cursor-pointer ${
              currentWorld === w.id ? "bg-ink text-white" : "text-ash hover:text-ink"
            }`}
          >
            {w.label}
          </button>
        ))}
      </div>

      {/* Miniature Isometric Island Grid */}
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {ISLAND_ORDER.filter((id) => id !== "overview").map((id) => {
          const meta = ISLANDS[id];
          const isCurrent = currentWorld === "portfolio" && activeIsland === id;
          const isVisited = visitedIslands.includes(id);
          return (
            <button
              key={id}
              type="button"
              onMouseEnter={() => setHoveredId(id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => {
                if (id === "playtown") {
                  onSwitchWorld("playtown");
                } else {
                  if (currentWorld !== "portfolio") onSwitchWorld("portfolio");
                  onSelectIsland(id);
                }
                onClose();
              }}
              className={`relative flex flex-col items-start rounded-xl border p-2 text-left transition-all cursor-pointer ${
                isCurrent
                  ? "border-ink bg-ink text-white shadow-sm"
                  : "border-ink/10 bg-white/85 text-ink hover:border-peachDeep"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: meta.accent }}
                />
                <span className="text-[9px] font-bold opacity-75">
                  {isCurrent ? "HERE" : isVisited ? "✓" : "•"}
                </span>
              </div>
              <span className="mt-1 truncate w-full font-display text-[11px] font-bold">
                {meta.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected / Hovered Description + Return to Origin */}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-white/85 px-3 py-2.5">
        <div className="min-w-0">
          <p className="truncate font-display text-xs font-bold text-ink">{preview.label}</p>
          <p className="truncate text-[11px] text-ash">{preview.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (currentWorld !== "portfolio") onSwitchWorld("portfolio");
            onSelectIsland("origin");
            onClose();
          }}
          className="shrink-0 rounded-full bg-cream px-3 py-1.5 text-[11px] font-semibold text-ink hover:bg-peach/40 cursor-pointer"
        >
          Origin
        </button>
      </div>
    </div>
  );
}

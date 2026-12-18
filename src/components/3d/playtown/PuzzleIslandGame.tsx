"use client";

import { useState } from "react";

const PUZZLES: Array<{ name: string; size: number; initial: number[] }> = [
  { name: "Level 1 · Starter Cross", size: 3, initial: [0, 1, 0, 1, 1, 1, 0, 1, 0].map((v) => 1 - v) },
  { name: "Level 2 · Corner Echo", size: 3, initial: [0, 1, 1, 1, 0, 1, 1, 1, 0] },
  { name: "Level 3 · 4×4 Logic Grid", size: 4, initial: [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1] },
];

export default function PuzzleIslandGame({ onClose }: { onClose: () => void }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [grid, setGrid] = useState<number[]>([...PUZZLES[0].initial]);
  const [moves, setMoves] = useState(0);
  const [hint, setHint] = useState<string | null>(null);

  const level = PUZZLES[levelIdx];
  const solved = grid.every((v) => v === 1);

  function loadLevel(idx: number) {
    setLevelIdx(idx);
    setGrid([...PUZZLES[idx].initial]);
    setMoves(0);
    setHint(null);
  }

  function toggleTile(idx: number) {
    if (solved) return;
    const n = level.size;
    const r = Math.floor(idx / n);
    const c = idx % n;
    const next = [...grid];
    const flip = (rr: number, cc: number) => {
      if (rr >= 0 && rr < n && cc >= 0 && cc < n) {
        const i = rr * n + cc;
        next[i] = next[i] === 1 ? 0 : 1;
      }
    };
    flip(r, c);
    flip(r - 1, c);
    flip(r + 1, c);
    flip(r, c - 1);
    flip(r, c + 1);
    setGrid(next);
    setMoves((m) => m + 1);
    setHint(null);
  }

  function showHint() {
    const firstOff = grid.findIndex((v) => v === 0);
    if (firstOff >= 0) {
      const r = Math.floor(firstOff / level.size) + 1;
      const c = (firstOff % level.size) + 1;
      setHint(`Try toggling near Row ${r}, Column ${c} (each tap flips its + neighbors).`);
    }
  }

  return (
    <div className="glass w-full max-w-md rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.25em] text-lavenderDeep uppercase">
            Game Island 06
          </span>
          <h2 className="font-display text-xl font-bold text-ink">Puzzle Island</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink cursor-pointer"
          aria-label="Close Puzzle Island"
        >
          ✕
        </button>
      </div>

      <p className="mt-2 text-xs text-ash">
        Light up every tile! Tapping a tile flips it and its 4 neighbors.
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1">
          {PUZZLES.map((p, i) => (
            <button
              key={p.name}
              type="button"
              onClick={() => loadLevel(i)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                levelIdx === i ? "bg-ink text-white" : "bg-white text-ash hover:text-ink"
              }`}
            >
              Lv {i + 1}
            </button>
          ))}
        </div>
        <span className="text-xs font-semibold text-ink">Moves: {moves}</span>
      </div>

      <div
        className="mx-auto mt-4 grid max-w-[260px] gap-2"
        style={{ gridTemplateColumns: `repeat(${level.size}, minmax(0, 1fr))` }}
      >
        {grid.map((val, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => toggleTile(idx)}
            className={`aspect-square rounded-2xl border-2 transition-all cursor-pointer ${
              val === 1
                ? "border-butterDeep bg-butter shadow-sm scale-[1.02]"
                : "border-ink/10 bg-white/80 hover:bg-white"
            }`}
            aria-label={`Tile ${idx + 1} ${val === 1 ? "Lit" : "Unlit"}`}
          />
        ))}
      </div>

      {hint && <p className="mt-3 rounded-xl bg-white/85 px-3 py-2 text-[11px] text-ink">{hint}</p>}

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={showHint}
          className="text-xs font-semibold text-ash hover:text-ink cursor-pointer"
        >
          Hint
        </button>
        {solved ? (
          <button
            type="button"
            onClick={() => loadLevel((levelIdx + 1) % PUZZLES.length)}
            className="rounded-full bg-sageDeep px-5 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Solved in {moves}! Next Level →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => loadLevel(levelIdx)}
            className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

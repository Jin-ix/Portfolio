"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_TARGETS = 10;
const BEST_KEY = "jinix_playtown_reaction_best";

export default function ReactionRushGame({ onClose }: { onClose: () => void }) {
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [times, setTimes] = useState<number[]>([]);
  const [bestAvg, setBestAvg] = useState<number | null>(null);
  const [target, setTarget] = useState<{ x: number; y: number; color: string }>({
    x: 50,
    y: 50,
    color: "#F17F67",
  });
  const spawnedAtRef = useRef(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(BEST_KEY);
      if (saved) setBestAvg(Number(saved));
    } catch {
      // ignore
    }
  }, []);

  const finished = started && round >= TOTAL_TARGETS;
  const avgMs = times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;
  const accuracy = hits + misses > 0 ? Math.round((hits / (hits + misses)) * 100) : 100;

  function spawnNext(nextRound: number) {
    if (nextRound >= TOTAL_TARGETS) return;
    const colors = ["#F17F67", "#53B9E8", "#F5CB59", "#A78BE0", "#ED8FB8"];
    setTarget({
      x: 14 + Math.random() * 72,
      y: 16 + Math.random() * 68,
      color: colors[nextRound % colors.length],
    });
    spawnedAtRef.current = performance.now();
  }

  function startGame() {
    setStarted(true);
    setRound(0);
    setHits(0);
    setMisses(0);
    setTimes([]);
    spawnNext(0);
  }

  function hitTarget(e: React.MouseEvent) {
    e.stopPropagation();
    if (!started || finished) return;
    const dt = Math.round(performance.now() - spawnedAtRef.current);
    const nextTimes = [...times, dt];
    setTimes(nextTimes);
    setHits((h) => h + 1);
    const nextRound = round + 1;
    setRound(nextRound);

    if (nextRound >= TOTAL_TARGETS) {
      const avg = Math.round(nextTimes.reduce((a, b) => a + b, 0) / nextTimes.length);
      setBestAvg((prev) => {
        const nextBest = prev === null || avg < prev ? avg : prev;
        try {
          localStorage.setItem(BEST_KEY, String(nextBest));
        } catch {
          // ignore
        }
        return nextBest;
      });
    } else {
      spawnNext(nextRound);
    }
  }

  const targetSizePx = Math.max(30, 50 - round * 2);

  return (
    <div className="glass w-full max-w-lg rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.25em] text-pink uppercase">
            Game Island 05
          </span>
          <h2 className="font-display text-xl font-bold text-ink">Reaction Rush</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink cursor-pointer"
          aria-label="Close Reaction Rush"
        >
          ✕
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/85 px-4 py-2 text-xs font-semibold text-ink">
        <span>Target: {Math.min(round, TOTAL_TARGETS)} / {TOTAL_TARGETS}</span>
        <span>Avg: {avgMs} ms</span>
        <span>Accuracy: {accuracy}%</span>
        {bestAvg !== null && <span className="text-ash">Best: {bestAvg} ms</span>}
      </div>

      <div
        onClick={() => {
          if (started && !finished) setMisses((m) => m + 1);
        }}
        className="relative mt-4 h-60 w-full overflow-hidden rounded-2xl border border-ink/10 bg-gradient-to-br from-[#F5E9C9] to-[#E6DCF2]"
      >
        {!started ? (
          <div className="flex h-full flex-col items-center justify-center p-4 text-center">
            <p className="text-sm font-semibold text-ink">Tap 10 targets as fast as you can!</p>
            <p className="mt-1 text-xs text-ash">Targets get smaller each round.</p>
            <button
              type="button"
              onClick={startGame}
              className="mt-4 rounded-full bg-ink px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              Start Rush
            </button>
          </div>
        ) : finished ? (
          <div className="flex h-full flex-col items-center justify-center p-4 text-center">
            <p className="font-display text-2xl font-bold text-ink">{avgMs} ms average</p>
            <p className="mt-1 text-xs text-ash">
              Accuracy: {accuracy}% ({hits} hits, {misses} misses)
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-4 rounded-full bg-ink px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              Play Again
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={hitTarget}
            aria-label="Reaction Target"
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              left: `${target.x}%`,
              top: `${target.y}%`,
              width: targetSizePx,
              height: targetSizePx,
              backgroundColor: target.color,
            }}
          />
        )}
      </div>
    </div>
  );
}

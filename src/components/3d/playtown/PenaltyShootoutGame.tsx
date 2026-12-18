"use client";

import { useEffect, useState } from "react";

type ShotZone = "left" | "center" | "right";
type RoundOutcome = "goal" | "saved" | "miss";

const ZONES: Array<{ id: ShotZone; label: string; xPct: number }> = [
  { id: "left", label: "Left", xPct: 22 },
  { id: "center", label: "Center", xPct: 50 },
  { id: "right", label: "Right", xPct: 78 },
];

const TOTAL_ROUNDS = 5;
const BEST_KEY = "jinix_playtown_penalty_best";

export default function PenaltyShootoutGame({ onClose }: { onClose: () => void }) {
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [aim, setAim] = useState<ShotZone>("center");
  const [power, setPower] = useState(68);
  const [shooting, setShooting] = useState(false);
  const [keeperPos, setKeeperPos] = useState<ShotZone>("center");
  const [ballTarget, setBallTarget] = useState<{ x: number; y: number } | null>(null);
  const [outcome, setOutcome] = useState<RoundOutcome | null>(null);
  const [history, setHistory] = useState<RoundOutcome[]>([]);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(BEST_KEY) || "0");
      if (!Number.isNaN(saved)) setBest(saved);
    } catch {
      // ignore
    }
  }, []);

  const finished = history.length >= TOTAL_ROUNDS;

  function takeShot(selectedZone?: ShotZone) {
    if (shooting || finished) return;
    const zone = selectedZone ?? aim;
    setAim(zone);
    setShooting(true);
    setOutcome(null);

    const choices: ShotZone[] = ["left", "center", "right"];
    const keeperDive = choices[Math.floor(Math.random() * choices.length)];
    setKeeperPos(keeperDive);

    const zoneMeta = ZONES.find((z) => z.id === zone)!;
    const isTooStrong = power > 92 || power < 18;
    const res: RoundOutcome = isTooStrong
      ? "miss"
      : keeperDive === zone
        ? "saved"
        : "goal";

    setBallTarget({
      x: zoneMeta.xPct,
      y: isTooStrong && power > 92 ? 10 : 48,
    });

    setTimeout(() => {
      setOutcome(res);
      const nextScore = res === "goal" ? score + 1 : score;
      if (res === "goal") setScore(nextScore);
      const nextHistory = [...history, res];
      setHistory(nextHistory);
      if (nextHistory.length >= TOTAL_ROUNDS && nextScore > best) {
        setBest(nextScore);
        try {
          localStorage.setItem(BEST_KEY, String(nextScore));
        } catch {
          // ignore
        }
      }
      setShooting(false);
    }, 520);
  }

  function nextOrRestart() {
    if (finished) {
      setRound(1);
      setScore(0);
      setHistory([]);
      setOutcome(null);
      setBallTarget(null);
      setKeeperPos("center");
    } else {
      setRound((r) => r + 1);
      setOutcome(null);
      setBallTarget(null);
      setKeeperPos("center");
    }
  }

  return (
    <div className="glass w-full max-w-lg rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.25em] text-peachDeep uppercase">
            Mini-Game 01
          </span>
          <h2 className="font-display text-xl font-bold text-ink">Penalty Shootout</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink hover:bg-peach/40 cursor-pointer"
          aria-label="Close Penalty Shootout"
        >
          ✕
        </button>
      </div>

      {/* Scoreboard */}
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/80 px-4 py-2.5 text-xs font-semibold text-ink">
        <span>Round {Math.min(round, TOTAL_ROUNDS)} / {TOTAL_ROUNDS}</span>
        <span>Goals: {score}</span>
        <span className="text-ash">Best: {best}</span>
      </div>

      {/* Interactive Goal Pitch */}
      <div className="relative mt-4 h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#83C9ED] via-[#B8E6F7] to-[#83B98D] p-3">
        {/* Goal frame */}
        <div className="relative mx-auto mt-2 h-28 w-[84%] rounded-t-xl border-4 border-b-0 border-white bg-white/25 backdrop-blur-[1px]">
          <div className="grid h-full grid-cols-3">
            {ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                disabled={shooting || Boolean(outcome) || finished}
                onClick={() => takeShot(z.id)}
                className={`flex items-start justify-center pt-2 text-[11px] font-bold transition-colors cursor-pointer ${
                  aim === z.id ? "bg-butter/35 text-ink" : "text-ink/60 hover:bg-white/20"
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>

          {/* Goalkeeper */}
          <div
            className="absolute bottom-1 flex h-12 w-10 -translate-x-1/2 items-center justify-center rounded-xl bg-coral text-sm font-bold text-white shadow transition-all duration-300"
            style={{
              left: `${ZONES.find((z) => z.id === keeperPos)?.xPct ?? 50}%`,
            }}
            aria-label="Goalkeeper"
          >
            GK
          </div>
        </div>

        {/* Football */}
        <div
          className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-white shadow-md transition-all duration-500"
          style={{
            left: `${ballTarget ? ballTarget.x : 50}%`,
            top: `${ballTarget ? ballTarget.y : 84}%`,
          }}
        />
      </div>

      {/* Power Control */}
      <div className="mt-4">
        <div className="flex justify-between text-xs font-semibold text-ink">
          <span>Shot Power</span>
          <span>{power}% {power > 92 ? "(Too high!)" : power < 18 ? "(Too weak!)" : ""}</span>
        </div>
        <input
          type="range"
          min={10}
          max={100}
          value={power}
          disabled={shooting || Boolean(outcome) || finished}
          onChange={(e) => setPower(Number(e.target.value))}
          className="mt-1.5 w-full accent-ink"
        />
      </div>

      {/* Round Result / Action */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {Array.from({ length: TOTAL_ROUNDS }).map((_, i) => {
            const h = history[i];
            return (
              <span
                key={i}
                className={`h-3 w-3 rounded-full ${
                  h === "goal" ? "bg-sageDeep" : h === "saved" || h === "miss" ? "bg-coral" : "bg-ink/15"
                }`}
              />
            );
          })}
        </div>

        {outcome || finished ? (
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-bold text-ink">
              {finished
                ? `Final Score: ${score}/${TOTAL_ROUNDS}`
                : outcome === "goal"
                  ? "GOAL!"
                  : outcome === "saved"
                    ? "SAVED!"
                    : "MISSED!"}
            </span>
            <button
              type="button"
              onClick={nextOrRestart}
              className="rounded-full bg-ink px-5 py-2 text-xs font-semibold text-white hover:bg-ink/85 cursor-pointer"
            >
              {finished ? "Play Again" : "Next Kick →"}
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={shooting}
            onClick={() => takeShot()}
            className="rounded-full bg-peachDeep px-6 py-2.5 text-xs font-semibold text-white shadow-sm hover:opacity-95 cursor-pointer disabled:opacity-50"
          >
            {shooting ? "Shooting…" : `Shoot ${aim.toUpperCase()}!`}
          </button>
        )}
      </div>
    </div>
  );
}

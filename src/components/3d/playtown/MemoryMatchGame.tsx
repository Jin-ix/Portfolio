"use client";

import { useEffect, useState } from "react";

interface CardItem {
  uid: number;
  pairId: string;
  label: string;
  badge: string;
  color: string;
  flipped: boolean;
  matched: boolean;
}

const DECK_ITEMS = [
  { pairId: "python", label: "Python", badge: "PY", color: "#83C9ED" },
  { pairId: "ai", label: "AI", badge: "AI", color: "#F2A88E" },
  { pairId: "ml", label: "ML", badge: "ML", color: "#83B98D" },
  { pairId: "db", label: "Database", badge: "DB", color: "#BBA9E8" },
  { pairId: "robot", label: "Robot", badge: "RB", color: "#F5D47C" },
  { pairId: "code", label: "Code", badge: "</>", color: "#A8D9D0" },
  { pairId: "rag", label: "RAG", badge: "RG", color: "#F3B7D2" },
  { pairId: "cloud", label: "Cloud", badge: "CL", color: "#66C8C1" },
];

const BEST_KEY = "jinix_playtown_memory_best";

function buildDeck(pairsCount: number): CardItem[] {
  const chosen = DECK_ITEMS.slice(0, pairsCount);
  const doubled = [...chosen, ...chosen].map((item, idx) => ({
    uid: idx,
    ...item,
    flipped: false,
    matched: false,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export default function MemoryMatchGame({ onClose }: { onClose: () => void }) {
  const [difficulty, setDifficulty] = useState<"easy" | "medium">("easy");
  const [cards, setCards] = useState<CardItem[]>(() => buildDeck(6));
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [bestMoves, setBestMoves] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);

  const pairsCount = difficulty === "easy" ? 6 : 8;
  const allMatched = cards.length > 0 && cards.every((c) => c.matched);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`${BEST_KEY}_${difficulty}`);
      setBestMoves(saved ? Number(saved) : null);
    } catch {
      setBestMoves(null);
    }
  }, [difficulty]);

  useEffect(() => {
    if (allMatched) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [allMatched, difficulty]);

  function resetGame(diff: "easy" | "medium" = difficulty) {
    setDifficulty(diff);
    setCards(buildDeck(diff === "easy" ? 6 : 8));
    setSelected([]);
    setMoves(0);
    setSeconds(0);
    setLocked(false);
  }

  function flipCard(uid: number) {
    if (locked || allMatched) return;
    const card = cards.find((c) => c.uid === uid);
    if (!card || card.flipped || card.matched) return;

    const nextCards = cards.map((c) => (c.uid === uid ? { ...c, flipped: true } : c));
    setCards(nextCards);
    const nextSelected = [...selected, uid];
    setSelected(nextSelected);

    if (nextSelected.length === 2) {
      setLocked(true);
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [aId, bId] = nextSelected;
      const cardA = nextCards.find((c) => c.uid === aId)!;
      const cardB = nextCards.find((c) => c.uid === bId)!;

      if (cardA.pairId === cardB.pairId) {
        const matchedDeck = nextCards.map((c) =>
          c.uid === aId || c.uid === bId ? { ...c, matched: true } : c,
        );
        setCards(matchedDeck);
        setSelected([]);
        setLocked(false);

        if (matchedDeck.every((c) => c.matched)) {
          if (bestMoves === null || nextMoves < bestMoves) {
            setBestMoves(nextMoves);
            try {
              localStorage.setItem(`${BEST_KEY}_${difficulty}`, String(nextMoves));
            } catch {
              // ignore
            }
          }
        }
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.uid === aId || c.uid === bId ? { ...c, flipped: false } : c)),
          );
          setSelected([]);
          setLocked(false);
        }, 650);
      }
    }
  }

  return (
    <div className="glass w-full max-w-lg rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.25em] text-skyDeep uppercase">
            Mini-Game 02
          </span>
          <h2 className="font-display text-xl font-bold text-ink">Tech Memory Match</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink hover:bg-peach/40 cursor-pointer"
          aria-label="Close Memory Match"
        >
          ✕
        </button>
      </div>

      {/* Difficulty & Stats */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/80 px-4 py-2.5 text-xs font-semibold text-ink">
        <div className="flex gap-1.5">
          {(["easy", "medium"] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => resetGame(d)}
              className={`rounded-full px-3 py-1 capitalize transition-colors cursor-pointer ${
                difficulty === d ? "bg-ink text-white" : "bg-cream text-ash hover:text-ink"
              }`}
            >
              {d} ({d === "easy" ? "6" : "8"})
            </button>
          ))}
        </div>
        <span>Moves: {moves}</span>
        <span>Time: {seconds}s</span>
        {bestMoves !== null && <span className="text-ash">Best: {bestMoves}</span>}
      </div>

      {/* Card Grid */}
      <div className="mt-4 grid grid-cols-4 gap-2.5">
        {cards.map((card) => {
          const revealed = card.flipped || card.matched;
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => flipCard(card.uid)}
              className={`flex h-18 flex-col items-center justify-center rounded-2xl border transition-all duration-300 cursor-pointer ${
                revealed
                  ? "border-ink/15 bg-white shadow-sm scale-[1.02]"
                  : "border-ink/10 bg-cream hover:bg-white/90"
              }`}
              style={revealed ? { borderColor: card.color } : undefined}
            >
              {revealed ? (
                <>
                  <span
                    className="rounded-lg px-2 py-0.5 font-display text-xs font-bold text-ink"
                    style={{ backgroundColor: card.color }}
                  >
                    {card.badge}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold text-ink">{card.label}</span>
                </>
              ) : (
                <span className="font-display text-sm font-bold text-smoke">?</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Completion / Replay */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">
          {allMatched ? `Completed in ${moves} moves (${seconds}s)!` : `Match all ${pairsCount} tech pairs`}
        </span>
        <button
          type="button"
          onClick={() => resetGame(difficulty)}
          className="rounded-full bg-ink px-5 py-2 text-xs font-semibold text-white hover:bg-ink/85 cursor-pointer"
        >
          {allMatched ? "Play Again" : "Restart"}
        </button>
      </div>
    </div>
  );
}

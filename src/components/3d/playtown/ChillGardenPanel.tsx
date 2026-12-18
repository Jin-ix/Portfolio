"use client";

import { useState } from "react";

const POND_FINDS = [
  "Spotted a calm pastel koi swimming by",
  "Reeled in a tiny origami paper boat",
  "Found a floating pink lotus blossom",
  "Watched ripples shimmer across the turquoise pond",
];

export default function ChillGardenPanel({
  sitting,
  onToggleSit,
  audioEnabled,
  onToggleAudio,
  onClose,
}: {
  sitting: boolean;
  onToggleSit: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onClose: () => void;
}) {
  const [fishing, setFishing] = useState(false);
  const [pondNote, setPondNote] = useState<string | null>(null);

  function castLine() {
    if (fishing) return;
    setFishing(true);
    setPondNote("Casting a gentle line into the pond…");
    setTimeout(() => {
      const msg = POND_FINDS[Math.floor(Math.random() * POND_FINDS.length)];
      setPondNote(msg);
      setFishing(false);
    }, 1200);
  }

  return (
    <div className="glass w-full max-w-md rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.25em] text-sageDeep uppercase">
            Relaxing Area
          </span>
          <h2 className="font-display text-xl font-bold text-ink">Chill Garden</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink hover:bg-peach/40 cursor-pointer"
          aria-label="Close Chill Garden"
        >
          ✕
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-ash">
        Take a quiet pause by the turquoise pond, watch the butterflies drift over the flowers, or
        listen to the gentle breeze.
      </p>

      <div className="mt-5 grid gap-2.5">
        <button
          type="button"
          onClick={onToggleSit}
          className={`rounded-2xl px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
            sitting ? "bg-ink text-white" : "bg-white/85 text-ink hover:bg-white"
          }`}
        >
          {sitting ? "Sitting on Garden Bench (click to stand)" : "Sit on Garden Bench"}
        </button>

        <button
          type="button"
          onClick={castLine}
          disabled={fishing}
          className="rounded-2xl bg-sky/45 px-4 py-3 text-left text-xs font-semibold text-ink transition-colors hover:bg-sky/70 cursor-pointer disabled:opacity-60"
        >
          {fishing ? "Listening to pond ripples…" : "Fish in the Pond"}
        </button>

        <button
          type="button"
          onClick={onToggleAudio}
          className="rounded-2xl bg-cream px-4 py-3 text-left text-xs font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
        >
          {audioEnabled ? "Ambient Breeze & Birds: On" : "Ambient Breeze & Birds: Off (click to enable)"}
        </button>
      </div>

      {pondNote && (
        <p className="mt-4 rounded-2xl bg-white/85 px-4 py-3 text-xs font-medium text-ink">
          {pondNote}
        </p>
      )}
    </div>
  );
}

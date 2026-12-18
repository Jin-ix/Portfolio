"use client";

import { useState } from "react";
import type { AvatarMood } from "./CartoonAvatar";
import type { IslandId } from "./types";

export function PhotoModeOverlay({
  activeIsland,
  avatarMood,
  onSelectMood,
  onSelectIsland,
  onExit,
}: {
  activeIsland: IslandId;
  avatarMood: AvatarMood;
  onSelectMood: (mood: AvatarMood) => void;
  onSelectIsland: (id: IslandId) => void;
  onExit: () => void;
}) {
  const [hideHud, setHideHud] = useState(false);
  const [flash, setFlash] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  function capturePhoto() {
    const canvas = document.querySelector("canvas");
    if (!canvas) {
      setStatus("3D canvas unavailable.");
      return;
    }
    try {
      setFlash(true);
      setTimeout(() => setFlash(false), 260);
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `jinix-world-${activeIsland}.png`;
      link.href = dataUrl;
      link.click();
      setStatus("Saved screenshot!");
      setTimeout(() => setStatus(null), 2200);
    } catch {
      setStatus("Browser blocked canvas capture.");
    }
  }

  return (
    <>
      {flash && <div className="pointer-events-none fixed inset-0 z-[160] bg-white/85" />}

      {hideHud ? (
        <div className="fixed right-4 bottom-4 z-50 flex gap-2">
          <button
            type="button"
            onClick={capturePhoto}
            className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white shadow-lg cursor-pointer"
          >
            Capture
          </button>
          <button
            type="button"
            onClick={() => setHideHud(false)}
            className="glass rounded-full px-4 py-2.5 text-xs font-semibold text-ink cursor-pointer"
          >
            Show Controls
          </button>
        </div>
      ) : (
        <div className="glass fixed bottom-5 left-1/2 z-50 flex w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 flex-col gap-3 rounded-3xl p-4 shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold tracking-wider text-ink uppercase">
              Photo Mode · Drag to Orbit · Scroll to Zoom
            </span>
            <button
              type="button"
              onClick={onExit}
              className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-ink hover:bg-peach/40 cursor-pointer"
            >
              Exit
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-ash">Pose:</span>
            {(["idle", "wave", "point", "celebrate"] as AvatarMood[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onSelectMood(m)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize cursor-pointer ${
                  avatarMood === m ? "bg-ink text-white" : "bg-white text-ink"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-ash">Preset:</span>
            {(
              [
                { id: "overview", label: "Wide Archipelago" },
                { id: "origin", label: "Origin Studio" },
                { id: "research", label: "Research Citadel" },
                { id: "prehab", label: "Prehab Stadium" },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectIsland(p.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                  activeIsland === p.id ? "bg-deepTeal text-white" : "bg-white text-ink"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-ink/10 pt-2.5">
            <button
              type="button"
              onClick={() => setHideHud(true)}
              className="text-xs font-semibold text-ash hover:text-ink cursor-pointer"
            >
              Hide UI
            </button>
            <div className="flex items-center gap-2">
              {status && <span className="text-xs font-semibold text-deepTeal">{status}</span>}
              <button
                type="button"
                onClick={capturePhoto}
                className="rounded-full bg-peachDeep px-5 py-2 text-xs font-semibold text-white shadow cursor-pointer"
              >
                Capture PNG
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

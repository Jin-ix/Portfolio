"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { WorldErrorBoundary } from "./WorldErrorBoundary";

const JinixTownScene = dynamic(() => import("./JinixTownScene"), {
  ssr: false,
  loading: () => (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: "#9BD6F2" }}
    >
      <span className="font-display text-xs font-semibold tracking-[0.3em] text-ink/75 uppercase">
        Loading Jinix Town…
      </span>
    </div>
  ),
});

const IsometricWorldScene = dynamic(() => import("./IsometricWorldScene"), {
  ssr: false,
  loading: () => (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: "#9BD6F2" }}
    >
      <span className="font-display text-xs font-semibold tracking-[0.3em] text-ink/75 uppercase">
        Loading 3D World…
      </span>
    </div>
  ),
});

const PlayTownScene = dynamic(() => import("../playtown/PlayTownScene"), {
  ssr: false,
  loading: () => (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: "#9BD6F2" }}
    >
      <span className="font-display text-xs font-semibold tracking-[0.3em] text-ink/75 uppercase">
        Loading Play Town…
      </span>
    </div>
  ),
});

export type ActiveWorld = "town" | "portfolio" | "playtown";

/**
 * Coordinates the multi-world experience:
 * 1. Introductory Jinix Town ("town")
 * 2. Main Interactive 3D Portfolio ("portfolio")
 * 3. Jinix Play Town ("playtown")
 * Lazy-loads only the active world with a recoverable Error Boundary.
 */
export function TwoWorldExperience({
  onOpenCompanion,
}: {
  onOpenCompanion: () => void;
}) {
  const [world, setWorld] = useState<ActiveWorld>("town");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramWorld = params.get("world");
    if (paramWorld === "portfolio" || paramWorld === "town" || paramWorld === "playtown") {
      setWorld(paramWorld);
      sessionStorage.setItem("jinix_world", paramWorld);
      return;
    }
    const saved = sessionStorage.getItem("jinix_world");
    if (saved === "portfolio" || saved === "town" || saved === "playtown") {
      setWorld(saved);
    }
  }, []);

  const switchWorld = useCallback((next: ActiveWorld) => {
    sessionStorage.setItem("jinix_world", next);
    setWorld(next);
  }, []);

  return (
    <WorldErrorBoundary key={`${world}-${retryKey}`} onRetry={() => setRetryKey((k) => k + 1)}>
      {world === "town" && (
        <JinixTownScene
          onEnterPortfolio={() => switchWorld("portfolio")}
          onEnterPlayTown={() => switchWorld("playtown")}
        />
      )}

      {world === "playtown" && (
        <PlayTownScene onReturnToMain={() => switchWorld("town")} />
      )}

      {world === "portfolio" && (
        <IsometricWorldScene
          onOpenCompanion={onOpenCompanion}
          onReturnToTown={() => switchWorld("town")}
          onSwitchWorld={switchWorld}
        />
      )}
    </WorldErrorBoundary>
  );
}

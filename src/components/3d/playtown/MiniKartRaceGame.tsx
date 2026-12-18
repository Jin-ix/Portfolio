"use client";

import { useEffect, useRef, useState } from "react";

const BEST_KEY = "jinix_playtown_kart_best";

export default function MiniKartRaceGame({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lap, setLap] = useState(1);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestTime, setBestTime] = useState<number | null>(null);
  const [runId, setRunId] = useState(0);

  const keys = useRef<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(BEST_KEY);
      if (saved) setBestTime(Number(saved));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      keys.current[e.code] = true;
    };
    const onUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let anim = 0;
    let x = 220;
    let y = 198;
    let angle = 0;
    let speed = 0;
    let currentLap = 1;
    let passedHalf = false;
    let isDone = false;
    const startTime = performance.now();

    const loop = (now: number) => {
      const sec = (now - startTime) / 1000;
      if (!isDone) setElapsed(sec);

      const k = keys.current;
      const gas = k["KeyW"] || k["ArrowUp"];
      const brake = k["KeyS"] || k["ArrowDown"];
      const left = k["KeyA"] || k["ArrowLeft"];
      const right = k["KeyD"] || k["ArrowRight"];

      if (!isDone) {
        if (gas) speed = Math.min(3.3, speed + 0.12);
        else if (brake) speed = Math.max(-1.2, speed - 0.14);
        else speed *= 0.96;

        if (Math.abs(speed) > 0.15) {
          const dir = speed >= 0 ? 1 : -1;
          if (left) angle -= 0.055 * dir;
          if (right) angle += 0.055 * dir;
        }

        // Off-track grass slowdown
        const dx = (x - 220) / 160;
        const dy = (y - 130) / 82;
        const dist = Math.hypot(dx, dy);
        const onTrack = dist >= 0.58 && dist <= 1.18;
        const effSpeed = onTrack ? speed : speed * 0.55;

        x = Math.max(20, Math.min(420, x + Math.cos(angle) * effSpeed));
        y = Math.max(20, Math.min(240, y + Math.sin(angle) * effSpeed));

        // Checkpoint & finish line
        if (y < 75 && Math.abs(x - 220) < 45) passedHalf = true;
        if (passedHalf && y > 175 && Math.abs(x - 220) < 28) {
          passedHalf = false;
          if (currentLap >= 3) {
            isDone = true;
            setFinished(true);
            setBestTime((prev) => {
              const nextBest = prev === null || sec < prev ? sec : prev;
              try {
                localStorage.setItem(BEST_KEY, nextBest.toFixed(2));
              } catch {
                // ignore
              }
              return nextBest;
            });
          } else {
            currentLap += 1;
            setLap(currentLap);
          }
        }
      }

      // Draw track
      ctx.fillStyle = "#7CCB91";
      ctx.fillRect(0, 0, 440, 260);

      // Outer asphalt
      ctx.beginPath();
      ctx.ellipse(220, 130, 185, 95, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#4A5260";
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#F5E9C9";
      ctx.stroke();

      // Inner grass
      ctx.beginPath();
      ctx.ellipse(220, 130, 95, 48, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#7CCB91";
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#F17F67";
      ctx.stroke();

      // Start/Finish line
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(216, 178, 8, 47);

      // Kart
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = "#F17F67";
      ctx.fillRect(-12, -8, 24, 16);
      ctx.fillStyle = "#F5CB59";
      ctx.fillRect(-4, -5, 10, 10);
      ctx.restore();

      anim = requestAnimationFrame(loop);
    };

    anim = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(anim);
  }, [runId]);

  function restart() {
    setLap(1);
    setElapsed(0);
    setFinished(false);
    setRunId((r) => r + 1);
  }

  return (
    <div className="glass w-full max-w-lg rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.25em] text-coral uppercase">
            Game Island 04
          </span>
          <h2 className="font-display text-xl font-bold text-ink">Mini Kart Race</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink cursor-pointer"
          aria-label="Close Mini Kart Race"
        >
          ✕
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-2xl bg-white/85 px-4 py-2 text-xs font-semibold text-ink">
        <span>Lap {lap} / 3</span>
        <span>Time: {elapsed.toFixed(1)}s</span>
        {bestTime !== null && <span className="text-ash">Best: {bestTime.toFixed(1)}s</span>}
      </div>

      <canvas
        ref={canvasRef}
        width={440}
        height={260}
        className="mt-3 w-full rounded-2xl border border-ink/10"
      />

      {/* Mobile Touch Controls */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onPointerDown={() => (keys.current["ArrowLeft"] = true)}
            onPointerUp={() => (keys.current["ArrowLeft"] = false)}
            onPointerLeave={() => (keys.current["ArrowLeft"] = false)}
            className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-ink active:bg-butter"
          >
            ←
          </button>
          <button
            type="button"
            onPointerDown={() => (keys.current["ArrowRight"] = true)}
            onPointerUp={() => (keys.current["ArrowRight"] = false)}
            onPointerLeave={() => (keys.current["ArrowRight"] = false)}
            className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-ink active:bg-butter"
          >
            →
          </button>
        </div>

        <span className="hidden text-[11px] text-ash sm:inline">WASD or Arrow keys to drive</span>

        <div className="flex gap-1.5">
          <button
            type="button"
            onPointerDown={() => (keys.current["ArrowDown"] = true)}
            onPointerUp={() => (keys.current["ArrowDown"] = false)}
            onPointerLeave={() => (keys.current["ArrowDown"] = false)}
            className="rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-ink active:bg-coral/40"
          >
            Brake
          </button>
          <button
            type="button"
            onPointerDown={() => (keys.current["ArrowUp"] = true)}
            onPointerUp={() => (keys.current["ArrowUp"] = false)}
            onPointerLeave={() => (keys.current["ArrowUp"] = false)}
            className="rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white active:opacity-80"
          >
            Gas
          </button>
        </div>
      </div>

      {finished && (
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-butter/50 px-4 py-2.5 text-xs font-bold text-ink">
          <span>Finished 3 Laps in {elapsed.toFixed(2)}s!</span>
          <button
            type="button"
            onClick={restart}
            className="rounded-full bg-ink px-4 py-1.5 text-white cursor-pointer"
          >
            Race Again
          </button>
        </div>
      )}
    </div>
  );
}

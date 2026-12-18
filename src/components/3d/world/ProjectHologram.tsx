"use client";

import { Html } from "@react-three/drei";
import Link from "next/link";
import { ISLANDS, type IslandId } from "./types";

const HOLOGRAM_DATA: Partial<
  Record<
    IslandId,
    {
      badge: string;
      title: string;
      metrics: string[];
      bars: Array<{ label: string; pct: number; color: string }>;
      href: string;
      cta: string;
    }
  >
> = {
  prehab: {
    badge: "SPORTS AI · DIGITAL TWIN",
    title: "PREHAB — Injury-Risk Prediction",
    metrics: ["YOLOv8 Pose", "BiGRU + GNN", "SHAP XAI"],
    bars: [
      { label: "ACWR Load", pct: 76, color: "#369B78" },
      { label: "Recovery", pct: 84, color: "#53B9E8" },
      { label: "SHAP Fit", pct: 68, color: "#F3A36F" },
    ],
    href: "/projects/prehab",
    cta: "Open Case Study →",
  },
  matrimony: {
    badge: "REAL-TIME SOCIAL · DIGITAL TWIN",
    title: "Indian Catholic Matrimony",
    metrics: ["React 19", "Socket.IO", "Kitchen-Table Chat"],
    bars: [
      { label: "Matches", pct: 86, color: "#ED8FB8" },
      { label: "Live Chat", pct: 92, color: "#53B9E8" },
      { label: "Profiles", pct: 80, color: "#F3A36F" },
    ],
    href: "/projects/indian-catholic-matrimony",
    cta: "Open Case Study →",
  },
  mymoney: {
    badge: "FINTECH · MYMONEY 2.0",
    title: "MYMONEY 2.0 — Financial Intelligence",
    metrics: ["React 19 + Zustand", "Rule-Based Coach", "Supabase RLS"],
    bars: [
      { label: "Needs 50%", pct: 78, color: "#7CCB91" },
      { label: "Wants 30%", pct: 56, color: "#F5CB59" },
      { label: "Savings 20%", pct: 86, color: "#53B9E8" },
    ],
    href: "/projects/mymoney",
    cta: "Open Case Study →",
  },
  parkinsons: {
    badge: "HEALTHCARE AI · VOICE BIOMARKERS",
    title: "Parkinson's Voice Biomarkers",
    metrics: ["SMOTE", "StackingClassifier", "SHAP XAI"],
    bars: [
      { label: "Acoustic", pct: 84, color: "#53B9E8" },
      { label: "Ensemble", pct: 88, color: "#A78BE0" },
      { label: "SHAP Fit", pct: 80, color: "#35BDB0" },
    ],
    href: "/projects/parkinsons-voice-biomarkers",
    cta: "Open Case Study →",
  },
  research: {
    badge: "RESEARCH CITADEL · 4 PAPERS",
    title: "Verified Publications & Voice AI",
    metrics: ["ICSDSA 2026 Accepted", "ICASET 2026 Published", "NSCETIT Published"],
    bars: [
      { label: "XAI SHAP", pct: 85, color: "#A78BE0" },
      { label: "Voice", pct: 80, color: "#ED8FB8" },
      { label: "Wearable", pct: 76, color: "#53B9E8" },
    ],
    href: "/research",
    cta: "Open Research Archive →",
  },
};

export function ProjectHologram({
  activeIsland,
  visible,
}: {
  activeIsland: IslandId;
  visible: boolean;
}) {
  if (!visible) return null;
  const data = HOLOGRAM_DATA[activeIsland];
  if (!data) return null;
  const pos = ISLANDS[activeIsland].position;

  return (
    <Html position={[pos[0], pos[1] + 2.85, pos[2]]} center distanceFactor={14}>
      <div className="w-60 rounded-2xl border border-white/60 bg-white/88 p-3.5 shadow-[0_14px_38px_rgba(48,52,59,0.16)] backdrop-blur-md">
        <p className="font-display text-[9px] font-bold tracking-[0.2em] text-deepTeal uppercase">
          {data.badge}
        </p>
        <p className="mt-1 font-display text-xs font-bold text-ink leading-snug">{data.title}</p>

        {/* Mini visual bars */}
        <div className="mt-2.5 space-y-1.5">
          {data.bars.map((b) => (
            <div key={b.label} className="flex items-center gap-2 text-[10px]">
              <span className="w-14 shrink-0 font-medium text-ash">{b.label}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${b.pct}%`, backgroundColor: b.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1">
          {data.metrics.map((m) => (
            <span
              key={m}
              className="rounded-full bg-cream px-2 py-0.5 text-[9px] font-semibold text-ink"
            >
              {m}
            </span>
          ))}
        </div>

        <Link
          href={data.href}
          className="mt-2.5 block rounded-xl bg-ink py-1.5 text-center text-[10px] font-semibold text-white hover:bg-ink/85"
        >
          {data.cta}
        </Link>
      </div>
    </Html>
  );
}

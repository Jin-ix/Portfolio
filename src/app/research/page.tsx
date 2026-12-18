"use client";

import { useState } from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { PAPERS } from "@/data/research";
import type { PublicationStatus } from "@/types";

const STATUS_STYLE: Record<PublicationStatus, string> = {
  Published: "border-skyDeep/50 text-ink bg-sky/40",
  Accepted: "border-peachDeep/60 text-ink bg-peach/45",
  "Under Review": "border-ink/15 text-ash bg-cream",
  Presented: "border-skyDeep/50 text-ink bg-sky/40",
  Completed: "border-ink/15 text-ash bg-cream",
};

const CATEGORIES = [
  { id: "all", label: "All Research" },
  { id: "sports", label: "Sports AI & Injury-Risk" },
  { id: "xai", label: "Explainable AI" },
  { id: "voice", label: "Voice & Biomedical Signals" },
  { id: "healthcare", label: "Healthcare AI & Clinical ML" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

function matchesCategory(domains: string[], cat: CategoryId): boolean {
  if (cat === "all") return true;
  const joined = domains.join(" ").toLowerCase();
  if (cat === "sports") return joined.includes("sports") || joined.includes("training-load");
  if (cat === "xai") return joined.includes("explainable") || joined.includes("shap");
  if (cat === "voice") return joined.includes("voice") || joined.includes("parkinson");
  if (cat === "healthcare") return joined.includes("healthcare") || joined.includes("clinical") || joined.includes("heart");
  return true;
}

export default function ResearchPage() {
  const [category, setCategory] = useState<CategoryId>("all");
  const filtered = PAPERS.filter((p) => matchesCategory(p.domains, category));

  return (
    <div className="section-shell mx-auto max-w-[1600px] px-5 md:px-10">
      <SectionHeader
        index="04"
        kicker="Signature Research Archive"
        title="The Research Citadel"
        description="Conference contributions across explainable AI, sports injury-risk prediction, biomedical voice signal processing and clinical machine learning. Statuses are stated exactly as verified — accepted work is never presented as journal publication."
      />

      {/* Category Filter */}
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter research by category">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              category === c.id
                ? "bg-ink text-white shadow-sm"
                : "border border-ink/12 bg-white text-ash hover:text-ink"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Papers List */}
      <div className="space-y-6">
        {filtered.map((paper, i) => (
          <Reveal key={paper.slug} delay={i * 0.05}>
            <Link
              href={`/research/${paper.slug}`}
              className="group block rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_8px_24px_rgba(48,52,59,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-peachDeep/60 hover:shadow-md md:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${STATUS_STYLE[paper.status]}`}
                >
                  {paper.status}
                </span>
                <span className="font-display text-xs tracking-[0.2em] text-smoke uppercase">
                  {paper.venue} · {paper.year}
                </span>
              </div>

              <h2 className="mt-4 max-w-4xl font-display text-xl leading-snug font-semibold text-ink transition-colors group-hover:text-peachDeep md:text-2xl">
                {paper.title}
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ash">{paper.abstract}</p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {paper.domains.slice(0, 4).map((d) => (
                    <span key={d} className="rounded-md bg-cream px-2.5 py-1 text-xs font-medium text-ink/80">
                      {d}
                    </span>
                  ))}
                </div>
                <span className="font-display text-sm font-semibold text-ink transition-all group-hover:text-peachDeep">
                  Read full entry →
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      {/* Research Milestone Timeline & Future Directions */}
      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="font-display text-xs font-bold tracking-[0.25em] text-peachDeep uppercase">
              Research Milestone Timeline
            </h2>
            <ol className="mt-6 space-y-5 border-l border-ink/12 pl-5">
              <li>
                <span className="font-display text-xs font-bold text-ink">2025 · AIST 2025 (Springer)</span>
                <p className="mt-1 text-sm text-ash">
                  Heart failure ML vs. deep learning comparative evaluation — currently Under Review.
                </p>
              </li>
              <li>
                <span className="font-display text-xs font-bold text-ink">2026 · NSCETIT</span>
                <p className="mt-1 text-sm text-ash">
                  Stacked ensemble framework for Parkinson&apos;s detection from voice biomarkers — Published.
                </p>
              </li>
              <li>
                <span className="font-display text-xs font-bold text-ink">2026 · ICASET 2026, Bangalore</span>
                <p className="mt-1 text-sm text-ash">
                  Explainable AI (SHAP) for sports injury-risk assessment — Published.
                </p>
              </li>
              <li>
                <span className="font-display text-xs font-bold text-ink">2026 · ICSDSA 2026, Chennai (Springer)</span>
                <p className="mt-1 text-sm text-ash">
                  ML framework for injury-risk prediction from wearable & training-load data — Accepted.
                </p>
              </li>
            </ol>
          </section>
        </Reveal>

        <Reveal delay={0.08}>
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="font-display text-xs font-bold tracking-[0.25em] text-peachDeep uppercase">
              Research Interests & Future Directions
            </h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ash">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-peachDeep" />
                <span>Athlete digital twins combining wearable load, recovery and pose-derived biomechanics.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-skyDeep" />
                <span>Faithful post-hoc & intrinsic explainability (SHAP) for clinical and coaching trust.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lavenderDeep" />
                <span>Non-invasive acoustic & biomedical signal screening with rigorous external validation.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sageDeep" />
                <span>Grounded retrieval-augmented generation (RAG) over domain-restricted technical corpora.</span>
              </li>
            </ul>
          </section>
        </Reveal>
      </div>
    </div>
  );
}

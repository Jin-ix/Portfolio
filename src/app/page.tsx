"use client";

import { useState } from "react";
import Link from "next/link";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { TwoWorldExperience } from "@/components/3d/scenes/TwoWorldExperience";
import { EchoChat } from "@/components/assistant/EchoChat";
import { PROFILE } from "@/data/profile";
import { PAPERS } from "@/data/research";

/**
 * Home — Isometric 3D miniature portfolio world + Standard Portfolio index.
 */
export default function HomePage() {
  const webgl = useWebGLSupport();
  const [companionOpen, setCompanionOpen] = useState(false);

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-cream">
      {/* Two-World 3D Experience (Jinix Town -> Main Portfolio) */}
      <section className="relative w-full" style={{ height: "min(94vh, 900px)", background: "#9BE0EC" }}>
        {webgl ? (
          <TwoWorldExperience onOpenCompanion={() => setCompanionOpen(true)} />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center px-6"
            style={{ background: "linear-gradient(#DCEFF8,#F7F3EA)" }}
          >
            <div className="glass max-w-md rounded-3xl p-8 text-center">
              <p className="font-display text-xs font-semibold tracking-[0.3em] text-ash uppercase">
                Standard Portfolio Mode
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold text-ink">
                {PROFILE.name}
              </h1>
              <p className="mt-2 text-sm text-ash">
                WebGL is unavailable in this browser — explore the full portfolio below or via the
                navigation menu.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <a
                  href="#standard-portfolio"
                  className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white"
                >
                  View Portfolio
                </a>
                <Link
                  href="/projects"
                  className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-xs font-semibold text-ink"
                >
                  Projects
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Inline AI Companion Modal when clicking the 3D Echo Robot */}
      {companionOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/25 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Echo AI Companion"
        >
          <div className="w-full max-w-2xl">
            <div className="mb-2 flex justify-end gap-2">
              <Link
                href="/echo"
                className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm hover:bg-cream"
              >
                Open /echo page →
              </Link>
              <button
                type="button"
                onClick={() => setCompanionOpen(false)}
                className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-ink shadow-sm hover:bg-peach/40 cursor-pointer"
              >
                Close ✕
              </button>
            </div>
            <EchoChat />
          </div>
        </div>
      )}

      {/* Featured Research Section (Signature Priority) */}
      <section
        id="featured-research"
        aria-label="Featured research"
        className="relative border-b border-ink/8 bg-white/60 px-5 py-16 md:px-10 md:py-22"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-[11px] font-semibold tracking-[0.3em] text-peachDeep uppercase">
                Signature Focus · Research Citadel
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl">
                Featured Research & Publications
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ash">
                Explainable AI, sports injury-risk prediction, biomedical voice analysis and clinical machine learning.
              </p>
            </div>
            <Link
              href="/research"
              className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-ink/85"
            >
              Explore Research Archive →
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {PAPERS.map((paper) => (
              <Link
                key={paper.slug}
                href={`/research/${paper.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_6px_20px_rgba(48,52,59,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-peachDeep/60 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase ${
                        paper.status === "Accepted"
                          ? "bg-peach/50 text-ink"
                          : paper.status === "Published"
                            ? "bg-sky/50 text-ink"
                            : "bg-cream text-ash"
                      }`}
                    >
                      {paper.status}
                    </span>
                    <span className="font-display text-[11px] tracking-[0.18em] text-smoke uppercase">
                      {paper.venueShort} · {paper.year}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-peachDeep">
                    {paper.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ash">{paper.abstract}</p>
                </div>
                <div className="mt-4 flex items-center justify-between pt-2 text-xs font-semibold text-ink/75 group-hover:text-peachDeep">
                  <span>{paper.domains.slice(0, 2).join(" · ")}</span>
                  <span>Read entry →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Standard Portfolio Section */}
      <section
        id="standard-portfolio"
        aria-label="Standard portfolio sections"
        className="relative px-5 py-20 md:px-10 md:py-28 bg-cream"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-display text-[11px] font-semibold tracking-[0.3em] text-smoke uppercase">
                Standard Portfolio
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl">
                Explore Every Section
              </h2>
            </div>
            <span className="font-display text-[11px] tracking-[0.25em] text-smoke uppercase">
              All routes accessible directly
            </span>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { index: "01", label: "About", desc: "Background, education & engineering principles.", href: "/about", color: "#BBDCF1" },
              { index: "02", label: "Projects", desc: "Prehab, Matrimony, MyMoney & Parkinson's Voice AI.", href: "/projects", color: "#F2C5AC" },
              { index: "03", label: "Research", desc: "Verified papers & conference work.", href: "/research", color: "#D8CBEF" },
              { index: "04", label: "Skills", desc: "Technical toolkit mapped to projects.", href: "/skills", color: "#BDD2BE" },
              { index: "05", label: "Experience", desc: "Internship, freelance & academic leadership.", href: "/experience", color: "#F2E2A9" },
              { index: "06", label: "Echo AI", desc: "Ask my grounded portfolio assistant.", href: "/echo", color: "#BBDCF1" },
              { index: "07", label: "Contact", desc: "Email, LinkedIn, GitHub & message form.", href: "/contact", color: "#F2C5AC" },
              { index: "08", label: "Resume", desc: "Download the verified PDF.", href: PROFILE.resumePath, color: "#D8CBEF", download: true },
            ].map((item) => (
              <li key={item.index}>
                <Link
                  href={item.href}
                  {...(item.download ? { download: true } : {})}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-ink/8 bg-white p-6 shadow-[0_8px_24px_rgba(48,52,59,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full font-display text-[11px] font-bold text-ink"
                        style={{ backgroundColor: item.color }}
                      >
                        {item.index}
                      </span>
                      <span className="text-xs text-smoke transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.label}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ash">{item.desc}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

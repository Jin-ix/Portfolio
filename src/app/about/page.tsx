import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { EDUCATION, PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jinix Chacko — AI/ML Engineer and Computer Science postgraduate working across explainable AI, healthcare AI and sports science.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "Explain before you predict",
    body: "A risk score nobody can interpret is not a decision. Explainability is part of the system, not a layer added afterwards.",
  },
  {
    title: "Honesty in evidence",
    body: "Synthetic experiments are labelled as such, metrics are only published when reproducible, and conference status is stated exactly as it is.",
  },
  {
    title: "Research to runtime",
    body: "Models earn their place by surviving the path from notebook to API to interface — with types, tests and deployment in between.",
  },
];

export default function AboutPage() {
  return (
    <div className="section-shell mx-auto max-w-[1600px] px-5 md:px-10">
      <SectionHeader
        index="02"
        kicker="Professional Identity"
        title="About Jinix"
        description={PROFILE.summary}
      />

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="space-y-14">
          {/* Positioning */}
          <Reveal>
            <div className="glass rounded-2xl p-6 md:p-8">
              <h2 className="font-display text-sm font-bold tracking-[0.2em] text-ember uppercase">
                Positioning
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-bone">
                AI/ML Engineer · Research-oriented developer · Computer Science — Data Science.
              </p>
              <p className="mt-3 leading-relaxed text-ash">
                Work spans explainable machine learning, sports injury-risk prediction, healthcare
                AI, biomedical signal processing and applied knowledge systems — always with an eye
                toward systems that ship, not just models that score.
              </p>
            </div>
          </Reveal>

          {/* How he works */}
          <div>
            <Reveal>
              <h2 className="font-display text-sm font-bold tracking-[0.2em] text-ember uppercase">
                How I work
              </h2>
            </Reveal>
            <ul className="mt-6 space-y-px overflow-hidden rounded-2xl border border-ink/8 bg-cream/80">
              {PRINCIPLES.map((p, i) => (
                <li key={p.title}>
                  <Reveal delay={i * 0.06}>
                    <div className="bg-charcoal p-6 transition-colors hover:bg-graphite">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-xs text-smoke">
                          0{i + 1}
                        </span>
                        <div>
                          <h3 className="font-display font-semibold text-bone">{p.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-ash">{p.body}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div>
            <Reveal>
              <h2 className="font-display text-sm font-bold tracking-[0.2em] text-ember uppercase">
                Education
              </h2>
            </Reveal>
            {EDUCATION.map((edu) => (
              <Reveal key={edu.degree} delay={0.08}>
                <div className="mt-6 glass rounded-2xl p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-bone">
                      {edu.degree}
                    </h3>
                    <span className="font-display text-xs tracking-widest text-frost">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-ash">
                    {edu.institution} · {edu.university}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {edu.focus.map((f) => (
                      <span
                        key={f}
                        className="rounded-md border border-ink/10 bg-white/80 px-2.5 py-1 text-xs text-ash"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                  {edu.note && (
                    <p className="mt-5 border-t border-ink/8 pt-4 text-sm leading-relaxed text-smoke">
                      {edu.note}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Portrait column */}
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal delay={0.12}>
            <div className="group relative overflow-hidden rounded-2xl border border-ink/10">
              <Image
                src="/images/profile.png"
                alt="Portrait of Jinix Chacko"
                width={720}
                height={960}
                priority
                className="aspect-[3/4] w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                <span className="font-display text-xs tracking-[0.25em] text-bone uppercase">
                  {PROFILE.location}
                </span>
                <span className="flex items-center gap-2 font-display text-[10px] tracking-widest text-frost">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-frost" />
                  OPEN TO WORK
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-6 space-y-3">
              <a
                href={PROFILE.resumePath}
                download
                className="block rounded-xl bg-ember px-5 py-3.5 text-center text-sm font-semibold text-obsidian transition-colors hover:bg-peachDeep"
              >
                Download Resume
              </a>
              <div className="grid grid-cols-2 gap-3">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noopener noreferrer" : undefined}
                    className="rounded-xl border border-ink/12 px-4 py-3 text-center text-sm text-ash transition-colors hover:border-ember/50 hover:text-bone"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}

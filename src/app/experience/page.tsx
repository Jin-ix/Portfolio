import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CERTIFICATIONS, EXPERIENCE } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Experience, academic leadership and certifications of Jinix Chacko — Meganous Innovations internship, freelance AI work and professional certificates.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="section-shell mx-auto max-w-[1600px] px-5 md:px-10">
      <SectionHeader
        index="06"
        kicker="Career Timeline"
        title="Experience & Credentials"
        description="Internship, freelance practice and academic leadership — plus the professional certifications that underpin the data and ML skill set."
      />

      <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        {/* Timeline */}
        <ol className="relative space-y-10 border-l border-ink/10 pl-8">
          {EXPERIENCE.map((item, i) => (
            <li key={item.id}>
              <Reveal delay={i * 0.06}>
                <span
                  aria-hidden
                  className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full border-2 border-ember bg-obsidian"
                />
                <div className="group">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-xs tracking-[0.2em] text-frost uppercase">
                      {item.period}
                    </span>
                    <span className="text-xs text-smoke">{item.type}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-bone md:text-2xl">
                    {item.role}
                  </h2>
                  <p className="mt-1 text-sm text-ember">{item.organization}</p>
                  <ul className="mt-4 space-y-2.5">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-relaxed text-ash">
                        <span
                          aria-hidden
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-frost"
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Certifications */}
        <aside>
          <Reveal>
            <h2 className="font-display text-sm font-bold tracking-[0.25em] text-ember uppercase">
              Certifications
            </h2>
          </Reveal>
          <ul className="mt-6 space-y-3">
            {CERTIFICATIONS.map((cert, i) => (
              <li key={cert.id}>
                <Reveal delay={i * 0.04}>
                  <div className="flex items-center gap-4 rounded-xl border border-ink/8 bg-charcoal p-4 transition-colors hover:border-ink/15 hover:bg-graphite">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink/12 bg-cream/80 font-display text-[11px] font-bold text-frost">
                      {cert.issuer.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-bone">{cert.name}</p>
                      <p className="text-xs text-smoke">{cert.issuer}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <div className="mt-8 glass rounded-2xl p-6">
              <p className="text-sm leading-relaxed text-ash">
                Certificate documents can be supplied on request during hiring conversations.
              </p>
              <a
                href="/resume/Jinix_Chacko Resume.pdf"
                download
                className="mt-4 block rounded-xl bg-ember px-5 py-3 text-center text-sm font-semibold text-obsidian transition-colors hover:bg-peachDeep"
              >
                Download Resume
              </a>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}

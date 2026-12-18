import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Four featured systems by Jinix Chacko: PREHAB (sports AI), Indian Catholic Matrimony (real-time matchmaking), MYMONEY (fin-tech) and Parkinson's Disease Detection Using Voice Biomarkers (healthcare AI).",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="section-shell mx-auto max-w-[1600px] px-5 md:px-10">
      <SectionHeader
        index="03"
        kicker="Project Environments"
        title="Featured Systems"
        description="Each project is a full case study: problem, architecture, stack, contribution, technical challenges and engineering decisions."
      />

      <ul className="space-y-6">
        {PROJECTS.map((project, i) => (
          <li key={project.slug}>
            <Reveal delay={i * 0.05}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-6 rounded-2xl border border-ink/8 bg-charcoal p-6 transition-all duration-500 hover:border-ink/15 hover:bg-graphite md:grid-cols-[80px_1fr_auto] md:items-center md:p-8"
              >
                <div className="flex items-center gap-4 md:block">
                  <span
                    className={`font-display text-3xl font-bold md:text-4xl ${
                      project.accent === "ember" ? "text-ember" : "text-frost"
                    }`}
                  >
                    0{i + 1}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-2xl font-bold text-bone transition-colors group-hover:text-ember md:text-3xl">
                      {project.title}
                    </h2>
                    <span className="rounded-full border border-ink/12 px-3 py-1 text-[11px] tracking-wider text-smoke uppercase">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-3 max-w-3xl leading-relaxed text-ash">{project.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.caseStudy.stack.slice(0, 6).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-cream/80 px-2.5 py-1 text-xs text-smoke"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="flex items-center gap-2 self-start font-display text-sm text-ash transition-all group-hover:gap-4 group-hover:text-ember md:self-center">
                  Case study
                  <span aria-hidden>→</span>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

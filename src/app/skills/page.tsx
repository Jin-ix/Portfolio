import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SKILLS, SKILL_CATEGORIES } from "@/data/skills";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical arsenal of Jinix Chacko — Python, ML, deep learning, RAG, FastAPI, PostgreSQL and more, mapped to the projects they power.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <div className="section-shell mx-auto max-w-[1600px] px-5 md:px-10">
      <SectionHeader
        index="05"
        kicker="Technical Arsenal"
        title="The Ecosystem"
        description="No proficiency percentages — instead, every technology is shown in relationship to the projects it actually powers."
      />

      <div className="space-y-14">
        {SKILL_CATEGORIES.map((category) => {
          const skills = SKILLS.filter((s) => s.category === category);
          if (skills.length === 0) return null;

          return (
            <Reveal key={category}>
              <section>
                <div className="mb-5 flex items-baseline gap-4">
                  <h2 className="font-display text-sm font-bold tracking-[0.25em] text-ember uppercase">
                    {category}
                  </h2>
                  <span aria-hidden className="h-px flex-1 bg-white/6" />
                  <span className="font-display text-[11px] text-smoke">
                    {skills.length} technologies
                  </span>
                </div>

                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group rounded-xl border border-ink/8 bg-charcoal p-4 transition-all duration-300 hover:border-ember/40 hover:bg-graphite"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-semibold text-bone">
                          {skill.name}
                        </span>
                        <span
                          aria-hidden
                          className="text-xs text-smoke transition-colors group-hover:text-ember"
                        >
                          ↗
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {skill.relatedProjects.length > 0 ? (
                          skill.relatedProjects.map((slug) => {
                            const project = PROJECTS.find((p) => p.slug === slug);
                            if (!project) return null;
                            return (
                              <Link
                                key={slug}
                                href={`/projects/${slug}`}
                                className="rounded bg-cream px-2 py-0.5 text-[11px] text-smoke transition-colors hover:bg-ember/15 hover:text-ember"
                              >
                                {project.title}
                              </Link>
                            );
                          })
                        ) : (
                          <span className="text-[11px] text-smoke/70">
                            General / cross-project
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

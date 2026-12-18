import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { MyMoneyArchitecture } from "@/components/ui/MyMoneyArchitecture";
import { PROJECTS, getProject } from "@/data/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.title} | Jinix Chacko`, description: project.summary },
  };
}

function Block({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="border-t border-ink/10 pt-8">
        <div className="mb-4 flex items-baseline gap-4">
          <span className="font-display text-xs font-bold tracking-[0.2em] text-ember">
            {index}
          </span>
          <h2 className="font-display text-lg font-semibold text-bone md:text-xl">{title}</h2>
        </div>
        {children}
      </section>
    </Reveal>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { caseStudy } = project;

  return (
    <article className="section-shell mx-auto max-w-[1600px] px-5 md:px-10">
      <Reveal>
        <Link
          href="/projects"
          className="font-display text-xs tracking-[0.2em] text-smoke uppercase transition-colors hover:text-ember"
        >
          ← All projects
        </Link>
      </Reveal>

      <header className="mt-8 mb-14">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`font-display text-xs font-bold tracking-[0.25em] uppercase ${
                project.accent === "ember" ? "text-ember" : "text-frost"
              }`}
            >
              {project.category}
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-bone md:text-7xl">
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ash">{project.summary}</p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-bone transition-colors hover:border-ember/60 hover:text-ember"
              >
                {l.label} ↗
              </a>
            ))}
            {project.links.length === 0 && (
              <span className="text-sm text-smoke">
                Repository link not yet published — available on request.
              </span>
            )}
          </div>
        </Reveal>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="space-y-12">
          <Block index="01" title="Overview">
            <p className="leading-relaxed text-ash">{caseStudy.overview}</p>
          </Block>

          <Block index="02" title="Problem Statement">
            <p className="leading-relaxed text-ash">{caseStudy.problem}</p>
          </Block>

          <Block index="03" title="Architecture">
            {project.slug === "mymoney" && (
              <div className="mb-8">
                <MyMoneyArchitecture />
              </div>
            )}
            <ol className="space-y-3">
              {caseStudy.architecture.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="mt-1 font-display text-[11px] text-ember">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-ash">{step}</span>
                </li>
              ))}
            </ol>
          </Block>

          <Block index="04" title="My Contribution">
            <ul className="space-y-3">
              {caseStudy.contribution.map((c) => (
                <li key={c} className="flex gap-3 text-sm leading-relaxed text-ash">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-frost" />
                  {c}
                </li>
              ))}
            </ul>
          </Block>

          <Block index="05" title="Technical Challenges">
            <ul className="space-y-3">
              {caseStudy.challenges.map((c) => (
                <li key={c} className="flex gap-3 text-sm leading-relaxed text-ash">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember" />
                  {c}
                </li>
              ))}
            </ul>
          </Block>

          <Block index="06" title="Engineering Decisions">
            <ul className="space-y-3">
              {caseStudy.decisions.map((d) => (
                <li key={d} className="flex gap-3 text-sm leading-relaxed text-ash">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-frost" />
                  {d}
                </li>
              ))}
            </ul>
          </Block>

          {caseStudy.caveats && caseStudy.caveats.length > 0 && (
            <Block index="07" title="Evidence & Honesty Notes">
              <ul className="space-y-3 rounded-xl border border-ember/25 bg-ember/[0.05] p-5">
                {caseStudy.caveats.map((c) => (
                  <li key={c} className="flex gap-3 text-sm leading-relaxed text-ash">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember" />
                    {c}
                  </li>
                ))}
              </ul>
            </Block>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-8 lg:sticky lg:top-28 lg:h-fit">
          <Reveal>
            <div className="glass rounded-2xl p-6">
              <h2 className="font-display text-xs font-bold tracking-[0.25em] text-ember uppercase">
                Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {caseStudy.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-ink/10 bg-white px-2.5 py-1.5 text-xs text-ash"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass rounded-2xl p-6">
              <h2 className="font-display text-xs font-bold tracking-[0.25em] text-ember uppercase">
                Features
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-ash">
                    <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-frost" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="rounded-2xl border border-ink/10 p-6">
              <p className="text-sm text-smoke">Continue exploring</p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/projects"
                  className="text-sm text-bone transition-colors hover:text-ember"
                >
                  ← All projects
                </Link>
                <Link
                  href="/research"
                  className="text-sm text-bone transition-colors hover:text-ember"
                >
                  Research archive →
                </Link>
                <Link
                  href="/echo"
                  className="text-sm text-bone transition-colors hover:text-ember"
                >
                  Ask ECHO about this project →
                </Link>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </article>
  );
}

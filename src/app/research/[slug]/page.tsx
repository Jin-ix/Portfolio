import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { PAPERS, getPaper } from "@/data/research";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PAPERS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const paper = getPaper(slug);
  if (!paper) return { title: "Research entry not found" };
  return {
    title: paper.title,
    description: paper.abstract,
    alternates: { canonical: `/research/${paper.slug}` },
  };
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="border-t border-ink/10 pt-8">
        <h2 className="mb-3 font-display text-xs font-bold tracking-[0.25em] text-ember uppercase">
          {label}
        </h2>
        <div className="text-sm leading-relaxed text-ash md:text-base">{children}</div>
      </section>
    </Reveal>
  );
}

export default async function ResearchDetailPage({ params }: Props) {
  const { slug } = await params;
  const paper = getPaper(slug);
  if (!paper) notFound();

  return (
    <article className="section-shell mx-auto max-w-[1600px] px-5 md:px-10">
      <Reveal>
        <Link
          href="/research"
          className="font-display text-xs tracking-[0.2em] text-smoke uppercase transition-colors hover:text-ember"
        >
          ← Research archive
        </Link>
      </Reveal>

      <header className="mt-8 mb-14 max-w-4xl">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-ember/40 bg-ember/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-ember uppercase">
              {paper.status}
            </span>
            <span className="font-display text-xs tracking-[0.2em] text-smoke uppercase">
              {paper.venue} · {paper.year}
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-5 font-display text-3xl leading-tight font-bold text-bone md:text-5xl">
            {paper.title}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 text-sm text-smoke">{paper.authors.join(" · ")}</p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-6 flex flex-wrap gap-3">
            {paper.pdfPath ? (
              <a
                href={paper.pdfPath}
                download
                className="rounded-full bg-ember px-6 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-peachDeep"
              >
                ↓ Download PDF
              </a>
            ) : (
              <span className="rounded-full border border-ink/12 px-6 py-3 text-sm text-smoke">
                PDF not yet available for public download
              </span>
            )}
            <Link
              href="/echo"
              className="rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-bone transition-colors hover:border-ember/60 hover:text-ember"
            >
              Ask ECHO about this research
            </Link>
          </div>
        </Reveal>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="space-y-10">
          <Field label="Abstract">{paper.abstract}</Field>
          <Field label="Research Problem">{paper.problem}</Field>
          <Field label="Methodology">{paper.methodology}</Field>
          <Field label="Dataset">{paper.dataset}</Field>

          <Reveal>
            <section className="border-t border-ink/10 pt-8">
              <h2 className="mb-3 font-display text-xs font-bold tracking-[0.25em] text-ember uppercase">
                Algorithms
              </h2>
              <div className="flex flex-wrap gap-2">
                {paper.algorithms.map((a) => (
                  <span
                    key={a}
                    className="rounded-md border border-ink/10 bg-white px-3 py-1.5 text-sm text-ash"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </section>
          </Reveal>

          {paper.findings && <Field label="Findings">{paper.findings}</Field>}
          <Field label="Limitations">{paper.limitations}</Field>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:h-fit">
          <Reveal>
            <div className="glass rounded-2xl p-6">
              <h2 className="font-display text-xs font-bold tracking-[0.25em] text-ember uppercase">
                Publication Metadata
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-smoke">Venue</dt>
                  <dd className="text-right text-bone">{paper.venue}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-smoke">Year</dt>
                  <dd className="text-bone">{paper.year}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-smoke">Status</dt>
                  <dd className="text-bone">{paper.status}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-smoke">DOI</dt>
                  <dd className="text-bone">Not assigned / not published</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass rounded-2xl p-6">
              <h2 className="font-display text-xs font-bold tracking-[0.25em] text-ember uppercase">
                Research Domains
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {paper.domains.map((d) => (
                  <span
                    key={d}
                    className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs text-ash"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </article>
  );
}

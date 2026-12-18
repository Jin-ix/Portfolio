import { Reveal } from "@/components/ui/Reveal";

interface SectionHeaderProps {
  index: string;
  title: string;
  kicker?: string;
  description?: string;
}

export function SectionHeader({ index, title, kicker, description }: SectionHeaderProps) {
  return (
    <header className="mb-12 md:mb-16">
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="font-display text-xs font-bold tracking-[0.3em] text-ember">
            {index}
          </span>
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-ember/60 to-transparent" />
          {kicker && (
            <span className="font-display text-[11px] uppercase tracking-[0.25em] text-smoke">
              {kicker}
            </span>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-bone md:text-6xl">
          {title}
        </h1>
      </Reveal>

      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ash md:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </header>
  );
}

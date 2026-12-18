import Link from "next/link";
import { NAV_ITEMS } from "@/data/navigation";

export default function NotFound() {
  return (
    <div className="section-shell mx-auto flex max-w-[1600px] flex-col justify-center px-5 md:px-10">
      <p className="font-display text-xs font-bold tracking-[0.3em] text-ember">404</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-bone md:text-6xl">
        Signal lost
      </h1>
      <p className="mt-4 max-w-md text-ash">
        This section of the lab doesn&apos;t exist. Head back to a known channel.
      </p>
      <nav aria-label="Recovery" className="mt-8 flex flex-wrap gap-3">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-ash transition-colors hover:border-ember/50 hover:text-bone"
          >
            {item.index} {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

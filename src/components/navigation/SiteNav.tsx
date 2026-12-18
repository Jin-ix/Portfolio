"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { NAV_ITEMS } from "@/data/navigation";
import type { SectionId } from "@/types";

/**
 * Persistent navigation — the numbered lab index.
 *
 * - Desktop: fixed top rail with numbered sections
 * - Mobile: full-screen sheet, toggled by a button
 * - Keyboard: plain anchors are natively focusable; `1`-`8` jump between
 *   sections, `/` focuses the nav, Escape closes the mobile sheet
 */
export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId>("home");

  /* Track scroll state for the nav surface */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Derive active section from the URL */
  useEffect(() => {
    if (pathname === "/") setActive("home");
    else {
      const match = NAV_ITEMS.find(
        (n) => n.href !== "/" && pathname.startsWith(n.href),
      );
      setActive(match?.id ?? "home");
    }
  }, [pathname]);

  const close = useCallback(() => setOpen(false), []);

  /* Global keyboard shortcuts */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;

      const num = Number(e.key);
      if (num >= 1 && num <= NAV_ITEMS.length) {
        e.preventDefault();
        window.location.assign(NAV_ITEMS[num - 1].href);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* Lock scroll while the mobile sheet is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        data-scrolled={scrolled}
        className="fixed inset-x-0 top-0 z-[90] transition-colors duration-500 data-[scrolled=true]:border-b data-[scrolled=true]:border-ink/8 data-[scrolled=true]:bg-obsidian/70 data-[scrolled=true]:backdrop-blur-xl"
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-10"
        >
          <Link
            href="/"
            onClick={close}
            className="group flex items-baseline gap-2 font-display text-sm font-bold tracking-[0.2em] text-bone md:text-base"
          >
            <span className="text-ember transition-transform duration-300 group-hover:-translate-y-px">
              JINIX
            </span>
            <span className="text-sm font-medium text-ash">CHACKO</span>
          </Link>

          {/* Desktop rail */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={active === item.id ? "page" : undefined}
                  className="group relative flex items-baseline gap-1.5 rounded-full px-3 py-2 text-[13px] text-ash transition-colors duration-300 hover:text-bone aria-[current=page]:text-bone"
                >
                  <span className="font-display text-[10px] text-smoke transition-colors group-aria-[current=page]:text-ember">
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 -bottom-0.5 h-px bg-ember transition-transform duration-300 ${
                      active === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-sheet"
            className="relative z-[95] flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span
              className={`h-px w-6 bg-bone transition-all duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-6 bg-bone transition-all duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile sheet */}
      <div
        id="mobile-nav-sheet"
        hidden={!open}
        className="fixed inset-0 z-[92] flex flex-col bg-obsidian/97 px-6 pt-24 pb-10 backdrop-blur-2xl lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.id} style={{ animationDelay: `${i * 40}ms` }}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={active === item.id ? "page" : undefined}
                  className="flex items-baseline gap-4 border-b border-ink/8 py-4 font-display text-2xl text-bone transition-colors hover:text-ember aria-[current=page]:text-ember"
                >
                  <span className="font-display text-xs text-smoke">{item.index}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-xs text-smoke">
          Press <kbd className="rounded border border-ink/12 px-1.5 py-0.5">Esc</kbd> to close ·
          Keys <kbd className="rounded border border-ink/12 px-1.5 py-0.5">1</kbd>–
          <kbd className="rounded border border-ink/12 px-1.5 py-0.5">8</kbd> jump between sections
        </p>
      </div>
    </>
  );
}

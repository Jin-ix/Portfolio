"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { ISLAND_ORDER, ISLANDS, type IslandId, type WorldPanelData } from "./types";

export function WorldLoadingScreen({ visible }: { visible: boolean }) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.05 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-cream"
        >
          {/* Custom animated miniature logo with spinning rings */}
          <motion.div
            initial={reduced ? false : { scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-[0_18px_45px_rgba(48,52,59,0.1)]"
          >
            <motion.div
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 rounded-full border-2 border-transparent border-t-peachDeep border-r-skyDeep"
            />
            <motion.div
              animate={reduced ? undefined : { rotate: -360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 rounded-2xl border-2 border-dashed border-lavenderDeep/70"
            />
            <span className="font-display text-2xl font-bold tracking-wider text-ink">JC</span>
          </motion.div>
          <p className="mt-6 font-display text-xs font-semibold tracking-[0.35em] text-ink uppercase">
            JINIX UNIVERSE
          </p>
          <p className="mt-1.5 text-xs text-ash">Preparing miniature 3D world…</p>
          <div className="mt-4 h-1 w-40 overflow-hidden rounded-full bg-ink/10">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: reduced ? 0.1 : 2.3, ease: "easeInOut" }}
              className="h-full rounded-full bg-peachDeep"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function WorldHud({
  activeIsland,
  onSelectIsland,
  onExploreWorld,
  showIntroCard,
  onDismissIntro,
  onShowIntro,
  onOpenCompanion,
  freeMode,
  onToggleFreeMode,
  onMobileMove,
  onReturnToTown,
  onToggleMap,
  onToggleWeather,
  onTogglePhoto,
  onToggleDiscoveries,
  discoveredCount,
  totalDiscoveries,
  isArriving,
  onSkipArrival,
}: {
  activeIsland: IslandId;
  onSelectIsland: (id: IslandId) => void;
  onExploreWorld: () => void;
  showIntroCard: boolean;
  onDismissIntro: () => void;
  onShowIntro?: () => void;
  onOpenCompanion: () => void;
  freeMode: boolean;
  onToggleFreeMode: () => void;
  onMobileMove: (x: number, z: number) => void;
  onReturnToTown?: () => void;
  onToggleMap: () => void;
  onToggleWeather: () => void;
  onTogglePhoto: () => void;
  onToggleDiscoveries: () => void;
  discoveredCount: number;
  totalDiscoveries: number;
  isArriving: boolean;
  onSkipArrival: () => void;
}) {
  const reduced = useReducedMotion();
  const current = ISLANDS[activeIsland];

  return (
    <>
      {/* Redesigned Personal Profile & Quick Links Intro Card */}
      <AnimatePresence>
        {showIntroCard && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-22 left-5 z-20 w-[min(22.5rem,calc(100vw-2.5rem))] md:top-26 md:left-10"
          >
            <div className="glass pointer-events-auto relative rounded-3xl p-6 shadow-[0_18px_45px_rgba(48,52,59,0.1)]">
              <button
                type="button"
                onClick={onDismissIntro}
                aria-label="Hide intro card"
                className="absolute top-4 right-4 rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold text-ash transition-colors hover:bg-peach/40 hover:text-ink cursor-pointer"
              >
                Hide ✕
              </button>

              <h1 className="pr-8 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
                JINIX CHACKO
              </h1>
              <p className="mt-1.5 font-display text-xs font-semibold text-ink/85">
                AI/ML Engineer <span className="text-peachDeep">|</span> Research-Oriented Developer
              </p>
              <p className="mt-1 text-[11px] font-medium text-ash">
                Integrated MSc Computer Science – Data Science
              </p>

              <p className="mt-3.5 text-xs leading-relaxed text-ash md:text-[13px]">
                Building intelligent solutions through AI, machine learning and research. Passionate
                about healthcare AI, sports technology and practical engineering.
              </p>

              {/* Primary Actions */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/contact"
                  className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Contact Me
                </Link>
                <a
                  href={PROFILE.resumePath}
                  download
                  className="rounded-full border border-ink/15 bg-white/90 px-4 py-2.5 text-xs font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-white active:scale-[0.98]"
                >
                  Download Resume
                </a>
              </div>

              {/* Social Profile Icons */}
              <div className="mt-4 flex items-center gap-2 border-t border-ink/10 pt-3.5">
                <a
                  href={PROFILE.socials[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white/85 text-ink transition-all hover:-translate-y-0.5 hover:border-skyDeep hover:bg-sky/30"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href={PROFILE.socials[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white/85 text-ink transition-all hover:-translate-y-0.5 hover:border-ink/35 hover:bg-cream"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label={`Email ${PROFILE.email}`}
                  title={`Email (${PROFILE.email})`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white/85 text-ink transition-all hover:-translate-y-0.5 hover:border-peachDeep hover:bg-peach/30"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Island Indicator (when intro card is hidden or on another island) */}
      {!showIntroCard && (
        <div className="pointer-events-none absolute top-22 left-5 z-20 md:top-24 md:left-10">
          <div className="glass pointer-events-auto inline-flex items-center gap-3 rounded-full px-4 py-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: current.accent }}
              aria-hidden
            />
            <div>
              <p className="font-display text-xs font-bold tracking-wider text-ink uppercase">
                {current.label}
              </p>
              <p className="text-[11px] text-ash">{current.subtitle}</p>
            </div>
            {activeIsland !== "overview" && (
              <button
                type="button"
                onClick={() => onSelectIsland("overview")}
                className="ml-2 rounded-full bg-cream px-3 py-1 text-[11px] font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
              >
                World Map
              </button>
            )}
            {onShowIntro && (
              <button
                type="button"
                onClick={onShowIntro}
                className="rounded-full bg-cream px-3 py-1 text-[11px] font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
              >
                Profile
              </button>
            )}
          </div>
        </div>
      )}

      {/* Top-right compact toolbar */}
      <div className="pointer-events-none fixed top-20 right-4 z-20 flex max-w-[calc(100vw-2rem)] flex-wrap items-center justify-end gap-1.5 md:top-24 md:right-8">
        {isArriving && (
          <button
            type="button"
            onClick={onSkipArrival}
            className="glass pointer-events-auto rounded-full bg-peachDeep px-3 py-1.5 text-[11px] font-bold text-white shadow cursor-pointer"
          >
            Skip Walk →
          </button>
        )}
        <button
          type="button"
          onClick={onToggleMap}
          className="glass pointer-events-auto rounded-full px-3 py-1.5 text-[11px] font-semibold text-ink transition-all hover:bg-white cursor-pointer"
        >
          Map
        </button>
        <button
          type="button"
          onClick={onToggleWeather}
          className="glass pointer-events-auto rounded-full px-3 py-1.5 text-[11px] font-semibold text-ink transition-all hover:bg-white cursor-pointer"
        >
          Atmosphere
        </button>
        <button
          type="button"
          onClick={onTogglePhoto}
          className="glass pointer-events-auto rounded-full px-3 py-1.5 text-[11px] font-semibold text-ink transition-all hover:bg-white cursor-pointer"
        >
          Photo
        </button>
        <button
          type="button"
          onClick={onToggleDiscoveries}
          className="glass pointer-events-auto rounded-full bg-butter/85 px-3 py-1.5 text-[11px] font-bold text-ink transition-all hover:bg-butter cursor-pointer"
        >
          ★ {discoveredCount}/{totalDiscoveries}
        </button>
        <button
          type="button"
          onClick={onToggleFreeMode}
          aria-pressed={freeMode}
          className={`glass pointer-events-auto rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
            freeMode ? "bg-ink text-white" : "text-ink hover:bg-white"
          }`}
        >
          {freeMode ? "Free Walk" : "Guided"}
        </button>
        {onReturnToTown && (
          <button
            type="button"
            onClick={onReturnToTown}
            className="glass pointer-events-auto rounded-full px-3 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
          >
            ← Town
          </button>
        )}
      </div>

      {/* Mobile / Free-walk directional pad */}
      {freeMode && (
        <div
          aria-label="Avatar movement controls"
          className="glass fixed bottom-20 left-4 z-20 grid grid-cols-3 gap-1 rounded-2xl p-1.5 md:bottom-22 md:left-8"
        >
          <span />
          <button
            type="button"
            onPointerDown={() => onMobileMove(0, -1)}
            onPointerUp={() => onMobileMove(0, 0)}
            onPointerLeave={() => onMobileMove(0, 0)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-bold text-ink active:bg-peach/50"
            aria-label="Walk North"
          >
            ↑
          </button>
          <span />
          <button
            type="button"
            onPointerDown={() => onMobileMove(-1, 0)}
            onPointerUp={() => onMobileMove(0, 0)}
            onPointerLeave={() => onMobileMove(0, 0)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-bold text-ink active:bg-peach/50"
            aria-label="Walk West"
          >
            ←
          </button>
          <button
            type="button"
            onPointerDown={() => onMobileMove(0, 1)}
            onPointerUp={() => onMobileMove(0, 0)}
            onPointerLeave={() => onMobileMove(0, 0)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-bold text-ink active:bg-peach/50"
            aria-label="Walk South"
          >
            ↓
          </button>
          <button
            type="button"
            onPointerDown={() => onMobileMove(1, 0)}
            onPointerUp={() => onMobileMove(0, 0)}
            onPointerLeave={() => onMobileMove(0, 0)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-bold text-ink active:bg-peach/50"
            aria-label="Walk East"
          >
            →
          </button>
        </div>
      )}

      {/* Bottom Island Switcher Rail */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center px-3 md:bottom-6">
        <nav
          aria-label="3D World Destinations"
          className="glass pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5 custom-scrollbar"
        >
          {ISLAND_ORDER.map((id) => {
            const meta = ISLANDS[id];
            const isActive = activeIsland === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (id === "companion") {
                    onSelectIsland("companion");
                    onOpenCompanion();
                  } else {
                    onSelectIsland(id);
                  }
                }}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-ink text-white shadow-sm"
                    : "text-ash hover:bg-white/80 hover:text-ink"
                }`}
              >
                {meta.shortLabel}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}

export function WorldContentPanel({
  panel,
  onClose,
  onSelectIsland,
}: {
  panel: WorldPanelData | null;
  onClose: () => void;
  onSelectIsland: (id: IslandId) => void;
}) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {panel && (
        <motion.aside
          initial={reduced ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          aria-label={panel.title}
          className="glass fixed top-22 right-4 bottom-20 z-30 flex w-[min(25rem,calc(100vw-2rem))] flex-col justify-between overflow-y-auto rounded-3xl p-6 custom-scrollbar md:top-24 md:right-8"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-cream px-3 py-1 font-display text-[10px] font-bold tracking-[0.2em] text-ink uppercase">
                {panel.badge}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail panel"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-xs font-bold text-ink transition-colors hover:bg-peach/40 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold text-ink leading-tight">
              {panel.title}
            </h2>
            {panel.subtitle && (
              <p className="mt-1 font-display text-xs font-medium text-ash">{panel.subtitle}</p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-ink/90">{panel.summary}</p>

            {panel.bullets && panel.bullets.length > 0 && (
              <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4">
                {panel.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-ash">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-peachDeep" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {panel.tags && panel.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {panel.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            {panel.note && (
              <p className="mt-4 rounded-xl bg-butter/40 p-3 text-[11px] leading-relaxed text-ink/85">
                {panel.note}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-ink/10 pt-4">
            {panel.primaryAction && (
              <Link
                href={panel.primaryAction.href}
                download={panel.primaryAction.download}
                target={panel.primaryAction.external ? "_blank" : undefined}
                rel={panel.primaryAction.external ? "noopener noreferrer" : undefined}
                className="rounded-full bg-ink px-5 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-ink/85"
              >
                {panel.primaryAction.label} →
              </Link>
            )}
            {panel.secondaryAction && (
              <button
                type="button"
                onClick={() => {
                  if (panel.secondaryAction?.islandId) {
                    onSelectIsland(panel.secondaryAction.islandId);
                    onClose();
                  } else if (panel.secondaryAction?.href) {
                    window.location.assign(panel.secondaryAction.href);
                  }
                }}
                className="rounded-full border border-ink/15 bg-white/80 px-5 py-2.5 text-center text-xs font-semibold text-ink transition-colors hover:bg-white cursor-pointer"
              >
                {panel.secondaryAction.label}
              </button>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

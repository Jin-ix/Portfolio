"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { EchoChat } from "./EchoChat";

/**
 * Floating ECHO entry point — expands into the live grounded AI assistant.
 */
export function EchoDock() {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div className="fixed right-4 bottom-4 z-[95] flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-[min(25rem,calc(100vw-2rem))] shadow-[0_24px_60px_-20px_rgba(48,52,59,0.25)]"
          >
            <div className="mb-2 flex items-center justify-end gap-2">
              <Link
                href="/echo"
                onClick={() => setExpanded(false)}
                className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-ink shadow-sm hover:bg-white"
              >
                Full screen →
              </Link>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close ECHO panel"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-xs font-bold text-ink shadow-sm hover:bg-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <EchoChat compact />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label={expanded ? "Close ECHO assistant" : "Open ECHO assistant"}
        className="glass group flex h-13 w-13 items-center justify-center rounded-full shadow-[0_12px_32px_rgba(48,52,59,0.16)] transition-all duration-300 hover:scale-105 md:h-14 md:w-14 cursor-pointer"
      >
        <span
          aria-hidden
          className="font-display text-sm font-bold tracking-widest text-ink transition-transform duration-300 group-hover:scale-110"
        >
          AI
        </span>
        {!expanded && (
          <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-peachDeep ring-2 ring-white" aria-hidden />
        )}
      </button>
    </div>
  );
}

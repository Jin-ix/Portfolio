"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  /** Render as a span for inline text usage. */
  inline?: boolean;
}

/**
 * Purposeful text/element reveal — respects prefers-reduced-motion.
 */
export function Reveal({ children, delay = 0, y = 24, className, inline }: RevealProps) {
  const reduced = useReducedMotion();
  const Tag = inline ? motion.span : motion.div;

  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

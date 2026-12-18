"use client";

import React from "react";
import Link from "next/link";

interface State {
  hasError: boolean;
  message: string;
}

/**
 * Recoverable Error Boundary for 3D WebGL scenes and dynamic Three.js chunks.
 * Provides a retry action and direct access to the standard portfolio.
 */
export class WorldErrorBoundary extends React.Component<
  { children: React.ReactNode; onRetry?: () => void },
  State
> {
  constructor(props: { children: React.ReactNode; onRetry?: () => void }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || "Unable to initialize the 3D environment.",
    };
  }

  handleRetry = () => {
    this.setState({ hasError: false, message: "" });
    this.props.onRetry?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="absolute inset-0 flex items-center justify-center px-6"
          style={{ background: "linear-gradient(#9BD6F2, #F5E9C9)" }}
        >
          <div className="glass max-w-md rounded-3xl p-8 text-center shadow-xl">
            <p className="font-display text-xs font-bold tracking-[0.28em] text-peachDeep uppercase">
              3D Scene Recovery
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink">
              Unable to load the 3D world
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ash">
              {this.state.message}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={this.handleRetry}
                className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                Retry 3D World
              </button>
              <a
                href="#standard-portfolio"
                className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-xs font-semibold text-ink"
              >
                Standard Portfolio
              </a>
              <Link
                href="/projects"
                className="rounded-full border border-ink/15 bg-white px-4 py-2.5 text-xs font-semibold text-ink"
              >
                Projects
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

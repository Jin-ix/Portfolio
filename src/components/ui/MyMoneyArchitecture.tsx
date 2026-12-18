"use client";

import { useState } from "react";

const ARCH_LAYERS = [
  {
    id: "frontend",
    title: "React 19 + TypeScript + Vite",
    subtitle: "Tailwind CSS · Recharts · Progressive Web App (PWA)",
    color: "#53B9E8",
    details:
      "Fast, installable PWA built with React 19, strict TypeScript, Tailwind CSS v4, and Recharts financial visualizations across Accounts, Transactions, Budgets, Recurring Payments, Savings Goals and Reports.",
  },
  {
    id: "state",
    title: "Zustand State Management",
    subtitle: "Reactive client financial store",
    color: "#A78BE0",
    details:
      "Centralized Zustand store managing accounts, credit cards, transactions, transfers, budgets, daily check-in streaks and active 10th-to-9th cycle state.",
  },
  {
    id: "modules",
    title: "Financial Modules & Rule-Based Intelligence",
    subtitle: "Local AI Money Coach · Purchase Decision Assistant · Needs/Wants/Savings",
    color: "#F3A36F",
    details:
      "Deterministic rule-based intelligence engine (aiService.ts) with zero external LLM API dependency — delivering Needs/Wants/Savings allocation, purchase decision checks, emergency buffer alerts and personalized recommendations.",
  },
  {
    id: "engine",
    title: "Financial Engine / Forecasting / Analytics",
    subtitle: "10th-to-9th Cycle · Daily Rollover · Vitest Scenario Validation",
    color: "#F5CB59",
    details:
      "Computes cash-flow projections from historical transactions, carries unused daily budgets forward within the 10th-to-9th cycle, and is verified with Vitest unit & scenario-based tests.",
  },
  {
    id: "database",
    title: "Supabase Authentication + PostgreSQL + RLS",
    subtitle: "Row Level Security · Relational Schema & Migrations",
    color: "#7CCB91",
    details:
      "Authenticated multi-table PostgreSQL schema in Supabase with Row Level Security (RLS) policies ensuring each user only accesses their own financial records.",
  },
  {
    id: "sync",
    title: "Cloud Data Synchronization",
    subtitle: "Cross-session persistence across supported modules",
    color: "#35BDB0",
    details:
      "Synchronizes supported financial modules with Supabase cloud storage while preserving existing user financial records intact.",
  },
];

const STACK_GROUPS = [
  {
    category: "Frontend",
    color: "#BBDCF1",
    items: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand (state management)",
      "Recharts (financial visualization)",
      "Progressive Web App (PWA)",
    ],
  },
  {
    category: "Backend & Application Logic",
    color: "#F2C5AC",
    items: [
      "Financial Calculation Engine",
      "Rule-Based AI Money Coach",
      "Financial Forecasting Engine",
      "Budgeting & Allocation Engine",
      "Purchase Decision Engine",
      "Analytics & Reporting Logic",
    ],
  },
  {
    category: "Database & Cloud Infrastructure",
    color: "#BDD2BE",
    items: [
      "Supabase",
      "PostgreSQL",
      "Supabase Authentication",
      "Row Level Security (RLS)",
      "Cloud Data Synchronization",
    ],
  },
  {
    category: "Testing & Quality",
    color: "#F2E2A9",
    items: [
      "Vitest",
      "Financial Engine Unit Testing",
      "Scenario-Based Financial Validation",
    ],
  },
];

export function MyMoneyArchitecture() {
  const [activeId, setActiveId] = useState(ARCH_LAYERS[0].id);
  const active = ARCH_LAYERS.find((l) => l.id === activeId) ?? ARCH_LAYERS[0];

  return (
    <div className="space-y-12">
      {/* Interactive Layered Architecture Flow */}
      <section className="glass rounded-3xl p-6 md:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-display text-xs font-bold tracking-[0.2em] text-ember uppercase">
              Interactive Architecture
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-ink">
              MyMoney 2.0 System Pipeline
            </h3>
          </div>
          <span className="text-xs text-ash">Click any layer to inspect</span>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-center">
            {ARCH_LAYERS.map((layer, idx) => {
              const isSelected = layer.id === activeId;
              return (
                <div key={layer.id} className="flex w-full flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setActiveId(layer.id)}
                    className={`w-full rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-ink bg-ink text-white shadow-md scale-[1.01]"
                        : "border-ink/10 bg-white/85 text-ink hover:border-ink/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: layer.color }}
                      />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold">{layer.title}</p>
                        <p className={`text-[11px] ${isSelected ? "text-white/75" : "text-ash"}`}>
                          {layer.subtitle}
                        </p>
                      </div>
                    </div>
                  </button>
                  {idx < ARCH_LAYERS.length - 1 && (
                    <span className="my-1 text-xs font-bold text-smoke" aria-hidden>
                      ↓
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-white p-6">
            <div>
              <span
                className="inline-block rounded-full px-3 py-1 font-display text-[10px] font-bold tracking-wider text-ink uppercase"
                style={{ backgroundColor: active.color }}
              >
                Layer Details
              </span>
              <h4 className="mt-4 font-display text-xl font-bold text-ink">{active.title}</h4>
              <p className="mt-1 text-xs font-semibold text-ash">{active.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink/90">{active.details}</p>
            </div>

            <div className="mt-6 rounded-xl bg-cream p-4 text-xs leading-relaxed text-ink">
              <strong>Local Rule-Based Intelligence vs. External LLMs:</strong> MyMoney 2.0 computes
              coaching, forecasting, purchase checks and Needs/Wants/Savings allocations locally with
              deterministic financial rules — never sending private transaction data to an external
              LLM API.
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Technology Stack */}
      <section>
        <h3 className="font-display text-xs font-bold tracking-[0.2em] text-ember uppercase">
          Verified Technology Stack
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {STACK_GROUPS.map((g) => (
            <div key={g.category} className="rounded-2xl border border-ink/10 bg-white p-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: g.color }}
                />
                <h4 className="font-display text-sm font-bold text-ink">{g.category}</h4>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-ash">
                {g.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-ink/40" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Clay, InteractiveObject, IslandBase, PALETTE } from "./palette";
import type { IslandId, WorldPanelData } from "./types";

/**
 * 3. MYMONEY — Financial City & Control Centre Diorama
 */
export function MyMoneyIsland({
  position,
  onSelectPanel,
  onFocusIsland,
  reducedMotion = false,
}: {
  position: [number, number, number];
  onSelectPanel: (panel: WorldPanelData) => void;
  onFocusIsland: (id: IslandId) => void;
  reducedMotion?: boolean;
}) {
  const coinRef = useRef<THREE.Group>(null);
  const barRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((s) => {
    if (reducedMotion) return;
    const t = s.clock.elapsedTime;
    if (coinRef.current) {
      coinRef.current.rotation.y = t * 0.8;
    }
    barRefs.current.forEach((b, i) => {
      if (b) {
        b.scale.y = 0.85 + Math.sin(t * 2.1 + i * 0.9) * 0.16;
      }
    });
  });

  return (
    <group position={position}>
      <IslandBase size={[4.8, 4.4]} color="#F2E7CA" onClick={() => onFocusIsland("mymoney")} />

      {/* Bank Building -> Accounts & Transfers */}
      <InteractiveObject
        label="Bank · Accounts & Transfers"
        position={[-0.75, 0.26, -0.7]}
        tooltipOffset={[0, 1.45, 0]}
        onClick={() =>
          onSelectPanel({
            id: "mymoney-bank",
            islandId: "mymoney",
            badge: "PROJECT 03 · FINTECH",
            title: "MYMONEY — Accounts & Transfers",
            subtitle: "First-class transfer modelling without double-counting",
            summary:
              "Manages bank accounts, credit cards and inter-account transfers as connected entities so moving money between accounts never distorts income or spending totals.",
            bullets: [
              "Multi-account & credit-card tracking",
              "First-class transfer entities prevent double-counting",
              "Single aggregation layer keeps every report consistent",
            ],
            tags: ["Accounts", "Transfers", "Credit Cards"],
            primaryAction: { label: "Open MyMoney Case Study", href: "/projects/mymoney" },
          })
        }
      >
        <RoundedBox args={[1.35, 0.14, 1.05]} radius={0.03} position={[0, 0.07, 0]} castShadow>
          <Clay color="#EAE3D6" />
        </RoundedBox>
        <RoundedBox args={[1.15, 0.72, 0.85]} radius={0.04} position={[0, 0.5, 0]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        {/* Columns */}
        {[-0.38, -0.13, 0.13, 0.38].map((x, i) => (
          <mesh key={i} position={[x, 0.5, 0.45]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.68, 12]} />
            <Clay color="#E6DFD2" />
          </mesh>
        ))}
        {/* Roof pediment */}
        <mesh position={[0, 1.02, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[0.88, 0.38, 4]} />
          <Clay color={PALETTE.peach} />
        </mesh>
      </InteractiveObject>

      {/* Stylized Wallet -> Expense Tracking */}
      <InteractiveObject
        label="Wallet · Expense Tracking"
        position={[0.95, 0.28, 0.75]}
        tooltipOffset={[0, 0.7, 0]}
        onClick={() =>
          onSelectPanel({
            id: "mymoney-wallet",
            islandId: "mymoney",
            badge: "MYMONEY · TRANSACTIONS",
            title: "Income & Expense Tracking",
            subtitle: "Clear daily cashflow & category visibility",
            summary:
              "Captures everyday income and expenses with clean categorization, giving users an immediate view of where money is going versus what is committed.",
            bullets: [
              "Fast income & expense entry",
              "Category-level spending breakdown",
              "Explainable allocation calculations",
            ],
            tags: ["Expenses", "Income", "Personal Finance"],
            primaryAction: { label: "Open MyMoney Case Study", href: "/projects/mymoney" },
          })
        }
      >
        <RoundedBox args={[0.72, 0.42, 0.26]} radius={0.08} position={[0, 0.21, 0]} castShadow>
          <Clay color={PALETTE.peachDeep} />
        </RoundedBox>
        {/* Card peeking out */}
        <RoundedBox args={[0.42, 0.24, 0.04]} radius={0.02} position={[0.08, 0.44, -0.02]} rotation={[0, 0, -0.1]} castShadow>
          <Clay color={PALETTE.sky} />
        </RoundedBox>
        {/* Clasp */}
        <RoundedBox args={[0.16, 0.12, 0.28]} radius={0.03} position={[0.24, 0.22, 0]}>
          <Clay color={PALETTE.butterDeep} />
        </RoundedBox>
      </InteractiveObject>

      {/* Calendar -> Recurring Expenses */}
      <InteractiveObject
        label="Calendar · Recurring Schedules"
        position={[-0.9, 0.28, 0.85]}
        tooltipOffset={[0, 0.8, 0]}
        onClick={() =>
          onSelectPanel({
            id: "mymoney-calendar",
            islandId: "mymoney",
            badge: "MYMONEY · SCHEDULES",
            title: "Financial Calendar & Recurring Bills",
            subtitle: "Projected commitments alongside actuals",
            summary:
              "Models recurring subscriptions, bills and income as explicit schedules so users can see upcoming commitments on a financial calendar before they hit.",
            bullets: [
              "Schedule-based recurring transactions",
              "Monthly financial calendar projection",
              "Handles variable dates and partial periods cleanly",
            ],
            tags: ["Recurring Bills", "Calendar", "Cashflow"],
            primaryAction: { label: "Open MyMoney Case Study", href: "/projects/mymoney" },
          })
        }
      >
        <RoundedBox args={[0.66, 0.56, 0.14]} radius={0.05} position={[0, 0.28, 0]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <RoundedBox args={[0.66, 0.16, 0.16]} radius={0.04} position={[0, 0.48, 0]}>
          <Clay color={PALETTE.lavenderDeep} />
        </RoundedBox>
        {[-0.16, 0, 0.16].map((x, i) => (
          <RoundedBox key={i} args={[0.1, 0.1, 0.03]} radius={0.01} position={[x, 0.24, 0.075]}>
            <Clay color={[PALETTE.sky, PALETTE.butter, PALETTE.peach][i]} />
          </RoundedBox>
        ))}
      </InteractiveObject>

      {/* Budget Towers -> Rule-Based AI Coach & Allocation */}
      <InteractiveObject
        label="Allocation · Needs / Wants / Savings"
        position={[1.05, 0.26, -0.65]}
        tooltipOffset={[0, 1.15, 0]}
        onClick={() =>
          onSelectPanel({
            id: "mymoney-reports",
            islandId: "mymoney",
            badge: "MYMONEY 2.0 · LOCAL INTELLIGENCE",
            title: "Rule-Based AI Coach & Forecasting",
            subtitle: "Deterministic financial rules — zero external LLMs",
            summary:
              "Models 10th-to-9th financial cycles, daily rollover budgets, Needs/Wants/Savings allocation (percentage or fixed) and emergency buffer tracking with Supabase PostgreSQL + RLS sync.",
            bullets: [
              "Rule-Based AI Money Coach & Purchase Decision Assistant",
              "Historical transaction forecasting & Recharts analytics",
              "React 19, TypeScript, Vite, Zustand, Supabase RLS & Vitest",
            ],
            tags: ["React 19", "Zustand", "Recharts", "Supabase RLS", "Vitest"],
            primaryAction: { label: "Open MyMoney 2.0 Case Study", href: "/projects/mymoney" },
          })
        }
      >
        <RoundedBox
          ref={(el) => {
            barRefs.current[0] = el;
          }}
          args={[0.26, 0.42, 0.26]}
          radius={0.04}
          position={[-0.32, 0.21, 0]}
          castShadow
        >
          <Clay color={PALETTE.sage} />
        </RoundedBox>
        <RoundedBox
          ref={(el) => {
            barRefs.current[1] = el;
          }}
          args={[0.26, 0.68, 0.26]}
          radius={0.04}
          position={[0, 0.34, 0]}
          castShadow
        >
          <Clay color={PALETTE.skyDeep} />
        </RoundedBox>
        <RoundedBox
          ref={(el) => {
            barRefs.current[2] = el;
          }}
          args={[0.26, 0.92, 0.26]}
          radius={0.04}
          position={[0.32, 0.46, 0]}
          castShadow
        >
          <Clay color={PALETTE.butterDeep} />
        </RoundedBox>
      </InteractiveObject>

      {/* Rotating Coins */}
      <group ref={coinRef} position={[0.1, 0.55, 0.1]}>
        {[0, 0.18, 0.36].map((y, i) => (
          <mesh key={i} position={[i * 0.14 - 0.14, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.15, 0.15, 0.05, 18]} />
            <Clay color={PALETTE.butterDeep} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * 4. PARKINSON'S VOICE BIOMARKERS — Biomedical AI & Voice Analysis Research Centre
 */
export function ParkinsonsVoiceIsland({
  position,
  onSelectPanel,
  onFocusIsland,
  reducedMotion = false,
}: {
  position: [number, number, number];
  onSelectPanel: (panel: WorldPanelData) => void;
  onFocusIsland: (id: IslandId) => void;
  reducedMotion?: boolean;
}) {
  const waveRefs = useRef<Array<THREE.Mesh | null>>([]);
  const coreRef = useRef<THREE.Group>(null);

  useFrame((s) => {
    if (reducedMotion) return;
    const t = s.clock.elapsedTime;
    waveRefs.current.forEach((m, i) => {
      if (m) {
        m.scale.y = 0.6 + Math.abs(Math.sin(t * 2.8 + i * 0.65)) * 1.1;
      }
    });
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group position={position}>
      <IslandBase size={[4.8, 4.4]} color="#CBE8F5" onClick={() => onFocusIsland("parkinsons")} />

      {/* Biomedical Voice Lab Building -> Overview */}
      <InteractiveObject
        label="Voice Lab · Parkinson's Detection"
        position={[-0.75, 0.26, -0.75]}
        tooltipOffset={[0, 1.45, 0]}
        onClick={() =>
          onSelectPanel({
            id: "parkinsons-overview",
            islandId: "parkinsons",
            badge: "PROJECT 04 · HEALTHCARE AI",
            title: "Parkinson's Detection Using Voice Biomarkers",
            subtitle: "Biomedical acoustic ML & stacked ensemble research",
            summary:
              "Explores non-invasive Parkinson's disease detection from acoustic voice biomarkers in parkinsons.data — benchmarking classical, boosting and MLP models with SMOTE and SHAP explainability.",
            bullets: [
              "StandardScaler normalization + stratified 80/20 train/test split",
              "SMOTE class-imbalance resampling applied strictly to training data",
              "StackingClassifier (SVM, XGBoost, LightGBM, CatBoost, MLP)",
            ],
            tags: ["Python", "Scikit-learn", "XGBoost", "LightGBM", "CatBoost", "SHAP"],
            note: "Evaluated on the parkinsons.data benchmark dataset; not clinically validated for standalone medical diagnosis.",
            primaryAction: { label: "Open Project Case Study", href: "/projects/parkinsons-voice-biomarkers" },
            secondaryAction: {
              label: "View GitHub Repository",
              href: "https://github.com/Jin-ix/Parkinson-s-Disease-Detection-Using-Voice-Biomarkers",
            },
          })
        }
      >
        <RoundedBox args={[1.55, 0.85, 1.15]} radius={0.07} position={[0, 0.42, 0]} castShadow>
          <Clay color={PALETTE.white} />
        </RoundedBox>
        <RoundedBox args={[1.65, 0.18, 1.25]} radius={0.05} position={[0, 0.9, 0]} castShadow>
          <Clay color={PALETTE.deepTeal} />
        </RoundedBox>
        <RoundedBox args={[0.92, 0.42, 0.05]} radius={0.02} position={[0, 0.48, 0.59]}>
          <Clay color={PALETTE.turquoise} emissive={PALETTE.turquoise} emissiveIntensity={0.45} />
        </RoundedBox>
      </InteractiveObject>

      {/* Animated Sound-Wave Sculpture -> Acoustic Biomarkers */}
      <InteractiveObject
        label="Waveform · Acoustic Biomarkers"
        position={[1.05, 0.26, -0.45]}
        tooltipOffset={[0, 1.35, 0]}
        onClick={() =>
          onSelectPanel({
            id: "parkinsons-wave",
            islandId: "parkinsons",
            badge: "VOICE BIOMARKERS · FEATURES",
            title: "Acoustic Feature & SHAP Analysis",
            subtitle: "Interpreting vocal biomarkers with TreeExplainer",
            summary:
              "Applies ExtraTrees feature importance and SHAP TreeExplainer to understand which vocal jitter, shimmer and harmonicity biomarkers drive model predictions.",
            bullets: [
              "Correlation heatmap & outlier boxplot inspection",
              "ExtraTrees top-10 voice biomarker ranking",
              "SHAP summary plots over test splits",
            ],
            tags: ["SHAP", "ExtraTrees", "Voice Biomarkers"],
            primaryAction: { label: "Open Project Case Study", href: "/projects/parkinsons-voice-biomarkers" },
          })
        }
      >
        {[-0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45].map((x, i) => (
          <mesh
            key={i}
            ref={(el) => {
              waveRefs.current[i] = el;
            }}
            position={[x, 0.48, 0]}
            castShadow
          >
            <cylinderGeometry args={[0.045, 0.045, 0.55, 10]} />
            <Clay color={i % 2 === 0 ? PALETTE.sky : PALETTE.pink} />
          </mesh>
        ))}
      </InteractiveObject>

      {/* Stacked Ensemble Neural Sculpture -> Model Architecture */}
      <InteractiveObject
        label="Ensemble · StackingClassifier"
        position={[0.15, 0.26, 1.0]}
        tooltipOffset={[0, 1.25, 0]}
        onClick={() =>
          onSelectPanel({
            id: "parkinsons-ensemble",
            islandId: "parkinsons",
            badge: "MODEL BENCHMARK · STACKING",
            title: "Multi-Model Stacked Ensemble",
            subtitle: "Combining SVM, Boosting & Deep MLP",
            summary:
              "Combines diverse base learners (SVC, XGBoost, LightGBM, CatBoost, and a 3-layer MLPClassifier) through a meta-estimator, evaluated with 5-fold CV and ROC-AUC.",
            bullets: [
              "Base learners: SVC, XGBoost, LightGBM, CatBoost, MLP (128, 64, 32)",
              "5-fold cross-validation & ROC-AUC curves",
              "Confusion matrix inspection for top models",
            ],
            tags: ["StackingClassifier", "MLPClassifier", "5-Fold CV"],
            primaryAction: { label: "Open Project Case Study", href: "/projects/parkinsons-voice-biomarkers" },
          })
        }
      >
        <group ref={coreRef} position={[0, 0.58, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.28, 16, 16]} />
            <Clay color={PALETTE.lavender} />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[0.48, 0.025, 8, 32]} />
            <Clay color={PALETTE.deepTeal} />
          </mesh>
        </group>
      </InteractiveObject>
    </group>
  );
}

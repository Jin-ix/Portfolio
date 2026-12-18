import type { Project } from "@/types";

/**
 * Featured project case studies.
 * Accuracy rules: no fabricated metrics, no synthetic data presented as real
 * biometrics, no unverified accuracy claims.
 */
export const PROJECTS: Project[] = [
  {
    slug: "prehab",
    title: "PREHAB",
    category: "Sports AI / Healthcare AI",
    accent: "ember",
    summary:
      "Explainable football injury-risk prediction and player digital twin framework — combining training-load analysis, pose-derived biomechanics and interpretable machine learning into a single decision-support system.",
    features: [
      "Training-load analysis",
      "Acute:Chronic Workload Ratio",
      "Fatigue and recovery analysis",
      "Injury-risk classification",
      "Explainable ML (SHAP)",
      "Pose analysis with YOLOv8 pose integration",
      "Graph neural network components",
      "Bidirectional GRU sequence modelling",
      "Reinforcement-learning-based coaching concepts",
      "Return-to-play and rehabilitation intelligence",
    ],
    caseStudy: {
      overview:
        "PREHAB is a research-oriented framework that models an athlete's evolving state from workload, recovery and movement data, then produces injury-risk estimates that can be explained to coaches and clinicians rather than delivered as opaque scores.",
      problem:
        "Sports staff need early, actionable signal about injury risk, but raw workload and movement data is noisy, high-frequency and hard to interpret. Predictions that cannot be explained are rarely trusted in real coaching and rehabilitation decisions.",
      architecture: [
        "Ingestion layer: session, workload and recovery records plus pose-estimation output",
        "Feature engineering: Acute:Chronic Workload Ratio, fatigue and recovery indicators",
        "Sequence modelling: bidirectional GRU over temporal training-load windows",
        "Structural components: graph neural network relationships between physiological signals",
        "Vision pipeline: YOLOv8 pose estimation feeding joint-angle and movement features",
        "Explainability layer: SHAP-based attribution rendered for non-technical stakeholders",
        "Serving: FastAPI services consumed by a Next.js / React interface",
      ],
      stack: [
        "Python",
        "Machine Learning",
        "FastAPI",
        "Next.js",
        "React",
        "Supabase",
        "YOLOv8",
        "GNN",
        "BiGRU",
        "SHAP",
      ],
      contribution: [
        "Designed the overall system architecture spanning data ingestion, modelling and serving",
        "Built training-load feature engineering including Acute:Chronic Workload Ratio pipelines",
        "Implemented sequence and structural model components (BiGRU, GNN) for temporal risk modelling",
        "Integrated YOLOv8 pose estimation for movement-derived features",
        "Added SHAP explainability so risk outputs come with per-feature justification",
        "Exposed the system through FastAPI endpoints and a React-based interface",
      ],
      challenges: [
        "Injury events are rare and imbalanced, which makes naive accuracy metrics misleading",
        "Pose-derived features are noisy and sensitive to camera angle and occlusion",
        "Temporal windows must respect the acute:chronic ratio literature rather than arbitrary sequence lengths",
        "Explainability output has to stay faithful to the model while being legible to clinicians",
      ],
      decisions: [
        "Separated research prototype, synthetic-data experiments and any real-world deployment as distinct stages — they are not interchangeable",
        "Chose gradient-boosted baselines first, then sequence models, so gains are measurable against a strong reference",
        "Kept SHAP at the model boundary so any future model swap keeps the same explanation interface",
        "Used FastAPI + a typed frontend contract so the ML layer stays independent of presentation",
      ],
      caveats: [
        "Experiments include synthetic-data runs used for pipeline validation. Synthetic data is never presented as real athlete biometric measurements.",
        "No headline accuracy percentage is published here without documented, reproducible evidence.",
      ],
    },
    links: [{ label: "GitHub", href: "https://github.com/Jin-ix/PreHab" }],
  },
  {
    slug: "indian-catholic-matrimony",
    title: "INDIAN CATHOLIC MATRIMONY",
    category: "Real-Time Social / Digital Twin",
    accent: "frost",
    summary:
      "A real-time matchmaking and Digital Twin application built for meaningful profile discovery, live Socket.IO chat and collaborative kitchen-table discussions.",
    features: [
      "Real-time matchmaking",
      "Profile discovery and matching",
      "Real-time chat",
      "Kitchen-table discussions",
      "Interactive user profiles",
      "Digital Twin compatibility concepts",
    ],
    caseStudy: {
      overview:
        "Indian Catholic Matrimony reimagines community matchmaking as an interactive, real-time social space where families and individuals can discover compatible profiles, converse live and hold shared kitchen-table discussions.",
      problem:
        "Traditional matrimony portals feel static, transactional and disconnected from real-time family conversations. Users need interactive profiles paired with live communication rooms.",
      architecture: [
        "Frontend: React 19, TypeScript, TailwindCSS and Vite for a fast responsive UI",
        "Backend: Node.js + Express REST and session endpoints",
        "Real-time layer: Socket.IO event rooms for live chat, presence and matchmaking updates",
        "Discussion spaces: shared kitchen-table rooms and interactive user profile cards",
      ],
      stack: [
        "React 19",
        "TypeScript",
        "TailwindCSS",
        "Vite",
        "Node.js",
        "Express",
        "Socket.IO",
      ],
      contribution: [
        "Built interactive user profiles and discovery flows in React 19 + TypeScript",
        "Implemented real-time chat and matchmaking events using Socket.IO",
        "Designed the kitchen-table discussion experience for multi-participant conversations",
        "Structured the Node.js + Express backend to coordinate rooms and live state",
      ],
      challenges: [
        "Keeping real-time presence and chat state synchronized across multiple active rooms",
        "Designing a warm, respectful UI that works naturally for both individuals and families",
      ],
      decisions: [
        "Used Socket.IO rooms to cleanly isolate private chats from group kitchen-table discussions",
        "Paired Vite + React 19 with strict TypeScript types across client and Express server",
      ],
    },
    links: [],
  },
  {
    slug: "mymoney",
    title: "MYMONEY 2.0",
    category: "FinTech / Personal Finance",
    accent: "frost",
    summary:
      "Personal financial management and deterministic intelligence platform — combining 10th-to-9th cycle modelling, Needs/Wants/Savings allocation, local rule-based forecasting, Supabase + PostgreSQL RLS cloud sync and Recharts analytics.",
    features: [
      "Income and expense management",
      "Bank and cash flow tracking",
      "Credit card management",
      "Recurring subscriptions and expenses",
      "Needs / Wants / Savings allocation",
      "Monthly budgets and daily rollover",
      "Net worth tracking",
      "Financial calendar",
      "Daily check-in and streak mechanism",
      "Purchase Decision Assistant",
      "Rule-Based AI Money Coach (local, no external LLM)",
      "Emergency buffer tracking",
      "Financial reports and analytics",
    ],
    caseStudy: {
      overview:
        "MYMONEY 2.0 treats personal finance as a connected deterministic system — uniting accounts, credit cards, 10th-to-9th financial cycles, Needs/Wants/Savings allocations, forecasting and a local rule-based AI Money Coach without relying on external LLM APIs.",
      problem:
        "Personal finance apps either oversimplify into flat transaction lists or send sensitive financial records to external AI APIs. Users need deep cash-flow modelling, purchase decision guidance and forecasting that stays fast, deterministic and private.",
      architecture: [
        "Frontend: React 19, TypeScript, Vite, Tailwind CSS, Recharts and PWA (vite-plugin-pwa)",
        "State Management: Zustand store synchronizing accounts, budgets, transactions and streaks",
        "Financial Modules & Rule-Based Intelligence: AI Money Coach (aiService.ts), Purchase Decision Engine, Needs/Wants/Savings allocation",
        "Core Engines: Financial Calculation Engine, Forecasting Engine and Analytics & Reporting Logic",
        "Database & Cloud: Supabase Auth + PostgreSQL + Row Level Security (RLS) + Cloud Data Synchronization",
        "Testing & Quality: Vitest financial-engine unit testing and scenario-based validation",
      ],
      stack: [
        "React 19",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Zustand",
        "Recharts",
        "PWA",
        "Supabase",
        "PostgreSQL",
        "Row Level Security (RLS)",
        "Vitest",
      ],
      contribution: [
        "Designed the 10th-to-9th financial cycle and daily budget rollover calculation engine",
        "Built percentage-based and fixed-amount Needs/Wants/Savings allocation logic",
        "Implemented the local rule-based AI Money Coach, Purchase Decision Assistant and Emergency Buffer analyzer",
        "Integrated Zustand state management with Supabase Auth, PostgreSQL schema and RLS policies",
        "Added Vitest financial-engine unit tests and scenario-based validation",
      ],
      challenges: [
        "Transfers between accounts must never double-count as income or expense in reports",
        "Daily rollover budgets and 10th-to-9th cycles require exact date-boundary arithmetic (date-fns)",
        "Rule-based coaching must remain transparent, deterministic and independent of external LLMs",
      ],
      decisions: [
        "Financial cycle runs from the 10th to the 9th of the following month",
        "Supports both percentage-based and fixed-amount Needs/Wants/Savings allocation modes",
        "Unused daily budget amounts carry forward automatically across the active cycle",
        "Local rule-based intelligence engine with zero external LLM API dependency",
        "Supabase PostgreSQL + RLS cloud synchronization across supported modules while preserving existing records",
      ],
      caveats: [
        "Rule-based AI Money Coach uses deterministic financial rules locally — it is distinct from external generative AI / LLM APIs.",
        "Cloud sync covers supported Supabase modules; end-to-end browser testing is not claimed beyond Vitest unit/scenario tests.",
      ],
    },
    links: [{ label: "GitHub", href: "https://github.com/Jin-ix/MyMoney" }],
  },
  {
    slug: "parkinsons-voice-biomarkers",
    title: "PARKINSON'S VOICE BIOMARKERS",
    category: "Healthcare AI / Biomedical Signal ML",
    accent: "ember",
    summary:
      "An AI/ML research project exploring Parkinson's disease detection from acoustic voice biomarkers — benchmarking classical, boosting, deep MLP and stacked ensemble models with SHAP explainability.",
    features: [
      "Acoustic voice biomarker analysis (parkinsons.data)",
      "StandardScaler normalization & stratified splitting",
      "SMOTE class-imbalance handling on training data",
      "Classical, Boosting & MLP model benchmarking",
      "Stacked Ensemble (SVM, XGBoost, LightGBM, CatBoost, MLP)",
      "SHAP feature attribution & ExtraTrees importance",
      "5-fold cross-validation & ROC-AUC evaluation",
    ],
    caseStudy: {
      overview:
        "This research project investigates non-invasive Parkinson's disease screening using acoustic voice features from the parkinsons.data dataset, comparing individual classifiers against a multi-model stacked ensemble and explaining predictions with SHAP.",
      problem:
        "Single classifiers trained on imbalanced biomedical voice datasets can overfit or miss subtle acoustic patterns, while opaque black-box predictions are hard to interpret in clinical contexts.",
      architecture: [
        "Preprocessing: drop identifier column, StandardScaler feature normalization, stratified 80/20 split",
        "Resampling: SMOTE oversampling applied strictly to training splits",
        "Base learners: Logistic Regression, SVC, Decision Tree, Extra Trees, AdaBoost, XGBoost, LightGBM, CatBoost and MLPClassifier (128, 64, 32)",
        "Meta-ensemble: StackingClassifier with LogisticRegression / tuned LightGBM meta-estimator",
        "Explainability & validation: SHAP TreeExplainer summary plots, ROC curves, confusion matrices and 5-fold CV",
      ],
      stack: [
        "Python",
        "Scikit-learn",
        "XGBoost",
        "LightGBM",
        "CatBoost",
        "MLPClassifier",
        "SMOTE",
        "SHAP",
        "Pandas",
        "Seaborn",
      ],
      contribution: [
        "Built the end-to-end exploratory analysis, correlation heatmap and outlier inspection pipeline",
        "Benchmarked classical, tree-ensemble, gradient-boosting and neural MLP models consistently",
        "Implemented the multi-model StackingClassifier combining SVM, XGBoost, LightGBM, CatBoost and MLP",
        "Applied SHAP TreeExplainer and ExtraTrees importance to identify top voice biomarkers",
      ],
      challenges: [
        "Biomedical voice datasets are small and class-imbalanced, requiring careful stratified splitting and training-only SMOTE",
        "Acoustic features exhibit strong multicollinearity across jitter, shimmer and harmonicity measures",
      ],
      decisions: [
        "Applied SMOTE only to the training split after train/test separation to avoid data leakage",
        "Combined diverse model families (kernel SVM, boosted trees, neural MLP) inside StackingClassifier",
      ],
      caveats: [
        "Evaluated on the parkinsons.data benchmark dataset; not clinically validated for standalone medical diagnosis.",
        "No unverified headline accuracy percentages are published without full reproducible table verification.",
      ],
    },
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Jin-ix/Parkinson-s-Disease-Detection-Using-Voice-Biomarkers",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

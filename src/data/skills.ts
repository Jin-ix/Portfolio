import type { Skill } from "@/types";

/**
 * Technical arsenal.
 * Relationships are expressed via relatedProjects — never fabricated percentages.
 */
export const SKILLS: Skill[] = [
  /* Programming */
  { name: "Python", category: "Programming", relatedProjects: ["prehab", "parkinsons-voice-biomarkers"] },
  { name: "SQL", category: "Programming", relatedProjects: ["mymoney"] },
  { name: "TypeScript", category: "Programming", relatedProjects: ["indian-catholic-matrimony", "mymoney"] },

  /* Machine Learning */
  { name: "Scikit-learn", category: "Machine Learning", relatedProjects: ["prehab", "parkinsons-voice-biomarkers"] },
  { name: "XGBoost", category: "Machine Learning", relatedProjects: ["prehab", "parkinsons-voice-biomarkers"] },
  { name: "Random Forest", category: "Machine Learning", relatedProjects: ["prehab"] },
  { name: "SVM", category: "Machine Learning", relatedProjects: ["prehab", "parkinsons-voice-biomarkers"] },
  { name: "Statistical Modelling", category: "Machine Learning", relatedProjects: ["prehab", "parkinsons-voice-biomarkers"] },

  /* Deep Learning */
  { name: "PyTorch", category: "Deep Learning", relatedProjects: ["prehab"] },
  { name: "TensorFlow", category: "Deep Learning", relatedProjects: [] },
  { name: "GRU / Sequence Models", category: "Deep Learning", relatedProjects: ["prehab"] },
  { name: "Graph Neural Networks", category: "Deep Learning", relatedProjects: ["prehab"] },
  { name: "YOLOv8 Pose", category: "Deep Learning", relatedProjects: ["prehab"] },

  /* AI Systems */
  { name: "LLMs", category: "AI Systems", relatedProjects: [] },
  { name: "RAG", category: "AI Systems", relatedProjects: [] },
  { name: "Embeddings", category: "AI Systems", relatedProjects: [] },
  { name: "Explainability (SHAP)", category: "AI Systems", relatedProjects: ["prehab", "parkinsons-voice-biomarkers"] },
  { name: "Prompt Engineering", category: "AI Systems", relatedProjects: [] },

  /* Data */
  { name: "Pandas", category: "Data", relatedProjects: ["prehab", "mymoney", "parkinsons-voice-biomarkers"] },
  { name: "NumPy", category: "Data", relatedProjects: ["prehab", "parkinsons-voice-biomarkers"] },
  { name: "ETL", category: "Data", relatedProjects: ["prehab"] },
  { name: "Data Mining", category: "Data", relatedProjects: ["prehab", "parkinsons-voice-biomarkers"] },

  /* Visualization */
  { name: "Power BI", category: "Visualization", relatedProjects: [] },
  { name: "Tableau", category: "Visualization", relatedProjects: [] },
  { name: "Recharts", category: "Visualization", relatedProjects: ["mymoney"] },

  /* Backend */
  { name: "FastAPI", category: "Backend", relatedProjects: ["prehab"] },
  { name: "REST APIs", category: "Backend", relatedProjects: ["prehab", "indian-catholic-matrimony"] },
  { name: "PostgreSQL", category: "Backend", relatedProjects: ["mymoney"] },
  { name: "Supabase", category: "Backend", relatedProjects: ["prehab", "mymoney"] },

  /* Deployment */
  { name: "Docker", category: "Deployment", relatedProjects: [] },
  { name: "Azure", category: "Deployment", relatedProjects: [] },
  { name: "MLflow", category: "Deployment", relatedProjects: ["prehab"] },
];

export const SKILL_CATEGORIES = [
  "Programming",
  "Machine Learning",
  "Deep Learning",
  "AI Systems",
  "Data",
  "Visualization",
  "Backend",
  "Deployment",
] as const;

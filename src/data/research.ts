import type { ResearchPaper } from "@/types";

/**
 * Research archive.
 * Statuses and venues are recorded exactly as supplied by Jinix's resume.
 * No DOI numbers, journal names, citation counts or links are invented here.
 * Replace `pdfPath` only with a real file placed in /public/research/.
 */
export const PAPERS: ResearchPaper[] = [
  {
    slug: "injury-risk-wearable-training-load",
    title:
      "A Machine Learning Framework for Injury Risk Prediction from Wearable and Training Load Data",
    venue: "ICSDSA 2026, Chennai — Springer",
    venueShort: "ICSDSA 2026",
    year: "2026",
    status: "Accepted",
    domains: [
      "Sports injury-risk prediction",
      "Wearable sensing",
      "Training-load analysis",
      "Machine learning",
    ],
    abstract:
      "This work develops a machine learning framework for predicting sports injury risk from wearable sensor signals and training-load records, combining engineered workload features with model-based risk estimation.",
    problem:
      "Injury risk in sport is influenced by accumulated training load and recovery state, but these signals are high-frequency, noisy and distributed across systems that do not naturally talk to each other.",
    methodology:
      "Wearable and training-load data is consolidated, engineered into workload features (including acute:chronic style ratios), and used to train supervised classifiers for injury-risk estimation with interpretability applied to model outputs.",
    dataset:
      "Wearable sensor streams and training-load records. Detailed dataset provenance and size will be documented here once verified against the final manuscript.",
    algorithms: ["Machine learning classifiers", "Feature engineering", "Interpretability analysis"],
    findings:
      "Findings will be documented once the final accepted version is available. No quantitative claims are made here before verification.",
    limitations:
      "Injury events are rare relative to observation volume; results are sensitive to label quality and to the population the data was collected from.",
    authors: ["Jinix Chacko", "Collaborators as listed in the final manuscript"],
  },
  {
    slug: "explainable-ai-sports-injury-shap",
    title:
      "Explainable AI for Sports Injury Risk Assessment: A SHAP-Based Analysis Reducing Black Box Mistrust in Clinical Sports Medicine",
    venue: "ICASET 2026, Bangalore",
    venueShort: "ICASET 2026",
    year: "2026",
    status: "Published",
    domains: ["Explainable AI", "Sports injury prediction", "SHAP", "Healthcare AI"],
    abstract:
      "This paper examines how SHAP-based explanations can make sports injury-risk models legible to clinical and coaching stakeholders, addressing mistrust that arises when risk scores are delivered without justification.",
    problem:
      "Predictive injury-risk models are often rejected in clinical sports medicine because outputs are opaque. Explainability must be faithful to the model and readable to a non-technical decision maker.",
    methodology:
      "SHAP attribution is applied to injury-risk models, and resulting explanations are analysed for consistency and communicability in a clinical sports medicine framing.",
    dataset:
      "Dataset details will be documented here once verified against the published version.",
    algorithms: ["SHAP", "Gradient-boosted models", "Risk classification"],
    findings:
      "The paper's verified findings will be transcribed here from the published version. No numbers are reproduced before verification.",
    limitations:
      "Feature attribution explains a model, not causation; explanation quality depends on the underlying model's stability.",
    authors: ["Jinix Chacko", "Collaborators as listed in the published version"],
  },
  {
    slug: "parkinsons-voice-stacked-ensemble",
    title:
      "Stacked Ensemble Framework for Parkinson's Detection: State-of-the-Art Results on Voice Biomarkers via Multi-Model Stacking",
    venue: "NSCETIT",
    venueShort: "NSCETIT",
    year: "2026",
    status: "Published",
    domains: ["Parkinson's voice analysis", "Biomedical signal processing", "Ensemble learning"],
    abstract:
      "A stacked ensemble framework for detecting Parkinson's disease from voice biomarkers, combining acoustic feature extraction with multi-model stacking over recorded speech signals.",
    problem:
      "Early-stage neurological conditions are difficult to screen invasively; voice offers a non-invasive signal, but individual classifiers over single biomarkers underperform.",
    methodology:
      "Acoustic biomarkers are extracted from voice recordings and passed through a stacked ensemble that combines base learners into a final meta-model, benchmarked against individual-model baselines.",
    dataset:
      "A voice-recorded dataset of Parkinson's and healthy subjects. Exact dataset name and sample counts will be documented here once verified against the published version.",
    algorithms: ["Stacked ensemble", "Acoustic feature extraction", "Supervised classifiers"],
    findings:
      "Verified performance figures will be documented here once transcribed from the published paper.",
    limitations:
      "Voice biomarkers vary with recording conditions, language and demographics; external validation on independent cohorts is required.",
    authors: ["Jinix Chacko", "Collaborators as listed in the published version"],
  },
  {
    slug: "heart-failure-ml-dl-evaluation",
    title:
      "Evaluating Machine Learning and Deep Learning for Heart Failure Risk Assessment",
    venue: "AIST 2025 — Springer",
    venueShort: "AIST 2025",
    year: "2025",
    status: "Under Review",
    domains: ["Healthcare AI", "Machine learning", "Deep learning", "Clinical risk assessment"],
    abstract:
      "This work compares machine learning and deep learning approaches for heart failure risk assessment, evaluating which model families are appropriate for clinical tabular risk data.",
    problem:
      "Clinical risk datasets are typically small, imbalanced and heavily preprocessed, which changes the balance of power between conventional ML and deep learning approaches.",
    methodology:
      "Multiple ML and DL architectures are trained on a heart failure risk dataset under a consistent evaluation protocol, with results compared across metrics and model families.",
    dataset:
      "A heart failure clinical dataset. Exact dataset citation will be documented here once verified against the final version.",
    algorithms: ["Machine learning classifiers", "Deep neural networks", "Comparative evaluation"],
    limitations:
      "Results are dataset-specific; the manuscript is under review and no acceptance or publication is claimed.",
    authors: ["Jinix Chacko", "Collaborators as listed in the manuscript"],
  },
];

export function getPaper(slug: string): ResearchPaper | undefined {
  return PAPERS.find((p) => p.slug === slug);
}

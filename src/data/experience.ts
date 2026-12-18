import type { Certification, ExperienceItem } from "@/types";

/**
 * Experience and certifications.
 * Only roles and certificates documented on the resume are listed.
 * No employment durations or dates are invented — periods are shown only
 * where the resume states them explicitly.
 */
export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "meganous",
    organization: "Meganous Innovations Pvt. Ltd.",
    role: "AI/ML Engineer Intern",
    period: "Dec 2025 – May 2026",
    type: "Internship · Remote/Hybrid, Kerala",
    location: "Kerala, India",
    highlights: [
      "Worked on PREHAB, an athlete digital twin and injury-risk decision-support system",
      "Built data pipelines for wearable and session data, including feature engineering and model state updates",
      "Integrated computer-vision pose estimation output into the modelling pipeline",
      "Applied SHAP explainability so model risk outputs could be communicated to non-technical stakeholders",
      "Worked with FastAPI serving, Docker packaging and experiment tracking tooling",
      "Contributed to conference paper work associated with ICASET 2026 and ICSDSA 2026",
    ],
  },
  {
    id: "freelance",
    organization: "Freelance",
    role: "AI Development & Engineering",
    period: "Ongoing",
    type: "Self-employed · International clients",
    location: "Remote",
    highlights: [
      "Freelance AI development and engineering projects",
      "AI video production for political and professional clients",
      "International client-facing AI project discussions and demonstrations",
    ],
  },
  {
    id: "academic-leadership",
    organization: "St. Joseph's College (Autonomous) & IEDC",
    role: "Department President · CTO, IEDC · FOSS Ambassador Club Founder",
    period: "2022 – 2026",
    type: "Academic leadership",
    location: "Moolamattom, Kerala",
    highlights: [
      "Department President — led a department of 80+ students, organized technical events and academic programmes",
      "Chief Technology Officer, IEDC — led 6 student developers, mentored 15+ student startups on technical feasibility and AI integration",
      "Founder, FOSS Ambassador Club — founded the campus FOSS club and trained 200+ students on open-source technologies",
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  { id: "google-da", name: "Google Data Analytics Professional Certificate", issuer: "Google" },
  {
    id: "ms-pl300",
    name: "Microsoft Power BI Data Analyst (PL-300)",
    issuer: "Microsoft",
  },
  { id: "meta-da", name: "Meta Data Analyst Professional Certificate", issuer: "Meta" },
  {
    id: "ibm-python",
    name: "IBM Python for Data Science, AI & Development",
    issuer: "IBM",
  },
  { id: "ibm-ml", name: "IBM Machine Learning with Python", issuer: "IBM" },
  { id: "nsdc-dv", name: "Data Visualization using Power BI", issuer: "NSDC" },
];

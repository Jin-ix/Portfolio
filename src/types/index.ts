/**
 * Central type system for the Jinix Chacko portfolio.
 * All content data files must conform to these types.
 */

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type SectionId =
  | "home"
  | "about"
  | "projects"
  | "research"
  | "skills"
  | "experience"
  | "echo"
  | "contact";

export interface NavItem {
  id: SectionId;
  index: string;
  label: string;
  href: string;
}

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export interface SocialLink {
  label: string;
  href: string;
  external: boolean;
}

export interface Profile {
  name: string;
  roles: string[];
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  resumePath: string;
  socials: SocialLink[];
}

export interface Education {
  institution: string;
  degree: string;
  university: string;
  period: string;
  focus: string[];
  note?: string;
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectCategory =
  | "Sports AI / Healthcare AI"
  | "Real-Time Social / Digital Twin"
  | "FinTech / Personal Finance"
  | "Healthcare AI / Biomedical Signal ML";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  architecture: string[];
  stack: string[];
  contribution: string[];
  challenges: string[];
  decisions: string[];
  /** Explicit honesty notes, e.g. synthetic-data caveats. */
  caveats?: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  accent: "ember" | "frost";
  summary: string;
  features: string[];
  caseStudy: ProjectCaseStudy;
  links: ProjectLink[];
  image?: string;
}

/* ------------------------------------------------------------------ */
/* Research                                                            */
/* ------------------------------------------------------------------ */

export type PublicationStatus =
  | "Accepted"
  | "Published"
  | "Under Review"
  | "Presented"
  | "Completed";

export interface ResearchPaper {
  slug: string;
  title: string;
  venue: string;
  venueShort: string;
  year: string;
  status: PublicationStatus;
  domains: string[];
  abstract: string;
  problem: string;
  methodology: string;
  dataset: string;
  algorithms: string[];
  findings?: string;
  limitations: string;
  authors: string[];
  pdfPath?: string;
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type SkillCategory =
  | "Programming"
  | "Machine Learning"
  | "Deep Learning"
  | "AI Systems"
  | "Data"
  | "Visualization"
  | "Backend"
  | "Deployment";

export interface Skill {
  name: string;
  category: SkillCategory;
  /** Projects this skill is used in — rendered as relationships, not percentages. */
  relatedProjects: string[];
}

/* ------------------------------------------------------------------ */
/* Experience & Certifications                                         */
/* ------------------------------------------------------------------ */

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: string;
  location: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  link?: string;
}

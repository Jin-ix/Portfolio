import { EDUCATION, PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { PAPERS } from "@/data/research";
import { CERTIFICATIONS, EXPERIENCE } from "@/data/experience";
import { SKILLS } from "@/data/skills";

export interface KnowledgeChunk {
  id: string;
  title: string;
  category: string;
  content: string;
  route: string;
  keywords: string[];
}

export function buildKnowledgeBase(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];

  chunks.push({
    id: "profile",
    title: "Jinix Chacko — Profile & Contact",
    category: "About",
    route: "/about",
    content: `${PROFILE.name} is an ${PROFILE.roles.join(", ")} based in ${PROFILE.location}. ${PROFILE.summary} Email: ${PROFILE.email}. Resume: ${PROFILE.resumePath}. LinkedIn: ${PROFILE.socials[0].href}. GitHub: ${PROFILE.socials[1].href}.`,
    keywords: ["jinix", "chacko", "about", "who", "profile", "email", "contact", "location", "kerala", "resume", "cv"],
  });

  for (const edu of EDUCATION) {
    chunks.push({
      id: "education",
      title: `Education — ${edu.degree}`,
      category: "Education",
      route: "/about",
      content: `${edu.degree} at ${edu.institution} (${edu.university}), ${edu.period}. Focus areas: ${edu.focus.join(", ")}. ${edu.note ?? ""}`,
      keywords: ["education", "degree", "college", "university", "msc", "data science", "st joseph", "moolamattom", "mahatma gandhi"],
    });
  }

  for (const p of PROJECTS) {
    chunks.push({
      id: `project-${p.slug}`,
      title: `${p.title} (${p.category})`,
      category: "Projects",
      route: `/projects/${p.slug}`,
      content: `${p.title} — ${p.category}. ${p.summary} Key features: ${p.features.join(", ")}. Stack: ${p.caseStudy.stack.join(", ") || "See repository"}. Overview: ${p.caseStudy.overview}${p.caseStudy.caveats ? " Note: " + p.caseStudy.caveats.join(" ") : ""}`,
      keywords: [p.slug, p.title.toLowerCase(), p.category.toLowerCase(), ...p.features.map((f) => f.toLowerCase()), ...p.caseStudy.stack.map((s) => s.toLowerCase())],
    });
  }

  for (const paper of PAPERS) {
    chunks.push({
      id: `paper-${paper.slug}`,
      title: `${paper.venueShort} (${paper.status}) — ${paper.title}`,
      category: "Research",
      route: `/research/${paper.slug}`,
      content: `Title: ${paper.title}. Venue: ${paper.venue} (${paper.year}). Status: ${paper.status}. Abstract: ${paper.abstract} Methodology: ${paper.methodology} Algorithms: ${paper.algorithms.join(", ")}. Limitations: ${paper.limitations}`,
      keywords: ["research", "paper", "publication", paper.venueShort.toLowerCase(), paper.status.toLowerCase(), ...paper.domains.map((d) => d.toLowerCase())],
    });
  }

  for (const exp of EXPERIENCE) {
    chunks.push({
      id: `exp-${exp.id}`,
      title: `${exp.role} at ${exp.organization}`,
      category: "Experience",
      route: "/experience",
      content: `${exp.role} at ${exp.organization} (${exp.period}, ${exp.type}). Highlights: ${exp.highlights.join("; ")}.`,
      keywords: ["experience", "intern", "internship", "work", "job", "freelance", exp.organization.toLowerCase(), exp.role.toLowerCase()],
    });
  }

  chunks.push({
    id: "certifications",
    title: "Certifications",
    category: "Certifications",
    route: "/experience",
    content: `Verified certifications: ${CERTIFICATIONS.map((c) => `${c.name} (${c.issuer})`).join(", ")}.`,
    keywords: ["certification", "certifications", "certificate", "google", "microsoft", "power bi", "meta", "ibm", "nsdc"],
  });

  chunks.push({
    id: "skills",
    title: "Technical Skills",
    category: "Skills",
    route: "/skills",
    content: `Verified skills across Programming, ML, Deep Learning, AI Systems, Data, Visualization, Backend and Deployment: ${SKILLS.map((s) => s.name).join(", ")}.`,
    keywords: ["skills", "tech", "stack", "technologies", "python", "pytorch", "fastapi", "rag", "llm", "shap", "postgresql", "supabase"],
  });

  return chunks;
}

export function retrieveChunks(query: string, topK = 4): KnowledgeChunk[] {
  const chunks = buildKnowledgeBase();
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);

  if (tokens.length === 0) return chunks.slice(0, topK);

  const scored = chunks.map((chunk) => {
    const hay = `${chunk.title} ${chunk.category} ${chunk.content} ${chunk.keywords.join(" ")}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (chunk.keywords.some((k) => k.includes(tok))) score += 3;
      if (chunk.title.toLowerCase().includes(tok)) score += 2;
      if (hay.includes(tok)) score += 1;
    }
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const matched = scored.filter((s) => s.score > 0).slice(0, topK).map((s) => s.chunk);
  return matched.length > 0 ? matched : chunks.slice(0, 2);
}

export function buildGroundedFallbackAnswer(query: string, retrieved: KnowledgeChunk[]): string {
  const q = query.toLowerCase();

  if (q.includes("resume") || q.includes("cv")) {
    return `You can view or download Jinix Chacko's verified resume PDF at ${PROFILE.resumePath}. It covers his Integrated M.Sc. in Computer Science (Data Science), AI/ML Engineer Internship at Meganous Innovations Pvt. Ltd., and four research papers.`;
  }

  if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("opportunit")) {
    return `You can reach Jinix Chacko directly at ${PROFILE.email} or via LinkedIn (${PROFILE.socials[0].href}) and GitHub (${PROFILE.socials[1].href}). Visit the Contact page (/contact) to compose a message.`;
  }

  const top = retrieved[0];
  if (!top) {
    return "I don't have verified information on that specific topic in Jinix's portfolio. You can explore his Projects, Research, Skills, Experience, or Contact him directly at jinixch@gmail.com.";
  }

  const summary = retrieved.map((c) => `**${c.title}**: ${c.content}`).join("\n\n");
  return `Based on Jinix's verified portfolio:\n\n${summary}`;
}

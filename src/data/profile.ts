import type { Education, Profile } from "@/types";

/**
 * Professional identity content.
 * Sourced from Jinix_Chacko Resume.pdf — no invented dates, titles or achievements.
 */
export const PROFILE: Profile = {
  name: "Jinix Chacko",
  roles: ["AI Engineer", "Researcher", "Builder"],
  tagline:
    "I build intelligent systems at the intersection of artificial intelligence, healthcare, sports science and engineering.",
  summary:
    "AI/ML Engineer and Computer Science postgraduate working across explainable AI, sports injury-risk prediction, healthcare machine learning and applied knowledge systems. Research-oriented, product-minded, and comfortable moving from model experimentation to deployed, user-facing systems.",
  email: "jinixch@gmail.com",
  phone: "+91 9400963798",
  location: "Idukki, Kerala, India",
  resumePath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/resume/Jinix_Chacko Resume.pdf`,
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jinixchacko", external: true },
    { label: "GitHub", href: "https://github.com/Jin-ix", external: true },
    { label: "Portfolio", href: "https://jin-ix.github.io/Portfolio/", external: true },
  ],
};

export const EDUCATION: Education[] = [
  {
    institution: "St. Joseph's College (Autonomous), Moolamattom",
    degree: "Integrated M.Sc. Computer Science (Data Science)",
    university: "Mahatma Gandhi University, Kottayam",
    period: "2021 – 2026",
    focus: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Statistical Modelling",
      "Neural Networks",
      "Big Data Analytics",
      "Image Processing",
      "IoT Systems",
    ],
    note: "Capstone dissertation: PREHAB 2.0 — an AI-driven athlete digital twin and injury management platform.",
  },
];

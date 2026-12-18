import type { MetadataRoute } from "next";
import { NAV_ITEMS } from "@/data/navigation";
import { PROJECTS } from "@/data/projects";
import { PAPERS } from "@/data/research";

export const dynamic = "force-static";

const BASE = "https://jinix-chacko.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = NAV_ITEMS.map((item) => ({
    url: `${BASE}${item.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const projectPages = PROJECTS.map((p) => ({
    url: `${BASE}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const researchPages = PAPERS.map((p) => ({
    url: `${BASE}/research/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...projectPages, ...researchPages];
}

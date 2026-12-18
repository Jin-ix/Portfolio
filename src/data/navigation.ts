import type { NavItem, SectionId } from "@/types";

/**
 * Single source of truth for site navigation.
 * Every section has a stable id, display index and direct URL.
 */
export const NAV_ITEMS: NavItem[] = [
  { id: "home", index: "01", label: "Home", href: "/" },
  { id: "about", index: "02", label: "About", href: "/about" },
  { id: "projects", index: "03", label: "Projects", href: "/projects" },
  { id: "research", index: "04", label: "Research", href: "/research" },
  { id: "skills", index: "05", label: "Skills", href: "/skills" },
  { id: "experience", index: "06", label: "Experience", href: "/experience" },
  { id: "echo", index: "07", label: "Echo AI", href: "/echo" },
  { id: "contact", index: "08", label: "Contact", href: "/contact" },
] as const;

export function navItemFor(id: SectionId): NavItem {
  const item = NAV_ITEMS.find((n) => n.id === id);
  if (!item) throw new Error(`Unknown navigation section: ${id}`);
  return item;
}

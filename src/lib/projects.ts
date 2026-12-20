import { projects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types/portfolio";

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectCategories(): ProjectCategory[] {
  return Array.from(new Set(projects.map((p) => p.category)));
}

export function getProjectTags(): string[] {
  const counts = new Map<string, number>();
  for (const p of projects) {
    for (const tag of p.techStack) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag]) => tag);
}

export function filterProjects({
  category,
  tag,
  query,
  featuredOnly,
}: {
  category?: string | null;
  tag?: string | null;
  query?: string | null;
  featuredOnly?: boolean;
}): Project[] {
  const words = (query ?? "")
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return projects.filter((p) => {
    if (featuredOnly && !p.featured) return false;
    if (category && category !== "all" && p.category !== category) return false;
    if (tag && tag !== "all" && !p.techStack.includes(tag)) return false;
    if (words.length > 0) {
      const haystack = [
        p.title,
        p.subtitle,
        p.shortDescription,
        p.category,
        p.status,
        p.context,
        p.role,
        ...p.techStack,
      ]
        .join(" ")
        .toLowerCase();
      if (!words.every((w) => haystack.includes(w))) return false;
    }
    return true;
  });
}

export function getRelatedProjects(current: Project, limit = 2): Project[] {
  const stackSet = new Set(current.techStack);
  return projects
    .filter((p) => p.slug !== current.slug)
    .map((p) => {
      const sharedTags = p.techStack.filter((t) => stackSet.has(t)).length;
      const sameCategory = p.category === current.category ? 2 : 0;
      return { project: p, score: sameCategory + sharedTags };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.project);
}

export function getAdjacentProjects(slug: string): { prev: Project | null; next: Project | null } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? projects[idx - 1] : null,
    next: idx < projects.length - 1 ? projects[idx + 1] : null,
  };
}

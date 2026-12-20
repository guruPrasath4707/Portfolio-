import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllProjects, getProjectCategories, getProjectTags } from "@/lib/projects";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore full-stack web applications, interactive PC tools, civic analytics dashboards, geospatial demonstrators, and open-source student software.",
  alternates: {
    canonical: "/projects",
  },
};

async function ProjectsDirectory({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tag?: string; q?: string }>;
}) {
  const params = await searchParams;
  const projects = getAllProjects();
  const categories = getProjectCategories();
  const tags = getProjectTags();

  return (
    <ProjectsExplorer
      projects={projects}
      categories={categories}
      tags={tags}
      initialCategory={params.category ?? "all"}
      initialTag={params.tag ?? "all"}
      initialQuery={params.q ?? ""}
    />
  );
}

export default function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tag?: string; q?: string }>;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">Archive</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-ink sm:text-5xl">Projects & Case Studies</h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Every project below is powered by structured portfolio metadata—covering independent web concepts, live
          student platforms, Smart India Hackathon 2026 prototypes, and open-source experiments.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-6 md:grid-cols-2">
            {[0, 1, 2, 3].map((n) => (
              <div key={n} className="h-96 animate-pulse rounded-2xl border border-line bg-surface" />
            ))}
          </div>
        }
      >
        <ProjectsDirectory searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

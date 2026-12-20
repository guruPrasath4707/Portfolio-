"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { filterProjects } from "@/lib/projects";
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon, GitHubIcon, SearchIcon } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";

function statusTone(status: Project["status"]) {
  if (status === "Live") return "bg-live-soft text-live";
  if (status.includes("Sample")) return "bg-accent-soft text-accent";
  return "bg-surface-muted text-muted border border-line";
}

export function ProjectsExplorer({
  projects,
  categories,
  tags,
  initialCategory = "all",
  initialTag = "all",
  initialQuery = "",
  showAllLink = false,
}: {
  projects: Project[];
  categories: ProjectCategory[];
  tags: string[];
  initialCategory?: string;
  initialTag?: string;
  initialQuery?: string;
  showAllLink?: boolean;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [tag, setTag] = useState(initialTag);
  const [query, setQuery] = useState(initialQuery);
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const visible = useMemo(
    () =>
      filterProjects({
        category,
        tag,
        query,
        featuredOnly,
      }),
    [category, tag, query, featuredOnly],
  );

  const hasFilters = category !== "all" || tag !== "all" || query.trim() !== "" || featuredOnly;
  const reset = () => {
    setCategory("all");
    setTag("all");
    setQuery("");
    setFeaturedOnly(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="project-search" className="sr-only">
              Search projects by name, technology, or role
            </label>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, technologies (e.g. FastAPI, Next.js, Firebase)..."
              className="min-h-11 w-full rounded-xl border border-line bg-bg pl-10 pr-10 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted hover:bg-surface-muted hover:text-ink"
              >
                <CloseIcon className="size-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-line bg-bg px-3.5 text-sm font-semibold text-ink">
              <input
                type="checkbox"
                checked={featuredOnly}
                onChange={(e) => setFeaturedOnly(e.target.checked)}
                className="size-4 accent-accent"
              />
              Featured only
            </label>
            {hasFilters && (
              <button
                type="button"
                onClick={reset}
                className="min-h-10 rounded-xl border border-line px-3.5 text-sm font-semibold text-accent hover:bg-accent-soft"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
            className={`min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors ${
              category === "all"
                ? "bg-ink text-surface dark:bg-accent dark:text-white"
                : "border border-line bg-bg text-muted hover:border-accent hover:text-ink"
            }`}
          >
            All categories ({projects.length})
          </button>
          {categories.map((cat) => {
            const count = projects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat === category ? "all" : cat)}
                className={`min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                  category === cat
                    ? "bg-ink text-surface dark:bg-accent dark:text-white"
                    : "border border-line bg-bg text-muted hover:border-accent hover:text-ink"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by technology">
          <span className="mr-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
            Tech:
          </span>
          {tags.slice(0, 12).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(tag === t ? "all" : t)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                tag === t
                  ? "bg-accent text-white"
                  : "bg-surface-muted text-muted hover:bg-accent-soft hover:text-accent"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <p aria-live="polite">
          Showing <strong className="text-ink">{visible.length}</strong> of{" "}
          <strong className="text-ink">{projects.length}</strong> projects
        </p>
        {showAllLink && (
          <Link href="/projects" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
            Open full projects directory <ArrowRightIcon className="size-4" />
          </Link>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-surface p-12 text-center">
          <p className="font-display text-lg font-bold text-ink">No projects match those filters</p>
          <p className="mt-1 text-sm text-muted">
            Try clearing the technology tag or broadening your search term.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 min-h-11 rounded-xl bg-accent px-5 text-sm font-bold text-white hover:bg-accent-hover"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((project, idx) => (
            <article
              key={project.slug}
              className="group flex min-w-0 flex-col justify-between rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-accent/60 sm:p-5"
            >
              <div className="min-w-0">
                <Link href={`/projects/${project.slug}`} className="block" aria-label={`View ${project.title}`}>
                  <ProjectVisual project={project} priority={idx < 2} />
                </Link>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${statusTone(project.status)}`}>
                    {project.status === "Live" && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
                    {project.status}
                  </span>
                  <span className="font-mono text-xs text-muted">{project.category}</span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-extrabold text-ink">
                  <Link href={`/projects/${project.slug}`} className="hover:text-accent">
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{project.shortDescription}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => setTag(tag === tech ? "all" : tech)}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                        tag === tech
                          ? "bg-accent text-white"
                          : "bg-surface-muted text-muted hover:bg-accent-soft hover:text-accent"
                      }`}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-4 text-sm font-semibold">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-accent hover:underline"
                >
                  Read case study <ArrowRightIcon className="size-4" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink hover:text-accent hover:underline"
                  >
                    Live site <ArrowUpRightIcon className="size-4" />
                  </a>
                )}
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted hover:text-ink hover:underline"
                  >
                    <GitHubIcon className="size-4" /> Code
                  </a>
                ) : (
                  <span className="ml-auto font-mono text-xs font-normal text-muted">Private repo</span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

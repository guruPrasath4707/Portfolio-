import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { getAdjacentProjects, getAllProjects, getProjectBySlug, getRelatedProjects } from "@/lib/projects";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, GitHubIcon, LayersIcon } from "@/components/Icons";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} · ${profile.name}`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project, 2);
  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/projects" className="hover:text-ink">Projects</Link>
        <span aria-hidden="true">/</span>
        <span className="truncate font-medium text-ink">{project.title}</span>
      </nav>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
              project.status === "Live"
                ? "bg-live-soft text-live"
                : project.status.includes("Sample")
                  ? "bg-accent-soft text-accent"
                  : "border border-line bg-surface text-muted"
            }`}
          >
            {project.status === "Live" && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
            {project.status}
          </span>
          <span className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
            {project.category}
          </span>
          <span className="font-mono text-xs text-muted">
            {project.context} · {project.year}
          </span>
        </div>

        <h1 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">{project.subtitle}</p>

        <div className="grid gap-4 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-muted">Role</p>
            <p className="text-sm font-semibold text-ink">{project.role}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.map((tech) => (
                <Link
                  key={tech}
                  href={`/projects?tag=${encodeURIComponent(tech)}`}
                  className="rounded-md bg-surface-muted px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:bg-accent-soft hover:text-accent"
                >
                  {tech}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 sm:flex-col sm:items-end">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-bold text-white transition-colors hover:bg-accent-hover"
              >
                {project.liveLabel ?? "Open Live Demo"} <ArrowUpRightIcon className="size-4" />
              </a>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-bg px-4 text-sm font-semibold text-ink transition-colors hover:border-accent"
              >
                <GitHubIcon className="size-4" /> View Repository <ArrowUpRightIcon className="size-3.5" />
              </a>
            ) : (
              <span className="inline-flex min-h-10 items-center rounded-xl border border-line bg-bg px-3.5 font-mono text-xs text-muted">
                {project.repoNote ?? "Private repository"}
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="mt-8">
        <ProjectGallery project={project} />
      </div>

      {/* Overview */}
      <section aria-labelledby="overview-h" className="mt-12 space-y-4">
        <h2 id="overview-h" className="font-display text-2xl font-extrabold text-ink">
          Overview
        </h2>
        <p className="text-base leading-relaxed text-muted">{project.fullDescription}</p>
      </section>

      {/* Problem & Approach */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">Problem</p>
          <h2 className="mt-2 font-display text-xl font-bold text-ink">What needed solving</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.problem}</p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">Approach</p>
          <h2 className="mt-2 font-display text-xl font-bold text-ink">Architecture & execution</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.approach}</p>
        </div>
      </section>

      {/* Key Features */}
      <section aria-labelledby="features-h" className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 id="features-h" className="font-display text-xl font-bold text-ink">
          Key implemented features
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {project.keyFeatures.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-muted">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-live" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* System Blueprint (always included when screenshots are shown too) */}
      {project.images.length > 0 && (
        <section aria-labelledby="arch-h" className="mt-10 rounded-2xl border border-line bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="arch-h" className="inline-flex items-center gap-2 font-display text-xl font-bold text-ink">
              <LayersIcon className="size-5 text-accent" /> {project.blueprint.title}
            </h2>
            <span className="font-mono text-xs text-muted">{project.blueprint.summary}</span>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.blueprint.nodes.map((node) => (
              <div key={node.layer} className="rounded-xl border border-line bg-bg p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">{node.layer}</p>
                <p className="mt-1 font-display text-sm font-bold text-ink">{node.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{node.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Challenges & Verification Scope */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-display text-xl font-bold text-ink">Challenges & learnings</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            {project.challengesAndLearnings.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-display text-xl font-bold text-ink">Scope & verification notes</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            {project.verificationNotes.map((note) => (
              <li key={note} className="flex gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-warn" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section aria-labelledby="related-h" className="mt-14 border-t border-line pt-10">
          <h2 id="related-h" className="font-display text-2xl font-extrabold text-ink">
            Related projects
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
              >
                <p className="font-mono text-xs text-accent">{item.category}</p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-ink group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.shortDescription}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-accent">
                  Open case study <ArrowRightIcon className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav aria-label="Project navigation" className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent"
          >
            <ArrowLeftIcon className="size-4" /> {prev.title}
          </Link>
        ) : (
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent"
          >
            <ArrowLeftIcon className="size-4" /> All projects
          </Link>
        )}

        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent"
          >
            {next.title} <ArrowRightIcon className="size-4" />
          </Link>
        )}
      </nav>
    </article>
  );
}

import Link from "next/link";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { achievements, experienceItems } from "@/data/experience";
import { getAllProjects, getProjectCategories, getProjectTags } from "@/lib/projects";
import { HeroShowcase } from "@/components/HeroShowcase";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { ContactSection } from "@/components/ContactSection";
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from "@/components/Icons";

export default function HomePage() {
  const allProjects = getAllProjects();
  const categories = getProjectCategories();
  const tags = getProjectTags();

  return (
    <>
      {/* Hero */}
      <section className="bg-engineering-grid overflow-x-clip border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_1.1fr] lg:py-20">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-muted">
              <span className="size-2 rounded-full bg-live" aria-hidden="true" />
              {profile.roleHeadline}
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              {profile.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.heroLede}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-bold text-white transition-colors hover:bg-accent-hover"
              >
                View Projects <ArrowRightIcon className="size-4" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex min-h-12 items-center rounded-xl border border-line bg-surface px-6 text-sm font-bold text-ink transition-colors hover:border-accent"
              >
                Contact Me
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-line pt-6 text-sm font-semibold text-muted">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ink"
              >
                <GitHubIcon className="size-4" /> github.com/{profile.githubHandle}
                <ArrowUpRightIcon className="size-3.5" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ink"
              >
                <LinkedInIcon className="size-4" /> LinkedIn
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            </div>
          </div>

          <HeroShowcase />
        </div>
      </section>

      {/* Dynamic Projects Showcase */}
      <section id="projects" aria-labelledby="projects-heading" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">Selected Work</p>
            <h2 id="projects-heading" className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Data-driven project archive
            </h2>
            <p className="mt-2 max-w-2xl text-base text-muted">
              Filter by category or stack, search across implementations, and open any project for architecture notes,
              trade-offs, and verification scope.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-accent hover:underline"
          >
            Full directory <ArrowRightIcon className="size-4" />
          </Link>
        </div>

        <ProjectsExplorer projects={allProjects} categories={categories} tags={tags} showAllLink />
      </section>

      {/* About & Philosophy */}
      <section id="about" aria-labelledby="about-heading" className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">About</p>
              <h2 id="about-heading" className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                Software built around real constraints.
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                {profile.aboutSummary.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-line bg-bg p-5">
                <h3 className="font-display text-base font-bold text-ink">Engineering principles</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-muted">
                  {profile.philosophy.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 size-2 shrink-0 rounded-sm bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              {profile.focusAreas.map((area) => (
                <div key={area.title} className="rounded-2xl border border-line bg-bg p-5">
                  <h3 className="font-display text-lg font-bold text-ink">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{area.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 border-t border-line pt-12">
            <h3 className="font-display text-xl font-extrabold text-ink">How I work on a product</h3>
            <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {profile.process.map((item) => (
                <li key={item.step} className="border-t-2 border-ink pt-4 dark:border-accent">
                  <span className="font-mono text-xs font-bold text-accent">{item.step}</span>
                  <h4 className="mt-1.5 font-display text-lg font-bold text-ink">{item.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">Skills & Stack</p>
          <h2 id="skills-heading" className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Technologies verified across shipped projects
          </h2>
          <p className="mt-2 text-base text-muted">
            Tools and domains used directly across my web apps, backend APIs, and prototype builds.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.id} className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="font-display text-lg font-bold text-ink">{group.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{group.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-line bg-bg px-2.5 py-1 font-mono text-xs font-medium text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Experience, Education & Highlights */}
      <section id="experience" aria-labelledby="experience-heading" className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            Experience & Education
          </p>
          <h2 id="experience-heading" className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Projects, leadership & academic focus
          </h2>
          <p className="mt-2 max-w-2xl text-base text-muted">
            Each entry clearly distinguishes independent concept builds, student community leadership, hackathon
            prototypes, and open-source work.
          </p>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {experienceItems.map((item) => (
              <article key={item.id} className="flex min-w-0 flex-col justify-between rounded-2xl border border-line bg-bg p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-accent-soft px-3 py-0.5 font-mono text-xs font-semibold text-accent">
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-muted">{item.period}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-muted">{item.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm text-ink">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span className="text-muted">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.relatedProjectSlug && (
                  <div className="mt-5 border-t border-line pt-4">
                    <Link
                      href={`/projects/${item.relatedProjectSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                    >
                      View related case study <ArrowRightIcon className="size-4" />
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            <article className="min-w-0 rounded-2xl border border-line bg-bg p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">Education</p>
              <h3 className="mt-2 font-display text-xl font-bold text-ink">{profile.education.degree}</h3>
              <p className="mt-1 text-sm font-semibold text-accent">{profile.education.field}</p>
              <p className="mt-2 font-mono text-xs text-muted">{profile.education.status}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.education.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {area}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted">{profile.education.note}</p>
            </article>

            <article className="min-w-0 rounded-2xl border border-line bg-bg p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Verified Activities & Milestones
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {achievements.map((ach) => (
                  <div key={ach.id} className="rounded-xl border border-line bg-surface p-4">
                    <p className="font-mono text-[11px] font-semibold text-accent">{ach.context}</p>
                    <h4 className="mt-1 font-display text-sm font-bold text-ink">{ach.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{ach.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-label="Contact Guru Prasath N" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <ContactSection />
      </section>
    </>
  );
}

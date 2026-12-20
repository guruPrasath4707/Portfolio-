import Link from "next/link";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-bold text-ink">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.roleHeadline}</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-sm font-medium text-muted">
            <Link href="/" className="hover:text-ink">Home</Link>
            <Link href="/projects" className="hover:text-ink">Projects</Link>
            <Link href="/#about" className="hover:text-ink">About</Link>
            <Link href="/#skills" className="hover:text-ink">Skills</Link>
            <Link href="/#contact" className="hover:text-ink">Contact</Link>
          </nav>
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Guru Prasath N"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <MailIcon className="size-4" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <GitHubIcon className="size-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedInIcon className="size-4" />
            </a>
          </div>
        </div>
        <p className="mt-8 border-t border-line pt-6 text-xs leading-relaxed text-muted">
          © 2026 {profile.name}. Built with Next.js App Router and TypeScript. The Oasis IT Store project featured here
          is an independent concept website created in response to a public developer call; its catalogue prices and
          stock are illustrative demo data.
        </p>
      </div>
    </footer>
  );
}

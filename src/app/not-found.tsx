import Link from "next/link";
import { ArrowLeftIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
      <p className="font-mono text-sm font-bold uppercase tracking-widest text-accent">404</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">Page not found</h1>
      <p className="mt-3 text-base text-muted">
        The project case study or route you requested does not exist.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-bold text-white hover:bg-accent-hover"
        >
          <ArrowLeftIcon className="size-4" /> Back home
        </Link>
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center rounded-xl border border-line bg-surface px-5 text-sm font-semibold text-ink hover:border-accent"
        >
          Browse all projects
        </Link>
      </div>
    </div>
  );
}

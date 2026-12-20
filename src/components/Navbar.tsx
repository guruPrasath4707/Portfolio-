"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { profile } from "@/data/profile";
import { CloseIcon, GitHubIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener("gp-theme-change", callback);
  return () => window.removeEventListener("gp-theme-change", callback);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => false);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("gp-theme", next ? "dark" : "light");
    } catch {
      // ignore storage errors in restricted environments
    }
    window.dispatchEvent(new Event("gp-theme-change"));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-surface-muted"
    >
      {dark ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 font-display font-bold text-ink">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-ink text-xs font-extrabold tracking-wide text-surface transition-transform group-hover:scale-105 dark:bg-accent dark:text-white">
            {profile.shortMark}
          </span>
          <span className="whitespace-nowrap text-base tracking-tight">{profile.name}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 md:flex lg:gap-1">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/projects" && (pathname === "/projects" || pathname.startsWith("/projects/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors lg:px-3 ${
                  isActive
                    ? "bg-accent-soft text-accent"
                    : "text-muted hover:bg-surface-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden size-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-surface-muted sm:inline-flex"
          >
            <GitHubIcon className="size-4" />
          </a>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden min-h-10 items-center rounded-lg bg-ink px-4 text-sm font-semibold text-surface transition-colors hover:bg-accent hover:text-white lg:inline-flex dark:bg-accent dark:text-white dark:hover:bg-accent-hover"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
          >
            {mobileOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-surface px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/projects" && (pathname === "/projects" || pathname.startsWith("/projects/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenForPath(null)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive ? "bg-accent-soft text-accent" : "text-ink hover:bg-surface-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-muted hover:bg-surface-muted hover:text-ink"
            >
              <GitHubIcon className="size-4" /> GitHub (@{profile.githubHandle})
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

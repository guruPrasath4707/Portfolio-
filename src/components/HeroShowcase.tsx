"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

const SLIDES = [
  {
    id: "oasis-home",
    tab: "Oasis Home",
    title: "Oasis IT Store — Storefront",
    route: "oasis-it-store-sample.vercel.app",
    slug: "/projects/oasis-it-store",
    liveUrl: "https://oasis-it-store-sample.vercel.app",
    image: "/images/projects/oasis-home.png",
    alt: "Oasis IT Store sample home page with category grid and builder hero",
    caption: "159 static Next.js routes, 63 sample products, and 10 category illustrations.",
  },
  {
    id: "oasis-build",
    tab: "PC Builder",
    title: "8-Rule Compatibility PC Builder",
    route: "oasis-it-store-sample.vercel.app/build",
    slug: "/projects/oasis-it-store",
    liveUrl: "https://oasis-it-store-sample.vercel.app/build",
    image: "/images/projects/oasis-build.png",
    alt: "Oasis PC builder showing compatibility rules, power draw meter, and CPU/GPU balance",
    caption: "Live socket, DDR, clearance, PSU headroom, and thermal checks with WhatsApp handoff.",
  },
  {
    id: "innov8",
    tab: "INNOV8 Club",
    title: "INNOV8 Club Platform",
    route: "innov8-club.vercel.app",
    slug: "/projects/innov8-club-platform",
    liveUrl: "https://innov8-club.vercel.app",
    image: "/images/projects/innov8.png",
    alt: "INNOV8 Club website home page with interactive particle sphere",
    caption: "Live SRMIST Ramapuram student club platform with 5-role admin and signed RSVP flows.",
  },
];

export function HeroShowcase() {
  const [index, setIndex] = useState(0);
  const active = SLIDES[index];

  return (
    <div className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Featured live previews">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            className={`min-h-9 rounded-lg border px-3 text-xs font-semibold transition-colors ${
              i === index
                ? "border-accent bg-accent text-white"
                : "border-line bg-surface text-muted hover:border-accent hover:text-ink"
            }`}
          >
            {s.tab}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-xl">
        <div className="flex min-w-0 items-center justify-between gap-3 border-b border-line bg-surface-muted px-4 py-2.5 text-xs text-muted">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="size-2.5 shrink-0 rounded-full bg-line" aria-hidden="true" />
            <span className="size-2.5 shrink-0 rounded-full bg-line" aria-hidden="true" />
            <span className="size-2.5 shrink-0 rounded-full bg-line" aria-hidden="true" />
            <span className="ml-2 truncate rounded border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink">
              {active.route}
            </span>
          </div>
          <a
            href={active.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-accent hover:underline"
          >
            Live <ArrowUpRightIcon className="size-3.5" />
          </a>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
          <Image
            src={active.image}
            alt={active.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover object-top"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-4 py-3">
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-ink">{active.title}</p>
            <p className="truncate text-xs text-muted">{active.caption}</p>
          </div>
          <Link
            href={active.slug}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-bold text-accent transition-colors hover:bg-accent hover:text-white"
          >
            Case study <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

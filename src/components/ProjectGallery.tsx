"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/types/portfolio";
import { LayersIcon } from "./Icons";

export function ProjectGallery({ project }: { project: Project }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (project.images.length === 0) {
    return (
      <section aria-label="System architecture diagram" className="rounded-2xl border border-line bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            <LayersIcon className="size-4" /> {project.blueprint.title}
          </div>
          <span className="rounded-full bg-surface-muted px-3 py-1 font-mono text-xs text-muted">
            {project.context}
          </span>
        </div>
        <p className="mt-4 text-sm text-muted">{project.blueprint.summary}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {project.blueprint.nodes.map((node, index) => (
            <div key={node.layer} className="rounded-xl border border-line bg-bg p-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                0{index + 1} · {node.layer}
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-ink">{node.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{node.detail}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const active = project.images[selectedIndex] ?? project.images[0];

  return (
    <section aria-label="Project screenshots" className="space-y-4">
      {project.images.length > 1 && (
        <div role="tablist" aria-label="Choose a screen" className="flex flex-wrap gap-2">
          {project.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === selectedIndex}
              onClick={() => setSelectedIndex(i)}
              className={`min-h-10 rounded-lg border px-3.5 text-sm font-semibold transition-colors ${
                i === selectedIndex
                  ? "border-accent bg-accent text-white"
                  : "border-line bg-surface text-muted hover:border-accent hover:text-ink"
              }`}
            >
              {img.label}
            </button>
          ))}
        </div>
      )}

      <figure className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-line bg-surface-muted px-4 py-2.5 text-xs text-muted">
          <span className="size-2.5 rounded-full bg-line" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-line" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-line" aria-hidden="true" />
          <span className="ml-2 truncate rounded border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px]">
            {active.label}
          </span>
        </div>
        <div className="relative max-h-[560px] w-full overflow-hidden bg-surface-muted">
          <Image
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="h-auto w-full object-cover object-top"
          />
        </div>
        <figcaption className="border-t border-line bg-surface px-4 py-3 text-sm text-muted">
          {active.caption}
        </figcaption>
      </figure>
    </section>
  );
}

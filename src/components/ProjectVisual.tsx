import Image from "next/image";
import type { Project } from "@/types/portfolio";
import { LayersIcon } from "./Icons";

export function ProjectVisual({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const leadImage = project.images[0];

  if (leadImage) {
    return (
      <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface-muted shadow-sm">
        <div className="flex min-w-0 items-center gap-1.5 border-b border-line bg-surface px-3 py-2 text-xs text-muted">
          <span className="size-2.5 shrink-0 rounded-full bg-line" aria-hidden="true" />
          <span className="size-2.5 shrink-0 rounded-full bg-line" aria-hidden="true" />
          <span className="size-2.5 shrink-0 rounded-full bg-line" aria-hidden="true" />
          <span className="ml-2 truncate rounded bg-surface-muted px-2 py-0.5 font-mono text-[11px]">
            {project.liveUrl ? project.liveUrl.replace("https://", "") : `/projects/${project.slug}`}
          </span>
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
          <Image
            src={leadImage.src}
            alt={leadImage.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface-muted">
      <div className="flex min-w-0 items-center justify-between gap-2 border-b border-line bg-surface px-3 py-2 text-xs text-muted">
        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-medium text-accent">
          <LayersIcon className="size-3.5" /> Architecture
        </span>
        <span className="min-w-0 truncate font-mono text-[11px]">{project.context}</span>
      </div>
      <div className="grid min-h-[200px] content-center gap-2 p-3.5 sm:aspect-[16/10] sm:p-4">
        {project.blueprint.nodes.map((node) => (
          <div
            key={node.layer}
            className="grid min-w-0 grid-cols-[80px_1fr] items-baseline gap-2 rounded-lg border border-line bg-surface px-2.5 py-2 text-xs sm:grid-cols-[96px_1fr] sm:px-3"
          >
            <span className="truncate font-mono text-[10.5px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
              {node.layer}
            </span>
            <span className="min-w-0 truncate font-semibold text-ink">{node.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

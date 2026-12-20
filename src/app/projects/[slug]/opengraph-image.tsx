import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

export const alt = "Project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#f8fafc",
          background: "linear-gradient(135deg, #080d1a 0%, #0f172a 60%, #1e3a8a 100%)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 700, color: "#93c5fd" }}>
            {`${profile.name} · Case Study`}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              padding: "8px 18px",
              borderRadius: 999,
              background: "rgba(96, 130, 255, 0.2)",
              color: "#bfdbfe",
            }}
          >
            {project?.category ?? "Engineering"}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 60, fontWeight: 800, lineHeight: 1.08 }}>
            {project?.title ?? "Project"}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#cbd5e1", maxWidth: 960 }}>
            {project?.shortDescription ?? ""}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 22, color: "#94a3b8" }}>
          {(project?.techStack ?? []).slice(0, 5).join(" · ")}
        </div>
      </div>
    ),
    size,
  );
}

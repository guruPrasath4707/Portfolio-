import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} · Full-Stack Developer Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "linear-gradient(135deg, #080d1a 0%, #0f172a 55%, #1d36a8 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "#2747d9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            GP
          </div>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, color: "#cbd5e1" }}>
            {`${profile.name} · ${profile.roleHeadline}`}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 800, lineHeight: 1.05, maxWidth: 960 }}>
            {profile.heroTitle}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#94a3b8", maxWidth: 900 }}>
            Next.js · React · TypeScript · Node.js · FastAPI · Python
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#93c5fd" }}>
          {profile.siteUrl.replace("https://", "")}
        </div>
      </div>
    ),
    size,
  );
}

import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages used across frontend interfaces, backend APIs, and data scripts.",
    items: ["TypeScript", "JavaScript", "Python", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Component architecture, static prerendering, interactive tools, and map interfaces.",
    items: ["Next.js (App Router)", "React", "Tailwind CSS", "Vite", "Zustand", "Leaflet", "i18next"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description: "Server frameworks, authentication workflows, email delivery, and data validation.",
    items: ["Node.js", "Express", "FastAPI", "REST APIs", "SQLAlchemy", "Nodemailer"],
  },
  {
    id: "data-cloud",
    title: "Databases & Platforms",
    description: "Document, relational, and cloud persistence alongside static/serverless hosting.",
    items: ["MongoDB", "Firebase Authentication", "Cloud Firestore", "Vercel", "Git & GitHub"],
  },
  {
    id: "ai-domain",
    title: "AI, ML & Domain Systems",
    description: "Applied problem spaces explored through academic coursework and hackathon prototypes.",
    items: [
      "Habitat Suitability Modelling",
      "Geospatial Layer Dashboards",
      "Skill-Gap & Forecasting Workflows",
      "Explainable Case-Overlap Matching",
    ],
  },
  {
    id: "quality",
    title: "Engineering & Quality",
    description: "Practices applied to keep projects reliable, fast on mobile, and easy to maintain.",
    items: [
      "Accessibility Audits",
      "Lighthouse Auditing",
      "SEO & Structured Data (JSON-LD)",
      "Automated Testing",
      "Responsive Mobile Design",
      "Documented Handovers",
    ],
  },
];

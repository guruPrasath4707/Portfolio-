import type { AchievementItem, ExperienceItem } from "@/types/portfolio";

export const experienceItems: ExperienceItem[] = [
  {
    id: "oasis-concept",
    type: "Independent Concept",
    title: "Full-Stack Concept & Strategy Proposal — Oasis IT Store",
    organization: "Independent Build for Oasis India IT Store Pvt Ltd (Anna Salai, Chennai)",
    period: "Dec 2026",
    summary:
      "Responded to a local computer retailer's public Instagram request for a new website by auditing their online presence and shipping a complete 159-static-page Next.js e-commerce sample.",
    highlights: [
      "Built an 8-slot custom PC builder with live compatibility validation, power headroom checks, balance meter, and WhatsApp checkout handoff.",
      "Documented a gap analysis, staff CSV/JSON price-update workflow (/admin-lite), and clear handover guide.",
      "Published transparently as an independent concept sample using illustrative local JSON data.",
    ],
    relatedProjectSlug: "oasis-it-store",
  },
  {
    id: "innov8-club",
    type: "Community & Leadership",
    title: "Platform Lead & Full-Stack Developer — INNOV8 Club",
    organization: "INNOV8 Student Club · SRMIST Ramapuram",
    period: "2026",
    summary:
      "Designed, built, and deployed the live website and first-wave registration platform for a multidisciplinary student technology and creative club.",
    highlights: [
      "Built domain-specific interactive registration flows for Film Technology and Gaming Technology applicants.",
      "Implemented a role-based admin workspace with five roles, account lockout, revocable sessions, and an activity audit log.",
      "Integrated signed RSVP/unsubscribe email announcements and duplicate-registration safeguards.",
    ],
    relatedProjectSlug: "innov8-club-platform",
  },
  {
    id: "sih-2026",
    type: "Academic & Hackathon",
    title: "Prototype Engineering — Smart India Hackathon (SIH) 2026 Tracks",
    organization: "AICTE Complaint Monitoring & SkillRadar India",
    period: "2026",
    summary:
      "Architected and built working full-stack data prototypes for public-sector governance and national workforce intelligence scenarios.",
    highlights: [
      "Engineered explainable case-overlap matching, human-in-the-loop review, and auditable history for AICTE bureau workflows (139 backend, 37 data-audit, and 6 frontend tests passing on synthetic demo data).",
      "Designed a 28-table labour-market analytics system with separate seeker and planner workspaces in SkillRadar India.",
    ],
    relatedProjectSlug: "aicte-complaint-dashboard",
  },
  {
    id: "open-source-research",
    type: "Open Source",
    title: "Geospatial & Student Tooling Prototypes",
    organization: "MarineBioAI & Pathlight (Open Source)",
    period: "2026",
    summary:
      "Built interactive demonstrators and open-source web applications bridging scientific visualization and student career planning.",
    highlights: [
      "Connected a FastAPI geospatial REST API to a React + Leaflet map interface comparing surface-only vs. subsurface-aware habitat models.",
      "Open-sourced Pathlight on GitHub with Firebase Auth, Cloud Firestore profiles, searchable career catalogue, and transparent implementation notes.",
    ],
    relatedProjectSlug: "pathlight",
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "sih-prototypes",
    title: "Smart India Hackathon 2026 Prototype Engineering",
    context: "AICTE Complaint Monitoring Dashboard & SkillRadar India",
    detail:
      "Delivered two multi-module full-stack prototypes covering complaint overlap auditing and district-level skill-gap forecasting.",
  },
  {
    id: "live-club-launch",
    title: "Live Production Launch for INNOV8 Club (SRMIST Ramapuram)",
    context: "Student Community Platform",
    detail:
      "Shipped the public website, interactive onboarding journeys, and 5-role admin portal for first-wave member registrations.",
  },
  {
    id: "oasis-audit",
    title: "100 Mobile Lighthouse Accessibility, Best Practices & SEO",
    context: "Oasis IT Store Sample (Local Production Build Audit)",
    detail:
      "Recorded 100 across Accessibility, Best Practices, and SEO with 0 Cumulative Layout Shift across tested routes in local production runs.",
  },
  {
    id: "open-source-pathlight",
    title: "Open-Source React & Firebase Baseline (Pathlight)",
    context: "GitHub · FireStarter4",
    detail:
      "Maintained a public, tested React 18 + Vite + Firebase codebase with unit tests and CI workflow.",
  },
];

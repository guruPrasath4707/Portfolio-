import type { ProfileConfig } from "@/types/portfolio";

export const profile: ProfileConfig = {
  name: "Guru Prasath N",
  shortMark: "GP",
  roleHeadline: "Full-Stack Developer · CSE (AI & ML) Student",
  heroTitle: "I build working software products, not mockups.",
  heroLede:
    "I design and engineer interactive web applications, domain-driven developer tools, and full-stack data platforms—from responsive React and Next.js interfaces to FastAPI, Node.js, and Python backends.",
  locationLabel: "Chennai, India",
  email: "gurunagarajan2007@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://guru-prasath-portfolio-bay.vercel.app",
  githubUrl: "https://github.com/guruPrasath4707",
  githubHandle: "guruPrasath4707",
  linkedinUrl: "https://www.linkedin.com/in/guruprasath-n/",
  leetcodeUrl: "https://leetcode.com/u/GuruPrasath-N-4707/",
  aboutSummary: [
    "I am a Computer Science and Engineering (AI & ML) undergraduate and freelance web developer who prefers shipping functional software over static slide decks.",
    "Across client-style product concepts, student community platforms, and Smart India Hackathon prototypes, I focus on the practical details that decide whether software holds up in real use: clear information architecture, strict data validation, accessible mobile ergonomics, and straightforward handover documentation.",
  ],
  philosophy: [
    "Start with the real problem: audit the existing site, workflow, or data pipeline before writing UI code.",
    "Ship end-to-end flows with clear boundaries: separate verified production backends from illustrative local prototypes honestly.",
    "Make maintenance boring: use typed data schemas, reusable components, automated checks, and documented handovers.",
  ],
  focusAreas: [
    {
      title: "Full-Stack Product Engineering",
      detail:
        "Building responsive, SEO-aware web applications with Next.js, React, TypeScript, Tailwind CSS, Node.js, Express, and FastAPI.",
    },
    {
      title: "Interactive Tools & Configurators",
      detail:
        "Designing rule-driven interfaces—such as live hardware compatibility checkers, multi-step journeys, and searchable catalogues.",
    },
    {
      title: "Data & Decision-Support Systems",
      detail:
        "Structuring relational and document models with SQLAlchemy, MongoDB, Firestore, and geospatial Leaflet dashboards.",
    },
    {
      title: "Accessibility & Web Quality",
      detail:
        "Ensuring semantic HTML, keyboard navigation, reduced-motion support, clean Lighthouse scores, and automated verification.",
    },
  ],
  process: [
    {
      step: "01",
      title: "Look at what exists",
      description:
        "Audit the current website, listings, customer channels, and operational bottlenecks before proposing features.",
    },
    {
      step: "02",
      title: "Build a working sample",
      description:
        "Deliver an interactive web application people can test on a phone—not static wireframes or slides.",
    },
    {
      step: "03",
      title: "Integrate & verify",
      description:
        "Wire real catalogues, APIs, validation rules, and responsive layouts with typechecks, linting, and accessibility audits.",
    },
    {
      step: "04",
      title: "Document & hand over",
      description:
        "Provide clear staff workflows, maintainable data schemas, and documented deployment steps.",
    },
  ],
  education: {
    degree: "B.Tech / Undergraduate Studies in Computer Science & Engineering",
    field: "Specialization in Artificial Intelligence & Machine Learning (AI & ML)",
    status: "Undergraduate Student",
    focusAreas: [
      "Full-Stack Web Engineering",
      "Artificial Intelligence & Machine Learning",
      "Database Systems & API Architecture",
      "Spatial & Civic Decision-Support Prototypes",
    ],
    note: "Verified from portfolio profile and GitHub biography. Coursework and independent engineering projects span web systems, data modelling, and applied ML.",
  },
};

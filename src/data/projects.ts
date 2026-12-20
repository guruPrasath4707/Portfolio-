import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "oasis-it-store",
    title: "Oasis IT Store — Sample Storefront & PC Builder",
    subtitle: "Independent e-commerce website concept for Oasis India IT Store Pvt Ltd, Chennai",
    shortDescription:
      "A 159-static-page Next.js e-commerce concept built from the store's Instagram mockup, centred on an 8-slot compatibility-checked PC builder and WhatsApp order handoff.",
    fullDescription:
      "Built as an independent proposal after Oasis India IT Store Pvt Ltd posted a mockup on Instagram calling for web developers. Auditing their existing online footprint showed oasisitstore.com timing out, oasisitstore.in returning 404, their Justdial link pointing to lenovo.com, and 25K Instagram followers having no direct path to price or spec a custom PC. This sample brings their mockup to life with a live compatibility PC builder, 63 illustrative products across 10 categories, pre-built PCs with computed savings, English/Tamil switching, GST workstation quotes, and a browser-based CSV staff price editor.",
    category: "E-Commerce & Product Tools",
    status: "Independent Concept · Live Sample",
    context: "Independent Concept Proposal",
    year: "2026",
    featured: true,
    role: "Solo Full-Stack Engineer & UI Designer (Audit, Architecture, PC Compatibility Engine, Copy & Deployment)",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Zustand", "Vercel"],
    images: [
      {
        src: "/images/projects/oasis-home.png",
        alt: "Oasis IT Store home page showing the header, category mega-menu trigger, 10-tile category grid, and green PC builder hero",
        label: "Home & Category Grid",
        caption: "Home page matched to the store's mockup with 10 podium-illustrated categories and EN/Tamil toggle.",
        width: 1280,
        height: 800,
      },
      {
        src: "/images/projects/oasis-build.png",
        alt: "Oasis PC builder interface showing 4 use-case presets, 8 component slots, live compatibility checklist, wattage meter, and balance meter",
        label: "PC Builder & Rules",
        caption: "Live 8-rule compatibility engine checking socket, DDR type, GPU clearance, PSU headroom, and cooler fit.",
        width: 1280,
        height: 800,
      },
      {
        src: "/images/projects/oasis-product.png",
        alt: "Oasis product detail page for MSI RTX 5070 showing specs table, pincode delivery checker, and compatible recommendations",
        label: "Product Detail",
        caption: "Product page with EMI estimates, Anna Salai pincode delivery lookup, and compatible bundle picks.",
        width: 1440,
        height: 2295,
      },
      {
        src: "/images/projects/oasis-prebuilt.png",
        alt: "Oasis pre-built PCs page displaying five tiered PCs with computed bundle savings",
        label: "Pre-Built PCs",
        caption: "Pre-built configurations displaying real-time savings calculated against individual catalog parts.",
        width: 1440,
        height: 2258,
      },
      {
        src: "/images/projects/oasis-quote.png",
        alt: "Oasis GST workstation and bulk quote page with AI VRAM sizing guide",
        label: "GST Quotes & VRAM Guide",
        caption: "B2B/AI workstation quote request with GSTIN validation and workload-to-VRAM sizing reference.",
        width: 1440,
        height: 1188,
      },
      {
        src: "/images/projects/oasis-admin.png",
        alt: "Oasis Admin Lite staff page for uploading price and stock CSV files",
        label: "Admin Lite (CSV)",
        caption: "Staff CSV/JSON upload prototype validating price/stock rows and exporting updated catalog JSON.",
        width: 1440,
        height: 1528,
      },
    ],
    blueprint: {
      title: "Static App Router + Client Rule Engine",
      summary: "159 pre-rendered routes paired with client-side Zustand persistence and WhatsApp order handoff.",
      nodes: [
        { layer: "Data Layer", title: "Local JSON + Build Scripts", detail: "63 products, 10 categories, 5 prebuilts, 73 build-rendered SVGs." },
        { layer: "Rule Engine", title: "compat.ts & Balance Meter", detail: "8 live compatibility checks + wattage & use-case CPU/GPU ratio." },
        { layer: "State", title: "Zustand + localStorage", detail: "Cart, wishlist, compare (max 4), builder, language, and admin overrides." },
        { layer: "Handoff", title: "WhatsApp + Quote PDF", detail: "Formatted build messages, GST requests, and unwired Razorpay stub." },
      ],
    },
    githubUrl: "https://github.com/guruPrasath4707/Oasis-IT-Store-Sample",
    repoVisibility: "public",
    liveUrl: "https://oasis-it-store-sample.vercel.app",
    liveLabel: "Open Live Sample",
    problem:
      "Oasis India IT Store relied on Instagram DMs and walk-ins while oasisitstore.com failed to load and their Justdial website button redirected to lenovo.com. Customers could not browse prices, check stock, or verify PC component compatibility without waiting for staff replies.",
    approach:
      "Matched their shared mockup visually while placing a rule-checked PC builder at the centre of the experience. Kept their high-converting WhatsApp sales channel intact by generating structured, itemised WhatsApp order summaries with pre-selected assembly and warranty add-ons, alongside a printable quote sheet.",
    keyFeatures: [
      "8-slot PC builder with 4 use-case presets (Esports, 1440p gaming, Editing, AI/ML) and clash-predicting part pickers.",
      "8 live compatibility checks covering socket, DDR4/DDR5, iGPU requirement, cabinet form factor, GPU length, 1.3x PSU headroom, air cooler height / radiator fit, and cooling capacity.",
      "63 sample products across 10 categories with brand/price/stock/spec filters, multi-word search, and 4-item comparison.",
      "Pre-built PC tiers that compute exact savings against separate component catalog prices and open directly in the builder.",
      "English / Tamil copy toggle, Chennai pincode delivery lookup, GST workstation quote form, RMA demo tracker, and CSV/JSON Admin Lite editor.",
    ],
    challengesAndLearnings: [
      "Preventing hydration mismatches when combining statically pre-rendered pages with browser-persisted cart, wishlist, and price overrides via a mounted-state boundary.",
      "Generating lightweight build-time product/category SVG illustrations (73 files) so every page loads quickly on mobile without external image weight.",
      "Framing demo boundaries clearly so store owners understand what works out of the box versus what requires backend integration (POS sync, Razorpay keys, authenticated staff portal).",
    ],
    verificationNotes: [
      "Independent concept sample: not officially commissioned, approved, or adopted by Oasis India IT Store Pvt Ltd.",
      "No backend connected; all prices, MRPs, stock counts, and repair tickets are illustrative local JSON.",
      "Admin Lite, cart, wishlist, compare, and login persist in browser localStorage only; Razorpay integration is an unwired stub.",
      "Local production build checks passed: verify-data, TypeScript, ESLint, and 159 static pages built; README documents 100 Accessibility/Best Practices/SEO and 0 CLS on local Lighthouse 12 mobile runs.",
    ],
  },
  {
    slug: "innov8-club-platform",
    title: "INNOV8 Club Platform",
    subtitle: "Official website and first-wave registration platform for INNOV8 at SRMIST Ramapuram",
    shortDescription:
      "Public club showcase, domain-specific interactive applicant journeys (Film Technology & Gaming Technology), role-based admin workspace, and signed RSVP email workflows.",
    fullDescription:
      "Built as the web platform and first-wave member onboarding system for INNOV8, a student club at SRMIST Ramapuram. Rather than a generic static signup form, each domain provides an interactive journey tailored to its craft, backed by a secure Express + MongoDB backend with strict applicant privacy controls and a five-role administrative workspace.",
    category: "Community & Event Platforms",
    status: "Live",
    context: "Student Club Platform · SRMIST Ramapuram",
    year: "2026",
    featured: true,
    role: "Full-Stack Developer & Platform Architect",
    techStack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Nodemailer", "Vercel"],
    images: [
      {
        src: "/images/projects/innov8.png",
        alt: "INNOV8 Club home page featuring the Make What's Next headline and interactive particle sphere",
        label: "Landing & Particle Sphere",
        caption: "Live INNOV8 Club home interface introducing the student community and interactive domain journeys.",
        width: 1280,
        height: 800,
      },
    ],
    blueprint: {
      title: "Interactive Onboarding + 5-Role Admin API",
      summary: "React/Vite SPA paired with hardened Express session security, MongoDB storage, and signed email actions.",
      nodes: [
        { layer: "Frontend", title: "Domain Journeys (React + Vite)", detail: "Scroll-driven Film Tech story and level-by-level Gaming Tech tour." },
        { layer: "Auth & RBAC", title: "5-Role Admin Workspace", detail: "Account lockout, revocable sessions, and action activity logging." },
        { layer: "Data Privacy", title: "Protected Applicant Records", detail: "Duplicate-registration checks with zero public applicant endpoints." },
        { layer: "Comms", title: "Nodemailer + Signed Tokens", detail: "Email announcements with signed RSVP and one-click unsubscribe links." },
      ],
    },
    githubUrl: null,
    repoVisibility: "private",
    repoNote: "Private repository — source walkthrough available on request.",
    liveUrl: "https://innov8-club.vercel.app",
    liveLabel: "Visit Live Platform",
    problem:
      "Student club recruitment typically relies on impersonal Google Forms that fail to convey what each creative/technical domain actually builds, while exposing applicant spreadsheets to messy manual handling.",
    approach:
      "Created domain-tailored interactive onboarding flows on the frontend while enforcing production-minded backend hygiene: role-separated administration, revocable sessions, lockout protection against brute-force logins, and signed links for email RSVPs.",
    keyFeatures: [
      "Interactive registration journeys per domain: scroll-driven narrative for Film Technology and level-by-level guided tour for Gaming Technology.",
      "Protected admin workspace supporting five distinct roles, account lockout, revocable active sessions, and an auditable activity log.",
      "Zero public endpoints exposing applicant data, paired with duplicate-registration protection.",
      "Automated announcement emails via Nodemailer featuring cryptographically signed RSVP and unsubscribe links.",
    ],
    challengesAndLearnings: [
      "Designing interactive visual storytelling (particle hero and domain journeys) without blocking keyboard accessibility or mobile responsiveness.",
      "Implementing revocable session tokens and multi-role boundaries cleanly in Express + MongoDB.",
    ],
    verificationNotes: [
      "Live production deployment accessible at innov8-club.vercel.app.",
      "Private source repository; architecture details verified from live platform and portfolio records.",
    ],
  },
  {
    slug: "aicte-complaint-dashboard",
    title: "AICTE Complaint Monitoring Dashboard",
    subtitle: "Bureau-level institutional complaint tracking with explainable overlap matching",
    shortDescription:
      "Working prototype for Smart India Hackathon 2026 enabling bureau reviewers to track institution-related complaints with explainable case-overlap matching and audit trails.",
    fullDescription:
      "Developed as a Smart India Hackathon 2026 working prototype to support monitoring of institution-related complaint cases across AICTE bureaus. Instead of opaque black-box scoring, the backend surfaces explainable overlap signals across cases so human reviewers retain final judgment with an auditable decision history.",
    category: "Public Systems & Analytics",
    status: "Working Prototype",
    context: "Smart India Hackathon 2026",
    year: "2026",
    featured: true,
    role: "Full-Stack & Backend Systems Engineer",
    techStack: ["FastAPI", "SQLAlchemy", "React", "TypeScript", "Python"],
    images: [],
    blueprint: {
      title: "Explainable Overlap & Audit Pipeline",
      summary: "FastAPI + SQLAlchemy backend verified with automated backend, data-audit, and frontend test suites.",
      nodes: [
        { layer: "API & Logic", title: "FastAPI Service Layer", detail: "Explainable case-overlap matching across bureau complaint records." },
        { layer: "Persistence", title: "SQLAlchemy Relational Model", detail: "Structured bureau assignments, case timelines, and review logs." },
        { layer: "Review UI", title: "React + TypeScript Dashboard", detail: "Human-in-the-loop triage interface with transparent overlap reasons." },
        { layer: "Verification", title: "Automated Test Suite", detail: "139 backend, 37 data-audit, and 6 frontend tests passing on synthetic data." },
      ],
    },
    githubUrl: null,
    repoVisibility: "private",
    repoNote: "Private repository — architecture and code available on request.",
    liveUrl: null,
    problem:
      "Large regulatory bureaus receive overlapping complaints across departments and time windows, making duplicate detection, routing, and consistent follow-up slow and opaque.",
    approach:
      "Built a structured complaint monitoring workflow that computes explainable overlap matches, requires explicit human review before case actions, and records every state transition in an auditable history.",
    keyFeatures: [
      "Bureau-aware complaint case tracking dashboard built in React and TypeScript.",
      "Explainable case-overlap matching highlighting why cases relate rather than hiding decisions behind an opaque score.",
      "Human-review workflow preserving reviewer oversight and full auditable action history.",
      "Tested with 139 backend tests, 37 data-audit checks, and 6 frontend tests.",
    ],
    challengesAndLearnings: [
      "Writing dedicated data-audit tests alongside unit/integration tests to verify case consistency across bureau transitions.",
      "Keeping overlap explanations legible for non-technical administrative reviewers.",
    ],
    verificationNotes: [
      "Working prototype built for Smart India Hackathon 2026.",
      "Uses synthetic demo data only; not connected to live AICTE production systems.",
      "Reported suite counts from existing project records: 139 backend, 37 data-audit, and 6 frontend tests passing.",
    ],
  },
  {
    slug: "skillradar-india",
    title: "SkillRadar India",
    subtitle: "Labour-market intelligence and skill-gap forecasting platform",
    shortDescription:
      "Role-separated labour-market planning prototype for Smart India Hackathon 2026 featuring seeker and planner workspaces, a 28-table database, and labelled forecasting scenarios.",
    fullDescription:
      "Engineered for Smart India Hackathon 2026 as a labour-market planning tool connecting workforce demand signals with training capacity. The platform separates job-seeker exploration from planner analytics through role-based backend access backed by a normalized 28-table relational database.",
    category: "Public Systems & Analytics",
    status: "Working Prototype",
    context: "Smart India Hackathon 2026",
    year: "2026",
    featured: false,
    role: "Full-Stack & Data Architecture Engineer",
    techStack: ["React 18", "TypeScript", "FastAPI", "Python"],
    images: [],
    blueprint: {
      title: "Dual-Workspace Workforce Intelligence Architecture",
      summary: "Role-gated React 18 frontend over a 28-table FastAPI relational analytics backend.",
      nodes: [
        { layer: "Workspaces", title: "Seeker & Planner Portals", detail: "Separate role-tailored views in React 18 + TypeScript." },
        { layer: "Security", title: "Role-Based Access Control", detail: "Backend authorization separating public seeker views from planner tools." },
        { layer: "Analytics", title: "Skill-Gap & Forecasts", detail: "Supply-demand gap analysis with clearly labelled forecasting scenarios." },
        { layer: "Database", title: "28-Table Relational Schema", detail: "Normalized schema modeling occupations, skills, districts, and capacity." },
      ],
    },
    githubUrl: null,
    repoVisibility: "private",
    repoNote: "Private repository — schema and implementation walkthrough available on request.",
    liveUrl: null,
    problem:
      "Job seekers and workforce planners need fundamentally different views of the same labour-market data: actionable pathways on one side, and regional skill-gap diagnostics and scenario planning on the other.",
    approach:
      "Designed a 28-table relational schema and role-based FastAPI service layer powering dedicated React workspaces, while clearly labelling forecast outputs as scenario-based projections rather than deterministic promises.",
    keyFeatures: [
      "Separate React 18 + TypeScript workspaces tailored for job seekers and regional planners.",
      "Skill-gap analysis comparing occupational skill needs against training capacity.",
      "Explicitly labelled forecasting scenarios for transparent planning exploration.",
      "28-table relational database with role-based access enforcement in FastAPI.",
    ],
    challengesAndLearnings: [
      "Modelling many-to-many relationships across occupations, skills, and training capacity across 28 tables without slowing down query endpoints.",
      "Enforcing clean role boundaries so planner analytics remain separated from seeker views.",
    ],
    verificationNotes: [
      "Working prototype built for Smart India Hackathon 2026.",
      "Forecasting scenarios are labelled planning models, not live government production deployments.",
    ],
  },
  {
    slug: "marinebioai",
    title: "MarineBioAI",
    subtitle: "Geospatial habitat suitability comparison on an interactive map",
    shortDescription:
      "Interactive geospatial demonstrator comparing surface-only and subsurface-aware marine habitat suitability models with layer-level source attribution.",
    fullDescription:
      "MarineBioAI is an interactive decision-support demonstrator for marine biology built around a live Leaflet map fed by a FastAPI REST backend. It lets researchers visually compare surface-only habitat suitability layers against subsurface-aware models while keeping data provenance visible for every map layer.",
    category: "AI & Geospatial Systems",
    status: "Interactive Demonstrator",
    context: "Interactive Geospatial Demonstrator",
    year: "2026",
    featured: false,
    role: "Full-Stack & Geospatial Developer",
    techStack: ["FastAPI", "React 19", "Vite", "Leaflet", "Python"],
    images: [],
    blueprint: {
      title: "Geospatial Model Comparison Pipeline",
      summary: "FastAPI REST endpoints serving provenance-tagged marine layers to an interactive React 19 + Leaflet map.",
      nodes: [
        { layer: "REST API", title: "FastAPI Layer Service", detail: "Serves habitat suitability outputs and layer metadata to the client." },
        { layer: "Models", title: "Surface vs. Subsurface", detail: "Side-by-side comparison of surface-only and subsurface-aware suitability." },
        { layer: "Provenance", title: "Per-Layer Source Tracking", detail: "Every rendered layer tracks its underlying dataset/source attribution." },
        { layer: "Map UI", title: "React 19 + Vite + Leaflet", detail: "Interactive spatial viewport for inspecting marine zones." },
      ],
    },
    githubUrl: null,
    repoVisibility: "private",
    repoNote: "Private repository — architecture details available on request.",
    liveUrl: null,
    problem:
      "Marine habitat assessments built exclusively on surface-level variables can misrepresent 3D ocean environments, yet comparing model variants without tracking each layer's source weakens scientific trust.",
    approach:
      "Paired a FastAPI spatial API with a React 19 + Leaflet viewer that keeps surface-only and subsurface-aware suitability outputs directly comparable and attaches source attribution to every layer.",
    keyFeatures: [
      "Interactive Leaflet geospatial dashboard powered by a FastAPI REST API.",
      "Direct visual comparison between surface-only and subsurface-aware habitat suitability models.",
      "Source provenance metadata tracked and surfaced for every map layer.",
    ],
    challengesAndLearnings: [
      "Synchronizing multi-layer Leaflet toggles and model metadata cleanly in React 19 without re-rendering map state unnecessarily.",
      "Keeping scientific provenance metadata first-class alongside visual overlays.",
    ],
    verificationNotes: [
      "Interactive demonstrator built for geospatial marine-biology decision support.",
      "Source tracking is enforced at the layer metadata level in the demonstrator.",
    ],
  },
  {
    slug: "pathlight",
    title: "Pathlight",
    subtitle: "Open-source student career exploration and learning hub",
    shortDescription:
      "Open-source React + Firebase prototype helping students explore career paths with a searchable catalogue, transparent interest check-in, and Firestore-backed profiles.",
    fullDescription:
      "Pathlight is an open-source React single-page application for student career exploration and self-directed learning. Built with React 18, Vite, Tailwind CSS, Firebase Authentication, and Cloud Firestore, it combines a searchable career explorer, curated third-party learning links, and a deterministic eight-question career-interest check-in while transparently documenting prototype boundaries.",
    category: "Student & Career Platforms",
    status: "Open Source Prototype",
    context: "Open Source Project (FireStarter4)",
    year: "2026",
    featured: false,
    role: "Creator & Maintainer",
    techStack: ["React 18", "Vite", "Tailwind CSS", "Firebase", "Cloud Firestore", "i18next"],
    images: [],
    blueprint: {
      title: "Modular Client + Firebase Profile Architecture",
      summary: "Feature-sliced React 18 + Vite client backed by Firebase Auth and Cloud Firestore user profiles.",
      nodes: [
        { layer: "Auth & State", title: "Firebase Auth + React Context", detail: "Email/password auth and protected onboarding/profile routes." },
        { layer: "Persistence", title: "Cloud Firestore (users)", detail: "Stores onboarding profiles, interest check-in scores, and progress." },
        { layer: "Discovery", title: "Career Explorer & Learning Hub", detail: "Local catalogue filtering plus reviewed external learning resources." },
        { layer: "Testing", title: "Node.js Built-in Unit Tests", detail: "Unit tests covering route guards, env validation, and scoring logic." },
      ],
    },
    githubUrl: "https://github.com/guruPrasath4707/FireStarter4",
    repoVisibility: "public",
    liveUrl: null,
    problem:
      "Students exploring technical careers often run into either overwhelming directories or opaque 'AI career match' black boxes that fail to explain why a path was suggested.",
    approach:
      "Built a transparent career exploration baseline where interest overlap derives explicitly from user-selected profile tags and a deterministic eight-question reflection, paired with honest documentation of unfinished modules.",
    keyFeatures: [
      "Email/password registration, sign-in, protected routes, and onboarding synced to Cloud Firestore.",
      "Searchable, filterable Career Explorer with tag-overlap matching derived transparently from profile tags.",
      "Deterministic eight-question career-interest check-in saving per-tag counts to user profiles.",
      "Learning Hub indexing curated third-party resources with provider attribution and self-reported completion tracking.",
    ],
    challengesAndLearnings: [
      "Organizing React features into clean slices (careers, learning, assessments) with unit tests covering routing and scoring independently of Firebase UI.",
      "Gracefully instructing local setup when Firebase environment variables are absent rather than crashing on startup.",
    ],
    verificationNotes: [
      "Open-source baseline repository: FireStarter4 on GitHub.",
      "Explicitly documented as an evolving prototype: Career Explorer uses local catalogue data, and AI Mentor / Scholarships / Opportunities remain unbuilt.",
    ],
  },
];

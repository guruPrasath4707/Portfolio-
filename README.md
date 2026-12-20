# Guru Prasath N — Portfolio

A data-driven developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS 4**, showcasing full-stack web products, interactive tools, and hackathon prototypes.

## Live Website

- Production site: [https://guru-prasath-portfolio-bay.vercel.app](https://guru-prasath-portfolio-bay.vercel.app)

---

## Key Features

- **Data-Driven Project Showcase:** Projects are defined in [`src/data/projects.ts`](src/data/projects.ts) with strict TypeScript schemas ([`src/types/portfolio.ts`](src/types/portfolio.ts)), powering home discovery, `/projects`, `/projects/[slug]`, dynamic Open Graph images, and `sitemap.xml`.
- **Interactive Discovery & Filtering:** Client-side search, category filters, technology tag filtering, and featured toggles across both the home page and [`/projects`](src/app/projects/page.tsx).
- **Rich Dynamic Case Studies (`/projects/[slug]`):** Multi-screenshot interactive galleries, structured architecture blueprints for backend/data prototypes, problem/approach summaries, challenges, and transparent verification notes.
- **Light & Dark Theme:** Accessible CSS variable theme tokens with `localStorage` persistence and no-flash initialization.
- **SEO & Accessibility:** Metadata API, `Person` JSON-LD, dynamic OG images, `sitemap.xml`, `robots.txt`, keyboard focus rings, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4 (`@tailwindcss/postcss`)
- **Fonts:** `Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono` (`next/font/google`)
- **Deployment:** Vercel

---

## Project Structure

```text
src/
  app/
    page.tsx                          Home page (Hero, Projects, About, Skills, Experience, Contact)
    projects/page.tsx                 Searchable & filterable projects directory
    projects/[slug]/page.tsx          Static-generated dynamic project case study pages
    projects/[slug]/opengraph-image.tsx
    opengraph-image.tsx, robots.ts, sitemap.ts, icon.svg, not-found.tsx
  components/
    Navbar.tsx, Footer.tsx            Navigation, mobile menu, light/dark theme toggle
    HeroShowcase.tsx                  Interactive featured preview frame
    ProjectsExplorer.tsx              Search, category, and tech-tag filtering grid
    ProjectVisual.tsx, ProjectGallery.tsx
    ContactSection.tsx                Copy email & mailto draft composer
    Icons.tsx, JsonLd.tsx
  data/
    profile.ts                        Identity, philosophy, process, education, contact links
    projects.ts                       Single source of truth for all project case studies
    skills.ts                         Categorized technology groups
    experience.ts                     Experience, leadership, and verified milestones
  lib/projects.ts                     Filtering, tag aggregation, related & adjacent lookup
  types/portfolio.ts                  TypeScript domain definitions
scripts/verify-portfolio.ts           Checks unique slugs, image paths, and repo link rules
public/images/projects/               Project screenshot assets
```

---

## Adding a New Project

1. (Optional) Add screenshots to `public/images/projects/`.
2. Append a new entry to the `projects` array in [`src/data/projects.ts`](src/data/projects.ts).
3. Run `npm run verify` to confirm unique slugs, valid image paths, and valid metadata.

No layout or route edits are required—the directory, filters, `/projects/[slug]`, dynamic OG image, and `sitemap.xml` update automatically.

---

## Local Development & Verification

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run verify` | Validates slugs, image paths, experience references, and repo visibility rules |
| `npm run typecheck` | Runs TypeScript (`tsc --noEmit`) |
| `npm run lint` | Runs ESLint (`eslint-config-next`) |
| `npm run build` | Builds the production Next.js bundle |
| `npm start` | Serves the production build |

---

## Deployment (Vercel)

Compatible with automatic GitHub-to-Vercel deployment:
- Framework Preset: **Next.js**
- Build Command: `npm run build`
- Optional Environment Variable: `NEXT_PUBLIC_SITE_URL` (defaults to `https://guru-prasath-portfolio-bay.vercel.app`)

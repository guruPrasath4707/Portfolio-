export type ProjectCategory =
  | "E-Commerce & Product Tools"
  | "Community & Event Platforms"
  | "Public Systems & Analytics"
  | "AI & Geospatial Systems"
  | "Student & Career Platforms";

export type ProjectStatus =
  | "Live"
  | "Independent Concept · Live Sample"
  | "Working Prototype"
  | "Interactive Demonstrator"
  | "Open Source Prototype";

export interface ProjectImage {
  src: string;
  alt: string;
  label: string;
  caption: string;
  width: number;
  height: number;
}

export interface ArchitectureNode {
  layer: string;
  title: string;
  detail: string;
}

export interface ProjectBlueprint {
  title: string;
  summary: string;
  nodes: ArchitectureNode[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  context: string;
  year: string;
  featured: boolean;
  role: string;
  techStack: string[];
  images: ProjectImage[];
  blueprint: ProjectBlueprint;
  githubUrl: string | null;
  repoVisibility: "public" | "private";
  repoNote?: string;
  liveUrl: string | null;
  liveLabel?: string;
  problem: string;
  approach: string;
  keyFeatures: string[];
  challengesAndLearnings: string[];
  verificationNotes: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  type: "Academic & Hackathon" | "Community & Leadership" | "Independent Concept" | "Open Source";
  title: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  relatedProjectSlug?: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  status: string;
  focusAreas: string[];
  note: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  detail: string;
}

export interface WorkProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ProfileConfig {
  name: string;
  shortMark: string;
  roleHeadline: string;
  heroTitle: string;
  heroLede: string;
  locationLabel: string;
  email: string;
  siteUrl: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  leetcodeUrl: string;
  aboutSummary: string[];
  philosophy: string[];
  focusAreas: { title: string; detail: string }[];
  process: WorkProcessStep[];
  education: EducationItem;
}

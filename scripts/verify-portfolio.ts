import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "../src/data/profile";
import { projects } from "../src/data/projects";
import { experienceItems } from "../src/data/experience";

let errors = 0;
const fail = (msg: string) => {
  errors++;
  console.error(`✗ ${msg}`);
};

const slugs = new Set<string>();
for (const project of projects) {
  if (!project.slug) fail("Project missing slug");
  if (slugs.has(project.slug)) fail(`Duplicate slug: ${project.slug}`);
  slugs.add(project.slug);

  if (!project.title || !project.shortDescription || !project.fullDescription) {
    fail(`${project.slug}: missing description text`);
  }
  if (project.techStack.length === 0) fail(`${project.slug}: empty techStack`);
  if (project.keyFeatures.length === 0) fail(`${project.slug}: empty keyFeatures`);
  if (project.repoVisibility === "private" && project.githubUrl) {
    fail(`${project.slug}: private repository should not expose a public githubUrl`);
  }
  if (project.repoVisibility === "public" && !project.githubUrl) {
    fail(`${project.slug}: public repository missing githubUrl`);
  }
  for (const img of project.images) {
    const file = join(process.cwd(), "public", img.src.replace(/^\//, ""));
    if (!existsSync(file)) fail(`${project.slug}: missing image file public${img.src}`);
  }
  console.log(`✓ ${project.slug} (${project.images.length} image(s), ${project.techStack.length} tags)`);
}

for (const exp of experienceItems) {
  if (exp.relatedProjectSlug && !slugs.has(exp.relatedProjectSlug)) {
    fail(`Experience ${exp.id} points to unknown slug ${exp.relatedProjectSlug}`);
  }
}

if (!profile.email || !profile.githubUrl || !profile.linkedinUrl) {
  fail("Profile missing required verified contact links");
}

if (errors > 0) {
  console.error(`${errors} verification issue(s) found.`);
  process.exit(1);
}

console.log(`Verified ${projects.length} projects and ${experienceItems.length} experience entries.`);

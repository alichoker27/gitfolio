/**
 * templates/engine.ts
 * ─────────────────────────────────────────────────────────────
 * Template rendering engine.
 * Takes a PortfolioData object + Theme name and returns a
 * complete HTML string ready to inject into the iframe preview
 * or deploy to GitHub Pages.
 *
 * Pure client-side function — zero API calls, zero latency.
 * This is what makes the live preview instant.
 */

import type {
  PortfolioData,
  Theme,
  Project,
  SocialLinks,
} from "@/types/portfolio";
import { minimalTemplate } from "./minimal";
import { darkTemplate } from "./dark";
import { gradientTemplate } from "./gradient";
import { classicTemplate } from "./classic";
import { neoTemplate } from "./neo";
import { aerospaceTemplate } from "./aerospace";

// ── Theme map ──────────────────────────────────────────────────

/** Maps theme names to their HTML template strings */
const THEME_MAP: Record<Theme, string> = {
  minimal: minimalTemplate,
  dark: darkTemplate,
  gradient: gradientTemplate,
  classic: classicTemplate,
  neo: neoTemplate,
  aerospace: aerospaceTemplate,
};

// ── HTML helpers ───────────────────────────────────────────────

/**
 * Escape HTML special characters to prevent XSS
 * when injecting user-provided text into the template.
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Render the skills list into HTML span elements.
 * Returns empty string if no skills provided.
 */
function renderSkills(skills: string[]): string {
  if (!skills || skills.length === 0) {
    return '<span class="skill">No skills added yet</span>';
  }
  return skills
    .map((skill) => `<span class="skill">${escapeHtml(skill)}</span>`)
    .join("");
}

/**
 * Render a single project into its HTML card.
 * Links are only rendered if URLs are provided.
 */
function renderProject(project: Project): string {
  const stack =
    project.techStack && project.techStack.length > 0
      ? `<div class="project-stack">
          ${project.techStack.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
        </div>`
      : "";

  const links: string[] = [];
  if (project.url) {
    links.push(
      `<a href="${escapeHtml(project.url)}" target="_blank" rel="noopener">Live Demo</a>`,
    );
  }
  if (project.repoUrl) {
    links.push(
      `<a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener">GitHub</a>`,
    );
  }
  const linksHtml =
    links.length > 0
      ? `<div class="project-links">${links.join("")}</div>`
      : "";

  return `
    <div class="project">
      <div class="project-title">${escapeHtml(project.title)}</div>
      <div class="project-desc">${escapeHtml(project.description)}</div>
      ${stack}
      ${linksHtml}
    </div>`;
}

/**
 * Render all projects into HTML.
 * Returns a placeholder message if no projects added.
 */
function renderProjects(projects: Project[]): string {
  if (!projects || projects.length === 0) {
    return '<p style="color:#999;font-size:0.9rem;">No projects added yet.</p>';
  }
  return projects.map(renderProject).join("");
}

/**
 * Render social links into HTML anchor tags.
 * Labels are mapped from field names to readable names.
 */
function renderSocial(socialLinks: SocialLinks): string {
  const labelMap: Record<keyof SocialLinks, string> = {
    github: "GitHub",
    linkedin: "LinkedIn",
    twitter: "Twitter / X",
    website: "Website",
  };

  const links = (Object.keys(labelMap) as Array<keyof SocialLinks>)
    .filter((key) => socialLinks[key])
    .map(
      (key) =>
        `<a href="${escapeHtml(socialLinks[key]!)}" target="_blank" rel="noopener">
          ${labelMap[key]}
        </a>`,
    );

  if (links.length === 0) {
    return '<span style="color:#999;font-size:0.9rem;">No links added yet.</span>';
  }

  return links.join("");
}

/**
 * Get the first letter of the name for the gradient theme avatar.
 * Falls back to "?" if name is empty.
 */
function getInitial(name: string): string {
  return name && name.length > 0 ? escapeHtml(name[0].toUpperCase()) : "?";
}

// ── Main render function ───────────────────────────────────────

/**
 * Render a complete portfolio HTML page from user data and theme.
 *
 * This is the core of the live preview engine.
 * Called on every keystroke in the builder form.
 * Returns a full HTML document string — injected into iframe via srcdoc.
 *
 * @param data    - The portfolio form data collected from the user
 * @param theme   - The selected theme name
 * @returns       - Complete HTML string ready for iframe or deployment
 *
 * @example
 * const html = renderTemplate(portfolioData, "dark");
 * iframeRef.current.srcdoc = html;
 */
export function renderTemplate(data: PortfolioData, theme: Theme): string {
  // Get the base HTML template string for the selected theme
  const template = THEME_MAP[theme] ?? THEME_MAP.minimal;

  // Build all the HTML fragments
  const skillsHtml = renderSkills(data.skills);
  const projectsHtml = renderProjects(data.projects);
  const socialHtml = renderSocial(data.socialLinks);
  const initial = getInitial(data.name);
  const customCss = data.customCSS ? data.customCSS : "";

  // Inject all fragments into the template via string replacement
  return template
    .replace(/\{\{NAME\}\}/g, escapeHtml(data.name || "Your Name"))
    .replace(/\{\{TITLE\}\}/g, escapeHtml(data.title || "Your Title"))
    .replace(/\{\{BIO\}\}/g, escapeHtml(data.bio || "Your bio goes here."))
    .replace(/\{\{SKILLS\}\}/g, skillsHtml)
    .replace(/\{\{PROJECTS\}\}/g, projectsHtml)
    .replace(/\{\{SOCIAL\}\}/g, socialHtml)
    .replace(/\{\{INITIAL\}\}/g, initial)
    .replace(/\{\{CUSTOM_CSS\}\}/g, customCss);
}

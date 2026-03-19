/**
 * types/portfolio.ts
 * ─────────────────────────────────────────────────────────────
 * Central type definitions for all portfolio-related data.
 * Every component, API route, and model imports from here.
 * Change a type here and TypeScript will catch all affected files.
 */

// ── Theme ──────────────────────────────────────────────────────

/** The 6 available portfolio themes */
export type Theme = "minimal" | "dark" | "gradient" | "classic" | "neo" | "aerospace";

// ── Project ────────────────────────────────────────────────────

/** A single project entry in the portfolio */
export interface Project {
  /** Project display title */
  title: string;
  /** Short description of the project */
  description: string;
  /** Live demo URL (optional) */
  url?: string;
  /** GitHub repository URL (optional) */
  repoUrl?: string;
  /** Technologies used — e.g. ["React", "Node.js"] */
  techStack: string[];
}

// ── Social Links ───────────────────────────────────────────────

/** Social media and contact links */
export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
}

// ── Portfolio Data ─────────────────────────────────────────────

/**
 * The main portfolio data object.
 * This is what the builder form collects and what the
 * template engine uses to generate the HTML output.
 */
export interface PortfolioData {
  /** Full display name */
  name: string;
  /** Job title or role — e.g. "Full Stack Developer" */
  title: string;
  /** Short bio or about me text */
  bio: string;
  /** List of skills — e.g. ["TypeScript", "React", "Node.js"] */
  skills: string[];
  /** List of project entries */
  projects: Project[];
  /** Social media links */
  socialLinks: SocialLinks;
  /** Selected theme name */
  theme: Theme;
  /** Optional custom CSS to inject into the template */
  customCSS?: string;
}

// ── Form Steps ─────────────────────────────────────────────────

/**
 * The multi-step form steps in order.
 * Used by StepNav to track and display progress.
 */
export type FormStep =
  | "basic" // Name, title, bio
  | "skills" // Skills list
  | "projects" // Projects list
  | "social" // Social links
  | "theme"; // Theme selection + preview

/** Step metadata for rendering the step navigator */
export interface StepMeta {
  id: FormStep;
  label: string;
  description: string;
}

// ── API Responses ──────────────────────────────────────────────

/** Standard API success response wrapper */
export interface ApiSuccess<T> {
  success: true;
  data: T;
}

/** Standard API error response wrapper */
export interface ApiError {
  success: false;
  error: string;
}

/** Union type for all API responses */
export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// ── Deploy ─────────────────────────────────────────────────────

/** Result returned after a successful GitHub Pages deployment */
export interface DeployResult {
  /** The live GitHub Pages URL */
  url: string;
  /** The GitHub repository name */
  repoName: string;
  /** The full repo path — e.g. "username/portfolio" */
  repoFullName: string;
  /** The Git commit SHA of the deployed file */
  commitSha: string;
  /** ISO timestamp of when deploy completed */
  deployedAt: string;
}

/** A single deployment record from history */
export interface DeploymentRecord {
  _id: string;
  repoName: string;
  repoFullName: string;
  deployedUrl: string;
  commitSha: string;
  status: "success" | "failed";
  deployedAt: string;
}

// ── Saved Portfolio ────────────────────────────────────────────

/** Portfolio as returned from the database */
export interface SavedPortfolio extends PortfolioData {
  _id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

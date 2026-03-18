/**
 * types/github.ts
 * ─────────────────────────────────────────────────────────────
 * Type definitions for GitHub REST API requests and responses.
 * Used by lib/github.ts and the /api/deploy route.
 * Based on GitHub REST API v3 specification.
 */

// ── GitHub User ────────────────────────────────────────────────

/** GitHub user object returned by the API */
export interface GitHubUser {
  /** GitHub username — e.g. "alichoker27" */
  login: string;
  /** Numeric GitHub user ID */
  id: number;
  /** URL to the user's avatar image */
  avatar_url: string;
  /** User's display name */
  name: string | null;
  /** User's public email */
  email: string | null;
}

// ── GitHub Repository ──────────────────────────────────────────

/** GitHub repository object */
export interface GitHubRepo {
  /** Repository ID */
  id: number;
  /** Repository name without owner — e.g. "portfolio" */
  name: string;
  /** Full repository name — e.g. "alichoker27/portfolio" */
  full_name: string;
  /** Whether the repo is private */
  private: boolean;
  /** HTML URL to the repo on GitHub */
  html_url: string;
  /** Default branch name — usually "main" */
  default_branch: string;
}

// ── GitHub File Content ────────────────────────────────────────

/**
 * Request body for creating or updating a file via GitHub API
 * PUT /repos/{owner}/{repo}/contents/{path}
 */
export interface GitHubFileRequest {
  /** Commit message */
  message: string;
  /** Base64-encoded file content */
  content: string;
  /** Required when UPDATING an existing file — the blob SHA */
  sha?: string;
  /** Branch to commit to — defaults to "main" */
  branch?: string;
}

/** Response from the GitHub file create/update API */
export interface GitHubFileResponse {
  content: {
    name: string;
    path: string;
    sha: string;
    html_url: string;
  };
  commit: {
    /** The commit SHA — stored in our Deployment record */
    sha: string;
    message: string;
    html_url: string;
  };
}

// ── GitHub Pages ───────────────────────────────────────────────

/**
 * Request body for enabling GitHub Pages
 * POST /repos/{owner}/{repo}/pages
 */
export interface GitHubPagesRequest {
  source: {
    /** Branch to serve Pages from */
    branch: string;
    /** Directory to serve from — "/" means root */
    path: "/" | "/docs";
  };
}

/** GitHub Pages object returned by the API */
export interface GitHubPages {
  /** The live GitHub Pages URL */
  html_url: string;
  /** Current Pages build status */
  status: "built" | "building" | "errored" | null;
  /** The source branch and path */
  source: {
    branch: string;
    path: string;
  };
}

// ── Deploy Input ───────────────────────────────────────────────

/**
 * Input required by our deploy API route (/api/deploy)
 * Validated with Zod before processing
 */
export interface DeployInput {
  /** The generated HTML string to deploy */
  html: string;
  /** The GitHub repo name to deploy to — e.g. "my-portfolio" */
  repoName: string;
}

// ── GitHub API Error ───────────────────────────────────────────

/** Error response from GitHub API */
export interface GitHubApiError {
  message: string;
  documentation_url?: string;
  status?: string;
}

/**
 * lib/github.ts
 * ─────────────────────────────────────────────────────────────
 * GitHub REST API helper functions.
 * Used exclusively by the /api/deploy route.
 *
 * Flow:
 * 1. createRepoIfNotExists — creates the repo if it doesn't exist
 * 2. getFileSha            — gets current index.html SHA (for updates)
 * 3. pushFile              — creates or updates index.html with Base64 HTML
 * 4. enableGitHubPages     — enables Pages on the main branch
 * 5. deployPortfolio       — orchestrates all 4 steps
 */

export const runtime = "nodejs";

import type {
  GitHubRepo,
  GitHubFileRequest,
  GitHubFileResponse,
  GitHubPages,
} from "@/types/github";

// ── Constants ──────────────────────────────────────────────────

const GITHUB_API = "https://api.github.com";

// ── Base fetch helper ──────────────────────────────────────────

/**
 * Authenticated GitHub API fetch wrapper.
 * Automatically sets required headers and throws on non-OK responses.
 *
 * @param token   - GitHub OAuth access token
 * @param path    - API path e.g. "/user/repos"
 * @param options - Fetch options
 */
async function githubFetch(
  token: string,
  path: string,
  options: RequestInit = {},
): Promise<Response> {
  const response = await fetch(`${GITHUB_API}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...options.headers,
    },
  });
  return response;
}

// ── Get authenticated user ─────────────────────────────────────

/**
 * Get the authenticated GitHub user's login (username).
 * Used to construct the GitHub Pages URL.
 *
 * @param token - GitHub OAuth access token
 * @returns GitHub username string
 */
export async function getGitHubUsername(token: string): Promise<string> {
  const res = await githubFetch(token, "/user");
  if (!res.ok) {
    throw new Error(
      `Failed to get GitHub user: ${res.status} ${res.statusText}`,
    );
  }
  const user = (await res.json()) as { login: string };
  return user.login;
}

// ── Create repo ────────────────────────────────────────────────

/**
 * Create a GitHub repository if it doesn't already exist.
 * If it exists, silently continues (422 = already exists).
 *
 * @param token    - GitHub OAuth access token
 * @param repoName - Repository name e.g. "my-portfolio"
 * @returns The created or existing repository object
 */
export async function createRepoIfNotExists(
  token: string,
  repoName: string,
): Promise<GitHubRepo> {
  const res = await githubFetch(token, "/user/repos", {
    method: "POST",
    body: JSON.stringify({
      name: repoName,
      description: "My developer portfolio — built with Portfolio Builder",
      private: false,
      auto_init: true, // Creates main branch with initial README
    }),
  });

  // 422 means repo already exists — that's fine, fetch it instead
  if (res.status === 422) {
    const username = await getGitHubUsername(token);
    const existing = await githubFetch(token, `/repos/${username}/${repoName}`);
    if (!existing.ok) {
      throw new Error(
        `Repository exists but could not be fetched: ${existing.status}`,
      );
    }
    return existing.json() as Promise<GitHubRepo>;
  }

  if (!res.ok) {
    const error = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(
      `Failed to create repository: ${error.message ?? res.statusText}`,
    );
  }

  return res.json() as Promise<GitHubRepo>;
}

// ── Get file SHA ───────────────────────────────────────────────

/**
 * Get the SHA of the current index.html in the repo.
 * Required by GitHub API when updating an existing file.
 * Returns undefined if the file doesn't exist yet.
 *
 * @param token    - GitHub OAuth access token
 * @param username - GitHub username
 * @param repoName - Repository name
 */
export async function getFileSha(
  token: string,
  username: string,
  repoName: string,
): Promise<string | undefined> {
  const res = await githubFetch(
    token,
    `/repos/${username}/${repoName}/contents/index.html`,
  );

  if (res.status === 404) return undefined; // File doesn't exist yet
  if (!res.ok) return undefined;

  const data = (await res.json()) as { sha?: string };
  return data.sha;
}

// ── Push file ──────────────────────────────────────────────────

/**
 * Create or update index.html in the repository.
 * Encodes the HTML content as Base64 as required by GitHub API.
 *
 * @param token    - GitHub OAuth access token
 * @param username - GitHub username
 * @param repoName - Repository name
 * @param html     - Complete HTML string to deploy
 * @param sha      - Current file SHA (required for updates, undefined for creates)
 */
export async function pushFile(
  token: string,
  username: string,
  repoName: string,
  html: string,
  sha?: string,
): Promise<GitHubFileResponse> {
  // Encode HTML to Base64 — required by GitHub Contents API
  const base64Content = Buffer.from(html, "utf-8").toString("base64");

  const body: GitHubFileRequest = {
    message: `Deploy portfolio — ${new Date().toISOString()}`,
    content: base64Content,
    branch: "main",
    ...(sha ? { sha } : {}), // Include SHA only when updating existing file
  };

  const res = await githubFetch(
    token,
    `/repos/${username}/${repoName}/contents/index.html`,
    { method: "PUT", body: JSON.stringify(body) },
  );

  if (!res.ok) {
    const error = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(`Failed to push file: ${error.message ?? res.statusText}`);
  }

  return res.json() as Promise<GitHubFileResponse>;
}

// ── Enable GitHub Pages ────────────────────────────────────────

/**
 * Enable GitHub Pages on the repository's main branch.
 * If Pages is already enabled, silently continues (409 = already enabled).
 *
 * @param token    - GitHub OAuth access token
 * @param username - GitHub username
 * @param repoName - Repository name
 */
export async function enableGitHubPages(
  token: string,
  username: string,
  repoName: string,
): Promise<void> {
  const res = await githubFetch(token, `/repos/${username}/${repoName}/pages`, {
    method: "POST",
    body: JSON.stringify({
      source: { branch: "main", path: "/" },
    }),
  });

  // 409 = Pages already enabled — that's fine
  if (res.status === 409) return;

  if (!res.ok) {
    // Pages enablement can fail silently on some repos — log but don't throw
    console.warn(
      `GitHub Pages enablement returned ${res.status} — may already be enabled`,
    );
  }
}

// ── Main deploy function ───────────────────────────────────────

/**
 * Full deployment pipeline — orchestrates all GitHub API calls.
 *
 * Steps:
 * 1. Get authenticated username
 * 2. Create repo if not exists
 * 3. Get current index.html SHA (for updates)
 * 4. Push new index.html as Base64
 * 5. Enable GitHub Pages
 * 6. Return the live URL
 *
 * @param token    - GitHub OAuth access token from the user's session
 * @param repoName - Repository name to deploy to
 * @param html     - Complete portfolio HTML string
 * @returns Deploy result with live URL and commit SHA
 */
export async function deployPortfolio(
  token: string,
  repoName: string,
  html: string,
): Promise<{
  url: string;
  repoName: string;
  repoFullName: string;
  commitSha: string;
  deployedAt: string;
}> {
  // Step 1 — Get username
  const username = await getGitHubUsername(token);

  // Step 2 — Create repo (or get existing)
  await createRepoIfNotExists(token, repoName);

  // Small delay to let GitHub initialize the repo after creation
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Step 3 — Get existing file SHA (needed to update, not create)
  const existingSha = await getFileSha(token, username, repoName);

  // Step 4 — Push the HTML file
  const fileResponse = await pushFile(
    token,
    username,
    repoName,
    html,
    existingSha,
  );

  // Step 5 — Enable GitHub Pages
  await enableGitHubPages(token, username, repoName);

  // Step 6 — Build and return result
  const deployedUrl = `https://${username}.github.io/${repoName}`;
  const repoFullName = `${username}/${repoName}`;

  return {
    url: deployedUrl,
    repoName,
    repoFullName,
    commitSha: fileResponse.commit.sha,
    deployedAt: new Date().toISOString(),
  };
}

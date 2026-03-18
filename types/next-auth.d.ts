/**
 * types/next-auth.d.ts
 * ─────────────────────────────────────────────────────────────
 * Extends Auth.js v5 TypeScript types to include our custom
 * fields (username, avatarUrl, githubId) on the Session object.
 *
 * Without this, TypeScript will complain when we access
 * session.user.username or session.user.githubId.
 */

import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  /**
   * Extend the built-in Session type.
   * These fields are set in the session callback in lib/auth.ts.
   */
  interface Session {
    user: {
      /** Our internal MongoDB user ID */
      id: string;
      /** GitHub username — e.g. "alichoker27" */
      username: string;
      /** GitHub avatar URL */
      avatarUrl: string;
      /** GitHub numeric user ID */
      githubId: string;
    } & DefaultSession["user"];
  }

  /**
   * Extend the built-in JWT type.
   * These fields are set in the jwt callback in lib/auth.ts.
   */
  interface JWT {
    githubToken?: string;
    githubId?: string;
    username?: string;
    avatarUrl?: string;
  }
}

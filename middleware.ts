/**
 * middleware.ts
 * ─────────────────────────────────────────────────────────────
 * Next.js Edge Middleware — route protection.
 *
 * Fix 1: Do NOT import from lib/auth.ts — it pulls in mongodb
 *         which uses Node.js crypto — crashes Edge Runtime.
 *
 * Fix 2: NextAuth requires providers array — pass empty array
 *         since middleware only needs JWT verification.
 *
 * This is the official Auth.js v5 pattern for Edge middleware.
 */

import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";

/**
 * Minimal edge-safe Auth.js config.
 * providers: [] is required by TypeScript but unused in middleware —
 * we only need the secret to verify the JWT cookie.
 */
const edgeConfig: NextAuthConfig = {
  providers: [],
  secret: process.env.AUTH_SECRET,
  callbacks: {
    authorized({ auth }) {
      return !!auth?.user;
    },
  },
};

export const { auth: middleware } = NextAuth(edgeConfig);
export default middleware;

export const config = {
  matcher: ["/builder/:path*", "/deployments/:path*"],
};

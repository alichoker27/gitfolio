/**
 * app/api/auth/[...nextauth]/route.ts
 * ─────────────────────────────────────────────────────────────
 * Auth.js v5 catch-all API route handler.
 * Handles all authentication requests:
 * - GET  /api/auth/signin
 * - GET  /api/auth/signout
 * - GET  /api/auth/session
 * - GET  /api/auth/callback/github
 * - POST /api/auth/signin/github
 * - POST /api/auth/signout
 *
 * CRITICAL: Must run on Node.js runtime — MongoDBAdapter
 * uses Node.js-only APIs not available in Edge Runtime.
 */

export const runtime = "nodejs";

import { handlers } from "@/lib/auth";

/**
 * Export GET and POST handlers from Auth.js.
 * Auth.js v5 uses named exports instead of default export.
 */
export const { GET, POST } = handlers;

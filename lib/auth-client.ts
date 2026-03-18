/**
 * lib/auth-client.ts
 * ─────────────────────────────────────────────────────────────
 * Auth.js v5 client-side exports.
 * Import from here in Client Components — never import from
 * lib/auth.ts on the client (it contains server-only code).
 *
 * Usage in Client Components:
 * import { signIn, signOut, useSession } from "@/lib/auth-client";
 */

"use client";

export { signIn, signOut, useSession } from "next-auth/react";

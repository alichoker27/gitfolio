/**
 * app/(auth)/login/page.tsx
 * ─────────────────────────────────────────────────────────────
 * Login page — server component.
 * Checks if user is already authenticated.
 * If yes → redirect to builder.
 * If no  → render the LoginForm client component.
 */

import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to Portfolio Builder with your GitHub account.",
};

export default async function LoginPage() {
  // Already authenticated — go to builder
  const session = await auth();
  if (session?.user) redirect("/builder");

  // Not authenticated — show login form
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}

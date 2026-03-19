/**
 * app/(auth)/login/LoginForm.tsx
 * ─────────────────────────────────────────────────────────────
 * Client component — handles GitHub OAuth sign in.
 * Manages loading state and error display.
 */

"use client";

import { useState } from "react";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignIn() {
    try {
      setIsLoading(true);
      setError(null);
      // callbackUrl is the correct option for client-side signIn from next-auth/react.
      // redirectTo is a server-side-only option.
      await signIn("github", { callbackUrl: "/builder" });
    } catch {
      setError("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200 border border-slate-100 p-8">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
            <svg
              className="w-7 h-7 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="text-slate-500 text-sm mt-1.5">
            Sign in with GitHub to build and deploy your portfolio
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
            {error}
          </div>
        )}

        {/* GitHub Sign In Button */}
        <Button
          onClick={handleSignIn}
          loading={isLoading}
          fullWidth
          size="lg"
          className="bg-slate-900 hover:bg-slate-800 text-white border-0 shadow-md"
        >
          {!isLoading && (
            /* GitHub icon */
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          )}
          {isLoading ? "Signing in..." : "Continue with GitHub"}
        </Button>

        {/* Info note */}
        <p className="text-center text-xs text-slate-400 mt-6 leading-relaxed">
          We request{" "}
          <span className="font-medium text-slate-500">repo access</span> to
          deploy your portfolio to GitHub Pages.
          <br />
          Your code is never modified.
        </p>
      </div>

      {/* Back link */}
      <p className="text-center text-sm text-slate-400 mt-4">
        <Link href="/" className="hover:text-slate-600 transition-colors">
          ← Back to home
        </Link>
      </p>
    </div>
  );
}

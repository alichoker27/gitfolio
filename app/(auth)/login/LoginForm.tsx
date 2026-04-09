/**
 * app/(auth)/login/LoginForm.tsx
 * ─────────────────────────────────────────────────────────────
 * Enhanced login form — consistent with landing page vision.
 * Uses react-icons, subtle hover animations, and refined card design.
 */

"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import {
  FiCode,
  FiArrowLeft,
  FiGithub,
  FiZap,
  FiLayout,
  FiGlobe,
} from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { RiCodeSSlashFill } from "react-icons/ri";
import { SiGithub } from "react-icons/si";

export function LoginForm() {
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check for NextAuth errors in the URL
  useEffect(() => {
    const authError = searchParams.get("error");
    if (authError) {
      if (authError === "OAuthCallback") {
        setError("Sign in failed. This might be due to incorrect credentials or an expired session.");
      } else {
        setError(`Authentication error: ${authError}`);
      }
    }
  }, [searchParams]);

  async function handleSignIn() {
    try {
      setIsLoading(true);
      setError(null);
      await signIn("github", { callbackUrl: "/builder" });
    } catch {
      setError("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      {/* ── Card ── */}
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/80 border border-slate-100 overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-violet-500 to-blue-500" />

        <div className="p-8">
          {/* Logo + brand */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
              {/* Background/Base Icon (Navy Purple/Black) */}
              <FaGithub className="w-9 h-9 text-[#1e1b4b]" />

              {/* Overlapping Code Icon (Bright Blue) */}
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                <RiCodeSSlashFill className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              GitFolio
            </h1>
            <p className="text-slate-500 text-sm mt-1.5 text-center">
              Sign in with GitHub to build and deploy your portfolio
            </p>
          </div>

          {/* Feature pills */}
          <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
            {[
              { icon: FiZap, label: "Live Preview" },
              { icon: FiLayout, label: "6 Themes" },
              { icon: FiGlobe, label: "GitHub Pages" },
            ].map((f) => (
              <div
                key={f.label}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-500 font-medium"
              >
                <f.icon className="w-3 h-3 text-blue-500" />
                {f.label}
              </div>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
              {error}
            </div>
          )}

          {/* GitHub Sign In Button */}
          <button
            onClick={handleSignIn}
            disabled={isLoading}
            className="group w-full inline-flex items-center justify-center gap-3 px-5 py-3.5 bg-slate-900 hover:bg-slate-700 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-slate-200 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Redirecting to GitHub...
              </>
            ) : (
              <>
                <SiGithub className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                Continue with GitHub
              </>
            )}
          </button>

          {/* Scope note */}
          <p className="text-center text-xs text-slate-400 mt-5 leading-relaxed">
            We request{" "}
            <span className="font-medium text-slate-500">repo access</span> to
            deploy your portfolio to GitHub Pages.
            <br />
            Your code is never modified.
          </p>
        </div>
      </div>

      {/* Back link */}
      <p className="text-center text-sm text-slate-400 mt-5">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 hover:text-slate-600 transition-colors duration-200"
        >
          <FiArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          Back to home
        </Link>
      </p>
    </div>
  );
}

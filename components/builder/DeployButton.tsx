/**
 * components/builder/DeployButton.tsx
 * ─────────────────────────────────────────────────────────────
 * Deploy button with multi-stage feedback:
 * idle → deploying → success (with live URL) → error
 */

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { PortfolioData, Theme, DeployResult } from "@/types/portfolio";
import { renderTemplate } from "@/templates/engine";

// ── Types ──────────────────────────────────────────────────────

type DeployState = "idle" | "deploying" | "success" | "error";

interface DeployButtonProps {
  data: PortfolioData;
  theme: Theme;
  repoName?: string;
  onSuccess?: (result: DeployResult) => void;
}

// ── Component ──────────────────────────────────────────────────

/**
 * Deploy button that handles the full deployment flow:
 * 1. Renders the portfolio HTML using the template engine
 * 2. Sends it to /api/deploy
 * 3. Shows real-time status feedback
 * 4. Displays the live URL on success
 */
export function DeployButton({
  data,
  theme,
  repoName = "my-portfolio", // Reverting to my-portfolio per user request
  onSuccess,
}: DeployButtonProps) {
  const [state, setState] = useState<DeployState>("idle");
  const [result, setResult] = useState<DeployResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const repoName = "my-gitfolio"; // Rebranded default repo name
  const [statusText, setStatusText] = useState<string>("");

  async function handleDeploy() {
    if (state === "deploying") return;

    // Validate minimum required data
    if (!data.name.trim()) {
      setErrorMsg("Please add your name before deploying.");
      setState("error");
      return;
    }

    setState("deploying");
    setErrorMsg("");
    setResult(null);
    setStatusText("Generating portfolio HTML...");

    try {
      // Step 1 — Generate the complete HTML from current data
      const html = renderTemplate(data, theme);

      setStatusText("Connecting to GitHub...");

      // Step 2 — Send to deploy API
      const response = await fetch("/api/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ html, repoName }),
      });

      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error ?? "Deployment failed. Please try again.");
      }

      // Step 3 — Success
      setResult(json.data as DeployResult);
      setState("success");
      onSuccess?.(json.data as DeployResult);
    } catch (err) {
      setState("error");
      setErrorMsg(
        err instanceof Error ? err.message : "An unexpected error occurred.",
      );
    }
  }

  function handleReset() {
    setState("idle");
    setErrorMsg("");
    setStatusText("");
  }

  // ── Render ─────────────────────────────────────────────────

  return (
    <div className="flex flex-col gap-3">
      {/* ── Deploy Button ── */}
      {state !== "success" && (
        <Button
          onClick={handleDeploy}
          loading={state === "deploying"}
          disabled={state === "deploying"}
          size="lg"
          fullWidth
          className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 border-0 text-white font-semibold shadow-md hover:shadow-lg"
        >
          {state === "deploying" ? (
            <span className="flex items-center gap-2">
              <span>{statusText || "Deploying..."}</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              {/* Rocket icon */}
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
                />
              </svg>
              Deploy to GitHub Pages
            </span>
          )}
        </Button>
      )}

      {/* ── Success state ── */}
      {state === "success" && result && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
              <svg
                className="w-4 h-4 text-emerald-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-emerald-800">
                Deployed successfully!
              </p>
              <p className="text-xs text-emerald-600">
                Your portfolio is live on GitHub Pages
              </p>
            </div>
          </div>

          {/* Live URL */}
          <a
            href={result.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-emerald-200 text-sm text-blue-600 hover:text-blue-700 font-mono truncate hover:underline"
          >
            <svg
              className="w-4 h-4 shrink-0 text-emerald-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
            <span className="truncate">{result.url}</span>
          </a>

          <p className="text-xs text-emerald-600 mt-2">
            Note: GitHub Pages may take up to 60 seconds to go live.
          </p>

          {/* Redeploy button */}
          <button
            onClick={handleReset}
            className="mt-3 text-xs text-emerald-700 hover:text-emerald-900 underline underline-offset-2"
          >
            Deploy again
          </button>
        </div>
      )}

      {/* ── Error state ── */}
      {state === "error" && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="flex items-start gap-2">
            <svg
              className="w-5 h-5 text-red-500 shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-red-800">
                Deployment failed
              </p>
              <p className="text-xs text-red-600 mt-0.5">{errorMsg}</p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="mt-3 text-xs text-red-700 hover:text-red-900 underline underline-offset-2"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

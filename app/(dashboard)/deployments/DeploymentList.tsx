/**
 * app/(dashboard)/deployments/DeploymentList.tsx
 * ─────────────────────────────────────────────────────────────
 * Client component — renders the deployment history list.
 * Receives pre-fetched deployment data from the server component.
 */

"use client";

import type { DeploymentRecord } from "@/types/portfolio";

// ── Props ──────────────────────────────────────────────────────

interface DeploymentListProps {
  deployments: DeploymentRecord[];
}

// ── Helpers ────────────────────────────────────────────────────

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ── Component ──────────────────────────────────────────────────

export function DeploymentList({ deployments }: DeploymentListProps) {
  if (deployments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-slate-300"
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
        </div>
        <h3 className="text-lg font-semibold text-slate-700 mb-1">
          No deployments yet
        </h3>
        <p className="text-sm text-slate-400 max-w-xs">
          Head to the Builder, fill in your details, and click Deploy to GitHub
          Pages.
        </p>
        <a
          href="/builder"
          className="mt-6 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go to Builder →
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {deployments.map((deployment, index) => (
        <div
          key={deployment._id}
          className="bg-white rounded-xl border border-slate-200 p-5 hover:border-blue-200 hover:shadow-sm transition-all"
        >
          <div className="flex items-start justify-between gap-4">
            {/* Left: info */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                {/* Status badge */}
                <span
                  className={[
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
                    deployment.status === "success"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-red-50 text-red-700 border border-red-200",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "w-1.5 h-1.5 rounded-full",
                      deployment.status === "success"
                        ? "bg-emerald-500"
                        : "bg-red-500",
                    ].join(" ")}
                  />
                  {deployment.status === "success" ? "Live" : "Failed"}
                </span>

                {/* Latest badge */}
                {index === 0 && (
                  <span className="px-2 py-0.5 bg-blue-50 text-blue-600 border border-blue-200 rounded-full text-xs font-medium">
                    Latest
                  </span>
                )}
              </div>

              {/* Repo name */}
              <p className="font-semibold text-slate-900 truncate">
                {deployment.repoFullName}
              </p>

              {/* Live URL */}
              <a
                href={deployment.deployedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline truncate block mt-0.5"
              >
                {deployment.deployedUrl}
              </a>

              {/* Date + commit */}
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-slate-400">
                  {formatDate(deployment.deployedAt)}
                </span>
                <span className="text-xs text-slate-300">·</span>
                <span className="text-xs text-slate-400 font-mono">
                  {deployment.commitSha.slice(0, 7)}
                </span>
              </div>
            </div>

            {/* Right: open button */}
            <a
              href={deployment.deployedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 text-sm font-medium rounded-lg transition-colors"
            >
              Open ↗
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

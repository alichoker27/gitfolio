/**
 * app/(dashboard)/builder/BuilderClient.tsx
 * ─────────────────────────────────────────────────────────────
 * Client component — the full interactive split-screen builder.
 * Receives initial portfolio data from the server component.
 * Manages all state: form data, saving, and theme selection.
 */

"use client";

import { useState, useCallback } from "react";
import {
  BuilderForm,
  defaultPortfolioData,
} from "@/components/builder/BuilderForm";
import { PreviewPane } from "@/components/builder/PreviewPane";
import { DeployButton } from "@/components/builder/DeployButton";
import type { PortfolioData, SavedPortfolio } from "@/types/portfolio";

// ── Props ──────────────────────────────────────────────────────

interface BuilderClientProps {
  /** Initial portfolio data loaded server-side — null if first visit */
  initialData: SavedPortfolio | null;
  /** GitHub username for the deploy repo name suggestion */
  username: string;
}

// ── Component ──────────────────────────────────────────────────

export function BuilderClient({ initialData, username }: BuilderClientProps) {
  // Initialize form data from saved portfolio or defaults
  const [data, setData] = useState<PortfolioData>(
    initialData
      ? {
          name: initialData.name,
          title: initialData.title,
          bio: initialData.bio,
          skills: initialData.skills,
          projects: initialData.projects,
          socialLinks: initialData.socialLinks,
          theme: initialData.theme,
          customCSS: initialData.customCSS ?? "",
        }
      : defaultPortfolioData,
  );

  const [isSaving, setIsSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  // ── Save handler ──────────────────────────────────────────────

  const handleSave = useCallback(async () => {
    setIsSaving(true);
    setSaveMsg(null);

    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error ?? "Save failed");
      }

      setSaveMsg("Saved!");
      setTimeout(() => setSaveMsg(null), 2000);
    } catch (err) {
      setSaveMsg(err instanceof Error ? err.message : "Save failed");
      setTimeout(() => setSaveMsg(null), 3000);
    } finally {
      setIsSaving(false);
    }
  }, [data]);

  // ── Render ────────────────────────────────────────────────────

  return (
    <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-64px)] lg:overflow-hidden min-h-[calc(100vh-64px)]">
      {/* ── Left Panel: Form ── */}
      <div className="w-full lg:max-w-lg xl:max-w-xl shrink-0 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 bg-white lg:overflow-hidden h-[600px] lg:h-full">
        <BuilderForm
          data={data}
          onChange={setData}
          onSave={handleSave}
          isSaving={isSaving}
        />

        {/* Save feedback toast */}
        {saveMsg && (
          <div
            className={[
              "absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg text-sm font-medium shadow-lg z-50",
              saveMsg === "Saved!"
                ? "bg-emerald-600 text-white"
                : "bg-red-600 text-white",
            ].join(" ")}
          >
            {saveMsg}
          </div>
        )}
      </div>

      {/* ── Right Panel: Split into preview + deploy ── */}
      <div className="flex-1 flex flex-col lg:overflow-hidden h-[800px] lg:h-full">
        {/* Preview — takes most of the space */}
        <div className="flex-1 overflow-hidden">
          <PreviewPane data={data} theme={data.theme} />
        </div>

        {/* Deploy section — fixed at bottom of right panel */}
        <div className="shrink-0 min-h-[80px] py-4 border-t border-slate-200 bg-white px-4 flex flex-col justify-center transition-all duration-300">
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className="text-sm font-semibold text-slate-800">
                Ready to go live?
              </p>
              <p className="text-xs text-slate-400 truncate">
                Deploys to {username}.github.io/my-portfolio
              </p>
            </div>
            <div className="shrink-0 w-full sm:w-[280px]">
              <DeployButton
                data={data}
                theme={data.theme}
                repoName="my-portfolio"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

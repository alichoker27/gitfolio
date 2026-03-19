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
  
  // Mobile app-like tab state
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");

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
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden relative">
      {/* ── Left Panel: Form ── */}
      <div className={`w-full lg:max-w-lg xl:max-w-xl shrink-0 flex-col border-r border-slate-200 bg-white h-full lg:flex ${mobileTab === 'edit' ? 'flex' : 'hidden'}`}>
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
              "absolute bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg text-sm font-medium shadow-lg z-50",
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
      <div className={`flex-1 flex-col h-full lg:flex ${mobileTab === 'preview' ? 'flex' : 'hidden'}`}>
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
            <div className="shrink-0 w-full lg:w-[280px]">
              <DeployButton
                data={data}
                theme={data.theme}
                repoName="my-portfolio"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* ── Mobile View Toggle (Floating Action Button) ── */}
      <div className="lg:hidden fixed bottom-24 right-6 z-50">
        <button
          onClick={() => setMobileTab(t => t === 'edit' ? 'preview' : 'edit')}
          className="bg-slate-900 text-white rounded-full px-5 py-3 shadow-2xl flex items-center gap-2 font-medium text-sm hover:bg-slate-800 transition-transform active:scale-95 border border-slate-700"
        >
          {mobileTab === 'edit' ? (
            <>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              See Preview
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Details
            </>
          )}
        </button>
      </div>
    </div>
  );
}

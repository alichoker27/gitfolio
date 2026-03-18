/**
 * hooks/usePortfolio.ts
 * ─────────────────────────────────────────────────────────────
 * Custom hook for managing portfolio form state.
 * Handles loading saved portfolio, auto-saving, and
 * providing update helpers to the builder form.
 *
 * Used by BuilderClient to centralize all portfolio state logic.
 */

"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import type { PortfolioData, SavedPortfolio, Theme } from "@/types/portfolio";
import { defaultPortfolioData } from "@/components/builder/BuilderForm";

// ── Types ──────────────────────────────────────────────────────

type SaveStatus = "idle" | "saving" | "saved" | "error";

interface UsePortfolioReturn {
  /** Current portfolio form data */
  data: PortfolioData;
  /** Update the entire portfolio data object */
  setData: (data: PortfolioData) => void;
  /** Update a single field */
  updateField: <K extends keyof PortfolioData>(
    key: K,
    value: PortfolioData[K],
  ) => void;
  /** Update the selected theme */
  updateTheme: (theme: Theme) => void;
  /** Manually trigger a save */
  save: () => Promise<void>;
  /** Current save status */
  saveStatus: SaveStatus;
  /** Error message if save failed */
  saveError: string | null;
  /** Whether the data has unsaved changes */
  isDirty: boolean;
}

// ── Hook ───────────────────────────────────────────────────────

/**
 * usePortfolio — manages all portfolio form state.
 *
 * Features:
 * - Initializes from server-loaded data or defaults
 * - Tracks dirty state (unsaved changes)
 * - Auto-save after 3 seconds of inactivity
 * - Manual save via returned save() function
 *
 * @param initialData - Portfolio data loaded server-side (null on first visit)
 */
export function usePortfolio(
  initialData: SavedPortfolio | null,
): UsePortfolioReturn {
  // ── State ──────────────────────────────────────────────────

  const [data, setDataState] = useState<PortfolioData>(() => {
    if (!initialData) return defaultPortfolioData;
    return {
      name: initialData.name,
      title: initialData.title,
      bio: initialData.bio,
      skills: initialData.skills,
      projects: initialData.projects,
      socialLinks: initialData.socialLinks,
      theme: initialData.theme,
      customCSS: initialData.customCSS ?? "",
    };
  });

  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  // Ref to track auto-save timer
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Save function ──────────────────────────────────────────

  const save = useCallback(
    async (dataToSave?: PortfolioData) => {
      const payload = dataToSave ?? data;

      // Don't save if name is empty — minimum required field
      if (!payload.name.trim()) return;

      setSaveStatus("saving");
      setSaveError(null);

      try {
        const res = await fetch("/api/portfolio", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const json = await res.json();

        if (!res.ok || !json.success) {
          throw new Error(json.error ?? "Failed to save");
        }

        setSaveStatus("saved");
        setIsDirty(false);

        // Reset status to idle after 2 seconds
        setTimeout(() => setSaveStatus("idle"), 2000);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Save failed";
        setSaveStatus("error");
        setSaveError(message);
        // Reset error after 3 seconds
        setTimeout(() => {
          setSaveStatus("idle");
          setSaveError(null);
        }, 3000);
      }
    },
    [data],
  );

  // ── Auto-save logic ────────────────────────────────────────

  useEffect(() => {
    if (!isDirty) return;

    // Clear any existing timer
    if (autoSaveTimer.current) {
      clearTimeout(autoSaveTimer.current);
    }

    // Auto-save after 3 seconds of no changes
    autoSaveTimer.current = setTimeout(() => {
      save(data);
    }, 3000);

    // Cleanup on unmount or re-run
    return () => {
      if (autoSaveTimer.current) {
        clearTimeout(autoSaveTimer.current);
      }
    };
  }, [data, isDirty, save]);

  // ── Update helpers ─────────────────────────────────────────

  /**
   * Replace the entire portfolio data object.
   * Marks data as dirty to trigger auto-save.
   */
  const setData = useCallback((newData: PortfolioData) => {
    setDataState(newData);
    setIsDirty(true);
  }, []);

  /**
   * Update a single field in the portfolio data.
   * More convenient than spreading the entire object.
   *
   * @example
   * updateField("name", "Ali Shoker")
   * updateField("theme", "dark")
   */
  const updateField = useCallback(
    <K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) => {
      setDataState((prev) => ({ ...prev, [key]: value }));
      setIsDirty(true);
    },
    [],
  );

  /**
   * Update the selected theme.
   * Shorthand for updateField("theme", theme).
   */
  const updateTheme = useCallback(
    (theme: Theme) => {
      updateField("theme", theme);
    },
    [updateField],
  );

  // ── Return ─────────────────────────────────────────────────

  return {
    data,
    setData,
    updateField,
    updateTheme,
    save,
    saveStatus,
    saveError,
    isDirty,
  };
}

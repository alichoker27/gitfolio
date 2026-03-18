/**
 * hooks/usePreview.ts
 * ─────────────────────────────────────────────────────────────
 * Custom hook for managing the live portfolio preview.
 * Handles HTML generation from form data and theme,
 * with debouncing to avoid re-rendering on every single keystroke.
 *
 * Used by PreviewPane to get the current HTML string.
 */

"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { PortfolioData, Theme } from "@/types/portfolio";
import { renderTemplate } from "@/templates/engine";

// ── Types ──────────────────────────────────────────────────────

interface UsePreviewReturn {
  /** The current rendered HTML string — inject into iframe srcdoc */
  html: string;
  /** Whether the preview is currently regenerating */
  isUpdating: boolean;
  /** Force an immediate re-render without waiting for debounce */
  forceUpdate: () => void;
}

// ── Hook ───────────────────────────────────────────────────────

/**
 * usePreview — manages live portfolio preview HTML generation.
 *
 * Features:
 * - Generates HTML from PortfolioData + Theme using renderTemplate()
 * - Debounces updates by 300ms to avoid re-rendering on every keystroke
 * - Shows isUpdating flag during debounce for loading indicator
 * - forceUpdate() for immediate re-render (used on theme change)
 *
 * @param data  - Current portfolio form data
 * @param theme - Currently selected theme
 * @param debounceMs - Debounce delay in ms (default: 300)
 */
export function usePreview(
  data: PortfolioData,
  theme: Theme,
  debounceMs = 300,
): UsePreviewReturn {
  // ── State ──────────────────────────────────────────────────

  // Initialize with rendered HTML immediately — no empty flash
  const [html, setHtml] = useState<string>(() => renderTemplate(data, theme));
  const [isUpdating, setIsUpdating] = useState(false);

  // Refs for debounce timer and latest data
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestData = useRef(data);
  const latestTheme = useRef(theme);

  // Keep refs up to date with latest values
  useEffect(() => {
    latestData.current = data;
    latestTheme.current = theme;
  });

  // ── Core update logic ──────────────────────────────────────

  /**
   * Immediately generate and set the HTML.
   * Called after debounce delay or via forceUpdate().
   */
  const generateHtml = useCallback(() => {
    const newHtml = renderTemplate(latestData.current, latestTheme.current);
    setHtml(newHtml);
    setIsUpdating(false);
  }, []);

  // ── Debounced update on data/theme change ──────────────────

  useEffect(() => {
    // Show updating indicator immediately
    setIsUpdating(true);

    // Clear any pending timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Schedule update after debounce delay
    debounceTimer.current = setTimeout(() => {
      generateHtml();
    }, debounceMs);

    // Cleanup
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [data, theme, debounceMs, generateHtml]);

  // ── Force update ───────────────────────────────────────────

  /**
   * Immediately regenerate HTML without waiting for debounce.
   * Use this on theme change for instant visual feedback.
   */
  const forceUpdate = useCallback(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    generateHtml();
  }, [generateHtml]);

  // ── Return ─────────────────────────────────────────────────

  return { html, isUpdating, forceUpdate };
}

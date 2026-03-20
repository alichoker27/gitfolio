/**
 * config/themes.ts
 * ─────────────────────────────────────────────────────────────
 * Theme metadata configuration.
 * Contains display names, descriptions, colors, and preview
 * gradients for each available portfolio theme.
 *
 * Used by the theme selector in BuilderForm and any other
 * UI that needs to display theme information.
 */

import type { Theme } from "@/types/portfolio";

// ── Theme metadata type ────────────────────────────────────────

export interface ThemeMeta {
  /** Theme identifier — matches the Theme type */
  id: Theme;
  /** Display name shown in the UI */
  label: string;
  /** Short description of the theme style */
  description: string;
  /** Tailwind gradient classes for the preview swatch */
  gradient: string;
  /** Primary color of the theme — used for accent indicators */
  primaryColor: string;
  /** Background color of the theme */
  bgColor: string;
  /** Best suited for description */
  bestFor: string;
}

// ── Theme definitions ──────────────────────────────────────────

/**
 * All available portfolio themes with their metadata.
 * Order here determines display order in the theme selector.
 */
export const THEMES: ThemeMeta[] = [
  {
    id: "minimal",
    label: "Minimal",
    description: "Clean & professional",
    gradient: "from-slate-100 to-slate-200",
    primaryColor: "#0066cc",
    bgColor: "#ffffff",
    bestFor: "Backend & full-stack developers",
  },
  {
    id: "dark",
    label: "Dark",
    description: "Developer aesthetic",
    gradient: "from-slate-800 to-slate-900",
    primaryColor: "#58a6ff",
    bgColor: "#0d1117",
    bestFor: "All developers — most popular",
  },
  {
    id: "gradient",
    label: "Gradient",
    description: "Modern & colorful",
    gradient: "from-blue-500 to-violet-600",
    primaryColor: "#667eea",
    bgColor: "#f8fafc",
    bestFor: "Frontend & UI/UX developers",
  },
  {
    id: "classic",
    label: "Classic",
    description: "Corporate & formal",
    gradient: "from-blue-900 to-blue-800",
    primaryColor: "#1a2744",
    bgColor: "#f4f4f0",
    bestFor: "Senior & enterprise developers",
  },
  {
    id: "aerospace",
    label: "Aerospace",
    description: "Cinematic space HUD",
    gradient: "from-slate-950 to-blue-950",
    primaryColor: "#00d4ff",
    bgColor: "#00000f",
    bestFor: "Systems & embedded developers",
  },
  {
    id: "neo",
    label: "Neo",
    description: "Cyberpunk & neon grid",
    gradient: "from-cyan-950 to-slate-950",
    primaryColor: "#00ffe7",
    bgColor: "#02060c",
    bestFor: "Hackers, security & creative devs",
  },
];

/**
 * Get theme metadata by theme ID.
 * Falls back to minimal if theme not found.
 *
 * @param theme - Theme identifier
 * @returns ThemeMeta object
 *
 * @example
 * const meta = getThemeMeta("dark");
 * console.log(meta.label); // "Dark"
 */
export function getThemeMeta(theme: Theme): ThemeMeta {
  return THEMES.find((t) => t.id === theme) ?? THEMES[0];
}

/**
 * Default theme used when no theme is selected.
 */
export const DEFAULT_THEME: Theme = "minimal";

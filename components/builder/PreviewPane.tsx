/**
 * components/builder/PreviewPane.tsx
 * ─────────────────────────────────────────────────────────────
 * Live portfolio preview using an iframe with srcdoc.
 * Updates instantly on every form change — zero API calls.
 * Isolated CSS — template styles never bleed into the builder UI.
 */

"use client";

import { useRef, useEffect, useState } from "react";
import type { PortfolioData, Theme } from "@/types/portfolio";
import { renderTemplate } from "@/templates/engine";

// ── Props ──────────────────────────────────────────────────────

interface PreviewPaneProps {
  data: PortfolioData;
  theme: Theme;
}

// ── Viewport presets ───────────────────────────────────────────

type Viewport = "desktop" | "tablet" | "mobile";

const viewportWidths: Record<Viewport, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
};

// ── Component ──────────────────────────────────────────────────

/**
 * Live preview pane — renders the portfolio in an iframe.
 *
 * Uses srcdoc (not src) to inject HTML directly into the iframe
 * without any network request. This is what makes the preview instant.
 *
 * The iframe is sandboxed to allow-same-origin and allow-scripts
 * so template JavaScript works, but cross-origin access is blocked.
 */
export function PreviewPane({ data, theme }: PreviewPaneProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [isLoading, setIsLoading] = useState(false);

  // Re-render template whenever data or theme changes
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    setIsLoading(true);

    // Generate the full HTML string from current form data
    const html = renderTemplate(data, theme);

    // Inject into iframe via srcdoc — instant, no network call
    iframe.srcdoc = html;

    // Brief loading state for smooth UX
    const timer = setTimeout(() => setIsLoading(false), 150);
    return () => clearTimeout(timer);
  }, [data, theme]);

  return (
    <div className="flex flex-col h-full bg-slate-100">
      {/* ── Toolbar ── */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2">
          {/* Traffic light dots */}
          <span
            className="w-3 h-3 rounded-full bg-red-400"
            aria-hidden="true"
          />
          <span
            className="w-3 h-3 rounded-full bg-amber-400"
            aria-hidden="true"
          />
          <span
            className="w-3 h-3 rounded-full bg-emerald-400"
            aria-hidden="true"
          />
        </div>

        {/* URL bar */}
        <div className="flex-1 mx-4 max-w-sm">
          <div className="bg-slate-100 rounded-md px-3 py-1 text-xs text-slate-400 text-center truncate">
            your-username.github.io/portfolio
          </div>
        </div>

        {/* Viewport switcher */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
          {(["desktop", "tablet", "mobile"] as Viewport[]).map((v) => (
            <button
              key={v}
              onClick={() => setViewport(v)}
              title={v.charAt(0).toUpperCase() + v.slice(1)}
              className={[
                "p-1.5 rounded-md transition-all duration-150",
                viewport === v
                  ? "bg-white shadow-sm text-blue-600"
                  : "text-slate-400 hover:text-slate-600",
              ].join(" ")}
              aria-label={`${v} view`}
            >
              {v === "desktop" && (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path strokeLinecap="round" d="M8 21h8M12 17v4" />
                </svg>
              )}
              {v === "tablet" && (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <rect x="4" y="2" width="16" height="20" rx="2" />
                  <circle cx="12" cy="18" r="1" fill="currentColor" />
                </svg>
              )}
              {v === "mobile" && (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <circle cx="12" cy="18" r="1" fill="currentColor" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Preview area ── */}
      <div
        className={`flex-1 flex justify-center overflow-hidden ${
          viewport === "desktop"
            ? "p-0"
            : "p-4 py-6 items-center bg-slate-100/50"
        }`}
      >
        <div
          className={`relative bg-white transition-all duration-300 ${
            viewport === "desktop"
              ? "w-full h-full"
              : "h-full shadow-2xl rounded-[2rem] overflow-hidden ring-1 ring-slate-900/10"
          }`}
          style={{
            width: viewport === "desktop" ? "100%" : viewportWidths[viewport],
          }}
        >
          {/* Loading overlay */}
          {isLoading && (
            <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
              <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {/* The iframe — CSS is isolated inside */}
          <iframe
            ref={iframeRef}
            title="Portfolio Preview"
            className="w-full h-full border-0 block"
            sandbox="allow-same-origin allow-scripts"
            aria-label="Live portfolio preview"
          />
        </div>
      </div>
    </div>
  );
}

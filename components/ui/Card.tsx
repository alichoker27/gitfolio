/**
 * components/ui/Card.tsx
 * ─────────────────────────────────────────────────────────────
 * Reusable Card component with optional header and footer.
 * Used for form sections, project cards, deployment history items.
 */

"use client";

import { type HTMLAttributes } from "react";

// ── Card ───────────────────────────────────────────────────────

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional padding override — defaults to standard padding */
  noPadding?: boolean;
}

/**
 * Base card container with subtle shadow and border.
 */
export function Card({
  noPadding = false,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={[
        "bg-white rounded-xl border border-slate-200 shadow-sm",
        noPadding ? "" : "p-6",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

// ── Card Header ────────────────────────────────────────────────

interface CardHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

/**
 * Card header with title, optional description, and optional action slot.
 */
export function CardHeader({ title, description, action }: CardHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {description && (
          <p className="text-sm text-slate-500 mt-0.5">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

// ── Card Divider ───────────────────────────────────────────────

/** Horizontal divider for use inside cards */
export function CardDivider() {
  return <hr className="border-slate-100 my-5" />;
}

// ── Section Label ──────────────────────────────────────────────

interface SectionLabelProps {
  children: React.ReactNode;
}

/**
 * Small uppercase label for grouping form fields within a card.
 */
export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
      {children}
    </p>
  );
}

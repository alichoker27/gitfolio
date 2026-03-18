/**
 * components/builder/StepNav.tsx
 * ─────────────────────────────────────────────────────────────
 * Multi-step form progress navigator.
 * Shows the current step, completed steps, and allows
 * clicking on completed steps to navigate back.
 */

"use client";

import type { FormStep, StepMeta } from "@/types/portfolio";

// ── Step definitions ───────────────────────────────────────────

export const STEPS: StepMeta[] = [
  { id: "basic", label: "Basic Info", description: "Name, title & bio" },
  { id: "skills", label: "Skills", description: "Your tech stack" },
  { id: "projects", label: "Projects", description: "Your work" },
  { id: "social", label: "Social", description: "Links & contact" },
  { id: "theme", label: "Theme", description: "Pick your style" },
];

// ── Props ──────────────────────────────────────────────────────

interface StepNavProps {
  currentStep: FormStep;
  onStepClick: (step: FormStep) => void;
}

// ── Component ──────────────────────────────────────────────────

/**
 * Vertical step navigator for the builder form.
 * Completed steps show a checkmark and are clickable.
 * Current step is highlighted in blue.
 * Future steps are grayed out.
 */
export function StepNav({ currentStep, onStepClick }: StepNavProps) {
  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);

  return (
    <nav aria-label="Form steps" className="flex flex-col gap-1">
      {STEPS.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = step.id === currentStep;
        const isFuture = index > currentIndex;

        return (
          <button
            key={step.id}
            onClick={() => !isFuture && onStepClick(step.id)}
            disabled={isFuture}
            aria-current={isCurrent ? "step" : undefined}
            className={[
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-left",
              "transition-all duration-150 w-full",
              "disabled:cursor-not-allowed",
              isCurrent
                ? "bg-blue-50 text-blue-700"
                : isCompleted
                  ? "text-slate-700 hover:bg-slate-50 cursor-pointer"
                  : "text-slate-400 cursor-not-allowed",
            ].join(" ")}
          >
            {/* Step number / checkmark */}
            <span
              className={[
                "flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold shrink-0",
                "transition-all duration-200",
                isCurrent
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                  : isCompleted
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-100 text-slate-400",
              ].join(" ")}
              aria-hidden="true"
            >
              {isCompleted ? (
                // Checkmark icon
                <svg
                  className="w-4 h-4"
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
              ) : (
                index + 1
              )}
            </span>

            {/* Step label and description */}
            <span className="flex flex-col min-w-0">
              <span
                className={`text-sm font-medium leading-tight ${isCurrent ? "text-blue-700" : isCompleted ? "text-slate-700" : "text-slate-400"}`}
              >
                {step.label}
              </span>
              <span
                className={`text-xs leading-tight mt-0.5 ${isCurrent ? "text-blue-500" : isCompleted ? "text-slate-400" : "text-slate-300"}`}
              >
                {step.description}
              </span>
            </span>

            {/* Active indicator dot */}
            {isCurrent && (
              <span
                className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}

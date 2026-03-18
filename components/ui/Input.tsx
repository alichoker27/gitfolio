/**
 * components/ui/Input.tsx
 * ─────────────────────────────────────────────────────────────
 * Reusable Input and Textarea components with label,
 * error state, helper text, and character count support.
 */

"use client";

import {
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
  forwardRef,
} from "react";

// ── Base styles ────────────────────────────────────────────────

const baseInputStyles = [
  "w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900",
  "placeholder:text-slate-400",
  "transition-colors duration-150",
  "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
  "disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed",
].join(" ");

// ── Input ──────────────────────────────────────────────────────

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  showCount?: boolean;
  maxLength?: number;
}

/**
 * Input component with label, error, and helper text support.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      showCount,
      maxLength,
      className = "",
      id,
      value,
      ...props
    },
    ref,
  ) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    const currentLen = typeof value === "string" ? value.length : 0;

    return (
      <div className="flex flex-col gap-1.5">
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-slate-700"
          >
            {label}
            {props.required && (
              <span className="text-red-500 ml-1" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        {/* Input field */}
        <input
          ref={ref}
          id={inputId}
          value={value}
          maxLength={maxLength}
          className={[
            baseInputStyles,
            error
              ? "border-red-400 focus:ring-red-500"
              : "border-slate-200 hover:border-slate-300",
            className,
          ].join(" ")}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? `${inputId}-error`
              : helperText
                ? `${inputId}-helper`
                : undefined
          }
          {...props}
        />

        {/* Footer row — error or helper + count */}
        <div className="flex justify-between items-start">
          {error ? (
            <p
              id={`${inputId}-error`}
              className="text-xs text-red-500"
              role="alert"
            >
              {error}
            </p>
          ) : helperText ? (
            <p id={`${inputId}-helper`} className="text-xs text-slate-400">
              {helperText}
            </p>
          ) : (
            <span />
          )}

          {showCount && maxLength && (
            <span
              className={`text-xs tabular-nums ${currentLen >= maxLength ? "text-red-400" : "text-slate-400"}`}
            >
              {currentLen}/{maxLength}
            </span>
          )}
        </div>
      </div>
    );
  },
);

Input.displayName = "Input";

// ── Textarea ───────────────────────────────────────────────────

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  showCount?: boolean;
  maxLength?: number;
}

/**
 * Textarea component — same API as Input but multiline.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      showCount,
      maxLength,
      className = "",
      id,
      value,
      rows = 4,
      ...props
    },
    ref,
  ) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    const currentLen = typeof value === "string" ? value.length : 0;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-slate-700"
          >
            {label}
            {props.required && (
              <span className="text-red-500 ml-1" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <textarea
          ref={ref}
          id={inputId}
          value={value}
          rows={rows}
          maxLength={maxLength}
          className={[
            baseInputStyles,
            "resize-none leading-relaxed",
            error
              ? "border-red-400 focus:ring-red-500"
              : "border-slate-200 hover:border-slate-300",
            className,
          ].join(" ")}
          aria-invalid={!!error}
          {...props}
        />

        <div className="flex justify-between items-start">
          {error ? (
            <p className="text-xs text-red-500" role="alert">
              {error}
            </p>
          ) : helperText ? (
            <p className="text-xs text-slate-400">{helperText}</p>
          ) : (
            <span />
          )}
          {showCount && maxLength && (
            <span
              className={`text-xs tabular-nums ${currentLen >= maxLength ? "text-red-400" : "text-slate-400"}`}
            >
              {currentLen}/{maxLength}
            </span>
          )}
        </div>
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

/**
 * app/page.tsx
 * ─────────────────────────────────────────────────────────────
 * Landing page — server component.
 * If user is already authenticated, redirect to builder.
 * Otherwise show the marketing landing page.
 */

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function LandingPage() {
  // If already logged in — go straight to builder
  const session = await auth();
  if (session?.user) redirect("/builder");

  return (
    <main className="min-h-screen bg-white">
      {/* ── Nav ── */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
          </div>
          <span className="font-bold text-slate-900 text-lg">
            Portfolio Builder
          </span>
        </div>
        <Link
          href="/login"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Get Started
        </Link>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium mb-8 border border-blue-100">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Free — Deploy to GitHub Pages instantly
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6">
          Your developer portfolio,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
            live in minutes
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Fill in your details, pick a theme, and deploy directly to GitHub
          Pages — no coding, no servers, no cost. Just your portfolio, live on
          the internet.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/login"
            className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-200 text-lg"
          >
            Build my portfolio →
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors text-lg"
          >
            View on GitHub
          </a>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: "⚡",
              title: "Live Preview",
              description:
                "See your portfolio update in real-time as you type. No waiting, no refreshing.",
            },
            {
              icon: "🎨",
              title: "4 Beautiful Themes",
              description:
                "Choose from Minimal, Dark, Gradient, and Classic themes. All fully responsive.",
            },
            {
              icon: "🚀",
              title: "One-Click Deploy",
              description:
                "Deploy directly to GitHub Pages via the GitHub API. Live URL in under 60 seconds.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-colors"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-12">
          How it works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {[
            { step: "1", label: "Sign in", desc: "Connect with GitHub OAuth" },
            {
              step: "2",
              label: "Fill details",
              desc: "Name, bio, skills, projects",
            },
            { step: "3", label: "Pick theme", desc: "Choose your style" },
            { step: "4", label: "Deploy", desc: "Live on GitHub Pages" },
          ].map((item) => (
            <div key={item.step} className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center shadow-md shadow-blue-200">
                {item.step}
              </div>
              <p className="font-semibold text-slate-800">{item.label}</p>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        Built with Next.js 15 · Deployed on Vercel · Free forever
      </footer>
    </main>
  );
}

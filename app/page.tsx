/**
 * app/page.tsx
 * ─────────────────────────────────────────────────────────────
 * Landing page — server component.
 * Enhanced with react-icons, subtle animations, and developer card.
 */

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  FiCode,
  FiZap,
  FiLayout,
  FiGithub,
  FiLinkedin,
  FiArrowRight,
  FiUser,
  FiGlobe,
  FiExternalLink,
} from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { RiCodeSSlashFill } from "react-icons/ri";
import { MdOutlineDeveloperMode } from "react-icons/md";

import { SiGithub } from "react-icons/si";

export default async function LandingPage() {
  const session = await auth();
  if (session?.user) redirect("/builder");

  return (
    <main className="min-h-screen bg-white overflow-hidden">
      {/* ── Subtle grid background ── */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0)",
          backgroundSize: "32px 32px",
          opacity: 0.5,
        }}
      />

      {/* ── Nav ── */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-slate-100 max-w-6xl mx-auto">
        <div className="flex items-center gap-3 group cursor-pointer">
          {/* The Custom Icon Combo Container */}
          <div className="relative flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
            {/* Background/Base Icon (Navy Purple/Black) */}
            <FaGithub className="w-9 h-9 text-[#1e1b4b]" />

            {/* Overlapping Code Icon (Bright Blue) */}
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
              <RiCodeSSlashFill className="w-5 h-5 text-blue-600" />
            </div>
          </div>

          {/* The Multi-color Typography */}
          <span className="font-bold text-xl tracking-tight">
            <span className="text-[#1e1b4b]">Git</span>
            <span className="text-blue-600">Folio</span>
          </span>
        </div>

        <Link
          href="/login"
          className="group inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-all duration-200 hover:shadow-md hover:shadow-blue-200 hover:gap-3"
        >
          Get Started
          <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </nav>

      {/* ── Hero ── */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium mb-8 border border-blue-100">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Free · Deploy to GitHub Pages instantly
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
          Pages no coding, no servers, no cost. Just your portfolio, live on the
          internet.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/login"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-200 hover:shadow-xl hover:shadow-blue-200 text-lg hover:-translate-y-0.5"
          >
            Build my portfolio
            <FiArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <a
            href="https://github.com/alichoker27/portfolio-builder"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-all duration-200 text-lg hover:-translate-y-0.5"
          >
            <SiGithub className="w-5 h-5" />
            View on GitHub
          </a>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: FiZap,
              color: "text-amber-500",
              bg: "bg-amber-50 border-amber-100",
              hoverBg: "hover:bg-amber-50/60 hover:border-amber-200",
              title: "Live Preview",
              description:
                "See your portfolio update in real-time as you type. No waiting, no refreshing.",
            },
            {
              icon: FiLayout,
              color: "text-blue-500",
              bg: "bg-blue-50 border-blue-100",
              hoverBg: "hover:bg-blue-50/60 hover:border-blue-200",
              title: "4 Beautiful Themes",
              description:
                "Choose from Minimal, Dark, Gradient, and Classic themes. All fully responsive.",
            },
            {
              icon: FiGlobe,
              color: "text-emerald-500",
              bg: "bg-emerald-50 border-emerald-100",
              hoverBg: "hover:bg-emerald-50/60 hover:border-emerald-200",
              title: "One-Click Deploy",
              description:
                "Deploy directly to GitHub Pages via the GitHub API. Live URL in under 60 seconds.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className={`group relative bg-slate-50 rounded-2xl p-6 border border-slate-100 ${feature.hoverBg} transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-default`}
            >
              <div
                className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${feature.bg} border mb-4 transition-transform duration-300 group-hover:scale-110`}
              >
                <feature.icon className={`w-5 h-5 ${feature.color}`} />
              </div>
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
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-12">
          How it works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {[
            {
              step: "1",
              icon: FiGithub,
              label: "Sign in",
              desc: "Connect with GitHub OAuth",
            },
            {
              step: "2",
              icon: FiUser,
              label: "Fill details",
              desc: "Name, bio, skills, projects",
            },
            {
              step: "3",
              icon: FiLayout,
              label: "Pick theme",
              desc: "Choose your style",
            },
            {
              step: "4",
              icon: FiGlobe,
              label: "Deploy",
              desc: "Live on GitHub Pages",
            },
          ].map((item, index) => (
            <div
              key={item.step}
              className="flex flex-col items-center gap-3 group"
            >
              {/* connector line */}
              <div className="relative w-full flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center shadow-md shadow-blue-200 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-300 z-10">
                  <item.icon className="w-5 h-5" />
                </div>
                {index < 3 && (
                  <div className="absolute left-[calc(50%+24px)] right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-blue-200 to-slate-200 hidden sm:block" />
                )}
              </div>
              <p className="font-semibold text-slate-800">{item.label}</p>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Developer Card ── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-10">
        <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-8">
          {/* decorative blobs */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-100 rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Developer photo */}
            <div className="shrink-0 w-24 self-stretch rounded-2xl overflow-hidden shadow-lg shadow-blue-200 border-2 border-white ring-2 ring-blue-100 min-h-[96px]">
              <img
                src="/Ali.jpg"
                alt="Ali Youssef Choker"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">
                  Built by
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 leading-tight">
                Ali Youssef Choker
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Software Engineer &amp; Computer Scientist, Lebanese
                International University
              </p>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0 w-full sm:w-auto mt-4 sm:mt-0">
              <a
                href="https://www.linkedin.com/in/ali-choker-b18377245/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-50 border border-blue-200 text-blue-700 text-sm font-semibold rounded-xl hover:bg-blue-100 hover:border-blue-300 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <FiLinkedin className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                LinkedIn
                <FiExternalLink className="w-3 h-3 opacity-40 group-hover:opacity-100" />
              </a>

              <a
                href="https://github.com/alichoker27"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 border border-slate-800 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <SiGithub className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                GitHub
                <FiExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100" />
              </a>

              <a
                href="https://alichoker27.github.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold rounded-xl hover:bg-emerald-100 hover:border-emerald-300 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <MdOutlineDeveloperMode className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                Portfolio
                <FiExternalLink className="w-3 h-3 opacity-40 group-hover:opacity-100" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        <div className="flex items-center justify-center gap-1">
          <span>
            Ali Choker, Software Engineer. All rights reserved © 2026.
          </span>
        </div>
      </footer>
    </main>
  );
}

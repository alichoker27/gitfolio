/**
 * components/ui/Header.tsx
 * ─────────────────────────────────────────────────────────────
 * Dashboard navigation header — client component.
 * Shows logo, nav links, user avatar, and sign out button.
 */

"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "@/lib/auth-client";
import { useState, useEffect } from "react";
import { FaGithub } from "react-icons/fa";
import { RiCodeSSlashFill } from "react-icons/ri";

export function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [signingOut, setSigningOut] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  async function handleSignOut() {
    setSigningOut(true);
    await signOut({ redirectTo: "/" });
  }

  // Pre-render nothing on server to avoid hydration mismatch with stale cache
  if (!mounted) return <header className="h-16 bg-white border-b border-slate-200" />;

  const navLinks = [
    { href: "/builder", label: "Builder" },
    { href: "/deployments", label: "Deployments" },
  ];

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center px-4 sm:px-6 shrink-0 z-10">
      <div className="flex items-center justify-between w-full max-w-screen-2xl mx-auto">
        {/* ── Left: Logo + Nav ── */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <Link
            href="/builder"
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="relative flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              {/* Base Icon: GitHub in Navy Purple */}
              <FaGithub className="w-9 h-9 text-[#1e1b4b]" />

              {/* Overlay Icon: Code Slashes in Blue */}
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm border border-slate-50">
                <RiCodeSSlashFill className="w-4 h-4 text-blue-600" />
              </div>
            </div>

            <div className="flex flex-col leading-none">
              <span className="font-bold text-slate-900 hidden sm:block text-lg tracking-tight">
                Git<span className="text-blue-600">Folio</span>
              </span>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-100",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* ── Right: User + Sign out ── */}
        <div className="flex items-center gap-3">
          {session?.user && (
            <>
              {/* User info */}
              <div className="hidden sm:flex items-center gap-2">
                {session.user.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name ?? "User avatar"}
                    width={32}
                    height={32}
                    className="rounded-full border border-slate-200"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm">
                    {session.user.name?.[0]?.toUpperCase() ?? "U"}
                  </div>
                )}
                <span className="text-sm text-slate-700 font-medium max-w-[120px] truncate">
                  {session.user.name}
                </span>
              </div>

              {/* Sign out */}
              <button
                onClick={handleSignOut}
                disabled={signingOut}
                className="px-3 py-1.5 text-sm text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-50"
              >
                {signingOut ? "Signing out..." : "Sign out"}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

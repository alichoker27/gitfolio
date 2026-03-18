/**
 * app/layout.tsx
 * ─────────────────────────────────────────────────────────────
 * Root layout — wraps the entire application.
 * - Sets up HTML metadata
 * - Provides Auth.js SessionProvider to all client components
 * - Imports global CSS
 */

import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import "./globals.css";

// ── Metadata ───────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default: "Portfolio Builder",
    template: "%s | Portfolio Builder",
  },
  description:
    "Build and deploy your developer portfolio to GitHub Pages in minutes. No coding required.",
  keywords: ["portfolio", "developer", "github pages", "builder"],
  authors: [{ name: "Portfolio Builder" }],
  openGraph: {
    title: "Portfolio Builder",
    description: "Build and deploy your developer portfolio in minutes.",
    type: "website",
  },
};

// ── Layout ─────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {/**
         * SessionProvider makes useSession() available to all
         * client components in the tree.
         * Must wrap the entire app here in the root layout.
         */}
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}

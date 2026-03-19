/**
 * app/layout.tsx
 * ─────────────────────────────────────────────────────────────
 * Root layout — wraps the entire application.
 * - Sets up HTML metadata
 * - Provides Auth.js SessionProvider to all client components
 * - Imports global CSS
 *
 * SessionProvider is wrapped in a "use client" Providers component
 * because Client Components cannot be used directly in Server Components.
 */
//Note

import type { Metadata } from "next";
import { Providers } from "@/components/ui/Providers";
import "./globals.css";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

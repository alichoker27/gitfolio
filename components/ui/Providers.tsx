/**
 * components/ui/Providers.tsx
 * ─────────────────────────────────────────────────────────────
 * Client-side providers wrapper.
 * SessionProvider MUST live inside a "use client" component.
 * It cannot be used directly in a Server Component (app/layout.tsx).
 * This wrapper creates the required client boundary.
 */

"use client";

import { SessionProvider } from "next-auth/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}

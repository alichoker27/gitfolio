/**
 * app/(dashboard)/layout.tsx
 * ─────────────────────────────────────────────────────────────
 * Dashboard route group layout — server component.
 * Protects all dashboard pages — redirects to login if not authenticated.
 * Renders the Header nav bar above all dashboard pages.
 */

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Header } from "@/components/ui/Header";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Protect all dashboard routes — redirect if not authenticated
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}

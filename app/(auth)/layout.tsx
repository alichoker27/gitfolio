/**
 * app/(auth)/layout.tsx
 * ─────────────────────────────────────────────────────────────
 * Auth route group layout.
 * Simple centered layout for login/error pages.
 * No header, no nav — focused experience.
 */

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex items-center justify-center p-4">
      {children}
    </div>
  );
}

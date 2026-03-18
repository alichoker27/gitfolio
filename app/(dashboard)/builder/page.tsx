/**
 * app/(dashboard)/builder/page.tsx
 * ─────────────────────────────────────────────────────────────
 * Builder page — server component.
 * Loads the user's saved portfolio from MongoDB server-side.
 * Passes it to BuilderClient as initial data.
 * Suspense wraps the client for a smooth loading experience.
 */

import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";
import Portfolio from "@/models/Portfolio";
import { BuilderClient } from "./BuilderClient";
import type { SavedPortfolio } from "@/types/portfolio";
import type { Types } from "mongoose";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export const metadata: Metadata = {
  title: "Builder",
  description: "Build your developer portfolio",
};

// ── Lean document type ─────────────────────────────────────────

/**
 * Type for the lean User document returned by MongoDB.
 * .lean() strips Mongoose methods and returns a plain object —
 * we must explicitly type _id as Types.ObjectId.
 */
interface LeanUser {
  _id: Types.ObjectId;
  githubId: string;
  username: string;
  name: string;
  email: string | null;
  avatarUrl: string;
  githubToken: string;
}

// ── Loading skeleton ───────────────────────────────────────────

function BuilderSkeleton() {
  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden animate-pulse">
      {/* Left panel skeleton */}
      <div className="w-full max-w-md border-r border-slate-200 bg-white p-6 flex flex-col gap-4">
        <div className="h-6 bg-slate-100 rounded w-1/2" />
        <div className="h-4 bg-slate-100 rounded w-3/4" />
        <div className="h-10 bg-slate-100 rounded" />
        <div className="h-10 bg-slate-100 rounded" />
        <div className="h-24 bg-slate-100 rounded" />
      </div>
      {/* Right panel skeleton */}
      <div className="flex-1 bg-slate-100" />
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────

export default async function BuilderPage() {
  const session = await auth();

  let savedPortfolio: SavedPortfolio | null = null;

  try {
    await dbConnect();

    // Fix: cast lean() result to LeanUser so TypeScript
    // knows the shape including _id as Types.ObjectId
    const user = (await User.findOne({
      githubId: session?.user?.githubId,
    }).lean()) as LeanUser | null;

    if (user) {
      const portfolio = await Portfolio.findOne({
        // Fix: pass _id directly — now correctly typed as Types.ObjectId
        userId: user._id,
      }).lean();

      if (portfolio) {
        savedPortfolio = JSON.parse(
          JSON.stringify(portfolio),
        ) as SavedPortfolio;
      }
    }
  } catch (error) {
    console.error("Failed to load portfolio:", error);
  }

  return (
    <Suspense fallback={<BuilderSkeleton />}>
      <BuilderClient
        initialData={savedPortfolio}
        username={session?.user?.username ?? "your-username"}
      />
    </Suspense>
  );
}

/**
 * app/(dashboard)/deployments/page.tsx
 * ─────────────────────────────────────────────────────────────
 * Deployments history page — server component.
 * Fetches deployment history from MongoDB server-side.
 * Passes data to DeploymentList client component.
 */

import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";
import Deployment from "@/models/Deployment";
import { DeploymentList } from "./DeploymentList";
import type { DeploymentRecord } from "@/types/portfolio";
import type { Types } from "mongoose";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export const metadata: Metadata = {
  title: "Deployments",
  description: "Your portfolio deployment history",
};

// ── Lean document type ─────────────────────────────────────────

interface LeanUser {
  _id: Types.ObjectId;
  githubId: string;
  username: string;
}

// ── Loading skeleton ───────────────────────────────────────────

function DeploymentsSkeleton() {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-white rounded-xl border border-slate-200 p-5"
        >
          <div className="flex justify-between">
            <div className="flex flex-col gap-2 flex-1">
              <div className="h-4 bg-slate-100 rounded w-24" />
              <div className="h-5 bg-slate-100 rounded w-48" />
              <div className="h-4 bg-slate-100 rounded w-64" />
            </div>
            <div className="h-8 w-16 bg-slate-100 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────

export default async function DeploymentsPage() {
  const session = await auth();
  let deployments: DeploymentRecord[] = [];

  try {
    await dbConnect();

    // Fix: cast lean() result to LeanUser for correct _id typing
    const user = (await User.findOne({
      githubId: session?.user?.githubId,
    }).lean()) as LeanUser | null;

    if (user) {
      const docs = await Deployment.find({
        // Fix: pass _id directly — now correctly typed
        userId: user._id,
      })
        .sort({ deployedAt: -1 })
        .limit(20)
        .lean();

      deployments = JSON.parse(JSON.stringify(docs)) as DeploymentRecord[];
    }
  } catch (error) {
    console.error("Failed to load deployments:", error);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Deployments</h1>
        <p className="text-slate-500 text-sm mt-1">
          Your portfolio deployment history — last 20 deployments
        </p>
      </div>

      {/* Stats row */}
      {deployments.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Deploys", value: deployments.length },
            {
              label: "Successful",
              value: deployments.filter((d) => d.status === "success").length,
            },
            { label: "Latest Repo", value: deployments[0]?.repoName ?? "—" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl border border-slate-200 p-4 text-center"
            >
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Deployment list */}
      <Suspense fallback={<DeploymentsSkeleton />}>
        <DeploymentList deployments={deployments} />
      </Suspense>
    </div>
  );
}

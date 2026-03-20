/**
 * app/api/portfolio/route.ts
 * ─────────────────────────────────────────────────────────────
 * Portfolio CRUD API route.
 *
 * GET  /api/portfolio — load the current user's saved portfolio
 * POST /api/portfolio — save (create or update) the portfolio
 *
 * CRITICAL: export const runtime = 'nodejs'
 * Mongoose uses Node.js-only APIs — cannot run on Edge Runtime.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import Portfolio from "@/models/Portfolio";
import User from "@/models/User";
import Deployment from "@/models/Deployment";
import { z } from "zod";

// ── Zod validation schema ──────────────────────────────────────

const ProjectSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().min(1).max(500),
  url: z.string().optional().default(""),
  repoUrl: z.string().optional().default(""),
  techStack: z.array(z.string()).default([]),
});

/**
 * Fix: In Zod v4, .default() on an object schema requires
 * the full default object — not {}. Use .default() on each
 * individual field instead, then wrap the schema without
 * a top-level .default({}).
 */
const SocialLinksSchema = z.object({
  github: z.string().default(""),
  linkedin: z.string().default(""),
  twitter: z.string().default(""),
  website: z.string().default(""),
});

const PortfolioSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  title: z.string().min(1, "Title is required").max(100),
  bio: z.string().min(1, "Bio is required").max(1000),
  skills: z.array(z.string()).max(30).default([]),
  projects: z.array(ProjectSchema).max(10).default([]),
  /**
   * Fix: Remove top-level .default({}) — each field inside
   * SocialLinksSchema already has its own .default("").
   * If socialLinks is missing entirely, use .optional() with
   * a transform to provide the full default object.
   */
  socialLinks: SocialLinksSchema.optional().transform(
    (val) => val ?? { github: "", linkedin: "", twitter: "", website: "" },
  ),
  theme: z.enum(["minimal", "dark", "gradient", "classic", "neo", "aerospace"]).default("minimal"),
  customCSS: z.string().max(5000).default(""),
});

// ── GET /api/portfolio ─────────────────────────────────────────

/**
 * Load the authenticated user's saved portfolio.
 * Returns null data if no portfolio saved yet.
 */
export async function GET() {
  try {
    // 1. Verify authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    // 2. Connect to database
    await dbConnect();

    // 3. Find the user's MongoDB _id from their Auth.js session
    const user = await User.findOne({ githubId: session.user.githubId });
    if (!user) {
      return NextResponse.json({ success: true, data: null });
    }

    // 4. Find portfolio by userId
    const portfolio = await Portfolio.findOne({ userId: user._id }).lean();

    return NextResponse.json({ success: true, data: portfolio ?? null });
  } catch (error) {
    console.error("GET /api/portfolio error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load portfolio" },
      { status: 500 },
    );
  }
}

// ── POST /api/portfolio ────────────────────────────────────────

/**
 * Save (create or update) the authenticated user's portfolio.
 * Uses upsert — same endpoint handles both create and update.
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Verify authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    // 2. Parse and validate request body
    const body = await request.json();
    const parsed = PortfolioSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    // 3. Connect to database
    await dbConnect();

    // 4. Find our User document by githubId
    const user = await User.findOne({ githubId: session.user.githubId });
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "User not found. Please sign out and sign in again.",
        },
        { status: 404 },
      );
    }

    // 5. Upsert portfolio — create if new, update if exists
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: user._id },
      {
        $set: {
          ...parsed.data,
          userId: user._id,
        },
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
        runValidators: true,
      },
    ).lean();

    return NextResponse.json(
      { success: true, data: portfolio },
      { status: 200 },
    );
  } catch (error) {
    console.error("POST /api/portfolio error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save portfolio" },
      { status: 500 },
    );
  }
}

// ── DELETE /api/portfolio ──────────────────────────────────────

/**
 * Delete the user's portfolio, their deployments history,
 * and the GitHub repository itself.
 */
export async function DELETE(_request: NextRequest) {
  try {
    const session = await auth();
    console.log("🗑️ Deletion requested for user:", session?.user?.githubId);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const user = await User.findOne({ githubId: session.user.githubId });
    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    // 1. Get the latest deployment to find the GitHub repo name
    const latestDeployment = await Deployment.findOne({ userId: user._id }).sort({
      deployedAt: -1,
    });

    // 2. Delete the GitHub repository if it exists
    if (latestDeployment?.repoFullName && user.githubToken) {
      try {
        const ghResponse = await fetch(
          `https://api.github.com/repos/${latestDeployment.repoFullName}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${user.githubToken}`,
              Accept: "application/vnd.github.v3+json",
              "X-GitHub-Api-Version": "2022-11-28",
            },
          },
        );

        // 204 No Content is success for DELETE. 404 is fine (already deleted).
        if (!ghResponse.ok && ghResponse.status !== 404) {
          const ghError = await ghResponse.text();
          console.error("❌ Failed to delete GitHub repo:", ghError);
          return NextResponse.json(
            {
              success: false,
              error: `GitHub repository deletion failed: ${ghResponse.statusText}. Please ensure you have signed out and signed in again to grant the 'delete_repo' permission.`,
            },
            { status: ghResponse.status },
          );
        }
      } catch (ghErr) {
        console.error("❌ GitHub API communication error:", ghErr);
        return NextResponse.json(
          {
            success: false,
            error: "Failed to communicate with GitHub API during deletion.",
          },
          { status: 502 },
        );
      }
    }

    // 3. Delete from database
    await Portfolio.findOneAndDelete({ userId: user._id });
    await Deployment.deleteMany({ userId: user._id });

    return NextResponse.json({ success: true, message: "Portfolio & Repository deleted successfully" }, { status: 200 });

  } catch (error) {
    console.error("DELETE /api/portfolio error:", error);
    return NextResponse.json({ success: false, error: "Failed to delete portfolio" }, { status: 500 });
  }
}

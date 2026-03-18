/**
 * app/api/deploy/route.ts
 * ─────────────────────────────────────────────────────────────
 * GitHub Pages deployment API route.
 *
 * POST /api/deploy
 * - Validates the request
 * - Gets the user's GitHub token from MongoDB
 * - Calls lib/github.ts to deploy the portfolio HTML
 * - Saves the deployment record to MongoDB
 * - Returns the live GitHub Pages URL
 *
 * CRITICAL: export const runtime = 'nodejs'
 * Both Mongoose and Buffer (Base64 encoding) require Node.js runtime.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";
import Portfolio from "@/models/Portfolio";
import Deployment from "@/models/Deployment";
import { deployPortfolio } from "@/lib/github";
import { z } from "zod";

// ── Zod validation schema ──────────────────────────────────────

const DeploySchema = z.object({
  /** The full rendered HTML string from the template engine */
  html: z.string().min(100, "HTML content is too short"),
  /** GitHub repository name — must be valid GitHub repo name */
  repoName: z
    .string()
    .min(1, "Repository name is required")
    .max(100, "Repository name is too long")
    .regex(
      /^[a-zA-Z0-9_.-]+$/,
      "Repository name can only contain letters, numbers, hyphens, underscores, and dots",
    ),
});

// ── POST /api/deploy ───────────────────────────────────────────

/**
 * Deploy the user's portfolio to GitHub Pages.
 *
 * Request body: { html: string, repoName: string }
 * Response:     { success: true, data: DeployResult }
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Verify authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized — please sign in" },
        { status: 401 },
      );
    }

    // 2. Parse and validate request body
    const body = await request.json();
    const parsed = DeploySchema.safeParse(body);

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

    const { html, repoName } = parsed.data;

    // 3. Connect to database
    await dbConnect();

    // 4. Get the user's GitHub token — stored server-side only
    const user = await User.findOne({ githubId: session.user.githubId }).select(
      "+githubToken",
    );
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "User not found. Please sign out and sign in again.",
        },
        { status: 404 },
      );
    }

    if (!user.githubToken) {
      return NextResponse.json(
        {
          success: false,
          error:
            "GitHub token not found. Please sign out and sign in again to re-authorize.",
        },
        { status: 403 },
      );
    }

    // 5. Find the user's portfolio for the deployment record
    const portfolio = await Portfolio.findOne({ userId: user._id });

    // 6. Deploy to GitHub Pages via GitHub REST API
    const deployResult = await deployPortfolio(
      user.githubToken,
      repoName,
      html,
    );

    // 7. Save deployment record to MongoDB
    await Deployment.create({
      userId: user._id,
      portfolioId: portfolio?._id ?? user._id, // fallback if no portfolio saved yet
      repoName: deployResult.repoName,
      repoFullName: deployResult.repoFullName,
      deployedUrl: deployResult.url,
      commitSha: deployResult.commitSha,
      status: "success",
      deployedAt: new Date(deployResult.deployedAt),
    });

    // 8. Return success with live URL
    return NextResponse.json(
      { success: true, data: deployResult },
      { status: 200 },
    );
  } catch (error) {
    console.error("POST /api/deploy error:", error);

    // Return specific error message if available
    const message =
      error instanceof Error
        ? error.message
        : "Deployment failed. Please try again.";

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}

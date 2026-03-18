/**
 * models/Deployment.ts
 * ─────────────────────────────────────────────────────────────
 * Mongoose schema for the Deployment collection.
 * Records every GitHub Pages deployment — used to show the user
 * their deployment history and get the live URL of their portfolio.
 */

import mongoose, { Schema, Document, Model } from "mongoose";

// ── Interface ──────────────────────────────────────────────────

/** TypeScript interface for a Deployment document */
export interface IDeployment extends Document {
  /** Reference to the User who triggered the deployment */
  userId: mongoose.Types.ObjectId;
  /** Reference to the Portfolio that was deployed */
  portfolioId: mongoose.Types.ObjectId;
  /** GitHub repository name — e.g. "my-portfolio" */
  repoName: string;
  /** Full GitHub repo path — e.g. "alichoker27/my-portfolio" */
  repoFullName: string;
  /** The live GitHub Pages URL */
  deployedUrl: string;
  /** Git commit SHA of the deployed index.html */
  commitSha: string;
  /** Deployment status */
  status: "success" | "failed";
  /** Optional error message if status is "failed" */
  errorMessage?: string;
  /** When the deployment was triggered */
  deployedAt: Date;
  /** Timestamps */
  createdAt: Date;
  updatedAt: Date;
}

// ── Schema ─────────────────────────────────────────────────────

const DeploymentSchema = new Schema<IDeployment>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
      index: true,
    },
    portfolioId: {
      type: Schema.Types.ObjectId,
      ref: "Portfolio",
      required: [true, "Portfolio ID is required"],
    },
    repoName: {
      type: String,
      required: [true, "Repository name is required"],
      trim: true,
    },
    repoFullName: {
      type: String,
      required: [true, "Full repository name is required"],
      trim: true,
    },
    deployedUrl: {
      type: String,
      required: [true, "Deployed URL is required"],
      trim: true,
    },
    commitSha: {
      type: String,
      required: [true, "Commit SHA is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ["success", "failed"],
        message: "{VALUE} is not a valid status",
      },
      required: [true, "Status is required"],
      default: "success",
    },
    errorMessage: {
      type: String,
      default: "",
    },
    deployedAt: {
      type: Date,
      required: [true, "Deployment date is required"],
      default: () => new Date(),
    },
  },
  {
    timestamps: true,
    collection: "deployments",
  },
);

// ── Indexes ────────────────────────────────────────────────────

/**
 * Compound index on userId + deployedAt (descending).
 * Makes the deployment history query fast:
 * Deployment.find({ userId }).sort({ deployedAt: -1 })
 */
DeploymentSchema.index({ userId: 1, deployedAt: -1 });

// ── Model ──────────────────────────────────────────────────────

const Deployment: Model<IDeployment> =
  mongoose.models.Deployment ??
  mongoose.model<IDeployment>("Deployment", DeploymentSchema);

export default Deployment;

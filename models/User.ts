/**
 * models/User.ts
 * ─────────────────────────────────────────────────────────────
 * Mongoose schema for the User collection.
 * Stores GitHub profile data and the OAuth access token
 * needed for GitHub API calls (deploying to GitHub Pages).
 *
 * Note: Auth.js also creates its own collections (accounts, sessions,
 * verification_tokens) via @auth/mongodb-adapter using the native
 * MongoDB driver. This User model is our app-level user record,
 * separate from Auth.js internal tables.
 */

import mongoose, { Schema, Document, Model } from "mongoose";

// ── Interface ──────────────────────────────────────────────────

/** TypeScript interface for a User document */
export interface IUser extends Document {
  /** GitHub user ID — links to Auth.js account record */
  githubId: string;
  /** GitHub username — e.g. "alichoker27" */
  username: string;
  /** Display name from GitHub profile */
  name: string;
  /** Email from GitHub profile (may be null if private) */
  email: string | null;
  /** GitHub avatar URL */
  avatarUrl: string;
  /**
   * GitHub OAuth access token.
   * Stored here so the deploy API can retrieve it server-side.
   * NEVER sent to the client.
   */
  githubToken: string;
  /** Timestamps added automatically by Mongoose */
  createdAt: Date;
  updatedAt: Date;
}

// ── Schema ─────────────────────────────────────────────────────

const UserSchema = new Schema<IUser>(
  {
    githubId: {
      type: String,
      required: [true, "GitHub ID is required"],
      unique: true,
      index: true,
    },
    username: {
      type: String,
      required: [true, "GitHub username is required"],
      trim: true,
    },
    name: {
      type: String,
      required: [true, "Display name is required"],
      trim: true,
    },
    email: {
      type: String,
      default: null,
      trim: true,
      lowercase: true,
    },
    avatarUrl: {
      type: String,
      required: [true, "Avatar URL is required"],
    },
    githubToken: {
      type: String,
      required: [true, "GitHub token is required"],
    },
  },
  {
    /**
     * timestamps: true automatically adds createdAt and updatedAt fields.
     * Mongoose manages these — no need to set them manually.
     */
    timestamps: true,
    /**
     * collection name explicitly set to avoid Mongoose auto-pluralization
     * surprises (e.g. "users" not "user_s" or "user")
     */
    collection: "users",
  },
);

// ── Model ──────────────────────────────────────────────────────

/**
 * Prevent model recompilation in Next.js development mode.
 * Without this check, HMR causes "Cannot overwrite model once compiled" error.
 */
const User: Model<IUser> =
  mongoose.models.User ?? mongoose.model<IUser>("User", UserSchema);

export default User;

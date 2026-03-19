/**
 * models/Portfolio.ts
 * ─────────────────────────────────────────────────────────────
 * Mongoose schema for the Portfolio collection.
 * Stores the user's portfolio configuration — the data collected
 * by the builder form that gets injected into HTML templates.
 *
 * One portfolio per user (enforced by unique userId index).
 * Uses upsert on save so the same API handles create and update.
 */

import mongoose, { Schema, Document, Model } from "mongoose";
import type { Theme } from "@/types/portfolio";

// ── Sub-document: Project ──────────────────────────────────────

/** Mongoose schema for a single project entry */
const ProjectSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: [100, "Project title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
      maxlength: [500, "Project description cannot exceed 500 characters"],
    },
    url: {
      type: String,
      trim: true,
      default: "",
    },
    repoUrl: {
      type: String,
      trim: true,
      default: "",
    },
    techStack: {
      type: [String],
      default: [],
    },
  },
  {
    // Don't add _id to subdocuments — keeps the data clean
    _id: false,
  },
);

// ── Sub-document: Social Links ─────────────────────────────────

/** Mongoose schema for social media links */
const SocialLinksSchema = new Schema(
  {
    github: { type: String, trim: true, default: "" },
    linkedin: { type: String, trim: true, default: "" },
    twitter: { type: String, trim: true, default: "" },
    website: { type: String, trim: true, default: "" },
  },
  { _id: false },
);

// ── Interface ──────────────────────────────────────────────────

/** TypeScript interface for a Portfolio document */
export interface IPortfolio extends Document {
  /** Reference to the User who owns this portfolio */
  userId: mongoose.Types.ObjectId;
  /** Full display name */
  name: string;
  /** Job title — e.g. "Full Stack Developer" */
  title: string;
  /** Short bio */
  bio: string;
  /** List of skills */
  skills: string[];
  /** List of projects */
  projects: {
    title: string;
    description: string;
    url: string;
    repoUrl: string;
    techStack: string[];
  }[];
  /** Social media links */
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    website: string;
  };
  /** Selected theme */
  theme: Theme;
  /** Optional custom CSS override */
  customCSS: string;
  /** Timestamps */
  createdAt: Date;
  updatedAt: Date;
}

// ── Schema ─────────────────────────────────────────────────────

const PortfolioSchema = new Schema<IPortfolio>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
      /**
       * unique: true enforces one portfolio per user at the DB level.
       * The API uses findOneAndUpdate with upsert to handle both
       * create and update in a single operation.
       */
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    bio: {
      type: String,
      required: [true, "Bio is required"],
      trim: true,
      maxlength: [1000, "Bio cannot exceed 1000 characters"],
    },
    skills: {
      type: [String],
      default: [],
      validate: {
        validator: (skills: string[]) => skills.length <= 30,
        message: "Cannot have more than 30 skills",
      },
    },
    projects: {
      type: [ProjectSchema],
      default: [],
      validate: {
        validator: (projects: unknown[]) => projects.length <= 10,
        message: "Cannot have more than 10 projects",
      },
    },
    socialLinks: {
      type: SocialLinksSchema,
      default: () => ({ github: "", linkedin: "", twitter: "", website: "" }),
    },
    theme: {
      type: String,
      enum: {
        values: ["minimal", "dark", "gradient", "classic", "neo", "aerospace"],
        message: "{VALUE} is not a valid theme",
      },
      default: "minimal",
    },
    customCSS: {
      type: String,
      default: "",
      maxlength: [5000, "Custom CSS cannot exceed 5000 characters"],
    },
  },
  {
    timestamps: true,
    collection: "portfolios",
  },
);

// ── Model ──────────────────────────────────────────────────────

const Portfolio: Model<IPortfolio> =
  mongoose.models.Portfolio ??
  mongoose.model<IPortfolio>("Portfolio", PortfolioSchema);

export default Portfolio;

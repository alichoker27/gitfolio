/**
 * lib/db.ts
 * ─────────────────────────────────────────────────────────────
 * Mongoose connection singleton — used for Portfolio and Deployment models.
 * Do NOT use this for Auth.js — that uses lib/mongo-client.ts instead.
 *
 * CRITICAL: export const runtime = 'nodejs' must be added to every
 * API route that imports this file. Mongoose uses Node.js-only APIs
 * (net, tls) that are not available in the Edge Runtime.
 *
 * Pattern: Global cache prevents creating a new Mongoose connection
 * on every serverless function invocation on Vercel.
 */

import mongoose from "mongoose";

// ── Validate env var at startup ────────────────────────────────
if (!process.env.MONGODB_URI) {
  throw new Error(
    "Missing environment variable: MONGODB_URI\n" +
      "Add it to your .env.local file.",
  );
}

const MONGODB_URI = process.env.MONGODB_URI;

// ── Connection cache type ──────────────────────────────────────

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// ── Extend global to hold the cache ───────────────────────────
declare global {
  // eslint-disable-next-line no-var
  var _mongooseCache: MongooseCache | undefined;
}

// ── Initialize cache ───────────────────────────────────────────
const cached: MongooseCache = global._mongooseCache ?? {
  conn: null,
  promise: null,
};

// Persist cache on the global object in development (survives HMR)
if (!global._mongooseCache) {
  global._mongooseCache = cached;
}

/**
 * Connect to MongoDB via Mongoose.
 * Returns the cached connection if already established.
 * Creates a new connection if none exists.
 *
 * @returns Promise resolving to the mongoose instance
 *
 * @example
 * import { dbConnect } from "@/lib/db";
 * await dbConnect();
 */
export async function dbConnect(): Promise<typeof mongoose> {
  // Return existing connection immediately
  if (cached.conn) {
    return cached.conn;
  }

  // If no pending connection, create one
  if (!cached.promise) {
    const opts: mongoose.ConnectOptions = {
      /**
       * bufferCommands: false — throw immediately if not connected
       * instead of buffering commands. Safer in serverless environments
       * where a failed connection should surface as an error.
       */
      bufferCommands: false,
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongooseInstance) => {
        console.log("✅ MongoDB connected via Mongoose");
        return mongooseInstance;
      })
      .catch((error) => {
        // Reset promise on failure so next call retries
        cached.promise = null;
        console.error("❌ MongoDB connection failed:", error);
        throw error;
      });
  }

  // Await the pending connection and cache the result
  cached.conn = await cached.promise;
  return cached.conn;
}

/**
 * lib/mongo-client.ts
 * ─────────────────────────────────────────────────────────────
 * Native MongoDB driver client — used EXCLUSIVELY by @auth/mongodb-adapter.
 * Do NOT import this file into Mongoose models or API routes.
 * Mongoose uses its own internal connection defined in lib/db.ts.
 *
 * Pattern: Global singleton to prevent multiple MongoClient
 * instances during Next.js Hot Module Replacement (HMR) in dev.
 */

import { MongoClient } from "mongodb";

// ── Validate env var at startup ────────────────────────────────
if (!process.env.MONGODB_URI) {
  throw new Error(
    "Missing environment variable: MONGODB_URI\n" +
      "Add it to your .env.local file.",
  );
}

const uri = process.env.MONGODB_URI;

/**
 * MongoClient options — keep defaults, connection pooling
 * is handled automatically by the driver.
 */
const options = {};

// ── Singleton logic ────────────────────────────────────────────

// Extend the global type to hold our cached client promise
declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  /**
   * In development, use a global variable so the client
   * is reused across Hot Module Replacement (HMR) cycles.
   * Without this, dev mode creates a new connection on every save.
   */
  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  /**
   * In production, create a fresh client promise.
   * Vercel serverless functions are stateless — no HMR issue here.
   */
  const client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

/**
 * Export the MongoClient promise.
 * Usage: pass directly to MongoDBAdapter in lib/auth.ts
 *
 * @example
 * import clientPromise from "@/lib/mongo-client";
 * MongoDBAdapter(clientPromise)
 */
export default clientPromise;

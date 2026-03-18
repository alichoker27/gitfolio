/**
 * lib/auth.ts
 * ─────────────────────────────────────────────────────────────
 * Auth.js v5 server configuration.
 * - GitHub OAuth provider
 * - MongoDB adapter for persistent sessions
 * - JWT strategy with Jose for token encryption
 * - Stores GitHub access token in our User model for API calls
 *
 * CRITICAL: export const runtime = 'nodejs' is required here
 * because MongoDBAdapter uses Node.js-only APIs.
 */

export const runtime = "nodejs";

import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/mongo-client";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";

/**
 * GitHub OAuth profile shape returned by the GitHub provider.
 * Explicitly typed to avoid TypeScript overlap errors.
 * Cast profile as unknown first, then to this interface.
 */
interface GitHubProfile {
  id: number; // GitHub returns numeric ID
  login: string; // GitHub username e.g. "alichoker27"
  name: string | null;
  email: string | null;
  avatar_url: string;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  /**
   * MongoDBAdapter stores Auth.js data in these collections:
   * - users, accounts, sessions, verification_tokens
   * These are separate from our custom User model in models/User.ts
   */
  adapter: MongoDBAdapter(clientPromise),

  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID!,
      clientSecret: process.env.AUTH_GITHUB_SECRET!,
      /**
       * Request 'repo' scope so we can:
       * 1. Create GitHub repositories
       * 2. Push index.html to the repo
       * 3. Enable GitHub Pages on the repo
       */
      authorization: {
        params: {
          scope: "read:user user:email repo",
        },
      },
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  callbacks: {
    /**
     * jwt callback — runs on sign in and on every session access.
     *
     * Fix 1: Cast profile to unknown first, then GitHubProfile.
     * This avoids "Type 'string | null | undefined' is not comparable
     * to type 'number'" error from Auth.js generic Profile type.
     *
     * Fix 2: Use $set and $setOnInsert operators in the Mongoose
     * update call. Previously passing a plain object caused
     * "githubId does not exist in Query type" TS error.
     */
    async jwt({ token, account, profile }) {
      if (account && profile) {
        // Fix 1: Safe cast via unknown to our explicit interface
        const gp = profile as unknown as GitHubProfile;

        token.githubToken = account.access_token ?? "";
        token.githubId = String(gp.id);
        token.username = gp.login;
        token.avatarUrl = gp.avatar_url;

        try {
          await dbConnect();

          // Fix 2: Use MongoDB update operators ($set, $setOnInsert)
          await User.findOneAndUpdate(
            // Filter — find by githubId
            { githubId: String(gp.id) },
            {
              // $set updates these fields on every login
              $set: {
                username: gp.login,
                name: token.name ?? gp.name ?? "",
                email: token.email ?? gp.email ?? null,
                avatarUrl: gp.avatar_url,
                githubToken: account.access_token ?? "",
              },
              // $setOnInsert only runs on first creation (upsert)
              $setOnInsert: {
                githubId: String(gp.id),
              },
            },
            {
              upsert: true,
              new: true,
              setDefaultsOnInsert: true,
            },
          );
        } catch (error) {
          console.error("❌ Failed to sync user to MongoDB:", error);
        }
      }
      return token;
    },

    /**
     * session callback — shapes what useSession() returns to the client.
     * githubToken is intentionally excluded — server-side use only.
     */
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub ?? "";
        session.user.username = (token.username as string) ?? "";
        session.user.avatarUrl = (token.avatarUrl as string) ?? "";
        session.user.githubId = (token.githubId as string) ?? "";
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },
});

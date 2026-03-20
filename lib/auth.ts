/**
 * lib/auth.ts
 * ─────────────────────────────────────────────────────────────
 * Auth.js v5 server configuration.
 * - GitHub OAuth provider (with repo scope for GitHub Pages deploy)
 * - JWT session strategy (stateless — no database sessions)
 * - Stores GitHub access token in our custom User model for API calls
 *
 * WHY NO ADAPTER:
 * We use session.strategy = "jwt" (stateless cookies), so no
 * database adapter is needed for session management.
 * User data is synced manually inside the jwt() callback via
 * our own Mongoose User model. Using MongoDBAdapter together
 * with jwt strategy causes adapter.createUser / linkAccount to
 * fail during the OAuth callback, redirecting to pages.error.
 */

import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";

interface GitHubProfile {
  id: number;
  login: string;
  name: string | null;
  email: string | null;
  avatar_url: string;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  // No adapter — JWT sessions are fully stateless (stored in a cookie).
  // Our custom User record is created/updated in the jwt callback below.

  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID!,
      clientSecret: process.env.AUTH_GITHUB_SECRET!,
      authorization: {
        params: {
          // repo scope is required to create repos and push to GitHub Pages
          // delete_repo is required to delete the portfolio repository
          scope: "read:user user:email repo delete_repo",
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
     * jwt — runs on sign-in and every session access.
     * On sign-in (account && profile are present):
     *   1. Attach GitHub fields to the JWT token
     *   2. Upsert our custom User document in MongoDB
     */
    async jwt({ token, account, profile }) {
      if (account && profile) {
        const gp = profile as unknown as GitHubProfile;

        // Store in JWT — these become available in session callback
        token.githubToken = account.access_token ?? "";
        token.githubId = String(gp.id);
        token.username = gp.login;
        token.avatarUrl = gp.avatar_url;

        // Sync user to our own MongoDB collection (not Auth.js tables)
        try {
          await dbConnect();
          await User.findOneAndUpdate(
            { githubId: String(gp.id) },
            {
              $set: {
                username: gp.login,
                name: token.name ?? gp.name ?? "",
                email: token.email ?? gp.email ?? null,
                avatarUrl: gp.avatar_url,
                githubToken: account.access_token ?? "",
              },
              $setOnInsert: {
                githubId: String(gp.id),
              },
            },
            { upsert: true, new: true, setDefaultsOnInsert: true },
          );
        } catch (error) {
          // Log but do NOT throw — a DB sync failure should not
          // invalidate the user's session.
          console.error("❌ Failed to sync user to MongoDB:", error);
        }
      }
      return token;
    },

    /**
     * session — shapes what useSession() / auth() returns.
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

  trustHost: true,

  pages: {
    signIn: "/login",
    error: "/login",
  },
});

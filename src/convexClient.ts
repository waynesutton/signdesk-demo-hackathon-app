import { ConvexReactClient } from "convex/react";

// The backend URL is injected at build time. Locally, `npx convex dev` writes
// VITE_CONVEX_URL into .env.local. In production, the static-hosting CLI sets it
// for you with the --build flag.
const convexUrl = import.meta.env.VITE_CONVEX_URL as string | undefined;

if (!convexUrl) {
  throw new Error(
    "Missing VITE_CONVEX_URL. Run `npx convex dev` once to create it, then restart the dev server.",
  );
}

export const convex = new ConvexReactClient(convexUrl);

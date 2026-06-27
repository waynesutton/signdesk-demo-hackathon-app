import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// SignalDesk uses Vite. The Convex backend URL is injected at build time via
// VITE_CONVEX_URL. When deploying with @convex-dev/static-hosting --build, the
// CLI sets VITE_CONVEX_URL to the correct production value automatically.
export default defineConfig({
  plugins: [react()],
});

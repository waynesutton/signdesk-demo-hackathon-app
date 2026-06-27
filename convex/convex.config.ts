import { defineApp } from "convex/server";
import staticHosting from "@convex-dev/static-hosting/convex.config.js";

// Register the static hosting component. This lets us serve the built React app
// directly from Convex storage, no separate host needed. It is exposed as
// `components.selfHosting` in generated code.
const app = defineApp();
app.use(staticHosting);

export default app;

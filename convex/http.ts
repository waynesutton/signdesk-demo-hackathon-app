import { httpRouter } from "convex/server";
import { registerStaticRoutes } from "@convex-dev/static-hosting";
import { components } from "./_generated/api";

const http = httpRouter();

// Serve the built static app at the root path, with SPA fallback to index.html
// so client side routing keeps working.
registerStaticRoutes(http, components.selfHosting);

export default http;

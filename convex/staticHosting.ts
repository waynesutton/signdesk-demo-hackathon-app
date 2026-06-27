import { components } from "./_generated/api";
import {
  exposeUploadApi,
  exposeDeploymentQuery,
} from "@convex-dev/static-hosting";

// These are INTERNAL functions. They are only callable through the authenticated
// Convex CLI (npx @convex-dev/static-hosting upload / deploy), never from the
// public internet. They handle uploading and recording your built assets.
export const {
  generateUploadUrl,
  generateUploadUrls,
  recordAsset,
  recordAssets,
  gcOldAssets,
  listAssets,
} = exposeUploadApi(components.selfHosting);

// Lets connected clients know when a fresh deploy is live so they can refresh.
export const { getCurrentDeployment } = exposeDeploymentQuery(
  components.selfHosting,
);

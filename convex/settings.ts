import { v } from "convex/values";
import { action } from "./_generated/server";

// Reports whether an OpenAI key is configured on the backend. The key itself is
// never returned. Attendees set it securely with:
//   npx convex env set OPENAI_API_KEY sk-your-key
// Until then, SignalDesk runs in demo mode with deterministic mock enrichment.
export const keyStatus = action({
  args: {},
  returns: v.object({ configured: v.boolean() }),
  handler: async () => {
    const key = process.env.OPENAI_API_KEY;
    return { configured: typeof key === "string" && key.length > 0 };
  },
});

import { v } from "convex/values";
import { query } from "./_generated/server";

// Recent activity, newest first. Powers the live feed on the board.
export const recent = query({
  args: {},
  returns: v.array(
    v.object({
      _id: v.id("activity"),
      _creationTime: v.number(),
      kind: v.union(
        v.literal("lead_added"),
        v.literal("enrich_started"),
        v.literal("enrich_ready"),
        v.literal("enrich_error"),
        v.literal("lead_removed"),
      ),
      company: v.string(),
      detail: v.optional(v.string()),
      createdAt: v.number(),
    }),
  ),
  handler: async (ctx) => {
    return await ctx.db
      .query("activity")
      .withIndex("by_createdAt")
      .order("desc")
      .take(25);
  },
});

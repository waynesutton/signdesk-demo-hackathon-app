import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// SignalDesk schema. Flat and relational. Every relationship is indexed.
//
// A "lead" is a company a GTM user drops onto the board. An action enriches it
// with an AI buying signal, summary, and cold email draft. Status streams from
// "queued" to "enriching" to "ready" (or "error") so the UI can show progress
// live across every connected client.

export const signalTier = v.union(
  v.literal("hot"),
  v.literal("warm"),
  v.literal("cold"),
);

export const leadStatus = v.union(
  v.literal("queued"),
  v.literal("enriching"),
  v.literal("ready"),
  v.literal("error"),
);

export default defineSchema({
  leads: defineTable({
    company: v.string(),
    website: v.optional(v.string()),
    note: v.optional(v.string()),
    status: leadStatus,
    // Filled in by the enrichment action.
    summary: v.optional(v.string()),
    score: v.optional(v.number()),
    tier: v.optional(signalTier),
    emailDraft: v.optional(v.string()),
    // True when the result came from the deterministic demo fallback (no key).
    demoMode: v.optional(v.boolean()),
    errorMessage: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_status", ["status"])
    .index("by_score", ["score"]),

  // A live feed of what is happening on the board. Powers the realtime "wow".
  activity: defineTable({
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
  }).index("by_createdAt", ["createdAt"]),
});

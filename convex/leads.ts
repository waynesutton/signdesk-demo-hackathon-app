import { v } from "convex/values";
import {
  mutation,
  query,
  internalMutation,
  internalQuery,
} from "./_generated/server";
import { internal } from "./_generated/api";
import { leadStatus, signalTier } from "./schema";

// Shape returned to the client for a single lead.
const leadObject = v.object({
  _id: v.id("leads"),
  _creationTime: v.number(),
  company: v.string(),
  website: v.optional(v.string()),
  note: v.optional(v.string()),
  status: leadStatus,
  summary: v.optional(v.string()),
  score: v.optional(v.number()),
  tier: v.optional(signalTier),
  emailDraft: v.optional(v.string()),
  demoMode: v.optional(v.boolean()),
  errorMessage: v.optional(v.string()),
  createdAt: v.number(),
});

// List the most recent leads for the board. Bounded to keep the query fast.
export const list = query({
  args: {},
  returns: v.array(leadObject),
  handler: async (ctx) => {
    return await ctx.db.query("leads").order("desc").take(50);
  },
});

// A single lead, for the detail drawer. Returns null if it was removed.
export const get = query({
  args: { id: v.id("leads") },
  returns: v.union(leadObject, v.null()),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Add a lead to the board and kick off async enrichment.
export const add = mutation({
  args: {
    company: v.string(),
    website: v.optional(v.string()),
    note: v.optional(v.string()),
  },
  returns: v.id("leads"),
  handler: async (ctx, args) => {
    const company = args.company.trim();
    if (company.length === 0) {
      throw new Error("Company name is required");
    }

    const now = Date.now();
    const leadId = await ctx.db.insert("leads", {
      company,
      website: args.website?.trim() || undefined,
      note: args.note?.trim() || undefined,
      status: "queued",
      createdAt: now,
    });

    await ctx.db.insert("activity", {
      kind: "lead_added",
      company,
      createdAt: now,
    });

    // Enrichment runs in a Node action so it can call OpenAI.
    await ctx.scheduler.runAfter(0, internal.enrich.enrichLead, { leadId });

    return leadId;
  },
});

// Remove a lead from the board.
export const remove = mutation({
  args: { id: v.id("leads") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const lead = await ctx.db.get(args.id);
    if (!lead) {
      return null;
    }
    await ctx.db.delete(args.id);
    await ctx.db.insert("activity", {
      kind: "lead_removed",
      company: lead.company,
      createdAt: Date.now(),
    });
    return null;
  },
});

// ----- Internal helpers used by the enrichment action -----

export const markEnriching = internalMutation({
  args: { leadId: v.id("leads") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const lead = await ctx.db.get(args.leadId);
    if (!lead) {
      return null;
    }
    await ctx.db.patch(args.leadId, { status: "enriching" });
    await ctx.db.insert("activity", {
      kind: "enrich_started",
      company: lead.company,
      createdAt: Date.now(),
    });
    return null;
  },
});

export const saveResult = internalMutation({
  args: {
    leadId: v.id("leads"),
    summary: v.string(),
    score: v.number(),
    tier: signalTier,
    emailDraft: v.string(),
    demoMode: v.boolean(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const lead = await ctx.db.get(args.leadId);
    if (!lead) {
      return null;
    }
    await ctx.db.patch(args.leadId, {
      status: "ready",
      summary: args.summary,
      score: args.score,
      tier: args.tier,
      emailDraft: args.emailDraft,
      demoMode: args.demoMode,
      errorMessage: undefined,
    });
    await ctx.db.insert("activity", {
      kind: "enrich_ready",
      company: lead.company,
      detail: `${args.tier} • score ${args.score}`,
      createdAt: Date.now(),
    });
    return null;
  },
});

export const saveError = internalMutation({
  args: { leadId: v.id("leads"), message: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    const lead = await ctx.db.get(args.leadId);
    if (!lead) {
      return null;
    }
    await ctx.db.patch(args.leadId, {
      status: "error",
      errorMessage: args.message,
    });
    await ctx.db.insert("activity", {
      kind: "enrich_error",
      company: lead.company,
      detail: args.message,
      createdAt: Date.now(),
    });
    return null;
  },
});

// Read a lead's inputs for the action. Internal so the action stays thin.
export const getForEnrichment = internalQuery({
  args: { leadId: v.id("leads") },
  returns: v.union(
    v.object({
      company: v.string(),
      website: v.optional(v.string()),
      note: v.optional(v.string()),
    }),
    v.null(),
  ),
  handler: async (ctx, args) => {
    const lead = await ctx.db.get(args.leadId);
    if (!lead) {
      return null;
    }
    return {
      company: lead.company,
      website: lead.website,
      note: lead.note,
    };
  },
});

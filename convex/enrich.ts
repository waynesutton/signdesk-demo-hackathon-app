"use node";

import { v } from "convex/values";
import OpenAI from "openai";
import { internalAction } from "./_generated/server";
import { internal } from "./_generated/api";

// Tier from a 0 to 100 buying signal score.
function tierForScore(score: number): "hot" | "warm" | "cold" {
  if (score >= 70) return "hot";
  if (score >= 40) return "warm";
  return "cold";
}

// Deterministic demo result used when no OpenAI key is configured. This keeps
// the starter fully working on first run so attendees see realtime immediately.
function mockEnrichment(input: {
  company: string;
  website?: string;
  note?: string;
}) {
  let hash = 0;
  for (const ch of input.company.toLowerCase()) {
    hash = (hash * 31 + ch.charCodeAt(0)) % 1000;
  }
  const score = 35 + (hash % 60); // 35 to 94
  const tier = tierForScore(score);
  const focus = input.note?.trim() || "growth and pipeline efficiency";
  const summary = `${input.company} shows ${tier} buying intent for tools that improve ${focus}.`;
  const emailDraft = [
    `Subject: A quick idea for ${input.company}`,
    "",
    `Hi there,`,
    "",
    `I noticed ${input.company} is investing in ${focus}. Teams like yours usually hit a wall when manual work slows the pipeline down.`,
    "",
    `We help GTM teams close that gap and see results in days, not quarters. Worth a short call this week?`,
    "",
    `Best,`,
    `The SignalDesk team`,
  ].join("\n");
  return { summary, score, tier, emailDraft, demoMode: true as const };
}

// Models sometimes return emailDraft as an object like { subject, body }
// instead of a single string. Coerce any shape into the plain-text string the
// schema and mutation expect.
function normalizeEmailDraft(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  if (value && typeof value === "object") {
    const draft = value as { subject?: unknown; body?: unknown };
    const subject =
      typeof draft.subject === "string" ? draft.subject.trim() : "";
    const body = typeof draft.body === "string" ? draft.body.trim() : "";
    if (subject || body) {
      return [subject ? `Subject: ${subject}` : "", body]
        .filter(Boolean)
        .join("\n\n");
    }
  }
  return "";
}

// Coerce a model value to a non-empty string, falling back when it is missing
// or returned as a non-string (e.g. an object). Guards the v.string() validator.
function asString(value: unknown, fallback: string): string {
  if (typeof value === "string" && value.trim().length > 0) {
    return value;
  }
  return fallback;
}

// Coerce a model value to an integer score in [0, 100]. Guards against NaN,
// strings, and out-of-range values the model might return.
function asScore(value: unknown): number {
  const n = typeof value === "string" ? Number(value) : value;
  if (typeof n !== "number" || Number.isNaN(n)) {
    return 0;
  }
  return Math.max(0, Math.min(100, Math.round(n)));
}

// Call OpenAI to produce a structured signal for a lead.
async function liveEnrichment(
  apiKey: string,
  input: { company: string; website?: string; note?: string },
) {
  const client = new OpenAI({ apiKey });
  const prompt = [
    `Company: ${input.company}`,
    input.website ? `Website: ${input.website}` : "",
    input.note ? `Context from the rep: ${input.note}` : "",
    "",
    "You are a GTM signal analyst. Estimate this company's buying intent for",
    "modern growth and sales tooling. Respond as strict JSON with keys:",
    `"summary" (one sentence), "score" (integer 0-100 buying signal),`,
    `"emailDraft" (a short, specific cold outreach email as a single plain-text`,
    `string that starts with a "Subject:" line; do NOT return an object).`,
  ]
    .filter(Boolean)
    .join("\n");

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
    temperature: 0.7,
  });

  const raw = completion.choices[0]?.message.content;
  if (!raw) {
    throw new Error("Empty response from OpenAI");
  }
  const parsed = JSON.parse(raw) as {
    summary?: unknown;
    score?: unknown;
    emailDraft?: unknown;
  };
  const score = asScore(parsed.score);
  return {
    summary: asString(parsed.summary, `${input.company} analyzed.`),
    score,
    tier: tierForScore(score),
    emailDraft: normalizeEmailDraft(parsed.emailDraft),
    demoMode: false as const,
  };
}

export const enrichLead = internalAction({
  args: { leadId: v.id("leads") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const input = await ctx.runQuery(internal.leads.getForEnrichment, {
      leadId: args.leadId,
    });
    if (!input) {
      // Lead was removed before enrichment ran.
      return null;
    }

    await ctx.runMutation(internal.leads.markEnriching, {
      leadId: args.leadId,
    });

    try {
      const apiKey = process.env.OPENAI_API_KEY;
      const result = apiKey
        ? await liveEnrichment(apiKey, input)
        : mockEnrichment(input);

      await ctx.runMutation(internal.leads.saveResult, {
        leadId: args.leadId,
        summary: result.summary,
        score: result.score,
        tier: result.tier,
        emailDraft: result.emailDraft,
        demoMode: result.demoMode,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Enrichment failed";
      await ctx.runMutation(internal.leads.saveError, {
        leadId: args.leadId,
        message,
      });
    }
    return null;
  },
});

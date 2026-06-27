# SignalDesk hackathon starter

Created: 2026-06-27 20:32 UTC
Last Updated: 2026-06-27 20:32 UTC
Status: In Progress

## Problem

Convex is sponsoring the AI Growth Hackathon by Orange Slice. Most attendees are GTM and vibe coders, some technical, working in Cursor, Claude Code, Codex, or a terminal. They need a forkable starter that shows off Convex realtime, deploys with no extra hosting, and lets them plug in their own OpenAI key in minutes.

## Goal

Ship a simple but impressive demo app attendees can fork and run in under five minutes. It must:

- Use Convex as the backend.
- Use the `@convex-dev/static-hosting` component so the frontend ships on Convex with no other host.
- Show Convex realtime in an obvious way (open two tabs, watch them sync).
- Support OpenAI bring your own key (BYOK), set securely through the Convex CLI as an environment variable.
- Run in demo mode with deterministic mock AI when no key is set, so it works on first run.
- Ship Convex Auth wired but disabled by default, with a skill and short steps to turn it on.
- Reference Orange Slice and `npx orangeslice@latest` as the prospecting companion.
- Have clear README, docs, and a setup skill attendees paste into their agent.

## Chosen demo

SignalDesk: a realtime agentic lead intelligence board for GTM teams.

Flow:
1. User drops in a company name plus optional website and note.
2. A Convex action calls OpenAI (or mock) to produce: a one line enrichment summary, a buying signal score 0 to 100, a signal tier (hot, warm, cold), and a cold outreach email draft.
3. Status streams live: queued, enriching, ready.
4. The board and a live activity feed update in realtime across all open clients.

This maps to the hackathon tracks: Reading Minds (signal detection, lead building) and Revenue on Autopilot (cold outbound).

## Architecture

- Frontend: React + Vite + TypeScript.
- Backend: Convex queries, mutations, scheduler, and a Node action for OpenAI.
- Component: `@convex-dev/static-hosting` registered as `components.selfHosting`, upload API in `convex/staticHosting.ts`.
- BYOK: action reads `process.env.OPENAI_API_KEY`. A status action reports whether a key is configured. No secrets stored in the database.
- Auth: `@convex-dev/auth` files present but gated behind `VITE_AUTH_ENABLED`, default off.

## Files to change or create

- Project config: `package.json`, `tsconfig*.json`, `vite.config.ts`, `index.html`, `.env.example`, `.gitignore`, `eslint.config.js`.
- Convex: `convex/schema.ts`, `convex/convex.config.ts`, `convex/http.ts`, `convex/staticHosting.ts`, `convex/leads.ts`, `convex/activity.ts`, `convex/enrich.ts` (node action), `convex/settings.ts`, `convex/auth.config.ts` (gated), `convex/auth.ts` (gated).
- Frontend: `src/main.tsx`, `src/App.tsx`, `src/index.css`, components for board, add form, lead card, settings, activity feed.
- Docs: `README.md`, `design.md`, `files.md`, `changelog.md`, `task.md`, `docs/SETUP.md`, `docs/AUTH.md`.
- Skills: `.agents/skills/signaldesk-setup/SKILL.md`, `.agents/skills/signaldesk-enable-auth/SKILL.md`.

## Edge cases

- No OpenAI key set: fall back to mock enrichment, label results as demo mode.
- OpenAI call fails: mark lead status error with message, do not crash the board.
- Long company lists: paginate the board query.
- Auth disabled: app must run fully without login.
- Date.now in queries: never. Pass timestamps from client or compute in mutations and actions only.

## Verification steps

- `npm install` succeeds.
- `npx convex codegen` generates types.
- `npm run typecheck` passes.
- `npm run lint` passes.
- Manual: add a lead, see queued then ready, open second tab and confirm realtime sync.
- Settings page reports key status and shows the exact CLI command.

## Task completion log

- 2026-06-27 20:32 UTC: PRD drafted, build started.

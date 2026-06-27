# SignalDesk Demo App for YC AI Growth Hackathon

A realtime agentic lead intelligence board, built on Convex for the AI Growth
Hackathon by Orange Slice. Drop in a company, get a buying signal score, a one
line summary, and a cold email draft, streamed live to every open client.

Fork it, run it in five minutes, and build your hackathon project on top.

## Why this starter

- Realtime by default. Open two tabs, add a lead, watch both update. No websocket
  code on your side.
- Ships on Convex. The `@convex-dev/static-hosting` component serves the built
  React app from Convex storage, so there is no second host to manage.
- Bring your own OpenAI key. Set it securely with the Convex CLI. Until then the
  app runs in demo mode with deterministic mock enrichment, so it works on first
  run.
- Auth ready, auth off. Convex Auth wires up in minutes when you want it. See
  docs/AUTH.md.

## What it does

1. You add a company with an optional website and a note about what they might
   buy.
2. A Convex action enriches it with OpenAI (or the mock): a buying signal score
   from 0 to 100, a hot, warm, or cold tier, a one line summary, and a cold
   outreach email draft.
3. Status streams from queued to enriching to ready, live across all clients.
4. A live activity feed shows every event as it happens.

This maps to the hackathon tracks for signal detection, lead building, and cold
outbound. Pair it with the Orange Slice CLI agent (`npx orangeslice@latest`) for
prospecting and enrichment from your terminal: https://www.orangeslice.ai/agents

## Quick start

```bash
npm install
npx convex dev        # first run writes VITE_CONVEX_URL to .env.local
npm run dev           # in a second terminal
```

Open the local URL, add a company, then open a second tab to see realtime sync.

Switch on real AI by setting your own key on the backend:

```bash
npx convex env set OPENAI_API_KEY sk-your-key
```

Full guide: docs/SETUP.md

## Deploy

```bash
npx convex login
npm run deploy        # builds, deploys backend, uploads static files
```

Your app goes live at `https://<your-deployment>.convex.site`.

To put it on GitHub and get a public live URL step by step, follow
docs/LAUNCH.md.

## Tech stack

- React, Vite, TypeScript
- Convex queries, mutations, scheduler, and a Node action
- `@convex-dev/static-hosting` for hosting
- OpenAI, bring your own key
- Convex Auth, optional, off by default

## Project layout

See `files.md` for a description of every file. The short version:

- `convex/` the backend: schema, functions, the OpenAI action, hosting wiring.
- `src/` the React UI: board, add form, lead cards, activity feed, settings.
- `docs/` setup and auth guides.
- `design.md` the design system reference.
- `.agents/skills/` agent skills for setup and enabling auth.

## Agent skills

Point Cursor, Claude Code, or Codex at these skills to move fast:

- `signaldesk-setup` set up and run the app from a fresh clone.
- `signaldesk-enable-auth` add Convex Auth to your fork.

## Resources

- Convex docs: https://docs.convex.dev
- Convex docs index for LLMs: https://docs.convex.dev/llms.txt
- Convex AI code generation and rules: https://docs.convex.dev/ai/overview
- Static hosting component: https://www.convex.dev/components/static-hosting
- Static hosting integration notes: https://www.convex.dev/components/static-hosting/static-hosting.md
- Convex Auth: https://labs.convex.dev/auth
- Orange Slice CLI agent: https://www.orangeslice.ai/agents
- AI Growth Hackathon by Orange Slice: https://events.ycombinator.com/OrangeSliceHackathon

## License

Apache-2.0
# signdesk-demo-hackathon-app

# Files

A map of the SignalDesk codebase.

## Root

- `package.json` scripts and dependencies. Includes dev, build, typecheck, lint,
  and the static hosting deploy scripts.
- `index.html` Vite entry HTML with meta tags.
- `vite.config.ts` Vite plus React plugin config.
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` TypeScript project
  references and strict settings.
- `eslint.config.js` ESLint flat config for TypeScript and React files.
- `.env.example` template for frontend env vars. The OpenAI key is not here, it
  lives on the Convex backend.
- `.gitignore` ignores node_modules, dist, env files, and Convex local state.
- `README.md` overview and quick start.
- `design.md` the design system token reference.
- `files.md` this file.
- `changelog.md` release notes.
- `task.md` task tracking.

## convex (backend)

- `convex/schema.ts` tables for leads and activity, with indexes and shared
  validators for status and tier.
- `convex/convex.config.ts` registers the static hosting component.
- `convex/http.ts` HTTP router that serves the static app with SPA fallback.
- `convex/staticHosting.ts` internal upload API and deployment query for the
  static hosting component.
- `convex/leads.ts` board query, single lead query, add and remove mutations, and
  internal helpers the enrichment action calls.
- `convex/activity.ts` recent activity feed query.
- `convex/enrich.ts` Node action that calls OpenAI or the deterministic mock to
  produce the signal, summary, and email draft.
- `convex/settings.ts` action that reports whether an OpenAI key is configured on
  the backend, without returning the key.
- `convex/_generated/` Convex generated types and API. Do not edit by hand.

## src (frontend)

- `src/main.tsx` React entry, wraps the app in ConvexProvider.
- `src/convexClient.ts` creates the Convex React client from VITE_CONVEX_URL.
- `src/App.tsx` layout, nav tabs, hero, board grid, footer.
- `src/index.css` the design system as CSS variables and component classes.
- `src/vite-env.d.ts` Vite client type reference.
- `src/components/AddLeadForm.tsx` form to add a company to the board.
- `src/components/LeadCard.tsx` a single lead with status, score, tier, summary,
  and the cold email draft.
- `src/components/ActivityFeed.tsx` the live activity feed.
- `src/components/Settings.tsx` BYOK instructions and key status check.
- `src/components/SetupGuide.tsx` in app setup guide tab: prerequisites, local
  dev, dev vs prod, BYOK, deploy commands, Orange Slice, and reference links.

## docs

- `docs/SETUP.md` local setup, BYOK, and deploy guide.
- `docs/LAUNCH.md` step by step to push to GitHub and ship a live app on Convex.
- `docs/AUTH.md` step by step to add Convex Auth to a fork.

## .agents/skills

- `.agents/skills/signaldesk-setup/SKILL.md` agent skill to set up and run the
  app.
- `.agents/skills/signaldesk-enable-auth/SKILL.md` agent skill to add auth.

## prds

- `prds/signaldesk-hackathon-starter.md` the product requirements and build log.
- `prds/in-app-setup-and-docs.md` PRD for the in app Setup tab and docs refresh.

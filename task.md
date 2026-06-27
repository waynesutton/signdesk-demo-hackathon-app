# Tasks

## to do

- Optional: add a GitHub or Google OAuth provider example to docs/AUTH.md.
- Optional: add pagination to the board if lead volume grows large.

## completed

- 2026-06-27 21:16 UTC: Full bug sweep across backend and frontend after the
  emailDraft fix. Found and fixed the same crash class on `summary` (coerced to
  string via `asString`) and made `score` parsing safe via `asScore` (guards
  NaN, numeric strings, out-of-range). Confirmed the `-c staticHosting` deploy
  flag is correct (it is the module name `convex/staticHosting.ts`, not the
  `selfHosting` component instance). Verified typecheck, lint, and build all
  pass. Files: `convex/enrich.ts`.
- 2026-06-27 21:15 UTC: Fixed enrichment `ArgumentValidationError` on
  `.emailDraft`. OpenAI sometimes returns `emailDraft` as `{ subject, body }`,
  which failed the `v.string()` validator on `saveResult`. Added
  `normalizeEmailDraft` in `convex/enrich.ts` to coerce any object shape into a
  plain-text string and tightened the prompt to ask for a single string.
  Verified lint clean.
- 2026-06-27 21:14 UTC: Deployed the Setup tab and docs changes to prod. Backend
  via `npx convex deploy --yes`, static files via the static-hosting prod upload.
  Live and smoke checked at https://hardy-wombat-268.convex.site (serving bundle
  index-DLKRhUR0.js). Documented the non-interactive two step deploy in SETUP and
  LAUNCH.
- 2026-06-27 21:10 UTC: Added in app Setup tab (`src/components/SetupGuide.tsx`),
  a demo app badge in the header, and an expanded footer with the open source
  repo and hackathon links. Added dev vs prod command tables and `--prod`
  guidance to `docs/SETUP.md`, `docs/LAUNCH.md`, and the README, all pointing at
  the public repo. PRD: prds/in-app-setup-and-docs.md. Verified typecheck, lint,
  and build.
- 2026-06-27 21:00 UTC: Fixed prod static deploy. `convex/staticHosting.ts` now
  exports the bulk `generateUploadUrls` and `recordAssets` mutations the updated
  `@convex-dev/static-hosting` CLI calls. Redeployed backend and prod static
  files. Verified live at https://hardy-wombat-268.convex.site.
- 2026-06-27 20:47 UTC: Added `docs/LAUNCH.md`, a GitHub and Convex launch guide
  for shipping a public live app. Linked it from README and files.md.
- 2026-06-27 20:32 UTC: Wrote PRD `prds/signaldesk-hackathon-starter.md`.
- 2026-06-27 20:55 UTC: Scaffolded Vite, React, TypeScript, Convex project with
  strict TypeScript, ESLint, and deploy scripts.
- 2026-06-27 20:55 UTC: Built Convex schema for leads and activity with indexes.
- 2026-06-27 20:55 UTC: Built backend functions: board queries, add and remove
  mutations, internal enrichment helpers, the OpenAI Node action with demo mode
  fallback, the activity feed query, and the key status action.
- 2026-06-27 20:55 UTC: Wired `@convex-dev/static-hosting` in convex.config,
  http, and staticHosting files.
- 2026-06-27 20:55 UTC: Built the React UI: hero, signal board, add form, lead
  cards, live activity feed, settings panel.
- 2026-06-27 20:55 UTC: Wrote the design system in `design.md` and `index.css`.
- 2026-06-27 20:55 UTC: Added Convex Auth instructions in `docs/AUTH.md`, off by
  default, plus the `signaldesk-enable-auth` skill.
- 2026-06-27 20:55 UTC: Added the `signaldesk-setup` skill and docs.
- 2026-06-27 20:55 UTC: Verified install, typecheck, lint, and production build
  all pass. Backend pushed and component installed against an anonymous local
  deployment.

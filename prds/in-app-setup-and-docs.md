# In app setup guide and docs refresh

Created: 2026-06-27 21:06 UTC
Last Updated: 2026-06-27 21:10 UTC
Status: Done

## Problem

The repo is now public at https://github.com/waynesutton/signdesk-demo-hackathon-app.
Attendees opening the live app have no in app guidance, the header does not say it
is a demo app, and the docs do not make the Convex dev vs prod split and the
`--prod` flag explicit. The footer is missing the open source repo link and the
hackathon event link.

## Solution

1. Add an in app Setup tab next to Board with a detailed, link rich guide. Covers
   prerequisites, local dev, dev vs prod, BYOK, and deploy commands for dev and
   prod. Links to the Convex llms.txt index, static hosting, Convex AI rules, and
   Orange Slice.
2. Mark the app as a demo. Add a "Hackathon demo app" badge next to SignalDesk in
   the header, and say so in the footer.
3. Expand the footer with the open source repo link and the YC hackathon event
   link, and a line that this is a demo app for the hackathon.
4. Update docs/SETUP.md and docs/LAUNCH.md with a clear dev vs prod section and
   exact commands for each, including when to use `--prod`.
5. Update README with the repo link, demo app framing, and the dev vs prod notes.

## Files to change

- `src/components/SetupGuide.tsx` new in app guide.
- `src/App.tsx` header badge, Setup tab, expanded footer.
- `src/index.css` small badge style if needed.
- `docs/SETUP.md`, `docs/LAUNCH.md`, `README.md` docs updates.
- `files.md`, `changelog.md`, `task.md` doc sync.

## Edge cases

- Keep the app fully working without an OpenAI key (demo mode).
- Do not change backend functions or schema. Docs and UI only.
- Keep two radius scales and the design tokens intact.

## Verification steps

- `npm run typecheck`, `npm run lint`, `npm run build` all pass.
- Setup tab renders with working external links.
- Header shows the demo app badge. Footer shows repo and hackathon links.
- Deploy to prod with `npm run deploy` and smoke check the live URL.

## Task completion log

- 2026-06-27 21:06 UTC: PRD drafted, starting implementation.
- 2026-06-27 21:10 UTC: Built SetupGuide tab, header badge, footer links. Updated
  README, SETUP, LAUNCH with dev vs prod and repo links. Typecheck, lint, and
  build pass.

# Changelog

All notable changes to SignalDesk are documented here. Format follows
[Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added

- In app Setup tab with a detailed, link rich guide covering prerequisites,
  local dev, dev vs prod, BYOK, deploy commands, and Orange Slice (2026-06-27).
- Demo app badge next to the brand in the header (2026-06-27).
- Footer links to the open source repo and the AI Growth Hackathon event, plus a
  line stating this is a demo app for the hackathon (2026-06-27).
- Dev vs prod command tables and clear `--prod` guidance in `docs/SETUP.md`,
  `docs/LAUNCH.md`, and the README (2026-06-27).

### Changed

- README, SETUP, and LAUNCH now reference the public repo and frame the project
  as an open source hackathon demo (2026-06-27).

### Fixed

- Enrichment crash `ArgumentValidationError: Path: .emailDraft` when OpenAI
  returned `emailDraft` as an object `{ subject, body }` instead of a string.
  `convex/enrich.ts` now normalizes any draft shape to a plain-text string and
  the prompt asks for a single string (2026-06-27).
- Hardened OpenAI enrichment parsing against the same class of bug. `summary`
  is now coerced to a string (it had the identical `v.string()` crash risk) and
  `score` is parsed safely to an integer in 0-100, guarding against `NaN`,
  numeric strings, and out-of-range values (2026-06-27).
- Production static deploy failure `Could not find function for
  'staticHosting:generateUploadUrls'`. The `@convex-dev/static-hosting` CLI now
  calls the bulk upload functions, so `convex/staticHosting.ts` now exports
  `generateUploadUrls` and `recordAssets` from `exposeUploadApi`.

## [0.1.0] - 2026-06-27

### Added

- Initial SignalDesk starter for the AI Growth Hackathon by Orange Slice.
- Realtime lead board with add and remove, backed by Convex queries and
  mutations.
- Async enrichment through a Convex scheduler and a Node action. Produces a
  buying signal score, a hot, warm, or cold tier, a one line summary, and a cold
  outreach email draft.
- Demo mode with deterministic mock enrichment so the app works with no OpenAI
  key.
- OpenAI bring your own key, set securely on the backend with the Convex CLI.
- Live activity feed showing board events in realtime.
- Settings panel with BYOK instructions and a backend key status check.
- `@convex-dev/static-hosting` wiring to serve the built app from Convex.
- Design system in `src/index.css` and `design.md`.
- Docs: `README.md`, `docs/SETUP.md`, `docs/LAUNCH.md`, `docs/AUTH.md`.
- Agent skills: `signaldesk-setup` and `signaldesk-enable-auth`.
- Convex Auth instructions, off by default, with a one flag switch in the env.

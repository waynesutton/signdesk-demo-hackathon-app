# Changelog

All notable changes to SignalDesk are documented here. Format follows
[Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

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

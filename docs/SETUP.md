# SignalDesk setup

Get the starter running locally, plug in your own OpenAI key, and deploy to
Convex. Takes about five minutes.

SignalDesk is an open source demo app for the AI Growth Hackathon by Orange
Slice. Repo: https://github.com/waynesutton/signdesk-demo-hackathon-app

To go from a fork to a public live URL, see `docs/LAUNCH.md`.

## Before you start

- Node 18 or higher and npm.
- A Convex account for deploys. Sign up free at https://convex.dev. Local dev can
  run without an account in anonymous mode.

## Run it locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Convex backend. First run writes `VITE_CONVEX_URL` into `.env.local`
   for you:

   ```bash
   npx convex dev
   ```

   Leave it running. In a sandbox or cloud agent without login, run anonymous:

   ```bash
   CONVEX_AGENT_MODE=anonymous npx convex dev --once
   ```

3. In a second terminal, start the frontend:

   ```bash
   npm run dev
   ```

4. Open the local URL, add a company, then open a second tab. The board and the
   activity feed update live. That is Convex realtime, no websocket code on your
   side.

## Dev vs prod with Convex

Convex gives every project two deployments. They are separate databases with
separate environment variables, so a key or a record in dev never leaks into
your live app.

- Dev is for building. Run `npx convex dev` while you work. It watches your
  files and reloads on every change. This is the default target for any command
  without `--prod`.
- Prod is your live, shareable app. You push to it on purpose, and you target it
  explicitly with the `--prod` flag.

The rule: if a command has `--prod`, it touches your live app. If it does not, it
touches dev. Never run `npx convex deploy` during normal development, that is a
production action. More in the Convex dev workflow:
https://docs.convex.dev/understanding/workflow

| Action | Dev | Prod |
|---|---|---|
| Run and watch | `npx convex dev` | not applicable |
| Push functions and schema | `npx convex dev` (auto) | `npx convex deploy` |
| Set the OpenAI key | `npx convex env set OPENAI_API_KEY sk-...` | `npx convex env set OPENAI_API_KEY sk-... --prod` |
| Deploy the live app | `npm run deploy:static:dev` | `npm run deploy` |

## Bring your own OpenAI key

Out of the box, SignalDesk runs in demo mode with deterministic mock enrichment,
so it works before you add a key. To switch on real AI, set your key on the
Convex backend with the CLI. This is the secure path. The key never reaches the
browser and is never committed to git.

```bash
npx convex env set OPENAI_API_KEY sk-your-key
```

Open the Settings tab and click Check key status to confirm. New leads now use
live OpenAI enrichment.

To remove or rotate the key:

```bash
npx convex env remove OPENAI_API_KEY
npx convex env set OPENAI_API_KEY sk-new-key
```

## Deploy

Deploys use the `@convex-dev/static-hosting` component, so the frontend ships
from Convex with no other host. Component docs:
https://www.convex.dev/components/static-hosting

### Preview on your dev deployment

Upload a build to your dev deployment to sanity check it without touching the
live app:

```bash
npm run deploy:static:dev
```

### Ship the live app to prod

This is the command you run to make the public site current. It builds with the
correct production URL, deploys the backend to prod, then uploads the static
files:

```bash
npx convex login   # once
npm run deploy
```

Your app is live at `https://<your-deployment>.convex.site`.

For production AI, set the key on the prod deployment too:

```bash
npx convex env set OPENAI_API_KEY sk-your-key --prod
```

Heads up: `npm run deploy` and any command with `--prod` change your live app.
Use `npx convex dev` while building.

Running from a script, agent, or CI where you cannot answer the prompt? Use the
two step prod deploy instead, which never prompts:

```bash
npx convex deploy --yes
npx @convex-dev/static-hosting upload --build -c staticHosting --prod
```

## Troubleshooting

- Missing `VITE_CONVEX_URL`: run `npx convex dev` once, then restart `npm run dev`.
- Static routes return 404: confirm `convex/http.ts` exists and the backend has
  been pushed with `npx convex dev`.
- Wrong backend URL in the deployed app: redeploy with `npm run deploy`, which
  uses the CLI `--build` flow to inject the right URL.

## Resources

- Repo: https://github.com/waynesutton/signdesk-demo-hackathon-app
- Convex docs: https://docs.convex.dev
- Convex docs index for LLMs: https://docs.convex.dev/llms.txt
- Convex dev workflow: https://docs.convex.dev/understanding/workflow
- Convex AI rules: https://docs.convex.dev/ai/overview
- Static hosting component: https://www.convex.dev/components/static-hosting
- Orange Slice CLI agent: https://www.orangeslice.ai/agents
- AI Growth Hackathon by Orange Slice: https://events.ycombinator.com/OrangeSliceHackathon
- Add auth: docs/AUTH.md

# SignalDesk setup

Get the starter running locally, plug in your own OpenAI key, and deploy to
Convex. Takes about five minutes.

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

One command builds with the correct production URL, deploys the backend, then
uploads the static files to Convex:

```bash
npx convex login
npm run deploy
```

Your app is live at `https://<your-deployment>.convex.site`.

For production AI, set the key on the prod deployment too:

```bash
npx convex env set OPENAI_API_KEY sk-your-key --prod
```

## Troubleshooting

- Missing `VITE_CONVEX_URL`: run `npx convex dev` once, then restart `npm run dev`.
- Static routes return 404: confirm `convex/http.ts` exists and the backend has
  been pushed with `npx convex dev`.
- Wrong backend URL in the deployed app: redeploy with `npm run deploy`, which
  uses the CLI `--build` flow to inject the right URL.

## Resources

- Convex docs: https://docs.convex.dev
- Convex AI rules: https://docs.convex.dev/ai/overview
- Static hosting component: https://www.convex.dev/components/static-hosting
- Add auth: docs/AUTH.md

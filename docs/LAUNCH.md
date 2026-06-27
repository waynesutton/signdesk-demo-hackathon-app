# Launch SignalDesk on GitHub and Convex

This is the step by step to take SignalDesk from your machine to a public GitHub
repo and a live URL on Convex that anyone can open. It is written for you, and it
doubles as the guide others follow to fork and ship their own.

For local development first, see `docs/SETUP.md`. For auth, see `docs/AUTH.md`.

Repo: https://github.com/waynesutton/signdesk-demo-hackathon-app

## What you end up with

- A public GitHub repo people can fork.
- A live app at `https://<your-deployment>.convex.site`.
- Real AI on, using your own OpenAI key, set securely on the backend.

## Before you start

- Node 18 or higher and npm.
- A GitHub account.
- A Convex account. Sign up free at https://convex.dev.
- Optional: an OpenAI API key. Without one the live app still runs in demo mode.

## 1. Confirm it runs locally

```bash
npm install
npx convex dev        # first run writes VITE_CONVEX_URL to .env.local
npm run dev           # second terminal
```

Open the local URL, add a company, open a second tab, confirm both update live.
Stop the dev servers when you are satisfied.

## 2. Push to GitHub

Initialize git and make the first commit. The `.gitignore` already excludes
`node_modules`, `dist`, `.env.local`, and Convex local state, so no secrets get
committed.

```bash
git init
git add .
git commit -m "Initial commit: SignalDesk starter"
```

Connect to your repo and push. This project lives at
`waynesutton/signdesk-demo-hackathon-app`. If you forked it, swap in your own
owner and repo name.

```bash
git branch -M main
git remote add origin https://github.com/waynesutton/signdesk-demo-hackathon-app.git
git push -u origin main
```

Tip: you can create a new repo from the terminal with the GitHub CLI:

```bash
gh repo create signdesk-demo-hackathon-app --public --source=. --remote=origin --push
```

## 3. Connect a Convex production deployment

Log in once, then link this project to your Convex account. This creates your dev
and production deployments.

```bash
npx convex login
npx convex dev --once
```

The first time, the CLI walks you through creating a new project. Pick a name
like `signaldesk`.

### Dev vs prod, quickly

Convex gives you two deployments per project, each its own database and env vars.

- Dev is for building. `npx convex dev` watches and reloads. It is the target
  for any command without `--prod`.
- Prod is the live app you share. You push to it on purpose, and you target it
  with `--prod` on env and deploy commands.

If a command has `--prod`, it changes your live app. If not, it changes dev.
`npm run deploy` is a production action. Full detail in `docs/SETUP.md` and the
Convex dev workflow: https://docs.convex.dev/understanding/workflow

## 4. Deploy the backend and the live app

`npm run deploy` targets production. It builds the frontend with the correct
production URL, deploys the Convex backend to prod, and uploads the static files
to Convex storage.

```bash
npm run deploy
```

To preview a build on your dev deployment first, without touching the live app:

```bash
npm run deploy:static:dev
```

From a script, agent, or CI that cannot answer the confirm prompt, use the two
step prod deploy, which never prompts:

```bash
npx convex deploy --yes
npx @convex-dev/static-hosting upload --build -c staticHosting --prod
```

When the prod deploy finishes, the output prints your live URL. It looks like:

```text
Your app is now available at: https://<your-deployment>.convex.site
```

Open that URL. That is your shareable live app.

## 5. Turn on real AI in production

Set your OpenAI key on the production deployment. It lives on the backend, never
in the browser or in git.

```bash
npx convex env set OPENAI_API_KEY sk-your-key --prod
```

Open the live app, go to Settings, and click Check key status to confirm. New
leads now use live OpenAI enrichment. Without this step the live app runs in demo
mode, which is still fully interactive.

## 6. Share it

Send people two links:

- The live app: `https://<your-deployment>.convex.site`
- The repo: `https://github.com/waynesutton/signdesk-demo-hackathon-app`

In the repo README, anyone can follow `docs/SETUP.md` to fork and run their own
copy, or paste the `signaldesk-setup` skill into Cursor, Claude Code, or Codex to
have an agent do it.

## Optional: custom domain

Convex supports custom domains for the site URL. Add yours in the Convex
dashboard under your project settings, then point your DNS as instructed. Guide:
https://docs.convex.dev/production/custom-domains

## Redeploying after changes

Every time you want to ship an update:

```bash
git add . && git commit -m "your change" && git push
npm run deploy
```

Connected clients can be prompted to refresh when a new deploy lands, since the
static hosting component exposes a current deployment query.

## Troubleshooting

- Deploy fails with a missing static hosting function: the backend was not pushed
  yet. Run `npx convex deploy --yes`, then `npm run deploy` again.
- Live app shows the wrong backend URL: redeploy with `npm run deploy`. The CLI
  `--build` flow injects the right `VITE_CONVEX_URL`.
- Static routes 404: confirm `convex/http.ts` exists and the backend is deployed.
- Network blocked in a sandbox: rerun the same command with network access
  allowed.

## Resources

- Convex docs: https://docs.convex.dev
- Convex production and hosting: https://docs.convex.dev/production
- Static hosting component: https://www.convex.dev/components/static-hosting
- Convex AI rules: https://docs.convex.dev/ai/overview
- Orange Slice CLI agent: https://www.orangeslice.ai/agents

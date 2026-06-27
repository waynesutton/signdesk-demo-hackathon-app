// In app setup guide. Mirrors docs/SETUP.md and docs/LAUNCH.md so attendees can
// get running and deploy without leaving the demo. Link rich on purpose.

const REPO_URL = "https://github.com/waynesutton/signdesk-demo-hackathon-app";

export function SetupGuide() {
  return (
    <div className="section">
      <div style={{ maxWidth: 760 }}>
        <h2
          className="panel-title"
          style={{ fontSize: 32, letterSpacing: "-1.28px" }}
        >
          Setup guide
        </h2>
        <p className="muted">
          This is a demo app for the AI Growth Hackathon by Orange Slice. Fork
          it, run it locally, plug in your own OpenAI key, and ship it live on
          Convex. The full guides live in{" "}
          <a href={`${REPO_URL}/blob/main/docs/SETUP.md`} target="_blank" rel="noreferrer">
            docs/SETUP.md
          </a>{" "}
          and{" "}
          <a href={`${REPO_URL}/blob/main/docs/LAUNCH.md`} target="_blank" rel="noreferrer">
            docs/LAUNCH.md
          </a>
          .
        </p>

        <div className="card" style={{ marginTop: "var(--s-lg)" }}>
          <h3 style={{ fontSize: 16 }}>1. Prerequisites</h3>
          <ul className="muted" style={{ marginTop: "var(--s-xs)", lineHeight: "22px" }}>
            <li>Node 18 or higher and npm.</li>
            <li>
              A free Convex account at{" "}
              <a href="https://convex.dev" target="_blank" rel="noreferrer">
                convex.dev
              </a>{" "}
              for deploys. Local dev can run without an account.
            </li>
            <li>Optional: an OpenAI API key. Without one the app runs in demo mode.</li>
          </ul>
        </div>

        <div className="card" style={{ marginTop: "var(--s-md)" }}>
          <h3 style={{ fontSize: 16 }}>2. Fork and run locally</h3>
          <p className="muted" style={{ marginTop: "var(--s-xs)" }}>
            Clone your fork, then start the backend and the frontend in two
            terminals. The first <span className="mono">convex dev</span> run
            writes <span className="mono">VITE_CONVEX_URL</span> into{" "}
            <span className="mono">.env.local</span> for you.
          </p>
          <pre className="code">{`git clone ${REPO_URL}.git
cd signdesk-demo-hackathon-app
npm install

# terminal 1: Convex dev deployment, watches and reloads
npx convex dev

# terminal 2: the Vite frontend
npm run dev`}</pre>
          <p className="muted" style={{ marginTop: "var(--s-md)" }}>
            Add a company, then open a second browser tab and watch both update
            live. That is Convex realtime.
          </p>
        </div>

        <div className="card" style={{ marginTop: "var(--s-md)" }}>
          <h3 style={{ fontSize: 16 }}>3. Dev vs prod with Convex</h3>
          <p className="muted" style={{ marginTop: "var(--s-xs)" }}>
            Convex gives you two deployments per project. They are separate
            databases with separate environment variables.
          </p>
          <ul className="muted" style={{ lineHeight: "22px" }}>
            <li>
              <strong>Dev</strong> is for building. Use{" "}
              <span className="mono">npx convex dev</span> while you work. It
              auto reloads on every change. Never use{" "}
              <span className="mono">npx convex deploy</span> during normal
              development.
            </li>
            <li>
              <strong>Prod</strong> is your live, shareable app. You push to it
              on purpose with a deploy command, and you target it explicitly with
              the <span className="mono">--prod</span> flag on env and deploy
              commands.
            </li>
          </ul>
          <p className="muted">
            Rule of thumb: if a command has <span className="mono">--prod</span>{" "}
            it touches your live app. If it does not, it touches dev. More in the{" "}
            <a
              href="https://docs.convex.dev/understanding/workflow"
              target="_blank"
              rel="noreferrer"
            >
              Convex dev workflow
            </a>
            .
          </p>
        </div>

        <div className="card" style={{ marginTop: "var(--s-md)" }}>
          <h3 style={{ fontSize: 16 }}>4. Bring your own OpenAI key</h3>
          <p className="muted" style={{ marginTop: "var(--s-xs)" }}>
            The key lives on the Convex backend, set through the CLI. The browser
            never sees it and it is never committed to git. Set it on whichever
            deployment you are using.
          </p>
          <pre className="code">{`# dev deployment
npx convex env set OPENAI_API_KEY sk-your-key

# prod deployment (your live app)
npx convex env set OPENAI_API_KEY sk-your-key --prod`}</pre>
          <p className="muted" style={{ marginTop: "var(--s-md)" }}>
            Open the Settings tab and click Check key status to confirm. Until a
            key is set, enrichment uses a deterministic mock so the app still
            works.
          </p>
        </div>

        <div className="card" style={{ marginTop: "var(--s-md)" }}>
          <h3 style={{ fontSize: 16 }}>5. Deploy to dev or prod</h3>
          <p className="muted" style={{ marginTop: "var(--s-xs)" }}>
            Deploys use the{" "}
            <a
              href="https://www.convex.dev/components/static-hosting"
              target="_blank"
              rel="noreferrer"
            >
              @convex-dev/static-hosting
            </a>{" "}
            component, so your frontend ships from Convex with no other host.
          </p>
          <pre className="code">{`# preview a build on your DEV deployment
npm run deploy:static:dev

# ship the LIVE app: builds, deploys backend, uploads static files to PROD
npx convex login
npm run deploy`}</pre>
          <p className="muted" style={{ marginTop: "var(--s-md)" }}>
            <span className="mono">npm run deploy</span> targets production. It is
            the one you run to make the live site current. Your app goes live at{" "}
            <span className="mono">https://&lt;your-deployment&gt;.convex.site</span>.
          </p>
          <span className="notice">
            Heads up: <span className="mono">npm run deploy</span> and any command
            with <span className="mono">--prod</span> change your live app. Use
            plain <span className="mono">npx convex dev</span> while building.
          </span>
        </div>

        <div className="card" style={{ marginTop: "var(--s-md)" }}>
          <h3 style={{ fontSize: 16 }}>6. Prospect with Orange Slice</h3>
          <p className="muted" style={{ marginTop: "var(--s-xs)" }}>
            Fill the board fast. The Orange Slice CLI agent turns your terminal
            into a prospecting and enrichment toolkit. Run it, ask for a list of
            companies, and drop the results onto the board.
          </p>
          <pre className="code">{`npx orangeslice@latest`}</pre>
          <p className="muted" style={{ marginTop: "var(--s-md)" }}>
            More at{" "}
            <a href="https://www.orangeslice.ai/agents" target="_blank" rel="noreferrer">
              orangeslice.ai/agents
            </a>
            .
          </p>
        </div>

        <div className="card" style={{ marginTop: "var(--s-md)" }}>
          <h3 style={{ fontSize: 16 }}>Reference links</h3>
          <ul className="muted" style={{ marginTop: "var(--s-xs)", lineHeight: "24px" }}>
            <li>
              <a href={REPO_URL} target="_blank" rel="noreferrer">
                Open source repo
              </a>{" "}
              fork it and build your project on top
            </li>
            <li>
              <a href="https://docs.convex.dev" target="_blank" rel="noreferrer">
                Convex docs
              </a>
            </li>
            <li>
              <a href="https://docs.convex.dev/llms.txt" target="_blank" rel="noreferrer">
                Convex docs index for LLMs (llms.txt)
              </a>{" "}
              paste into your agent for grounded answers
            </li>
            <li>
              <a href="https://docs.convex.dev/ai/overview" target="_blank" rel="noreferrer">
                Convex AI code generation and rules
              </a>
            </li>
            <li>
              <a
                href="https://www.convex.dev/components/static-hosting"
                target="_blank"
                rel="noreferrer"
              >
                Static hosting component
              </a>
            </li>
            <li>
              <a href="https://www.orangeslice.ai/agents" target="_blank" rel="noreferrer">
                Orange Slice CLI agent
              </a>
            </li>
            <li>
              <a
                href="https://events.ycombinator.com/OrangeSliceHackathon"
                target="_blank"
                rel="noreferrer"
              >
                AI Growth Hackathon by Orange Slice
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useAction } from "convex/react";
import { api } from "../../convex/_generated/api";

// BYOK settings. The key lives on the Convex backend, set with the CLI, never in
// the browser. This panel only reports whether the backend has a key configured.
export function Settings() {
  const checkKey = useAction(api.settings.keyStatus);
  const [status, setStatus] = useState<"unknown" | "configured" | "missing">(
    "unknown",
  );
  const [checking, setChecking] = useState(false);

  async function check() {
    setChecking(true);
    try {
      const result = await checkKey({});
      setStatus(result.configured ? "configured" : "missing");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="section">
      <div style={{ maxWidth: 720 }}>
        <h2 className="panel-title" style={{ fontSize: 32, letterSpacing: "-1.28px" }}>
          Bring your own OpenAI key
        </h2>
        <p className="muted">
          SignalDesk runs in demo mode with deterministic mock enrichment out of
          the box. Add your own OpenAI key to switch on real AI signals. Your key
          is stored on the Convex backend as an environment variable, set through
          the CLI. The browser never sees it.
        </p>

        <div className="card" style={{ marginTop: "var(--s-lg)" }}>
          <h3 style={{ fontSize: 16 }}>1. Set your key with the Convex CLI</h3>
          <p className="muted" style={{ marginTop: "var(--s-xs)" }}>
            Run this in your project folder. This is the secure path. Nothing is
            committed to git.
          </p>
          <code className="code">npx convex env set OPENAI_API_KEY sk-your-key</code>
          <p className="muted" style={{ marginTop: "var(--s-md)" }}>
            For production, target the prod deployment:
          </p>
          <code className="code">
            npx convex env set OPENAI_API_KEY sk-your-key --prod
          </code>
        </div>

        <div className="card" style={{ marginTop: "var(--s-md)" }}>
          <h3 style={{ fontSize: 16 }}>2. Confirm the backend has a key</h3>
          <div style={{ marginTop: "var(--s-md)", display: "flex", gap: "var(--s-sm)", alignItems: "center" }}>
            <button className="btn btn-secondary" onClick={() => void check()} disabled={checking}>
              {checking ? "Checking…" : "Check key status"}
            </button>
            {status === "configured" ? (
              <span className="notice ok">Key configured. Live AI is on.</span>
            ) : null}
            {status === "missing" ? (
              <span className="notice">No key found. Running in demo mode.</span>
            ) : null}
          </div>
        </div>

        <div className="card" style={{ marginTop: "var(--s-md)" }}>
          <h3 style={{ fontSize: 16 }}>3. Add a lead and watch it enrich</h3>
          <p className="muted" style={{ marginTop: "var(--s-xs)" }}>
            Head back to the board, drop in a company, and the signal updates live
            across every open tab.
          </p>
        </div>
      </div>
    </div>
  );
}

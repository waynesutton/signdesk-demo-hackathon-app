import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { AddLeadForm } from "./components/AddLeadForm";
import { LeadCard } from "./components/LeadCard";
import { ActivityFeed } from "./components/ActivityFeed";
import { Settings } from "./components/Settings";
import { SetupGuide } from "./components/SetupGuide";

const REPO_URL = "https://github.com/waynesutton/signdesk-demo-hackathon-app";
const HACKATHON_URL =
  "https://events.ycombinator.com/OrangeSliceHackathon?utm_source=luma";

type Tab = "board" | "setup" | "settings";

function Board() {
  const leads = useQuery(api.leads.list);

  return (
    <div className="section">
      <div className="grid">
        <div>
          <h2 className="panel-title" style={{ fontSize: 24 }}>
            Signal board
          </h2>
          {leads === undefined ? (
            <div className="muted">Loading board…</div>
          ) : leads.length === 0 ? (
            <div className="empty">
              No leads yet. Add a company on the right and watch the signal
              appear live.
            </div>
          ) : (
            <div className="board">
              {leads.map((lead) => (
                <LeadCard key={lead._id} lead={lead} />
              ))}
            </div>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-md)" }}>
          <AddLeadForm />
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("board");

  return (
    <>
      <div className="shell">
        <nav className="navbar">
          <div className="brand">
            <span className="brand-dot" />
            SignalDesk
            <span className="demo-badge">Hackathon demo app</span>
          </div>
          <div className="nav-actions">
            <button
              className={`nav-tab ${tab === "board" ? "active" : ""}`}
              onClick={() => setTab("board")}
            >
              Board
            </button>
            <button
              className={`nav-tab ${tab === "setup" ? "active" : ""}`}
              onClick={() => setTab("setup")}
            >
              Setup
            </button>
            <button
              className={`nav-tab ${tab === "settings" ? "active" : ""}`}
              onClick={() => setTab("settings")}
            >
              Settings
            </button>
          </div>
        </nav>
      </div>

      {tab === "board" ? (
        <>
          <section className="hero">
            <div className="hero-mesh" />
            <div className="shell hero-inner">
              <span className="badge-pill">
                <span className="badge-event">Hackathon</span>
                AI Growth Hackathon by Orange Slice
              </span>
              <h1>Drop in a company. Get the signal. Live.</h1>
              <p>
                A realtime agentic lead board on Convex. Every company you add
                gets a buying signal score, a one line summary, and a cold email
                draft, streamed to every open client at once. New here? Open the{" "}
                <a href="#setup" onClick={() => setTab("setup")}>
                  Setup
                </a>{" "}
                tab.
              </p>
            </div>
          </section>
          <div className="shell">
            <Board />
          </div>
        </>
      ) : tab === "setup" ? (
        <div className="shell">
          <SetupGuide />
        </div>
      ) : (
        <div className="shell">
          <Settings />
        </div>
      )}

      <div className="shell">
        <footer className="footer">
          <div
            style={{
              marginBottom: "var(--s-sm)",
              display: "flex",
              alignItems: "center",
              gap: "var(--s-xs)",
              flexWrap: "wrap",
            }}
          >
            <span>
              SignalDesk is an open source demo app for the{" "}
              <a href={HACKATHON_URL} target="_blank" rel="noreferrer">
                AI Growth Hackathon by Orange Slice
              </a>
              , built on Convex. Fork it and build your own.
            </span>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="View the repo on GitHub"
              title="View the repo on GitHub"
              style={{ display: "inline-flex", color: "var(--ink)" }}
            >
              {/* Phosphor github-logo icon, https://phosphoricons.com */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 256 256"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68Z" />
              </svg>
            </a>
          </div>
          <div>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              Open source repo
            </a>
            <a href={HACKATHON_URL} target="_blank" rel="noreferrer">
              Hackathon
            </a>
            <a href="https://docs.convex.dev" target="_blank" rel="noreferrer">
              Convex docs
            </a>
            <a href="https://docs.convex.dev/llms.txt" target="_blank" rel="noreferrer">
              llms.txt
            </a>
            <a
              href="https://www.convex.dev/components/static-hosting"
              target="_blank"
              rel="noreferrer"
            >
              Static Hosting
            </a>
            <a href="https://docs.convex.dev/ai/overview" target="_blank" rel="noreferrer">
              Convex AI rules
            </a>
            <a href="https://www.orangeslice.ai/agents" target="_blank" rel="noreferrer">
              Orange Slice
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { AddLeadForm } from "./components/AddLeadForm";
import { LeadCard } from "./components/LeadCard";
import { ActivityFeed } from "./components/ActivityFeed";
import { Settings } from "./components/Settings";

type Tab = "board" | "settings";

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
          </div>
          <div className="nav-actions">
            <button
              className={`nav-tab ${tab === "board" ? "active" : ""}`}
              onClick={() => setTab("board")}
            >
              Board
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
                draft, streamed to every open client at once.
              </p>
            </div>
          </section>
          <div className="shell">
            <Board />
          </div>
        </>
      ) : (
        <div className="shell">
          <Settings />
        </div>
      )}

      <div className="shell">
        <footer className="footer">
          <div style={{ marginBottom: "var(--s-md)" }}>
            Built on Convex for the AI Growth Hackathon by Orange Slice.
          </div>
          <div>
            <a href="https://docs.convex.dev" target="_blank" rel="noreferrer">
              Convex docs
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

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { Doc } from "../../convex/_generated/dataModel";

function StatusLine({ lead }: { lead: Doc<"leads"> }) {
  if (lead.status === "queued") {
    return (
      <div className="status-row">
        <span className="spinner" /> Queued
      </div>
    );
  }
  if (lead.status === "enriching") {
    return (
      <div className="status-row">
        <span className="spinner" /> Reading signals…
      </div>
    );
  }
  if (lead.status === "error") {
    return (
      <div className="status-row" style={{ color: "var(--error)" }}>
        Error: {lead.errorMessage ?? "enrichment failed"}
      </div>
    );
  }
  return null;
}

export function LeadCard({ lead }: { lead: Doc<"leads"> }) {
  const removeLead = useMutation(api.leads.remove);
  const [showEmail, setShowEmail] = useState(false);

  const ready = lead.status === "ready";

  return (
    <div className="card">
      <div className="lead-head">
        <div>
          <div className="lead-company">{lead.company}</div>
          {lead.website ? (
            <div className="muted">{lead.website}</div>
          ) : null}
        </div>
        {ready && typeof lead.score === "number" ? (
          <div className="score">{lead.score}</div>
        ) : null}
      </div>

      <StatusLine lead={lead} />

      {ready ? (
        <>
          <p className="lead-summary">{lead.summary}</p>
          <div className="lead-meta">
            {lead.tier ? (
              <span className={`tag tag-${lead.tier}`}>{lead.tier}</span>
            ) : null}
            {lead.demoMode ? <span className="tag">demo mode</span> : null}
            {lead.emailDraft ? (
              <button
                className="btn btn-secondary"
                style={{ height: 28, fontSize: 13 }}
                onClick={() => setShowEmail((s) => !s)}
              >
                {showEmail ? "Hide email" : "View cold email"}
              </button>
            ) : null}
          </div>
          {showEmail && lead.emailDraft ? (
            <div className="email-draft">{lead.emailDraft}</div>
          ) : null}
        </>
      ) : null}

      <div style={{ marginTop: "var(--s-sm)", textAlign: "right" }}>
        <button className="btn btn-ghost" onClick={() => void removeLead({ id: lead._id })}>
          Remove
        </button>
      </div>
    </div>
  );
}

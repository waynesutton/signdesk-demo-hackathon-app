import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

const labels: Record<string, string> = {
  lead_added: "added",
  enrich_started: "enriching",
  enrich_ready: "ready",
  enrich_error: "error",
  lead_removed: "removed",
};

function dotClass(kind: string): string {
  if (kind === "lead_added") return "feed-dot added";
  if (kind === "enrich_ready") return "feed-dot ready";
  if (kind === "enrich_error") return "feed-dot error";
  return "feed-dot";
}

function timeAgo(ts: number): string {
  const diff = Math.max(0, Date.now() - ts);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  return `${Math.floor(mins / 60)}h ago`;
}

// Live feed of board events. Updates instantly across every open client.
export function ActivityFeed() {
  const items = useQuery(api.activity.recent);

  return (
    <div className="card">
      <h2 className="panel-title">Live activity</h2>
      <p className="muted" style={{ marginTop: 0 }}>
        Open a second tab and watch this update in realtime.
      </p>
      {items === undefined ? (
        <div className="muted">Loading…</div>
      ) : items.length === 0 ? (
        <div className="muted">No activity yet. Add a lead to begin.</div>
      ) : (
        <div>
          {items.map((item) => (
            <div className="feed-item" key={item._id}>
              <span className={dotClass(item.kind)} />
              <div>
                <span className="feed-company">{item.company}</span>{" "}
                {labels[item.kind] ?? item.kind}
                {item.detail ? (
                  <span className="feed-detail"> • {item.detail}</span>
                ) : null}
                <div className="feed-detail">{timeAgo(item.createdAt)}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

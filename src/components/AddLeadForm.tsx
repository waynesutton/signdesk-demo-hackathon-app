import { FormEvent, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

// Drop a company onto the board. Enrichment kicks off automatically.
export function AddLeadForm() {
  const addLead = useMutation(api.leads.add);
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!company.trim() || submitting) return;
    setSubmitting(true);
    try {
      await addLead({
        company,
        website: website || undefined,
        note: note || undefined,
      });
      setCompany("");
      setWebsite("");
      setNote("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2 className="panel-title">Add a lead</h2>
      <div className="field">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          className="input"
          placeholder="Acme Robotics"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="website">Website (optional)</label>
        <input
          id="website"
          className="input"
          placeholder="acme.com"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="note">What are they likely buying? (optional)</label>
        <textarea
          id="note"
          className="textarea"
          placeholder="Hiring a VP of Sales, scaling outbound this quarter"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? "Adding…" : "Generate signal"}
      </button>
    </form>
  );
}

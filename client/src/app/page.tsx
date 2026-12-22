"use client";

import { useEffect, useState } from "react";

type Finding = {
  id: string;
  title: string;
  component: string;
  evidence: string;
  severity: string;
  wcag: string;
  status: string;
};

type AuditResponse = {
  website: string;
  totalFindings: number;
  findings: Finding[];
};

export default function Home() {
  const [audit, setAudit] = useState<AuditResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");

  useEffect(() => {
    async function fetchFindings() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/audits/jamb/findings"
        );

        if (!response.ok) {
          throw new Error("Failed to retrieve audit findings");
        }

        const data: AuditResponse = await response.json();
        setAudit(data);
      } catch {
        setError("Unable to load audit findings. Check the backend.");
      } finally {
        setLoading(false);
      }
    }

    fetchFindings();
  }, []);

  const filteredFindings = (audit?.findings ?? []).filter((finding) => {
  const query = search.trim().toLowerCase();

  const matchesSearch =
    finding.title.toLowerCase().includes(query) ||
    finding.id.toLowerCase().includes(query) ||
    finding.component.toLowerCase().includes(query);

  const matchesSeverity =
    severityFilter === "All" ||
    finding.severity === severityFilter;

  return matchesSearch && matchesSeverity;
});

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <header className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            RabTech Academy Project
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Accessibility Audit Dashboard
          </h1>

          <p className="mt-3 text-slate-400">
            Reviewing accessibility findings from the JAMB website.
          </p>
        </header>

        {loading && (
          <p role="status">Loading audit findings...</p>
        )}

        {error && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}

        {audit && (
          <>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row">
      <input
        type="search"
        placeholder="Search findings..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
      />

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
        >
          <option value="All">All severities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
    </div>
            <section
              aria-label="Audit summary"
              className="mb-8 rounded-2xl border border-slate-700 bg-slate-900 p-6"
            >
              <h2 className="text-xl font-semibold">
                {audit.website} Website Audit
              </h2>

              <p className="mt-2 text-slate-400">
                Total documented findings:{" "}
                <strong className="text-white">
                  {audit.totalFindings}
                </strong>
              </p>
            </section>

            
<section aria-labelledby="findings-heading">
  <h2
    id="findings-heading"
    className="mb-5 text-2xl font-bold"
  >
    Audit Findings
  </h2>

  <p className="mb-5 text-sm text-slate-400">
    Showing {filteredFindings.length} of {audit.totalFindings} findings
  </p>

  {filteredFindings.length > 0 ? (
    <div className="grid gap-5 md:grid-cols-2">
      {filteredFindings.map((finding) => (
        <article
          key={finding.id}
          className="rounded-2xl border border-slate-700 bg-slate-900 p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-emerald-400">
              {finding.id}
            </span>

            <span className="rounded-full bg-slate-800 px-3 py-1 text-sm">
              {finding.severity}
            </span>
          </div>

          <h3 className="mt-4 text-xl font-semibold">
            {finding.title}
          </h3>

          <p className="mt-3 text-sm text-slate-400">
            {finding.component}
          </p>

          <p className="mt-4 text-sm leading-6 text-slate-300">
            {finding.evidence}
          </p>

          <div className="mt-5 border-t border-slate-700 pt-4 text-sm">
            <p><strong>WCAG:</strong> {finding.wcag}</p>
            <p className="mt-2"><strong>Status:</strong> {finding.status}</p>
          </div>
        </article>
      ))}
      </div>
    ) : (
      <p className="rounded-xl border border-slate-700 bg-slate-900 p-6 text-slate-400">
        No matching findings found. Try changing your search or severity filter.
      </p>
    )}
  </section>
          </>
        )}
      </div>
    </main>
  );
}
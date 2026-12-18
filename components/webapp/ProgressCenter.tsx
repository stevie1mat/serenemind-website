"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { findTool, workspaceTools } from "@/lib/workspace";
import type { ProgressRecord } from "@/lib/local/types";
import { useProgress } from "./LocalProgressProvider";
import { StorageNotice, formatDateTime, text } from "./ui";

function csvCell(value: unknown): string {
  let valueText = typeof value === "string" ? value : JSON.stringify(value ?? "");
  if (/^[=+@\-\t\r]/.test(valueText)) valueText = `'${valueText}`;
  return `"${valueText.replace(/"/g, '""')}"`;
}

function summarize(record: ProgressRecord): string {
  const d = record.data;
  switch (record.tool) {
    case "check-in":
      return `Mood ${text(d.mood, "—")} · anxiety ${String(d.anxiety ?? "—")}/10`;
    case "journal":
      return text(d.thought).slice(0, 120) || "Thought record";
    case "coping-cards":
      return text(d.statement).slice(0, 120);
    case "experiments":
      return text(d.belief).slice(0, 120) || "Belief experiment";
    case "fear-ladder":
      return text(d.title) || "Courage ladder";
    case "challenges":
      return text(d.title) || "Comfort-zone challenge";
    case "goals":
      return text(d.title) || "Goal";
    case "habits":
      return text(d.title) || "Daily ritual";
    case "anchor-plan":
      return "Personal anchor plan";
    case "anxiety-plan":
      return `Practice plan · ${text(d.focus, "focus")}`;
    case "cycle":
      return `Cycle reflection · start ${text(d.start, "—")}`;
    case "life-stage":
      return `Life-stage check-in · ${text(d.stage, "—")}`;
    case "perimenopause":
      return "Perimenopause snapshot";
    case "postpartum":
      return "Postpartum snapshot";
    case "care-notes":
      return text(d.symptoms).slice(0, 120) || "Appointment notes";
    case "boundary-scripts":
      return text(d.script).slice(0, 120) || "Boundary script";
    case "breathing":
      return `${text(d.mode, "gentle")} · ${String(d.seconds ?? 0)}s`;
    case "quick-relief":
      return "Grounding session";
    case "relief-packs":
      return text(d.title, "Relief pack");
    case "thinking-traps":
      return text(d.response).slice(0, 120) || "Balanced response";
    case "life-stage-circles":
      return text(d.title, "Private reflection");
    case "learn":
      return text(d.title, "Lesson");
    default:
      return record.tool;
  }
}

function displayValue(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (value === null || value === undefined) return "—";
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return "—";
  }
}

export function ProgressCenter() {
  const progress = useProgress();
  const [toolFilter, setToolFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [deleteMessage, setDeleteMessage] = useState("");
  const [exportMessage, setExportMessage] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return progress.records
      .filter((record) => toolFilter === "all" || record.tool === toolFilter)
      .filter((record) => {
        if (!needle) return true;
        return `${record.tool} ${JSON.stringify(record.data)}`.toLowerCase().includes(needle);
      })
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }, [progress.records, query, toolFilter]);

  const toolCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const record of progress.records) map.set(record.tool, (map.get(record.tool) ?? 0) + 1);
    return map;
  }, [progress.records]);

  function downloadCsv() {
    if (progress.records.length === 0) {
      setExportMessage("There are no saved entries to export.");
      return;
    }
    const confirmed = window.confirm(
      "This CSV file is NOT encrypted. Anyone who opens it can read your entries. Download it only if that is safe for you. Continue?",
    );
    if (!confirmed) return;
    const header = ["tool", "record_id", "created_at", "updated_at", "entry_json"];
    const rows = progress.records.map((record) => [
      record.tool,
      record.id,
      new Date(record.createdAt).toISOString(),
      new Date(record.updatedAt).toISOString(),
      JSON.stringify(record.data),
    ]);
    const csv = [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const pad = (value: number) => String(value).padStart(2, "0");
    const now = new Date();
    link.href = url;
    link.download = `serenemind-progress-plain-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate(),
    )}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
    setExportMessage("A plain CSV download was started. It is not encrypted, so store it carefully or delete it when done.");
  }

  async function deleteEverything() {
    if (confirmText !== "DELETE") return;
    const result = await progress.deleteAll();
    if (result.ok) {
      setConfirmText("");
      setDeleteMessage("All local progress was deleted from this browser. Any backup file you saved separately is not affected.");
    } else {
      setDeleteMessage(result.error || "Could not delete local progress.");
    }
  }

  return (
    <div className="tool-main">
      <StorageNotice />
      <div className="stat-row">
        <div className="stat">
          <strong>{progress.records.length}</strong>
          <span>entries saved on this device</span>
        </div>
        <div className="stat">
          <strong>{toolCounts.size}</strong>
          <span>tools with saved entries</span>
        </div>
        <div className="stat">
          <strong>
            {progress.meta.lastBackupAt ? formatDateTime(progress.meta.lastBackupAt).split(",")[0] : "Never"}
          </strong>
          <span>last encrypted backup in this browser</span>
        </div>
      </div>

      <div className="notice">
        <strong>Progress belongs to this browser and device.</strong> Clearing site data or storage, losing
        this device, or using private browsing can cause data loss. Clearing browser history or cached images
        alone does not necessarily delete this progress. Use{" "}
        <Link className="text-link-inline" href="/app/backup">
          Encrypted Backup &amp; Restore
        </Link>{" "}
        to keep a copy you control.
      </div>

      <div className="card backup-cta">
        <div>
          <h2 className="card-title">Download encrypted backup or restore</h2>
          <p className="muted">
            Encrypted in your browser with a password you choose. We cannot recover a forgotten password.
          </p>
          {progress.showBackupReminder && (
            <p className="notice">
              Your progress has changed since your last successful backup in this browser.
            </p>
          )}
        </div>
        <div className="button-row">
          <Link href="/app/backup" className="btn btn-primary">
            Open Backup &amp; Restore
          </Link>
          <button type="button" className="btn btn-secondary" onClick={downloadCsv}>
            Download plain CSV (not encrypted)
          </button>
        </div>
        {exportMessage && (
          <p className="muted small" role="status">
            {exportMessage}
          </p>
        )}
      </div>

      <section className="card">
        <div className="section-row">
          <h2 className="card-title">Saved entries</h2>
          <span className="count-badge">{filtered.length} shown</span>
        </div>
        <div className="filter-row">
          <label className="field inline-field">
            <span className="field-label">Filter by tool</span>
            <select value={toolFilter} onChange={(event) => setToolFilter(event.target.value)}>
              <option value="all">All tools</option>
              {workspaceTools
                .filter((tool) => toolCounts.has(tool.slug))
                .map((tool) => (
                  <option key={tool.slug} value={tool.slug}>
                    {tool.title} ({toolCounts.get(tool.slug)})
                  </option>
                ))}
            </select>
          </label>
          <label className="field inline-field grow">
            <span className="field-label">Search this device&apos;s entries</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search text in your saved entries"
            />
          </label>
        </div>

        {progress.status === "ready" && filtered.length === 0 ? (
          <p className="muted">
            {progress.records.length === 0
              ? "Nothing saved yet. Open any tool and press save; your entries will appear here."
              : "No entries match this filter."}
          </p>
        ) : (
          <ul className="record-list">
            {filtered.map((record) => (
              <li key={record.id} className="record-item">
                <details className="entry-details">
                  <summary>
                    <span className="tag">{findTool(record.tool)?.title ?? record.tool}</span>
                    <span className="entry-summary">{summarize(record)}</span>
                    <span className="muted small">{formatDateTime(record.updatedAt)}</span>
                  </summary>
                  <dl className="entry-data">
                    {Object.entries(record.data).map(([key, value]) => (
                      <div key={key}>
                        <dt>{key}</dt>
                        <dd>{displayValue(value)}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    type="button"
                    className="btn btn-ghost btn-small"
                    onClick={() => {
                      if (window.confirm("Delete this entry from this device?")) void progress.deleteEntry(record.id);
                    }}
                  >
                    Delete entry
                  </button>
                </details>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card danger-zone">
        <h2 className="card-title">Delete all local progress</h2>
        <p className="muted">
          This deletes every saved entry and local backup reminder from this browser. It cannot be undone. Any
          encrypted backup file you saved on your computer or another drive is not affected.
        </p>
        <label className="field">
          <span className="field-label">Type DELETE to confirm</span>
          <input
            type="text"
            value={confirmText}
            onChange={(event) => setConfirmText(event.target.value)}
            placeholder="DELETE"
            autoComplete="off"
          />
        </label>
        <button
          type="button"
          className="btn btn-danger"
          disabled={confirmText !== "DELETE" || progress.status !== "ready"}
          onClick={() => void deleteEverything()}
        >
          Delete all local progress
        </button>
        {deleteMessage && (
          <p className="notice" role="status">
            {deleteMessage}
          </p>
        )}
      </section>
    </div>
  );
}

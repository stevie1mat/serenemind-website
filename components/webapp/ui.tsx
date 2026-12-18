"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { ProgressRecord } from "@/lib/local/types";
import { useProgress } from "./LocalProgressProvider";

export function LocalStatusPill() {
  const progress = useProgress();
  if (progress.status === "loading") {
    return (
      <span className="status-pill status-loading" role="status">
        Checking local storage…
      </span>
    );
  }
  if (progress.status === "unavailable" || progress.status === "error") {
    return (
      <span className="status-pill status-error" role="alert">
        Local storage unavailable
      </span>
    );
  }
  return (
    <span className="status-pill status-ready" title="Progress is saved in this browser only">
      Saved on this device
    </span>
  );
}

export function StorageNotice() {
  const progress = useProgress();
  if (progress.status === "ready" || progress.status === "loading") return null;
  return (
    <div className="notice notice-error" role="alert">
      <strong>Local saving is not available.</strong>{" "}
      {progress.storageError ||
        "This browser blocked local storage. You can still use the tools, but your progress will not be saved."}{" "}
      Your tools still work in this page. Try a normal (not private) window, or check site storage settings.
    </div>
  );
}

export function SaveBar({
  label = "Save on this device",
  busy,
  disabled,
  className = "",
}: {
  label?: string;
  busy?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  const progress = useProgress();
  const isSaving = busy || progress.saving;
  return (
    <div className={`save-bar ${className}`}>
      <button className="btn btn-primary" type="submit" disabled={isSaving || disabled}>
        {isSaving ? "Saving…" : label}
      </button>
      <p
        className={`save-status ${progress.saveState === "error" ? "is-error" : progress.saveState === "saved" ? "is-saved" : ""}`}
        role="status"
        aria-live="polite"
      >
        {progress.saveState === "saving" && "Saving on this device…"}
        {progress.saveState === "saved" && (progress.saveMessage || "Saved on this device.")}
        {progress.saveState === "error" && (progress.saveMessage || "Could not save.")}
        {progress.saveState === "idle" &&
          "No account needed. This entry is saved in this browser only."}
      </p>
    </div>
  );
}

export function FieldLabel({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

export function ChipGroup({
  legend,
  options,
  selected,
  onChange,
  columns = false,
}: {
  legend: string;
  options: readonly string[] | readonly { id: string; label: string; subtitle?: string }[];
  selected: string[];
  onChange: (next: string[]) => void;
  columns?: boolean;
}) {
  const normalized = options.map((option) =>
    typeof option === "string" ? { id: option, label: option, subtitle: undefined } : option,
  );
  const toggle = (id: string) => {
    onChange(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);
  };
  return (
    <fieldset className="field">
      <legend className="field-label">{legend}</legend>
      <div className={columns ? "choice-grid" : "chip-row"}>
        {normalized.map((option) => {
          const active = selected.includes(option.id);
          return (
            <label key={option.id} className={`choice-chip ${active ? "is-selected" : ""}`}>
              <input type="checkbox" checked={active} onChange={() => toggle(option.id)} />
              <span>
                <span className="choice-title">{option.label}</span>
                {option.subtitle && <span className="choice-subtitle">{option.subtitle}</span>}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function RecordList({
  records,
  title = "Saved on this device",
  empty = "Nothing saved yet. Your entries will appear here after you press save.",
  renderSummary,
  actions,
}: {
  records: ProgressRecord[];
  title?: string;
  empty?: string;
  renderSummary: (record: ProgressRecord) => ReactNode;
  actions?: (record: ProgressRecord) => ReactNode;
}) {
  if (!records.length) {
    return (
      <section className="card">
        <h2 className="card-title">{title}</h2>
        <p className="muted">{empty}</p>
      </section>
    );
  }
  return (
    <section className="card">
      <div className="section-row">
        <h2 className="card-title">{title}</h2>
        <span className="count-badge">{records.length} saved</span>
      </div>
      <ul className="record-list">
        {records.map((record) => (
          <li key={record.id} className="record-item">
            <div className="record-body">{renderSummary(record)}</div>
            {actions && <div className="record-actions">{actions(record)}</div>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function DeleteEntryButton({ id, label = "Delete" }: { id: string; label?: string }) {
  const progress = useProgress();
  return (
    <button
      type="button"
      className="btn btn-ghost btn-small"
      onClick={() => {
        if (window.confirm("Delete this entry from this device? This cannot be undone unless you have a backup.")) {
          void progress.deleteEntry(id);
        }
      }}
    >
      {label}
    </button>
  );
}

export function text(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

export function list(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function RelatedTools({ slugs }: { slugs: string[] }) {
  return (
    <section className="card related-card">
      <h2 className="card-title">A helpful next step</h2>
      <div className="button-row">
        {slugs.map((slug) => (
          <Link key={slug} href={`/app/${slug}`} className="btn btn-secondary">
            {slug === "backup"
              ? "Backup & Restore"
              : slug === "progress"
                ? "My Progress"
                : slug
                    .split("-")
                    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                    .join(" ")}{" "}
            →
          </Link>
        ))}
      </div>
    </section>
  );
}

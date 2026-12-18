"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { findTool } from "@/lib/workspace";
import {
  MAX_BACKUP_FILE_BYTES,
  MIN_BACKUP_PASSWORD_LENGTH,
  type BackupPayload,
  type BackupSummary,
  type RestoreMode,
} from "@/lib/local/types";
import { useProgress } from "./LocalProgressProvider";
import { StorageNotice, formatDateTime, formatDate } from "./ui";

export function BackupCenter() {
  const progress = useProgress();
  const fileInput = useRef<HTMLInputElement>(null);

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [downloadStatus, setDownloadStatus] = useState<{ ok: boolean; message: string; summary?: BackupSummary; fileName?: string } | null>(null);
  const [busyDownload, setBusyDownload] = useState(false);

  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [fileText, setFileText] = useState("");
  const [restorePassword, setRestorePassword] = useState("");
  const [preview, setPreview] = useState<{ payload: BackupPayload; summary: BackupSummary } | null>(null);
  const [restoreError, setRestoreError] = useState("");
  const [restoreNotice, setRestoreNotice] = useState("");
  const [busyInspect, setBusyInspect] = useState(false);
  const [busyRestore, setBusyRestore] = useState(false);
  const [mode, setMode] = useState<RestoreMode>("merge");
  const [replaceConfirm, setReplaceConfirm] = useState(false);

  async function handleDownload(event: React.FormEvent) {
    event.preventDefault();
    setBusyDownload(true);
    setDownloadStatus(null);
    const result = await progress.downloadEncryptedBackup(password, confirm);
    setBusyDownload(false);
    if (result.ok) {
      setDownloadStatus({
        ok: true,
        fileName: result.fileName,
        summary: result.summary,
        message:
          "Your browser started the encrypted backup download. A download does not prove the file was saved or kept: check your Downloads folder and copy the file to a computer, USB drive or personal cloud storage you control.",
      });
      setPassword("");
      setConfirm("");
    } else {
      setDownloadStatus({ ok: false, message: result.error || "The backup could not be created." });
    }
  }

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    setRestoreError("");
    setRestoreNotice("");
    setPreview(null);
    setRestorePassword("");
    setReplaceConfirm(false);
    const file = event.target.files?.[0];
    if (!file) {
      setFileName("");
      setFileSize(0);
      setFileText("");
      return;
    }
    if (file.size > MAX_BACKUP_FILE_BYTES) {
      setRestoreError("This file is larger than the 10 MB backup limit, so it was not opened.");
      setFileName(file.name);
      setFileSize(file.size);
      setFileText("");
      event.target.value = "";
      return;
    }
    try {
      const content = await file.text();
      setFileName(file.name);
      setFileSize(file.size);
      setFileText(content);
    } catch {
      setRestoreError("The file could not be read. Nothing was changed.");
      setFileName("");
      setFileSize(0);
      setFileText("");
    }
  }

  async function inspect(event: React.FormEvent) {
    event.preventDefault();
    if (!fileText) {
      setRestoreError("Choose a backup file first.");
      return;
    }
    if (!restorePassword) {
      setRestoreError("Enter the backup password.");
      return;
    }
    setBusyInspect(true);
    setRestoreError("");
    setRestoreNotice("");
    try {
      const decrypted = await progress.inspectBackupFile(fileText, restorePassword);
      setPreview(decrypted);
      setRestorePassword("");
    } catch (error) {
      setPreview(null);
      setRestoreError(
        error instanceof Error && error.message
          ? error.message
          : "The backup could not be opened. Existing progress was not changed.",
      );
    } finally {
      setBusyInspect(false);
    }
  }

  async function applyRestore() {
    if (!preview) return;
    if (mode === "replace" && !replaceConfirm) return;
    if (
      !window.confirm(
        mode === "replace"
          ? "Replace ALL progress on this device with the backup? Current local progress will be deleted. This cannot be undone."
          : "Merge the backup entries into this device? Existing entries with the same ID will keep the newer version.",
      )
    ) {
      return;
    }
    setBusyRestore(true);
    setRestoreError("");
    setRestoreNotice("");
    const result = await progress.restoreDecryptedBackup(preview.payload, mode);
    setBusyRestore(false);
    if (result.ok) {
      setRestoreNotice(
        `${mode === "replace" ? "Replaced" : "Merged"} successfully. This device now has ${result.count ?? 0} saved ${
          result.count === 1 ? "entry" : "entries"
        }. Backup data up to ${formatDate(Date.parse(preview.summary.createdAt))} is restored.`,
      );
      setPreview(null);
      setFileText("");
      setFileName("");
      setFileSize(0);
      setRestorePassword("");
      setReplaceConfirm(false);
      if (fileInput.current) fileInput.current.value = "";
    } else {
      setRestoreError(result.error || "The restore failed. Existing progress was not changed.");
    }
  }

  const lastBackup = progress.meta.lastBackupAt;

  return (
    <div className="tool-main">
      <StorageNotice />
      <div className="notice">
        <strong>Backups are created and restored entirely in this browser.</strong> Your backup password,
        encryption key, backup contents and decrypted progress are never sent to our servers. We cannot
        recover a forgotten password because we never receive it.
      </div>

      <div className="card backup-status">
        <p className="eyebrow">This browser</p>
        <h2 className="card-title">
          {lastBackup ? `Last encrypted backup: ${formatDateTime(lastBackup)}` : "No encrypted backup yet on this browser"}
        </h2>
        <p className="muted">
          {progress.records.length} saved {progress.records.length === 1 ? "entry" : "entries"} on this device.
          {progress.showBackupReminder
            ? " Progress has changed since the last successful backup."
            : lastBackup
              ? " No changes since the last successful backup in this browser."
              : ""}
        </p>
        <Link href="/app/progress" className="text-link-inline">
          View saved progress →
        </Link>
      </div>

      <section className="card form-card" aria-labelledby="download-backup-heading">
        <h2 className="card-title" id="download-backup-heading">
          1. Download encrypted backup
        </h2>
        <p className="muted">
          Choose a password for this backup file. Use something you will remember and store it separately
          from the file. Use at least {MIN_BACKUP_PASSWORD_LENGTH} characters; a longer passphrase is better.
        </p>
        <form onSubmit={handleDownload} className="stack">
          <div className="field-row">
            <label className="field">
              <span className="field-label">Backup password</span>
              <input
                type="password"
                autoComplete="new-password"
                minLength={MIN_BACKUP_PASSWORD_LENGTH}
                maxLength={1024}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <label className="field">
              <span className="field-label">Confirm backup password</span>
              <input
                type="password"
                autoComplete="new-password"
                minLength={MIN_BACKUP_PASSWORD_LENGTH}
                maxLength={1024}
                required
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
              />
            </label>
          </div>
          {password && confirm && password !== confirm && (
            <p className="notice notice-error" role="alert">
              The two passwords do not match.
            </p>
          )}
          <div className="button-row">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={
                busyDownload ||
                progress.status !== "ready" ||
                !progress.records.length ||
                password.length < MIN_BACKUP_PASSWORD_LENGTH ||
                password !== confirm
              }
            >
              {busyDownload ? "Encrypting…" : "Download encrypted backup"}
            </button>
            {progress.records.length === 0 && (
              <span className="muted small">Save at least one entry before making a backup.</span>
            )}
          </div>
        </form>
        {downloadStatus && (
          <div
            className={`notice ${downloadStatus.ok ? "" : "notice-error"}`}
            role={downloadStatus.ok ? "status" : "alert"}
          >
            <p>{downloadStatus.message}</p>
            {downloadStatus.fileName && (
              <p className="small">
                <strong>File:</strong> {downloadStatus.fileName}
              </p>
            )}
            {downloadStatus.summary && (
              <p className="small">
                <strong>Contents:</strong> {downloadStatus.summary.recordCount}{" "}
                {downloadStatus.summary.recordCount === 1 ? "entry" : "entries"} as of{" "}
                {formatDateTime(Date.parse(downloadStatus.summary.createdAt))}.
              </p>
            )}
          </div>
        )}
        <ul className="plain-list small muted">
          <li>We cannot recover a forgotten backup password. Without it, the file cannot be decrypted.</li>
          <li>A backup contains progress only up to the time it was created.</li>
          <li>Keep the file on your computer, a USB drive or personal cloud storage you control.</li>
          <li>A backup can restore progress on another device using the same browser-based restore below.</li>
        </ul>
      </section>

      <section className="card form-card" aria-labelledby="restore-backup-heading">
        <h2 className="card-title" id="restore-backup-heading">
          2. Restore from backup
        </h2>
        <p className="muted">
          The file is checked in this browser before anything is changed. A wrong password or a damaged file
          leaves your existing progress unchanged. Maximum file size: 10 MB.
        </p>
        <form onSubmit={inspect} className="stack">
          <label className="field">
            <span className="field-label">Backup file (.json)</span>
            <input
              ref={fileInput}
              type="file"
              accept=".json,application/json"
              onChange={(event) => void handleFile(event)}
            />
          </label>
          {fileName && (
            <p className="muted small">
              Selected: <strong>{fileName}</strong> ({Math.max(1, Math.round(fileSize / 1024))} KB)
            </p>
          )}
          <label className="field">
            <span className="field-label">Backup password</span>
            <input
              type="password"
              autoComplete="current-password"
              maxLength={1024}
              value={restorePassword}
              onChange={(event) => setRestorePassword(event.target.value)}
              disabled={!!preview}
            />
          </label>
          <div className="button-row">
            <button
              type="submit"
              className="btn btn-secondary"
              disabled={!fileText || !restorePassword || busyInspect || progress.status !== "ready"}
            >
              {busyInspect ? "Checking file…" : "Decrypt and preview"}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={() => {
                setPreview(null);
                setRestorePassword("");
                setRestoreError("");
                setFileName("");
                setFileSize(0);
                setFileText("");
                if (fileInput.current) fileInput.current.value = "";
              }}
            >
              Clear file
            </button>
          </div>
        </form>

        {restoreError && (
          <p className="notice notice-error" role="alert">
            {restoreError}
          </p>
        )}
        {restoreNotice && (
          <p className="notice" role="status">
            {restoreNotice}
          </p>
        )}

        {preview && (
          <div className="restore-preview">
            <h3 className="card-title">Backup preview</h3>
            <dl className="preview-list">
              <div>
                <dt>Backup date</dt>
                <dd>{formatDateTime(Date.parse(preview.summary.createdAt))}</dd>
              </div>
              <div>
                <dt>Total records</dt>
                <dd>{preview.summary.recordCount}</dd>
              </div>
              <div>
                <dt>Schema version</dt>
                <dd>{preview.payload.schemaVersion}</dd>
              </div>
            </dl>
            {preview.summary.recordCount > 0 && (
              <div className="chip-row static-chips">
                {Object.entries(preview.summary.countsByTool).map(([tool, count]) => (
                  <span className="tag" key={tool}>
                    {findTool(tool)?.title ?? tool}: {count}
                  </span>
                ))}
              </div>
            )}
            <fieldset className="field">
              <legend className="field-label">How should this backup be restored?</legend>
              <label className="choice-chip is-selected">
                <input
                  type="radio"
                  name="restore-mode"
                  checked={mode === "merge"}
                  onChange={() => setMode("merge")}
                />
                <span>
                  <span className="choice-title">Merge with existing progress</span>
                  <span className="choice-subtitle">
                    Adds backup entries and skips duplicates by ID. If the same entry exists, the newer version
                    is kept.
                  </span>
                </span>
              </label>
              <label className="choice-chip">
                <input
                  type="radio"
                  name="restore-mode"
                  checked={mode === "replace"}
                  onChange={() => setMode("replace")}
                />
                <span>
                  <span className="choice-title">Replace all progress on this device</span>
                  <span className="choice-subtitle">
                    Deletes current local entries first, then writes the backup entries. Fails without leaving
                    a partial restore.
                  </span>
                </span>
              </label>
            </fieldset>
            {mode === "replace" && (
              <label className="checkbox-row danger-check">
                <input
                  type="checkbox"
                  checked={replaceConfirm}
                  onChange={(event) => setReplaceConfirm(event.target.checked)}
                />
                <span>I understand replace deletes all current local progress on this device.</span>
              </label>
            )}
            <div className="button-row">
              <button
                type="button"
                className={`btn ${mode === "replace" ? "btn-danger" : "btn-primary"}`}
                disabled={busyRestore || (mode === "replace" && !replaceConfirm)}
                onClick={() => void applyRestore()}
              >
                {busyRestore
                  ? "Restoring…"
                  : mode === "replace"
                    ? "Replace local progress"
                    : "Merge into this device"}
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-small"
                onClick={() => {
                  setPreview(null);
                  setReplaceConfirm(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <h2 className="card-title">How the backup format works</h2>
        <ul className="plain-list small muted">
          <li>Versioned format: {`serenemind-encrypted-backup`} v{1}, progress schema v{1}.</li>
          <li>Key derivation: PBKDF2 with HMAC-SHA-256, 600,000 iterations and a fresh random 16-byte salt.</li>
          <li>Encryption: AES-256-GCM with a fresh random 12-byte IV for every backup and authenticated header data.</li>
          <li>Only browser Web Crypto is used. There are no custom cryptographic algorithms.</li>
        </ul>
      </section>
    </div>
  );
}

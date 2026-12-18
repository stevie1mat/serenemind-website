"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  clearAllData,
  deleteRecord as deleteRecordFromDb,
  getMeta,
  listRecords,
  putRecord,
  restoreRecords,
  setMeta as writeMeta,
  StorageError,
  type ProgressMeta,
} from "@/lib/local/db";
import {
  BackupError,
  createEncryptedBackup,
  decryptBackup,
} from "@/lib/local/backup";
import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  MIN_BACKUP_PASSWORD_LENGTH,
  SCHEMA_VERSION,
  type BackupPayload,
  type BackupSummary,
  type DecryptedBackup,
  type ProgressRecord,
  type RestoreMode,
  type ToolSlug,
} from "@/lib/local/types";

export type StorageStatus = "loading" | "ready" | "unavailable" | "error";
export type SaveState = "idle" | "saving" | "saved" | "error";

type SaveResult = { ok: boolean; id?: string; error?: string };

type BackupResult = {
  ok: boolean;
  fileName?: string;
  summary?: BackupSummary;
  error?: string;
};

type ProgressContextValue = {
  status: StorageStatus;
  storageError: string;
  records: ProgressRecord[];
  meta: ProgressMeta;
  saving: boolean;
  saveState: SaveState;
  saveMessage: string;
  showBackupReminder: boolean;
  recordsFor: (tool: ToolSlug) => ProgressRecord[];
  refresh: () => Promise<void>;
  saveRecord: (
    tool: ToolSlug,
    data: Record<string, unknown>,
    existingId?: string,
  ) => Promise<SaveResult>;
  deleteEntry: (id: string) => Promise<SaveResult>;
  deleteAll: () => Promise<SaveResult>;
  downloadEncryptedBackup: (password: string, confirmation: string) => Promise<BackupResult>;
  inspectBackupFile: (text: string, password: string) => Promise<DecryptedBackup>;
  restoreDecryptedBackup: (
    payload: BackupPayload,
    mode: RestoreMode,
  ) => Promise<{ ok: boolean; count?: number; error?: string }>;
  dismissBackupReminder: () => Promise<void>;
};

const EMPTY_META: ProgressMeta = {
  lastChangeAt: null,
  lastBackupAt: null,
  reminderDismissedForChangeAt: null,
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress must be used inside LocalProgressProvider");
  return context;
}

function errorMessage(error: unknown, fallback: string): string {
  if (error instanceof StorageError || error instanceof BackupError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

function safeFileName(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `serenemind-encrypted-backup-${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}-${pad(date.getHours())}${pad(date.getMinutes())}.json`;
}

function announceChange() {
  if (typeof window === "undefined") return;
  try {
    if (typeof BroadcastChannel !== "undefined") {
      const channel = new BroadcastChannel("serenemind-progress-sync");
      channel.postMessage({ type: "changed", at: Date.now() });
      channel.close();
    }
  } catch {
    // The storage event below is the fallback.
  }
  try {
    window.localStorage.setItem("serenemind-progress-ping", String(Date.now()));
  } catch {
    // A blocked localStorage is not needed for saving; IndexedDB is the source of truth.
  }
}

export function LocalProgressProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<StorageStatus>("loading");
  const [storageError, setStorageError] = useState("");
  const [records, setRecords] = useState<ProgressRecord[]>([]);
  const [meta, setMeta] = useState<ProgressMeta>(EMPTY_META);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [saveMessage, setSaveMessage] = useState("");
  const mounted = useRef(true);
  const reloading = useRef(false);

  const load = useCallback(async (silent = false) => {
    if (reloading.current) return;
    reloading.current = true;
    if (!silent) setStatus((current) => (current === "ready" ? "ready" : "loading"));
    try {
      const [nextRecords, nextMeta] = await Promise.all([listRecords(), getMeta()]);
      if (!mounted.current) return;
      setRecords(nextRecords);
      setMeta(nextMeta);
      setStorageError("");
      setStatus("ready");
    } catch (error) {
      if (!mounted.current) return;
      const message = errorMessage(error, "Local storage could not be opened.");
      setStorageError(message);
      if (error instanceof StorageError && (error.code === "unavailable" || error.code === "blocked")) {
        setStatus("unavailable");
      } else {
        setStatus("error");
      }
    } finally {
      reloading.current = false;
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    void load();
    return () => {
      mounted.current = false;
    };
  }, [load]);

  useEffect(() => {
    let channel: BroadcastChannel | null = null;
    try {
      if (typeof BroadcastChannel !== "undefined") {
        channel = new BroadcastChannel("serenemind-progress-sync");
        channel.onmessage = () => void load(true);
      }
    } catch {
      channel = null;
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === "serenemind-progress-ping") void load(true);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") void load(true);
    };
    window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      channel?.close();
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [load]);

  const refresh = useCallback(async () => {
    await load(true);
  }, [load]);

  const saveRecord = useCallback(
    async (
      tool: ToolSlug,
      data: Record<string, unknown>,
      existingId?: string,
    ): Promise<SaveResult> => {
      setSaveState("saving");
      setSaveMessage("Saving on this device…");
      if (status !== "ready") {
        const message =
          storageError ||
          "Local storage is not available in this browser, so nothing was saved.";
        setSaveState("error");
        setSaveMessage(message);
        return { ok: false, error: message };
      }
      try {
        const now = Date.now();
        const existing = existingId ? records.find((item) => item.id === existingId) : undefined;
        const id =
          existing?.id ??
          (existingId && /^[A-Za-z0-9_-]{1,128}$/.test(existingId)
            ? existingId
            : crypto.randomUUID());
        const record: ProgressRecord = {
          id,
          tool,
          createdAt: existing?.createdAt ?? now,
          updatedAt: now,
          data,
        };
        await putRecord(record);
        const [nextRecords, nextMeta] = await Promise.all([listRecords(), getMeta()]);
        if (mounted.current) {
          setRecords(nextRecords);
          setMeta(nextMeta);
          setSaveState("saved");
          setSaveMessage(
            `Saved on this device at ${new Date(now).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}.`,
          );
        }
        announceChange();
        return { ok: true, id };
      } catch (error) {
        const message = errorMessage(error, "Could not save to this device.");
        if (mounted.current) {
          setSaveState("error");
          setSaveMessage(message);
        }
        return { ok: false, error: message };
      }
    },
    [records, status, storageError],
  );

  const deleteEntry = useCallback(
    async (id: string): Promise<SaveResult> => {
      if (status !== "ready") {
        return { ok: false, error: storageError || "Local storage is not available." };
      }
      try {
        await deleteRecordFromDb(id);
        const [nextRecords, nextMeta] = await Promise.all([listRecords(), getMeta()]);
        if (mounted.current) {
          setRecords(nextRecords);
          setMeta(nextMeta);
          setSaveState("idle");
          setSaveMessage("");
        }
        announceChange();
        return { ok: true };
      } catch (error) {
        return { ok: false, error: errorMessage(error, "Could not delete this entry.") };
      }
    },
    [status, storageError],
  );

  const deleteAll = useCallback(async (): Promise<SaveResult> => {
    if (status !== "ready") {
      return { ok: false, error: storageError || "Local storage is not available." };
    }
    try {
      await clearAllData();
      if (mounted.current) {
        setRecords([]);
        setMeta(EMPTY_META);
        setSaveState("idle");
        setSaveMessage("");
      }
      announceChange();
      return { ok: true };
    } catch (error) {
      return { ok: false, error: errorMessage(error, "Could not delete local progress.") };
    }
  }, [status, storageError]);

  const downloadEncryptedBackup = useCallback(
    async (password: string, confirmation: string): Promise<BackupResult> => {
      if (status !== "ready") {
        return {
          ok: false,
          error: storageError || "Local storage is not available, so there is nothing to back up.",
        };
      }
      if (password !== confirmation) {
        return { ok: false, error: "The two passwords do not match." };
      }
      if (password.length < MIN_BACKUP_PASSWORD_LENGTH) {
        return {
          ok: false,
          error: `Use a backup password with at least ${MIN_BACKUP_PASSWORD_LENGTH} characters.`,
        };
      }
      try {
        const now = new Date();
        const { json, summary } = await createEncryptedBackup(records, password, now);
        const fileName = safeFileName(now);
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        link.rel = "noopener";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
        const backedUpAt = now.getTime();
        await writeMeta({ lastBackupAt: backedUpAt });
        const nextMeta = await getMeta();
        if (mounted.current) setMeta(nextMeta);
        return { ok: true, fileName, summary };
      } catch (error) {
        return {
          ok: false,
          error: errorMessage(error, "The encrypted backup could not be created."),
        };
      }
    },
    [records, status, storageError],
  );

  const inspectBackupFile = useCallback(
    async (text: string, password: string): Promise<DecryptedBackup> => {
      return decryptBackup(text, password);
    },
    [],
  );

  const restoreDecryptedBackup = useCallback(
    async (
      payload: BackupPayload,
      mode: RestoreMode,
    ): Promise<{ ok: boolean; count?: number; error?: string }> => {
      if (status !== "ready") {
        return {
          ok: false,
          error: storageError || "Local storage is not available, so nothing was restored.",
        };
      }
      try {
        const nextRecords = await restoreRecords(payload.records, mode);
        const nextMeta = await getMeta();
        if (mounted.current) {
          setRecords(nextRecords);
          setMeta(nextMeta);
          setSaveState("idle");
          setSaveMessage("");
        }
        announceChange();
        return { ok: true, count: nextRecords.length };
      } catch (error) {
        return {
          ok: false,
          error: errorMessage(error, "The restore failed. Existing progress was not changed."),
        };
      }
    },
    [status, storageError],
  );

  const dismissBackupReminder = useCallback(async () => {
    if (status !== "ready" || meta.lastChangeAt === null) return;
    try {
      await writeMeta({ reminderDismissedForChangeAt: meta.lastChangeAt });
      const nextMeta = await getMeta();
      if (mounted.current) setMeta(nextMeta);
    } catch {
      // Dismissing a reminder is non-critical; leave it visible if storage fails.
    }
  }, [meta.lastChangeAt, status]);

  const recordsFor = useCallback(
    (tool: ToolSlug) => records.filter((record) => record.tool === tool),
    [records],
  );

  const showBackupReminder = useMemo(() => {
    if (status !== "ready" || records.length === 0) return false;
    if (meta.lastChangeAt === null) return false;
    if (meta.lastBackupAt !== null && meta.lastChangeAt <= meta.lastBackupAt) return false;
    return meta.reminderDismissedForChangeAt !== meta.lastChangeAt;
  }, [meta, records.length, status]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      status,
      storageError,
      records,
      meta,
      saving: saveState === "saving",
      saveState,
      saveMessage,
      showBackupReminder,
      recordsFor,
      refresh,
      saveRecord,
      deleteEntry,
      deleteAll,
      downloadEncryptedBackup,
      inspectBackupFile,
      restoreDecryptedBackup,
      dismissBackupReminder,
    }),
    [
      status,
      storageError,
      records,
      meta,
      saveState,
      saveMessage,
      showBackupReminder,
      recordsFor,
      refresh,
      saveRecord,
      deleteEntry,
      deleteAll,
      downloadEncryptedBackup,
      inspectBackupFile,
      restoreDecryptedBackup,
      dismissBackupReminder,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export const BACKUP_INFO = {
  format: BACKUP_FORMAT,
  version: BACKUP_VERSION,
  schemaVersion: SCHEMA_VERSION,
};

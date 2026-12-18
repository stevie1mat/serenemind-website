import {
  MAX_LOCAL_RECORDS,
  type ProgressRecord,
  type RestoreMode,
  isToolSlug,
} from "./types";

/*
  Local-only progress storage.

  The database is versioned and migrated in `onupgradeneeded`:
    v1: `records` store (one row per saved tool entry, keyed by id)
    v2: add `by-tool` / `by-updated` indexes and the `meta` store

  No function in this module sends data over the network. If IndexedDB is
  missing or blocked, every operation throws a StorageError so the UI can show
  an honest error instead of pretending that data was saved.
*/

export const DB_NAME = "serenemind-progress";
export const DB_VERSION = 2;

export type StorageErrorCode = "unavailable" | "quota" | "blocked" | "invalid" | "unknown";

export class StorageError extends Error {
  code: StorageErrorCode;

  constructor(code: StorageErrorCode, message: string) {
    super(message);
    this.name = "StorageError";
    this.code = code;
  }
}

type MetaRow = { key: string; value: unknown };

export type ProgressMeta = {
  lastChangeAt: number | null;
  lastBackupAt: number | null;
  reminderDismissedForChangeAt: number | null;
};

const DEFAULT_META: ProgressMeta = {
  lastChangeAt: null,
  lastBackupAt: null,
  reminderDismissedForChangeAt: null,
};

let cachedDatabase: IDBDatabase | null = null;
let cachedFactory: IDBFactory | null = null;

export function resetDatabaseConnectionForTests() {
  if (cachedDatabase) {
    try {
      cachedDatabase.close();
    } catch {
      // ignore close errors in tests
    }
  }
  cachedDatabase = null;
  cachedFactory = null;
}

function storageFactory(): IDBFactory {
  const factory =
    typeof globalThis.indexedDB !== "undefined" ? globalThis.indexedDB : undefined;
  if (!factory) {
    throw new StorageError(
      "unavailable",
      "This browser does not provide local storage (IndexedDB). Progress cannot be saved or loaded here.",
    );
  }
  return factory;
}

function mapError(error: unknown): StorageError {
  if (error instanceof StorageError) return error;
  const name = error && typeof error === "object" ? (error as { name?: string }).name : "";
  if (name === "QuotaExceededError") {
    return new StorageError(
      "quota",
      "The browser storage is full. Nothing was saved. Free some space or download a backup, then try again.",
    );
  }
  if (
    name === "SecurityError" ||
    name === "InvalidStateError" ||
    name === "NotSupportedError" ||
    name === "UnknownError"
  ) {
    return new StorageError(
      "unavailable",
      "Local storage is blocked in this browser or private window. Progress cannot be saved or loaded here.",
    );
  }
  if (name === "AbortError") {
    return new StorageError(
      "blocked",
      "The save was interrupted, so it was not applied. Please try again.",
    );
  }
  const message =
    error instanceof Error && error.message
      ? error.message
      : "Local storage could not complete the request.";
  return new StorageError("unknown", message);
}

function requestResult<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(mapError(request.error));
  });
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(mapError(transaction.error));
    transaction.onabort = () => reject(mapError(transaction.error));
  });
}

export async function openDatabase(): Promise<IDBDatabase> {
  const factory = storageFactory();
  if (cachedDatabase && cachedFactory === factory) return cachedDatabase;

  const request = factory.open(DB_NAME, DB_VERSION);

  request.onupgradeneeded = () => {
    const db = request.result;
    const transaction = request.transaction;

    // Migration v1: the core records store.
    if (!db.objectStoreNames.contains("records")) {
      db.createObjectStore("records", { keyPath: "id" });
    }

    // Migration v2: indexes for filtering and a meta store for backup state.
    if (!db.objectStoreNames.contains("meta")) {
      db.createObjectStore("meta", { keyPath: "key" });
    }
    if (transaction) {
      const records = transaction.objectStore("records");
      if (!records.indexNames.contains("by-tool")) {
        records.createIndex("by-tool", "tool", { unique: false });
      }
      if (!records.indexNames.contains("by-updated")) {
        records.createIndex("by-updated", "updatedAt", { unique: false });
      }
    }
  };

  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    request.onblocked = () => {
      // Another tab holds an older open connection. Do not hang forever.
      reject(
        new StorageError(
          "blocked",
          "Another SereneMind tab is using an older storage version. Close other tabs and reload this page.",
        ),
      );
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(mapError(request.error));
  });

  db.onversionchange = () => {
    db.close();
    if (cachedDatabase === db) cachedDatabase = null;
  };

  cachedDatabase = db;
  cachedFactory = factory;
  return db;
}

function parseRecord(raw: unknown): ProgressRecord | null {
  if (!raw || typeof raw !== "object") return null;
  const value = raw as Record<string, unknown>;
  if (typeof value.id !== "string" || !isToolSlug(value.tool)) return null;
  if (typeof value.createdAt !== "number" || typeof value.updatedAt !== "number") return null;
  if (!value.data || typeof value.data !== "object" || Array.isArray(value.data)) return null;
  return {
    id: value.id,
    tool: value.tool,
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
    data: value.data as Record<string, unknown>,
  };
}

export async function listRecords(): Promise<ProgressRecord[]> {
  const db = await openDatabase();
  try {
    const transaction = db.transaction("records", "readonly");
    const request = transaction.objectStore("records").getAll();
    const rows = await requestResult(request);
    await transactionDone(transaction);
    return (rows as unknown[])
      .map(parseRecord)
      .filter((record): record is ProgressRecord => record !== null)
      .sort((a, b) => b.updatedAt - a.updatedAt);
  } catch (error) {
    throw mapError(error);
  }
}

export async function readMeta(): Promise<ProgressMeta> {
  const db = await openDatabase();
  try {
    const transaction = db.transaction("meta", "readonly");
    const rows = (await requestResult(transaction.objectStore("meta").getAll())) as MetaRow[];
    await transactionDone(transaction);
    const map = new Map(rows.map((row) => [row.key, row.value]));
    return {
      lastChangeAt: typeof map.get("lastChangeAt") === "number" ? (map.get("lastChangeAt") as number) : null,
      lastBackupAt: typeof map.get("lastBackupAt") === "number" ? (map.get("lastBackupAt") as number) : null,
      reminderDismissedForChangeAt:
        typeof map.get("reminderDismissedForChangeAt") === "number"
          ? (map.get("reminderDismissedForChangeAt") as number)
          : null,
    };
  } catch (error) {
    throw mapError(error);
  }
}

function validateForLocalWrite(record: ProgressRecord) {
  if (
    typeof record.id !== "string" ||
    !/^[A-Za-z0-9_-]{1,128}$/.test(record.id) ||
    !isToolSlug(record.tool) ||
    typeof record.createdAt !== "number" ||
    typeof record.updatedAt !== "number" ||
    !Number.isFinite(record.createdAt) ||
    !Number.isFinite(record.updatedAt) ||
    !record.data ||
    typeof record.data !== "object" ||
    Array.isArray(record.data)
  ) {
    throw new StorageError("invalid", "This entry is not valid, so it was not saved.");
  }
}

export async function putRecord(record: ProgressRecord): Promise<void> {
  validateForLocalWrite(record);
  try {
    const db = await openDatabase();
    const existing = await listRecords();
    const isNew = !existing.some((item) => item.id === record.id);
    if (isNew && existing.length >= MAX_LOCAL_RECORDS) {
      throw new StorageError(
        "quota",
        "This device has reached the local limit for saved entries. Delete some entries or restore a backup elsewhere.",
      );
    }
    const transaction = db.transaction(["records", "meta"], "readwrite");
    transaction.objectStore("records").put(record);
    transaction.objectStore("meta").put({
      key: "lastChangeAt",
      value: Math.max(Date.now(), record.updatedAt),
    } satisfies MetaRow);
    await transactionDone(transaction);
  } catch (error) {
    throw mapError(error);
  }
}

export async function deleteRecord(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(["records", "meta"], "readwrite");
    transaction.objectStore("records").delete(id);
    transaction.objectStore("meta").put({ key: "lastChangeAt", value: Date.now() } satisfies MetaRow);
    await transactionDone(transaction);
  } catch (error) {
    throw mapError(error);
  }
}

export async function setMeta(patch: Partial<ProgressMeta>): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction("meta", "readwrite");
    const store = transaction.objectStore("meta");
    for (const [key, value] of Object.entries(patch)) {
      store.put({ key, value } satisfies MetaRow);
    }
    await transactionDone(transaction);
  } catch (error) {
    throw mapError(error);
  }
}

export async function getMeta(): Promise<ProgressMeta> {
  try {
    const meta = await readMeta();
    return { ...DEFAULT_META, ...meta };
  } catch (error) {
    throw mapError(error);
  }
}

export function mergeRecordSets(existing: ProgressRecord[], incoming: ProgressRecord[]): ProgressRecord[] {
  const byId = new Map<string, ProgressRecord>();
  for (const record of existing) byId.set(record.id, record);
  for (const record of incoming) {
    const current = byId.get(record.id);
    if (!current || record.updatedAt > current.updatedAt) {
      byId.set(record.id, record);
    }
  }
  return [...byId.values()].sort((a, b) => b.updatedAt - a.updatedAt);
}

/*
  Restore is one IndexedDB readwrite transaction over both stores. If any
  write fails, the transaction aborts and existing progress is unchanged.
*/
export async function restoreRecords(
  incoming: ProgressRecord[],
  mode: RestoreMode,
): Promise<ProgressRecord[]> {
  // Validate everything before opening a write transaction so a bad record can
  // never clear or partially change existing progress.
  for (const record of incoming) validateForLocalWrite(record);
  if (incoming.length > MAX_LOCAL_RECORDS) {
    throw new StorageError(
      "quota",
      "Restoring this backup would exceed the local entry limit. Nothing was changed.",
    );
  }
  try {
    const db = await openDatabase();
    const transaction = db.transaction(["records", "meta"], "readwrite");
    const store = transaction.objectStore("records");
    try {
      let finalRecords: ProgressRecord[];
      if (mode === "replace") {
        store.clear();
        finalRecords = [...incoming];
      } else {
        const existing = (await requestResult(store.getAll())) as ProgressRecord[];
        finalRecords = mergeRecordSets(
          existing
            .map(parseRecord)
            .filter((item): item is ProgressRecord => item !== null),
          incoming,
        );
      }

      if (finalRecords.length > MAX_LOCAL_RECORDS) {
        transaction.abort();
        throw new StorageError(
          "quota",
          "Restoring this backup would exceed the local entry limit. Nothing was changed.",
        );
      }

      for (const record of finalRecords) {
        validateForLocalWrite(record);
        store.put(record);
      }
      transaction.objectStore("meta").put({ key: "lastChangeAt", value: Date.now() } satisfies MetaRow);
      await transactionDone(transaction);
      return finalRecords.sort((a, b) => b.updatedAt - a.updatedAt);
    } catch (error) {
      try {
        transaction.abort();
      } catch {
        // Transaction may already be aborted or finished.
      }
      throw error;
    }
  } catch (error) {
    throw mapError(error);
  }
}

export async function clearAllData(): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(["records", "meta"], "readwrite");
    transaction.objectStore("records").clear();
    transaction.objectStore("meta").clear();
    await transactionDone(transaction);
  } catch (error) {
    throw mapError(error);
  }
}

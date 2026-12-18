import "fake-indexeddb/auto";
import test from "node:test";
import assert from "node:assert/strict";
import {
  DB_NAME,
  DB_VERSION,
  StorageError,
  clearAllData,
  deleteRecord,
  getMeta,
  listRecords,
  openDatabase,
  putRecord,
  resetDatabaseConnectionForTests,
  restoreRecords,
  setMeta,
} from "../lib/local/db";
import type { ProgressRecord } from "../lib/local/types";

function record(overrides: Partial<ProgressRecord> = {}): ProgressRecord {
  return {
    id: "rec-1",
    tool: "check-in",
    createdAt: 1_700_000_000_000,
    updatedAt: 1_700_000_100_000,
    data: { mood: "okay", anxiety: 4 },
    ...overrides,
  };
}

async function deleteDatabase(): Promise<void> {
  resetDatabaseConnectionForTests();
  await new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(DB_NAME);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
    request.onblocked = () => resolve();
  });
}

async function freshDatabase(): Promise<void> {
  await deleteDatabase();
}

test("saves and reopens progress without an account", async () => {
  await freshDatabase();
  await putRecord(record());
  await putRecord(record({ id: "rec-2", tool: "journal", updatedAt: 1_700_000_200_000, data: { thought: "balanced" } }));

  // Simulate closing and reopening the page: drop the cached connection.
  resetDatabaseConnectionForTests();
  const records = await listRecords();
  assert.equal(records.length, 2);
  assert.equal(records[0].id, "rec-2");
  assert.equal(records[1].data.mood, "okay");

  const meta = await getMeta();
  assert.ok(meta.lastChangeAt !== null);
  assert.equal(meta.lastBackupAt, null);
});

test("updates an existing record without creating a duplicate", async () => {
  await freshDatabase();
  await putRecord(record());
  await putRecord(record({ updatedAt: 1_700_000_500_000, data: { mood: "calmer", anxiety: 2 } }));
  const records = await listRecords();
  assert.equal(records.length, 1);
  assert.equal(records[0].data.mood, "calmer");
});

test("deletes individual entries and clears all local progress", async () => {
  await freshDatabase();
  await putRecord(record());
  await putRecord(record({ id: "rec-2", tool: "goals" }));
  await deleteRecord("rec-1");
  assert.deepEqual((await listRecords()).map((item) => item.id), ["rec-2"]);

  await setMeta({ lastBackupAt: 123, reminderDismissedForChangeAt: 456 });
  await clearAllData();
  assert.equal((await listRecords()).length, 0);
  const meta = await getMeta();
  assert.equal(meta.lastBackupAt, null);
  assert.equal(meta.reminderDismissedForChangeAt, null);
  assert.equal(meta.lastChangeAt, null);
});

test("restore merge keeps newer records and prevents duplicates", async () => {
  await freshDatabase();
  await putRecord(record({ id: "a", updatedAt: 100, data: { note: "old" } }));
  await putRecord(record({ id: "b", updatedAt: 300, data: { note: "existing newer" } }));

  const restored = await restoreRecords(
    [
      record({ id: "a", updatedAt: 200, data: { note: "incoming newer" } }),
      record({ id: "b", updatedAt: 150, data: { note: "incoming older" } }),
      record({ id: "c", updatedAt: 250, data: { note: "new" } }),
    ],
    "merge",
  );
  assert.equal(restored.length, 3);
  const records = await listRecords();
  assert.equal(records.length, 3);
  assert.equal(new Set(records.map((item) => item.id)).size, 3);
  assert.equal(records.find((item) => item.id === "a")?.data.note, "incoming newer");
  assert.equal(records.find((item) => item.id === "b")?.data.note, "existing newer");
  assert.equal(records.find((item) => item.id === "c")?.data.note, "new");
});

test("restore replace removes existing progress and writes only backup records", async () => {
  await freshDatabase();
  await putRecord(record({ id: "old", tool: "journal" }));
  const restored = await restoreRecords([record({ id: "new", tool: "goals" })], "replace");
  assert.deepEqual(restored.map((item) => item.id), ["new"]);
  const records = await listRecords();
  assert.deepEqual(records.map((item) => item.id), ["new"]);
  assert.ok((await getMeta()).lastChangeAt !== null);
});

test("invalid restore leaves existing progress unchanged in both modes", async () => {
  await freshDatabase();
  await putRecord(record({ id: "keep", data: { note: "must survive" } }));
  const invalid = record({ id: "bad", tool: "not-a-tool" as ProgressRecord["tool"] });

  for (const mode of ["replace", "merge"] as const) {
    await assert.rejects(
      () => restoreRecords([invalid], mode),
      (error: unknown) => error instanceof StorageError && error.code === "invalid",
    );
    const records = await listRecords();
    assert.equal(records.length, 1);
    assert.equal(records[0].id, "keep");
    assert.equal(records[0].data.note, "must survive");
  }
});

test("migrates a version 1 database to version 2 and keeps existing records", async () => {
  await freshDatabase();
  const legacy = record({ id: "legacy", tool: "coping-cards", data: { text: "Breathe slowly" } });
  await new Promise<void>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("records", { keyPath: "id" });
    };
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("records", "readwrite");
      tx.objectStore("records").put(legacy);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => reject(tx.error);
    };
    request.onerror = () => reject(request.error);
  });

  const records = await listRecords();
  assert.equal(records.length, 1);
  assert.equal(records[0].id, "legacy");

  const db = await openDatabase();
  assert.equal(db.version, DB_VERSION);
  assert.ok(db.objectStoreNames.contains("records"));
  assert.ok(db.objectStoreNames.contains("meta"));
  const tx = db.transaction("records", "readonly");
  const store = tx.objectStore("records");
  assert.ok(store.indexNames.contains("by-tool"));
  assert.ok(store.indexNames.contains("by-updated"));
  await new Promise<void>((resolve) => {
    tx.oncomplete = () => resolve();
  });
});

test("reports unavailable storage instead of pretending to save", async () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "indexedDB");
  resetDatabaseConnectionForTests();
  Object.defineProperty(globalThis, "indexedDB", { value: undefined, configurable: true, writable: true });
  try {
    await assert.rejects(
      () => listRecords(),
      (error: unknown) => error instanceof StorageError && error.code === "unavailable",
    );
    await assert.rejects(
      () => putRecord(record()),
      (error: unknown) => error instanceof StorageError && error.code === "unavailable",
    );
  } finally {
    if (original) Object.defineProperty(globalThis, "indexedDB", original);
    resetDatabaseConnectionForTests();
  }
});

test("reports quota failures honestly", async () => {
  await freshDatabase();
  const proto = Object.getPrototypeOf((await openDatabase()).transaction("records").objectStore("records")) as {
    put: (...args: unknown[]) => unknown;
  };
  const originalPut = proto.put;
  proto.put = function put() {
    throw new DOMException("Storage is full", "QuotaExceededError");
  };
  try {
    await assert.rejects(
      () => putRecord(record()),
      (error: unknown) => error instanceof StorageError && error.code === "quota",
    );
  } finally {
    proto.put = originalPut;
  }
  assert.equal((await listRecords()).length, 0);
});

test("rejects invalid local records", async () => {
  await freshDatabase();
  await assert.rejects(
    () => putRecord(record({ id: "bad id with spaces" })),
    (error: unknown) => error instanceof StorageError && error.code === "invalid",
  );
  await assert.rejects(
    () => putRecord(record({ data: [] as unknown as Record<string, unknown> })),
    (error: unknown) => error instanceof StorageError && error.code === "invalid",
  );
});

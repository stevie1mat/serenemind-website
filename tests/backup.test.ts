import test from "node:test";
import assert from "node:assert/strict";
import {
  BackupError,
  base64ToBytes,
  bytesToBase64,
  createEncryptedBackup,
  decryptBackup,
  validateRecords,
} from "../lib/local/backup";
import { mergeRecordSets } from "../lib/local/db";
import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  PBKDF2_ITERATIONS,
  type ProgressRecord,
} from "../lib/local/types";

const PASSWORD = "correct horse battery";
const CREATED = new Date("2026-12-17T10:00:00.000Z");

function record(overrides: Partial<ProgressRecord> = {}): ProgressRecord {
  return {
    id: "rec-1",
    tool: "check-in",
    createdAt: 1_700_000_000_000,
    updatedAt: 1_700_000_100_000,
    data: { mood: "okay", note: "private journal text that must not appear in the file" },
    ...overrides,
  };
}

function expectBackupError(code: string) {
  return (error: unknown) => {
    assert.ok(error instanceof BackupError, `expected BackupError, got ${String(error)}`);
    assert.equal(error.code, code);
    return true;
  };
}

test("encrypts a backup with Web Crypto parameters and decrypts it back", async () => {
  const records = [
    record(),
    record({ id: "rec-2", tool: "journal", data: { thought: "I can try one small step." } }),
  ];
  const { envelope, json, summary } = await createEncryptedBackup(records, PASSWORD, CREATED);

  assert.equal(envelope.format, BACKUP_FORMAT);
  assert.equal(envelope.version, BACKUP_VERSION);
  assert.equal(envelope.createdAt, CREATED.toISOString());
  assert.equal(envelope.kdf.name, "PBKDF2");
  assert.equal(envelope.kdf.hash, "SHA-256");
  assert.equal(envelope.kdf.iterations, PBKDF2_ITERATIONS);
  assert.equal(envelope.kdf.iterations, 600_000);
  assert.equal(base64ToBytes(envelope.kdf.salt).byteLength, 16);
  assert.equal(envelope.cipher.name, "AES-GCM");
  assert.equal(envelope.cipher.tagLength, 128);
  assert.equal(base64ToBytes(envelope.cipher.iv).byteLength, 12);
  assert.ok(envelope.ciphertext.length > 0);

  // Plaintext and personal notes must not appear anywhere in the file.
  assert.ok(!json.includes("private journal text"));
  assert.ok(!json.includes("I can try one small step."));
  assert.ok(!json.includes(PASSWORD));

  assert.equal(summary.recordCount, 2);
  assert.equal(summary.countsByTool["check-in"], 1);
  assert.equal(summary.countsByTool.journal, 1);

  const decrypted = await decryptBackup(json, PASSWORD);
  assert.deepEqual(decrypted.payload.records, records);
  assert.equal(decrypted.payload.schemaVersion, 1);
  assert.equal(decrypted.payload.createdAt, CREATED.toISOString());
  assert.equal(decrypted.summary.recordCount, 2);
});

test("uses a fresh random salt and IV for every backup", async () => {
  const records = [record()];
  const first = await createEncryptedBackup(records, PASSWORD, CREATED);
  const second = await createEncryptedBackup(records, PASSWORD, CREATED);

  assert.notEqual(first.envelope.kdf.salt, second.envelope.kdf.salt);
  assert.notEqual(first.envelope.cipher.iv, second.envelope.cipher.iv);
  assert.notEqual(first.envelope.ciphertext, second.envelope.ciphertext);
  assert.equal(base64ToBytes(first.envelope.kdf.salt).byteLength, 16);
  assert.equal(base64ToBytes(second.envelope.kdf.salt).byteLength, 16);
});

test("wrong password leaves the backup unreadable", async () => {
  const { json } = await createEncryptedBackup([record()], PASSWORD, CREATED);
  await assert.rejects(() => decryptBackup(json, "wrong password"), expectBackupError("decrypt-failed"));
});

test("tampered ciphertext or header is rejected", async () => {
  const { envelope } = await createEncryptedBackup([record()], PASSWORD, CREATED);

  const cipherBytes = base64ToBytes(envelope.ciphertext);
  cipherBytes[0] ^= 0x01;
  const tamperedCipher = { ...envelope, ciphertext: bytesToBase64(cipherBytes) };
  await assert.rejects(
    () => decryptBackup(JSON.stringify(tamperedCipher), PASSWORD),
    expectBackupError("decrypt-failed"),
  );

  const tamperedHeader = { ...envelope, createdAt: "2026-12-18T10:00:00.000Z" };
  await assert.rejects(
    () => decryptBackup(JSON.stringify(tamperedHeader), PASSWORD),
    expectBackupError("decrypt-failed"),
  );

  const tamperedIterations = { ...envelope, kdf: { ...envelope.kdf, iterations: 100_000 } };
  await assert.rejects(
    () => decryptBackup(JSON.stringify(tamperedIterations), PASSWORD),
    expectBackupError("decrypt-failed"),
  );
});

test("damaged files, wrong formats and unsupported versions are rejected before decryption", async () => {
  const { envelope } = await createEncryptedBackup([record()], PASSWORD, CREATED);

  await assert.rejects(() => decryptBackup("{not json", PASSWORD), expectBackupError("invalid-format"));
  await assert.rejects(() => decryptBackup("[]", PASSWORD), expectBackupError("invalid-format"));
  await assert.rejects(
    () => decryptBackup(JSON.stringify({ ...envelope, format: "other-app" }), PASSWORD),
    expectBackupError("invalid-format"),
  );
  await assert.rejects(
    () => decryptBackup(JSON.stringify({ ...envelope, version: 2 }), PASSWORD),
    expectBackupError("unsupported-version"),
  );
  await assert.rejects(
    () => decryptBackup(JSON.stringify({ ...envelope, cipher: { ...envelope.cipher, tagLength: 64 } }), PASSWORD),
    expectBackupError("invalid-format"),
  );
  await assert.rejects(
    () => decryptBackup(JSON.stringify({ ...envelope, ciphertext: "not base64!" }), PASSWORD),
    expectBackupError("invalid-format"),
  );
  await assert.rejects(
    () => decryptBackup(JSON.stringify({ ...envelope, cipher: { ...envelope.cipher, iv: "AAAA" } }), PASSWORD),
    expectBackupError("invalid-format"),
  );
});

test("rejects weak passwords and invalid record sets before encrypting", async () => {
  await assert.rejects(
    () => createEncryptedBackup([record()], "short", CREATED),
    expectBackupError("weak-password"),
  );
  await assert.rejects(
    () => createEncryptedBackup([record({ tool: "not-a-tool" as ProgressRecord["tool"] })], PASSWORD, CREATED),
    expectBackupError("invalid-records"),
  );
  await assert.rejects(
    () => createEncryptedBackup([record(), record()], PASSWORD, CREATED),
    expectBackupError("invalid-records"),
  );
  assert.throws(
    () => validateRecords([record({ data: { bad: Number.NaN } })]),
    expectBackupError("invalid-records"),
  );
  assert.throws(
    () => validateRecords([record({ data: { huge: "x".repeat(70_000) } })]),
    expectBackupError("invalid-records"),
  );
});

test("rejects a validly encrypted backup with an unsupported schema version", async () => {
  const encoder = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const iterations = 100_000;
  const material = await crypto.subtle.importKey("raw", encoder.encode(PASSWORD), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const createdAt = CREATED.toISOString();
  const header = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    createdAt,
    kdf: { name: "PBKDF2", hash: "SHA-256", iterations, salt: bytesToBase64(salt) },
    cipher: { name: "AES-GCM", iv: bytesToBase64(iv), tagLength: 128 },
  };
  const aad = encoder.encode(
    [
      header.format,
      header.version,
      header.createdAt,
      header.kdf.name,
      header.kdf.hash,
      header.kdf.iterations,
      header.kdf.salt,
      header.cipher.name,
      header.cipher.iv,
      header.cipher.tagLength,
    ].join("|"),
  );
  const payload = {
    app: "SereneMind CBT",
    schemaVersion: 2,
    createdAt,
    records: [record()],
  };
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv, additionalData: aad, tagLength: 128 },
    key,
    encoder.encode(JSON.stringify(payload)),
  );
  const envelope = { ...header, ciphertext: bytesToBase64(new Uint8Array(encrypted)) };
  await assert.rejects(
    () => decryptBackup(JSON.stringify(envelope), PASSWORD),
    expectBackupError("unsupported-schema"),
  );
});

test("merge keeps newer records by ID and prevents duplicates", () => {
  const existing = [
    record({ id: "a", updatedAt: 100, data: { note: "old" } }),
    record({ id: "b", updatedAt: 300, data: { note: "existing newer" } }),
  ];
  const incoming = [
    record({ id: "a", updatedAt: 200, data: { note: "incoming newer" } }),
    record({ id: "b", updatedAt: 150, data: { note: "incoming older" } }),
    record({ id: "c", updatedAt: 250, data: { note: "new" } }),
  ];
  const merged = mergeRecordSets(existing, incoming);
  assert.equal(merged.length, 3);
  assert.equal(new Set(merged.map((item) => item.id)).size, 3);
  assert.equal(merged.find((item) => item.id === "a")?.data.note, "incoming newer");
  assert.equal(merged.find((item) => item.id === "b")?.data.note, "existing newer");
  assert.equal(merged.find((item) => item.id === "c")?.data.note, "new");
  assert.deepEqual(merged.map((item) => item.updatedAt), [300, 250, 200]);
});

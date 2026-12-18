import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  MAX_BACKUP_FILE_BYTES,
  MAX_BACKUP_RECORDS,
  MAX_RECORD_DATA_BYTES,
  MIN_BACKUP_PASSWORD_LENGTH,
  PBKDF2_ITERATIONS,
  SCHEMA_VERSION,
  TOOL_SLUGS,
  isToolSlug,
  type BackupEnvelope,
  type BackupPayload,
  type BackupSummary,
  type DecryptedBackup,
  type ProgressRecord,
} from "./types";

/*
  Encrypted backup format v1.

  - Password-based key: PBKDF2-HMAC-SHA-256, 600,000 iterations, random 16-byte salt.
  - Authenticated encryption: AES-256-GCM, fresh random 12-byte IV for every backup.
  - The GCM additional authenticated data binds the header fields to the ciphertext.
  - Only Web Crypto primitives are used. There are no custom ciphers.

  The password, derived key, plaintext payload and decrypted progress never
  leave the browser.
*/

export type BackupErrorCode =
  | "weak-password"
  | "too-large"
  | "invalid-format"
  | "unsupported-version"
  | "unsupported-schema"
  | "invalid-records"
  | "decrypt-failed";

export class BackupError extends Error {
  code: BackupErrorCode;

  constructor(code: BackupErrorCode, message: string) {
    super(message);
    this.name = "BackupError";
    this.code = code;
  }
}

const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });
const BASE64_RE = /^[A-Za-z0-9+/]+={0,2}$/;
const ID_RE = /^[A-Za-z0-9_-]{1,128}$/;

function asBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  return copy;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function base64ToBytes(value: string): Uint8Array {
  if (typeof value !== "string" || value.length === 0 || value.length % 4 !== 0 || !BASE64_RE.test(value)) {
    throw new BackupError("invalid-format", "The backup file contains invalid encoded data.");
  }
  let binary: string;
  try {
    binary = atob(value);
  } catch {
    throw new BackupError("invalid-format", "The backup file contains invalid encoded data.");
  }
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function randomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}

async function deriveKey(password: string, salt: Uint8Array, iterations: number): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey(
    "raw",
    asBuffer(encoder.encode(password)),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: asBuffer(salt),
      iterations,
      hash: "SHA-256",
    },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

function headerAad(envelope: Pick<BackupEnvelope, "format" | "version" | "createdAt" | "kdf" | "cipher">): Uint8Array {
  return encoder.encode(
    [
      envelope.format,
      envelope.version,
      envelope.createdAt,
      envelope.kdf.name,
      envelope.kdf.hash,
      envelope.kdf.iterations,
      envelope.kdf.salt,
      envelope.cipher.name,
      envelope.cipher.iv,
      envelope.cipher.tagLength,
    ].join("|"),
  );
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isSafeJsonValue(value: unknown, depth = 0): boolean {
  if (depth > 6) return false;
  if (value === null || typeof value === "boolean") return true;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value === "string") return value.length <= 20_000;
  if (Array.isArray(value)) return value.length <= 500 && value.every((item) => isSafeJsonValue(item, depth + 1));
  if (isPlainObject(value)) {
    const entries = Object.entries(value);
    if (entries.length > 200) return false;
    return entries.every(
      ([key, item]) =>
        key.length <= 120 &&
        key !== "__proto__" &&
        key !== "constructor" &&
        key !== "prototype" &&
        isSafeJsonValue(item, depth + 1),
    );
  }
  return false;
}

function validateRecordShape(raw: unknown): ProgressRecord | null {
  if (!isPlainObject(raw)) return null;
  const { id, tool, createdAt, updatedAt, data } = raw;
  if (typeof id !== "string" || !ID_RE.test(id)) return null;
  if (!isToolSlug(tool)) return null;
  if (
    typeof createdAt !== "number" ||
    typeof updatedAt !== "number" ||
    !Number.isFinite(createdAt) ||
    !Number.isFinite(updatedAt) ||
    createdAt < 0 ||
    updatedAt < 0 ||
    createdAt > 4_102_444_800_000 ||
    updatedAt > 4_102_444_800_000
  ) {
    return null;
  }
  if (!isPlainObject(data) || !isSafeJsonValue(data)) return null;
  let serialized: string;
  try {
    serialized = JSON.stringify(data);
  } catch {
    return null;
  }
  if (encoder.encode(serialized).byteLength > MAX_RECORD_DATA_BYTES) return null;
  return { id, tool, createdAt, updatedAt, data };
}

export function validateRecords(raw: unknown): ProgressRecord[] {
  if (!Array.isArray(raw) || raw.length > MAX_BACKUP_RECORDS) {
    throw new BackupError("invalid-records", "The backup contains an invalid list of records.");
  }
  const seen = new Set<string>();
  const records: ProgressRecord[] = [];
  for (const item of raw) {
    const record = validateRecordShape(item);
    if (!record || seen.has(record.id)) {
      throw new BackupError(
        "invalid-records",
        "The backup contains a damaged or invalid record, so nothing was restored.",
      );
    }
    seen.add(record.id);
    records.push(record);
  }
  return records;
}

function validateEnvelope(raw: unknown): BackupEnvelope {
  if (!isPlainObject(raw)) {
    throw new BackupError("invalid-format", "This file is not a SereneMind backup.");
  }
  if (raw.format !== BACKUP_FORMAT) {
    throw new BackupError("invalid-format", "This file is not a SereneMind encrypted backup.");
  }
  if (raw.version !== BACKUP_VERSION) {
    throw new BackupError(
      "unsupported-version",
      "This backup was made by a different version of SereneMind and cannot be restored here.",
    );
  }
  if (typeof raw.createdAt !== "string" || Number.isNaN(Date.parse(raw.createdAt))) {
    throw new BackupError("invalid-format", "The backup date is missing or invalid.");
  }
  const kdf = raw.kdf;
  const cipher = raw.cipher;
  if (!isPlainObject(kdf) || !isPlainObject(cipher)) {
    throw new BackupError("invalid-format", "The backup encryption details are missing.");
  }
  if (kdf.name !== "PBKDF2" || kdf.hash !== "SHA-256") {
    throw new BackupError("invalid-format", "The backup uses an unsupported key function.");
  }
  if (
    typeof kdf.iterations !== "number" ||
    !Number.isInteger(kdf.iterations) ||
    kdf.iterations < 100_000 ||
    kdf.iterations > 5_000_000
  ) {
    throw new BackupError("invalid-format", "The backup key work factor is not supported.");
  }
  if (typeof kdf.salt !== "string" || typeof cipher.iv !== "string" || typeof raw.ciphertext !== "string") {
    throw new BackupError("invalid-format", "The backup encryption data is incomplete.");
  }
  if (cipher.name !== "AES-GCM") {
    throw new BackupError("invalid-format", "The backup uses an unsupported cipher.");
  }
  if (cipher.tagLength !== 128) {
    throw new BackupError("invalid-format", "The backup authentication settings are not supported.");
  }
  let salt: Uint8Array;
  let iv: Uint8Array;
  let ciphertext: Uint8Array;
  try {
    salt = base64ToBytes(kdf.salt);
    iv = base64ToBytes(cipher.iv);
    ciphertext = base64ToBytes(raw.ciphertext);
  } catch {
    throw new BackupError("invalid-format", "The backup file is damaged or incomplete.");
  }
  if (salt.byteLength !== 16) {
    throw new BackupError("invalid-format", "The backup salt is not valid.");
  }
  if (iv.byteLength !== 12) {
    throw new BackupError("invalid-format", "The backup IV is not valid.");
  }
  if (ciphertext.byteLength === 0 || ciphertext.byteLength > MAX_BACKUP_FILE_BYTES) {
    throw new BackupError("too-large", "The backup content is empty or too large.");
  }
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    createdAt: raw.createdAt,
    kdf: {
      name: "PBKDF2",
      hash: "SHA-256",
      iterations: kdf.iterations,
      salt: kdf.salt,
    },
    cipher: {
      name: "AES-GCM",
      iv: cipher.iv,
      tagLength: 128,
    },
    ciphertext: raw.ciphertext,
  };
}

export function summarizePayload(payload: BackupPayload): BackupSummary {
  const countsByTool: Partial<Record<(typeof TOOL_SLUGS)[number], number>> = {};
  for (const record of payload.records) {
    countsByTool[record.tool] = (countsByTool[record.tool] ?? 0) + 1;
  }
  return {
    createdAt: payload.createdAt,
    recordCount: payload.records.length,
    countsByTool,
  };
}

export async function createEncryptedBackup(
  records: ProgressRecord[],
  password: string,
  createdAt = new Date(),
): Promise<{ envelope: BackupEnvelope; json: string; summary: BackupSummary }> {
  if (typeof password !== "string" || password.length < MIN_BACKUP_PASSWORD_LENGTH) {
    throw new BackupError(
      "weak-password",
      `Use a backup password with at least ${MIN_BACKUP_PASSWORD_LENGTH} characters.`,
    );
  }
  if (password.length > 1024) {
    throw new BackupError("weak-password", "The backup password is too long.");
  }
  const cleanRecords = validateRecords(records);
  const createdAtIso = createdAt.toISOString();
  const payload: BackupPayload = {
    app: "SereneMind CBT",
    schemaVersion: SCHEMA_VERSION,
    createdAt: createdAtIso,
    records: cleanRecords,
  };
  const plaintext = encoder.encode(JSON.stringify(payload));
  if (plaintext.byteLength > MAX_BACKUP_FILE_BYTES - 4096) {
    throw new BackupError("too-large", "There is too much progress for one backup file.");
  }

  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = await deriveKey(password, salt, PBKDF2_ITERATIONS);
  const header: Pick<BackupEnvelope, "format" | "version" | "createdAt" | "kdf" | "cipher"> = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    createdAt: createdAtIso,
    kdf: {
      name: "PBKDF2" as const,
      hash: "SHA-256" as const,
      iterations: PBKDF2_ITERATIONS,
      salt: bytesToBase64(salt),
    },
    cipher: {
      name: "AES-GCM" as const,
      iv: bytesToBase64(iv),
      tagLength: 128 as const,
    },
  };
  const encrypted = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: asBuffer(iv),
      additionalData: asBuffer(headerAad(header)),
      tagLength: 128,
    },
    key,
    asBuffer(plaintext),
  );
  const envelope: BackupEnvelope = {
    ...header,
    ciphertext: bytesToBase64(new Uint8Array(encrypted)),
  };
  const json = JSON.stringify(envelope, null, 2);
  if (encoder.encode(json).byteLength > MAX_BACKUP_FILE_BYTES) {
    throw new BackupError("too-large", "The encrypted backup would be too large to download reliably.");
  }
  return { envelope, json, summary: summarizePayload(payload) };
}

export async function decryptBackup(
  input: string | unknown,
  password: string,
): Promise<DecryptedBackup> {
  let raw: unknown = input;
  if (typeof input === "string") {
    if (input.length > MAX_BACKUP_FILE_BYTES) {
      throw new BackupError("too-large", "This backup file is too large to be a SereneMind backup.");
    }
    try {
      raw = JSON.parse(input);
    } catch {
      throw new BackupError("invalid-format", "This file is not valid JSON. It may be damaged or not a SereneMind backup.");
    }
  }
  const envelope = validateEnvelope(raw);
  if (typeof password !== "string" || password.length === 0) {
    throw new BackupError("decrypt-failed", "Enter the backup password.");
  }
  const salt = base64ToBytes(envelope.kdf.salt);
  const iv = base64ToBytes(envelope.cipher.iv);
  const ciphertext = base64ToBytes(envelope.ciphertext);
  let plaintext: ArrayBuffer;
  try {
    const key = await deriveKey(password, salt, envelope.kdf.iterations);
    plaintext = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: asBuffer(iv),
        additionalData: asBuffer(headerAad(envelope)),
        tagLength: 128,
      },
      key,
      asBuffer(ciphertext),
    );
  } catch {
    throw new BackupError(
      "decrypt-failed",
      "The password is incorrect, or the backup file is damaged. Existing progress was not changed.",
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(decoder.decode(new Uint8Array(plaintext)));
  } catch {
    throw new BackupError("invalid-records", "The backup contents could not be read. Nothing was restored.");
  }
  if (!isPlainObject(parsed)) {
    throw new BackupError("invalid-records", "The backup contents are not valid. Nothing was restored.");
  }
  if (parsed.app !== "SereneMind CBT") {
    throw new BackupError("invalid-format", "The decrypted data is not a SereneMind progress backup.");
  }
  if (typeof parsed.schemaVersion !== "number" || !Number.isInteger(parsed.schemaVersion) || parsed.schemaVersion < 1) {
    throw new BackupError("invalid-records", "The backup schema version is missing or invalid.");
  }
  if (parsed.schemaVersion > SCHEMA_VERSION) {
    throw new BackupError(
      "unsupported-schema",
      "This backup uses a newer progress format. Update the app before restoring it.",
    );
  }
  if (typeof parsed.createdAt !== "string" || Number.isNaN(Date.parse(parsed.createdAt))) {
    throw new BackupError("invalid-records", "The backup date inside the file is invalid.");
  }
  const records = validateRecords(parsed.records);
  const payload: BackupPayload = {
    app: "SereneMind CBT",
    schemaVersion: parsed.schemaVersion,
    createdAt: parsed.createdAt,
    records,
  };
  return { payload, summary: summarizePayload(payload) };
}

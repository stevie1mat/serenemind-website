export const TOOL_SLUGS = [
  "check-in",
  "journal",
  "coping-cards",
  "experiments",
  "fear-ladder",
  "challenges",
  "goals",
  "habits",
  "anchor-plan",
  "anxiety-plan",
  "cycle",
  "life-stage",
  "perimenopause",
  "postpartum",
  "care-notes",
  "boundary-scripts",
  "breathing",
  "quick-relief",
  "relief-packs",
  "thinking-traps",
  "life-stage-circles",
  "learn",
] as const;

export type ToolSlug = (typeof TOOL_SLUGS)[number];

const TOOL_SLUG_SET = new Set<string>(TOOL_SLUGS);

export function isToolSlug(value: unknown): value is ToolSlug {
  return typeof value === "string" && TOOL_SLUG_SET.has(value);
}

export type ProgressRecord = {
  id: string;
  tool: ToolSlug;
  createdAt: number;
  updatedAt: number;
  data: Record<string, unknown>;
};

export type RestoreMode = "merge" | "replace";

export const SCHEMA_VERSION = 1;
export const BACKUP_FORMAT = "serenemind-encrypted-backup";
export const BACKUP_VERSION = 1;
export const PBKDF2_ITERATIONS = 600_000;
export const MIN_BACKUP_PASSWORD_LENGTH = 8;
export const MAX_BACKUP_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_BACKUP_RECORDS = 10_000;
export const MAX_RECORD_DATA_BYTES = 64 * 1024;
export const MAX_LOCAL_RECORDS = 10_000;

export type BackupEnvelope = {
  format: typeof BACKUP_FORMAT;
  version: typeof BACKUP_VERSION;
  createdAt: string;
  kdf: {
    name: "PBKDF2";
    hash: "SHA-256";
    iterations: number;
    salt: string;
  };
  cipher: {
    name: "AES-GCM";
    iv: string;
    tagLength: 128;
  };
  ciphertext: string;
};

export type BackupPayload = {
  app: "SereneMind CBT";
  schemaVersion: number;
  createdAt: string;
  records: ProgressRecord[];
};

export type BackupSummary = {
  createdAt: string;
  recordCount: number;
  countsByTool: Partial<Record<ToolSlug, number>>;
};

export type DecryptedBackup = {
  payload: BackupPayload;
  summary: BackupSummary;
};

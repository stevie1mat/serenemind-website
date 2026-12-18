-- Personal CBT progress is stored only in the browser (IndexedDB).
-- Remove the legacy server-side personal records table and its upload path.
DROP TABLE IF EXISTS records;

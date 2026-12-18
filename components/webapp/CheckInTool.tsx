"use client";

import { useEffect, useMemo, useState } from "react";
import { BODY_SYMPTOMS, MOOD_LEVELS } from "@/lib/mobile/content";
import { useProgress } from "./LocalProgressProvider";
import {
  ChipGroup,
  DeleteEntryButton,
  FieldLabel,
  RecordList,
  SaveBar,
  StorageNotice,
  formatDateTime,
  text,
} from "./ui";

type Values = {
  mood: string;
  anxiety: number;
  sleep: string;
  symptoms: string[];
  triggers: string;
  notes: string;
  helped: string;
};

const EMPTY: Values = {
  mood: "Okay",
  anxiety: 4,
  sleep: "",
  symptoms: [],
  triggers: "",
  notes: "",
  helped: "",
};

export function CheckInTool() {
  const progress = useProgress();
  const [values, setValues] = useState<Values>(EMPTY);
  const [editingId, setEditingId] = useState<string | undefined>();

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("mood");
    if (!requested) return;
    const match = MOOD_LEVELS.find(
      (mood) => mood.label.toLowerCase() === requested.toLowerCase() || mood.value === requested.toLowerCase(),
    );
    if (match) setValues((current) => ({ ...current, mood: match.label }));
  }, []);

  const records = progress.recordsFor("check-in");
  const summary = useMemo(() => {
    const recent = [...records].sort((a, b) => b.createdAt - a.createdAt).slice(0, 14);
    if (!recent.length) return null;
    const anxietyValues = recent
      .map((record) => Number(record.data.anxiety))
      .filter((value) => Number.isFinite(value));
    const average = anxietyValues.length
      ? (anxietyValues.reduce((sum, value) => sum + value, 0) / anxietyValues.length).toFixed(1)
      : "–";
    const moodCounts = new Map<string, number>();
    for (const record of recent) {
      const mood = text(record.data.mood, "Unknown");
      moodCounts.set(mood, (moodCounts.get(mood) ?? 0) + 1);
    }
    return { count: recent.length, average, moodCounts: [...moodCounts.entries()] };
  }, [records]);

  const update = <K extends keyof Values>(key: K, value: Values[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const result = await progress.saveRecord(
      "check-in",
      {
        mood: values.mood,
        anxiety: values.anxiety,
        sleep: values.sleep,
        symptoms: values.symptoms,
        triggers: values.triggers.trim(),
        notes: values.notes.trim(),
        helped: values.helped.trim(),
      },
      editingId,
    );
    if (result.ok) {
      setEditingId(undefined);
      setValues(EMPTY);
    }
  }

  function edit(record: (typeof records)[number]) {
    setEditingId(record.id);
    setValues({
      mood: text(record.data.mood, "Okay"),
      anxiety: Number(record.data.anxiety ?? 4),
      sleep: text(record.data.sleep),
      symptoms: Array.isArray(record.data.symptoms)
        ? record.data.symptoms.filter((item): item is string => typeof item === "string")
        : [],
      triggers: text(record.data.triggers),
      notes: text(record.data.notes),
      helped: text(record.data.helped),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={submit}>
          <div className="section-row">
            <h2 className="card-title">{editingId ? "Edit check-in" : "How are you right now?"}</h2>
            <span className="count-badge">{progress.recordsFor("check-in").length} saved</span>
          </div>

          <fieldset className="field">
            <legend className="field-label">Mood</legend>
            <div className="mood-grid" role="radiogroup" aria-label="Mood">
              {MOOD_LEVELS.map((mood) => (
                <label key={mood.value} className={`mood-option ${values.mood === mood.label ? "is-selected" : ""}`}>
                  <input
                    type="radio"
                    name="mood"
                    value={mood.label}
                    checked={values.mood === mood.label}
                    onChange={() => update("mood", mood.label)}
                  />
                  <span className="mood-icon" aria-hidden="true">
                    {mood.icon}
                  </span>
                  <span>{mood.label}</span>
                </label>
              ))}
            </div>
            <span className="field-hint">
              {MOOD_LEVELS.find((mood) => mood.label === values.mood)?.descriptor}
            </span>
          </fieldset>

          <FieldLabel label={`Anxiety right now: ${values.anxiety}/10`}>
            <input
              type="range"
              min="0"
              max="10"
              value={values.anxiety}
              onChange={(event) => update("anxiety", Number(event.target.value))}
              aria-valuetext={`${values.anxiety} out of 10`}
            />
          </FieldLabel>

          <div className="field-row">
            <FieldLabel label="Hours slept last night (optional)">
              <input
                type="number"
                min="0"
                max="24"
                step="0.5"
                value={values.sleep}
                onChange={(event) => update("sleep", event.target.value)}
                placeholder="e.g. 6.5"
              />
            </FieldLabel>
            <FieldLabel label="What is influencing your mood? (optional)" hint="Sleep, work, relationships, uncertainty, physical health">
              <input
                type="text"
                maxLength={300}
                value={values.triggers}
                onChange={(event) => update("triggers", event.target.value)}
              />
            </FieldLabel>
          </div>

          <details
            className="optional-details"
            open={editingId && values.symptoms.length > 0 ? true : undefined}
          >
            <summary>
              Body sensations (optional)
              {values.symptoms.length > 0 ? ` · ${values.symptoms.length} selected` : ""}
            </summary>
            <ChipGroup
              legend="What do you notice in your body? (optional)"
              options={BODY_SYMPTOMS.map((symptom) => ({ id: symptom.id, label: symptom.label }))}
              selected={values.symptoms}
              onChange={(next) => update("symptoms", next)}
            />
          </details>

          <FieldLabel label="What is on your mind? (optional)">
            <textarea
              rows={4}
              maxLength={1800}
              value={values.notes}
              onChange={(event) => update("notes", event.target.value)}
              placeholder="You can write as little or as much as you like."
            />
          </FieldLabel>

          <FieldLabel label="One small thing that might help next (optional)">
            <input
              type="text"
              maxLength={240}
              value={values.helped}
              onChange={(event) => update("helped", event.target.value)}
              placeholder="e.g. Step outside for five minutes"
            />
          </FieldLabel>

          <SaveBar label={editingId ? "Update check-in" : "Save check-in"} />
          {editingId && (
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={() => {
                setEditingId(undefined);
                setValues(EMPTY);
              }}
            >
              Cancel edit
            </button>
          )}
        </form>

        {summary && (
          <section className="card">
            <h2 className="card-title">Gentle summary</h2>
            <div className="stat-row">
              <div className="stat">
                <strong>{summary.count}</strong>
                <span>recent check-ins</span>
              </div>
              <div className="stat">
                <strong>{summary.average}</strong>
                <span>average anxiety / 10</span>
              </div>
            </div>
            <p className="muted small">
              Averages are descriptive only. They are not a diagnosis or a treatment score.
            </p>
            <div className="chip-row static-chips">
              {summary.moodCounts.map(([mood, count]) => (
                <span className="tag" key={mood}>
                  {mood}: {count}
                </span>
              ))}
            </div>
          </section>
        )}

        <RecordList
          title="Check-in history"
          records={records}
          empty="No check-ins saved yet. Complete the form above to start your private history."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>{text(record.data.mood, "Check-in")}</strong>
                <span className="tag">Anxiety {String(record.data.anxiety ?? "–")}/10</span>
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              {text(record.data.notes) && <p className="preserve-lines">{text(record.data.notes)}</p>}
              {text(record.data.triggers) && <p className="muted small">Influences: {text(record.data.triggers)}</p>}
              {Array.isArray(record.data.symptoms) && record.data.symptoms.length > 0 && (
                <p className="muted small">Body: {record.data.symptoms.join(", ")}</p>
              )}
              {text(record.data.helped) && <p className="small">Next small step: {text(record.data.helped)}</p>}
            </>
          )}
          actions={(record) => (
            <>
              <button type="button" className="btn btn-secondary btn-small" onClick={() => edit(record)}>
                Edit
              </button>
              <DeleteEntryButton id={record.id} />
            </>
          )}
        />
      </div>
    </div>
  );
}

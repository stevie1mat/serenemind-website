"use client";

import { useState } from "react";
import { MAX_THINKING_TRAPS, THINKING_TRAPS } from "@/lib/mobile/thinkingTraps";
import { useProgress } from "./LocalProgressProvider";
import {
  DeleteEntryButton,
  FieldLabel,
  RecordList,
  SaveBar,
  StorageNotice,
  formatDateTime,
  text,
} from "./ui";

type Values = {
  situation: string;
  thought: string;
  distressBefore: number;
  evidenceFor: string;
  evidenceAgainst: string;
  balanced: string;
  distressAfter: number;
  traps: number[];
  completed: boolean;
};

const EMPTY: Values = {
  situation: "",
  thought: "",
  distressBefore: 6,
  evidenceFor: "",
  evidenceAgainst: "",
  balanced: "",
  distressAfter: 4,
  traps: [],
  completed: false,
};

export function JournalTool() {
  const progress = useProgress();
  const [values, setValues] = useState<Values>(EMPTY);
  const [step, setStep] = useState(0);
  const [formError, setFormError] = useState("");
  const [savedNotice, setSavedNotice] = useState("");
  const [editingId, setEditingId] = useState<string | undefined>();

  const records = progress.recordsFor("journal");
  const update = <K extends keyof Values>(key: K, value: Values[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  function next() {
    if (step === 0 && (!values.situation.trim() || !values.thought.trim())) {
      setFormError("Write the situation and the automatic thought to continue.");
      return;
    }
    setFormError("");
    setStep((current) => Math.min(2, current + 1));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!values.situation.trim() || !values.thought.trim()) {
      setFormError("Write the situation and the automatic thought before saving.");
      setStep(0);
      return;
    }
    setFormError("");
    const result = await progress.saveRecord("journal", { ...values }, editingId);
    if (result.ok) {
      setEditingId(undefined);
      setValues(EMPTY);
      setStep(0);
      setSavedNotice("Thought record saved on this device.");
    }
  }

  function edit(record: (typeof records)[number]) {
    const d = record.data;
    setSavedNotice("");
    setEditingId(record.id);
    setValues({
      situation: text(d.situation),
      thought: text(d.thought),
      distressBefore: Number(d.distressBefore ?? 6),
      evidenceFor: text(d.evidenceFor),
      evidenceAgainst: text(d.evidenceAgainst),
      balanced: text(d.balanced),
      distressAfter: Number(d.distressAfter ?? 4),
      traps: Array.isArray(d.traps) ? d.traps.map(Number).filter(Number.isFinite) : [],
      completed: d.completed === true,
    });
    setStep(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setTrap(id: number) {
    setValues((current) => {
      if (current.traps.includes(id)) {
        return { ...current, traps: current.traps.filter((item) => item !== id) };
      }
      if (current.traps.length >= MAX_THINKING_TRAPS) return current;
      return { ...current, traps: [...current.traps, id] };
    });
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={submit}>
          <div className="section-row">
            <h2 className="card-title">{editingId ? "Edit thought record" : "A guided thought record"}</h2>
            <span className="count-badge">Step {step + 1} of 3</span>
          </div>
          {savedNotice && (
            <p className="notice" role="status">
              {savedNotice}
            </p>
          )}
          <div className="step-tabs" role="tablist" aria-label="Thought record steps">
            {["1. Notice", "2. Explore", "3. Reframe"].map((label, index) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={step === index}
                className={`step-tab ${step === index ? "is-active" : ""}`}
                onClick={() => setStep(index)}
              >
                {label}
              </button>
            ))}
          </div>

          {step === 0 && (
            <>
              <FieldLabel label="What happened?" hint="Stick to the facts: where, when, who, what.">
                <textarea
                  rows={3}
                  maxLength={1800}
                  value={values.situation}
                  onChange={(event) => update("situation", event.target.value)}
                  placeholder="e.g. I sent a message and did not get a reply for two hours."
                />
              </FieldLabel>
              <FieldLabel label="What is the anxious thought?" hint="Write the thought as it appears in your mind.">
                <textarea
                  rows={3}
                  maxLength={1800}
                  value={values.thought}
                  onChange={(event) => update("thought", event.target.value)}
                  placeholder="e.g. They are upset with me and I have done something wrong."
                />
              </FieldLabel>
              <FieldLabel label={`Anxiety before reflecting: ${values.distressBefore}/10`}>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={values.distressBefore}
                  onChange={(event) => update("distressBefore", Number(event.target.value))}
                />
              </FieldLabel>
            </>
          )}

          {step === 1 && (
            <>
              <fieldset className="field">
                <legend className="field-label">
                  Notice a thinking trap (up to {MAX_THINKING_TRAPS})
                </legend>
                <div className="trap-picker">
                  {THINKING_TRAPS.filter((trap) => trap.id !== 10).map((trap) => {
                    const active = values.traps.includes(trap.id);
                    return (
                      <label key={trap.id} className={`trap-check ${active ? "is-selected" : ""}`}>
                        <input
                          type="checkbox"
                          checked={active}
                          disabled={!active && values.traps.length >= MAX_THINKING_TRAPS}
                          onChange={() => setTrap(trap.id)}
                        />
                        <span>{trap.title}</span>
                      </label>
                    );
                  })}
                </div>
                {values.traps.map((id) => {
                  const trap = THINKING_TRAPS.find((item) => item.id === id);
                  if (!trap) return null;
                  return (
                    <p className="notice" key={id}>
                      <strong>{trap.title}:</strong> {trap.question}
                    </p>
                  );
                })}
              </fieldset>
              <FieldLabel label="What facts support the thought?">
                <textarea
                  rows={3}
                  maxLength={1800}
                  value={values.evidenceFor}
                  onChange={(event) => update("evidenceFor", event.target.value)}
                />
              </FieldLabel>
              <FieldLabel label="What facts suggest another view?" hint="Include what you do not know yet.">
                <textarea
                  rows={3}
                  maxLength={1800}
                  value={values.evidenceAgainst}
                  onChange={(event) => update("evidenceAgainst", event.target.value)}
                />
              </FieldLabel>
            </>
          )}

          {step === 2 && (
            <>
              <FieldLabel
                label="A more balanced thought"
                hint="What would you say to someone you care about? Aim for fair, not forced positivity."
              >
                <textarea
                  rows={3}
                  maxLength={1800}
                  value={values.balanced}
                  onChange={(event) => update("balanced", event.target.value)}
                  placeholder="e.g. I do not know why they have not replied. Many things could be happening."
                />
              </FieldLabel>
              <FieldLabel label={`Anxiety after reflecting: ${values.distressAfter}/10`}>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={values.distressAfter}
                  onChange={(event) => update("distressAfter", Number(event.target.value))}
                />
              </FieldLabel>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={values.completed}
                  onChange={(event) => update("completed", event.target.checked)}
                />
                <span>Mark this thought record as complete</span>
              </label>
            </>
          )}

          {formError && (
            <p className="notice notice-error" role="alert">
              {formError}
            </p>
          )}

          <div className="button-row">
            {step > 0 && (
              <button type="button" className="btn btn-secondary" onClick={() => setStep(step - 1)}>
                ← Back
              </button>
            )}
            {step < 2 && (
              <button type="button" className="btn btn-primary" onClick={next}>
                Continue →
              </button>
            )}
          </div>
          {step === 2 && (
            <>
              <SaveBar label={editingId ? "Update thought record" : "Save thought record"} />
              {editingId && (
                <button
                  type="button"
                  className="btn btn-ghost btn-small"
                  onClick={() => {
                    setEditingId(undefined);
                    setValues(EMPTY);
                    setStep(0);
                  }}
                >
                  Cancel edit
                </button>
              )}
            </>
          )}
        </form>

        <RecordList
          title="Thought journal history"
          records={records}
          empty="No thought records saved yet. They will be stored only in this browser."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>{text(record.data.thought).slice(0, 80) || "Thought record"}</strong>
                <span className="tag">
                  {String(record.data.distressBefore ?? "–")} → {String(record.data.distressAfter ?? "–")} / 10
                </span>
                {record.data.completed === true && <span className="tag tag-good">Complete</span>}
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              {text(record.data.situation) && (
                <p className="small">
                  <strong>Situation:</strong> {text(record.data.situation)}
                </p>
              )}
              {text(record.data.balanced) && (
                <p className="small balanced-quote">
                  <strong>Balanced thought:</strong> {text(record.data.balanced)}
                </p>
              )}
              {Array.isArray(record.data.traps) && record.data.traps.length > 0 && (
                <p className="muted small">
                  Traps:{" "}
                  {record.data.traps
                    .map((id) => THINKING_TRAPS.find((trap) => trap.id === Number(id))?.title)
                    .filter(Boolean)
                    .join(", ")}
                </p>
              )}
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

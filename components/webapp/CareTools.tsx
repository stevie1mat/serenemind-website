"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ANXIETY_FOCUS_OPTIONS,
  ANXIETY_PLANS,
  BOUNDARY_CONTEXTS,
  BOUNDARY_EXAMPLES,
  EMERGENCY_NOTE,
} from "@/lib/mobile/content";
import type { ProgressRecord } from "@/lib/local/types";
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

/* -------------------------------- Anchor plan -------------------------------- */

type AnchorValues = {
  warning: string;
  coping: string;
  people: string;
  professional: string;
  environment: string;
};

const ANCHOR_ID = "anchor-plan-main";

export function AnchorPlanTool() {
  const progress = useProgress();
  const [values, setValues] = useState<AnchorValues>({
    warning: "",
    coping: "",
    people: "",
    professional: "",
    environment: "",
  });
  const loaded = useRef(false);

  useEffect(() => {
    if (progress.status !== "ready" || loaded.current) return;
    loaded.current = true;
    const existing = progress.records.find((record) => record.id === ANCHOR_ID);
    if (existing) {
      const d = existing.data;
      setValues({
        warning: text(d.warning),
        coping: text(d.coping),
        people: text(d.people),
        professional: text(d.professional),
        environment: text(d.environment),
      });
    }
  }, [progress.records, progress.status]);

  useEffect(() => {
    window.addEventListener("beforeprint", () => undefined);
  }, []);

  const update = (key: keyof AnchorValues, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    await progress.saveRecord("anchor-plan", { ...values }, ANCHOR_ID);
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <div className="notice">
          <strong>{EMERGENCY_NOTE}</strong> A paper copy or a copy on another device can help if this browser
          is unavailable when you need the plan.
        </div>
        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">My Anchor Plan</h2>
          <p className="muted">
            Write what helps you notice a hard moment early and who you can reach. Keep only what is useful
            to you.
          </p>
          <FieldLabel label="My early warning signs" hint="Thoughts, feelings, body sensations or situations that come up first.">
            <textarea
              rows={3}
              maxLength={1500}
              value={values.warning}
              onChange={(event) => update("warning", event.target.value)}
            />
          </FieldLabel>
          <FieldLabel label="Things I can do to steady myself" hint="Include small things that have helped before.">
            <textarea
              rows={3}
              maxLength={1500}
              value={values.coping}
              onChange={(event) => update("coping", event.target.value)}
            />
          </FieldLabel>
          <FieldLabel label="People I can contact and how to reach them">
            <textarea
              rows={3}
              maxLength={1500}
              value={values.people}
              onChange={(event) => update("people", event.target.value)}
              placeholder="Name, relationship, phone or message"
            />
          </FieldLabel>
          <FieldLabel label="Professional support contacts">
            <textarea
              rows={2}
              maxLength={1500}
              value={values.professional}
              onChange={(event) => update("professional", event.target.value)}
              placeholder="Therapist, doctor, local crisis line or service"
            />
          </FieldLabel>
          <FieldLabel label="How I can make my surroundings safer">
            <textarea
              rows={2}
              maxLength={1500}
              value={values.environment}
              onChange={(event) => update("environment", event.target.value)}
            />
          </FieldLabel>
          <div className="button-row">
            <SaveBar label="Save anchor plan" />
            <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
              Print plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ------------------------------- Anxiety practice plan ------------------------ */

type PlanFocus = (typeof ANXIETY_FOCUS_OPTIONS)[number]["id"];

const PLAN_ID = "anxiety-plan-main";

export function AnxietyPlanTool() {
  const progress = useProgress();
  const [focus, setFocus] = useState<PlanFocus>("calm_anxiety_fast");
  const [nextHour, setNextHour] = useState<string[]>([...ANXIETY_PLANS.calm_anxiety_fast.nextHour]);
  const [thisWeek, setThisWeek] = useState<string[]>([...ANXIETY_PLANS.calm_anxiety_fast.thisWeek]);
  const loaded = useRef(false);

  useEffect(() => {
    if (progress.status !== "ready" || loaded.current) return;
    loaded.current = true;
    const existing = progress.records.find((record) => record.id === PLAN_ID);
    if (!existing) return;
    const d = existing.data;
    const savedFocus = typeof d.focus === "string" && d.focus in ANXIETY_PLANS ? (d.focus as PlanFocus) : "calm_anxiety_fast";
    setFocus(savedFocus);
    setNextHour(
      Array.isArray(d.nextHour) && d.nextHour.every((item) => typeof item === "string")
        ? (d.nextHour as string[])
        : [...ANXIETY_PLANS[savedFocus].nextHour],
    );
    setThisWeek(
      Array.isArray(d.thisWeek) && d.thisWeek.every((item) => typeof item === "string")
        ? (d.thisWeek as string[])
        : [...ANXIETY_PLANS[savedFocus].thisWeek],
    );
  }, [progress.records, progress.status]);

  const plan = ANXIETY_PLANS[focus];

  function changeFocus(next: PlanFocus) {
    setFocus(next);
    setNextHour([...ANXIETY_PLANS[next].nextHour]);
    setThisWeek([...ANXIETY_PLANS[next].thisWeek]);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    await progress.saveRecord(
      "anxiety-plan",
      { focus, nextHour: nextHour.map((item) => item.trim()), thisWeek: thisWeek.map((item) => item.trim()) },
      PLAN_ID,
    );
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">Your CBT practice plan</h2>
          <p className="muted">
            A flexible practice guide, not a diagnosis or treatment prescription. Choose what fits today.
          </p>
          <FieldLabel label="Today&apos;s focus">
            <select value={focus} onChange={(event) => changeFocus(event.target.value as PlanFocus)}>
              {ANXIETY_FOCUS_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </FieldLabel>
          <p className="notice">
            <strong>{plan.title}.</strong> {plan.subtitle}
          </p>
          <fieldset className="field">
            <legend className="field-label">Do this in the next hour</legend>
            {nextHour.map((step, index) => (
              <input
                key={index}
                type="text"
                aria-label={`Next hour action ${index + 1}`}
                maxLength={240}
                value={step}
                onChange={(event) =>
                  setNextHour((current) =>
                    current.map((item, itemIndex) => (itemIndex === index ? event.target.value : item)),
                  )
                }
              />
            ))}
          </fieldset>
          <fieldset className="field">
            <legend className="field-label">Do this this week</legend>
            {thisWeek.map((step, index) => (
              <input
                key={index}
                type="text"
                aria-label={`This week action ${index + 1}`}
                maxLength={240}
                value={step}
                onChange={(event) =>
                  setThisWeek((current) =>
                    current.map((item, itemIndex) => (itemIndex === index ? event.target.value : item)),
                  )
                }
              />
            ))}
          </fieldset>
          <div className="button-row">
            <SaveBar label="Save practice plan" />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setNextHour([...plan.nextHour]);
                setThisWeek([...plan.thisWeek]);
              }}
            >
              Reset to suggested plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ------------------------------- Boundary scripts ---------------------------- */

export function BoundaryScriptsTool() {
  const progress = useProgress();
  const [context, setContext] = useState<string>("Work");
  const [script, setScript] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const records = progress.recordsFor("boundary-scripts");

  async function saveScript(scriptContext: string, line: string) {
    if (!line.trim()) {
      setError("Write a boundary statement first.");
      return;
    }
    if (
      records.some(
        (record) => text(record.data.context) === scriptContext && text(record.data.script) === line.trim(),
      )
    ) {
      setError("That script is already saved.");
      return;
    }
    setError("");
    return progress.saveRecord("boundary-scripts", { context: scriptContext, script: line.trim() });
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const result = await saveScript(context, script);
    if (result?.ok) setScript("");
  }

  async function copy(record: ProgressRecord) {
    const line = text(record.data.script);
    try {
      await navigator.clipboard.writeText(line);
      setCopied(record.id);
      window.setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("error");
    }
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <section className="card">
          <h2 className="card-title">Practise a clear boundary</h2>
          <p className="muted">
            Boundaries can be brief, respectful and specific. If a relationship is unsafe, seek appropriate
            support rather than practising confrontation.
          </p>
          <div className="stack">
            {BOUNDARY_EXAMPLES.map((example) => (
              <article key={example.line} className="mini-card">
                <span className="tag">{example.context}</span>
                <p className="coping-text small-text">{example.line}</p>
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={() => void saveScript(example.context, example.line)}
                >
                  Save script
                </button>
              </article>
            ))}
          </div>
        </section>

        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">Write your own script</h2>
          <FieldLabel label="Context">
            <select value={context} onChange={(event) => setContext(event.target.value)}>
              {BOUNDARY_CONTEXTS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </FieldLabel>
          <FieldLabel label="My boundary statement" hint="State what you can do and what you need. You do not need to over-explain.">
            <textarea
              rows={3}
              maxLength={500}
              value={script}
              onChange={(event) => setScript(event.target.value)}
              placeholder="I care about this, and I need a little time before I can respond."
            />
          </FieldLabel>
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Save script" />
        </form>

        <RecordList
          title="Your saved scripts"
          records={records}
          empty="No scripts saved yet."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <span className="tag">{text(record.data.context)}</span>
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              <p className="coping-text small-text">{text(record.data.script)}</p>
            </>
          )}
          actions={(record) => (
            <>
              <button
                type="button"
                className="btn btn-secondary btn-small"
                onClick={() => void copy(record)}
              >
                {copied === record.id ? "Copied" : copied === "error" ? "Copy failed" : "Copy"}
              </button>
              <DeleteEntryButton id={record.id} />
            </>
          )}
        />
      </div>
    </div>
  );
}

/* ----------------------------- Appointment preparation ----------------------- */

function splitLines(value: unknown): string[] {
  return text(value)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function CareNotesTool() {
  const progress = useProgress();
  const [symptoms, setSymptoms] = useState("");
  const [triggers, setTriggers] = useState("");
  const [questions, setQuestions] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");

  const summary = useMemo(() => {
    const symptomList = splitLines(symptoms);
    const triggerList = splitLines(triggers);
    const questionList = splitLines(questions);
    return [
      "Appointment preparation summary",
      `Symptoms: ${symptomList.length ? symptomList.join("; ") : "Not provided"}`,
      `Triggers / context: ${triggerList.length ? triggerList.join("; ") : "Not provided"}`,
      `Questions for my provider: ${questionList.length ? questionList.join("; ") : "Not provided"}`,
      notes.trim() ? `Other notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }, [notes, questions, symptoms, triggers]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    await progress.saveRecord("care-notes", {
      symptoms: symptoms.trim(),
      triggers: triggers.trim(),
      questions: questions.trim(),
      notes: notes.trim(),
    });
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus("Summary copied. Paste it wherever you choose.");
    } catch {
      setStatus("Could not copy automatically. Select the summary text and copy it manually.");
    }
  }

  const records = progress.recordsFor("care-notes");

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">Prepare for an appointment</h2>
          <p className="muted">
            A short summary can help you explain what has been happening. Share only what you choose. Nothing
            is sent anywhere.
          </p>
          <FieldLabel label="Symptoms to mention (one per line)">
            <textarea
              rows={3}
              maxLength={1200}
              value={symptoms}
              onChange={(event) => setSymptoms(event.target.value)}
              placeholder="e.g. Sleep disruption&#10;Mood swings"
            />
          </FieldLabel>
          <FieldLabel label="Triggers or context (one per line)">
            <textarea
              rows={2}
              maxLength={1000}
              value={triggers}
              onChange={(event) => setTriggers(event.target.value)}
              placeholder="e.g. Deadline pressure, poor sleep"
            />
          </FieldLabel>
          <FieldLabel label="Questions for my provider">
            <textarea
              rows={3}
              maxLength={1200}
              value={questions}
              onChange={(event) => setQuestions(event.target.value)}
              placeholder="e.g. Which coping plan should I prioritize first?"
            />
          </FieldLabel>
          <FieldLabel label="Other notes (optional)">
            <textarea rows={2} maxLength={1000} value={notes} onChange={(event) => setNotes(event.target.value)} />
          </FieldLabel>

          <div className="summary-box">
            <h3>Your summary preview</h3>
            <pre className="summary-text">{summary}</pre>
            <div className="button-row">
              <button type="button" className="btn btn-secondary btn-small" onClick={() => void copySummary()}>
                Copy summary
              </button>
              <button type="button" className="btn btn-secondary btn-small" onClick={() => window.print()}>
                Print summary
              </button>
            </div>
            {status && (
              <p className="muted small" role="status">
                {status}
              </p>
            )}
          </div>

          <SaveBar label="Save appointment notes" />
        </form>

        <RecordList
          title="Saved appointment notes"
          records={records}
          empty="No appointment notes saved yet."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>Appointment notes</strong>
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              {text(record.data.symptoms) && (
                <p className="small preserve-lines">
                  <strong>Symptoms:</strong> {text(record.data.symptoms)}
                </p>
              )}
              {text(record.data.questions) && (
                <p className="small preserve-lines">
                  <strong>Questions:</strong> {text(record.data.questions)}
                </p>
              )}
            </>
          )}
          actions={(record) => <DeleteEntryButton id={record.id} />}
        />
      </div>
    </div>
  );
}

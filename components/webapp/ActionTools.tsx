"use client";

import { useState } from "react";
import { BELIEF_EXAMPLES } from "@/lib/mobile/content";
import { SUGGESTED_CHALLENGES } from "@/lib/mobile/growthChallengeSuggestions";
import type { ProgressRecord } from "@/lib/local/types";
import { useProgress } from "./LocalProgressProvider";
import {
  DeleteEntryButton,
  FieldLabel,
  SaveBar,
  StorageNotice,
  formatDate,
  text,
} from "./ui";

function nowMs(): number {
  return Date.now();
}

/* ----------------------------- Belief experiments ---------------------------- */

export function ExperimentsTool() {
  const progress = useProgress();
  const [belief, setBelief] = useState("");
  const [action, setAction] = useState("");
  const [prediction, setPrediction] = useState("");
  const [beliefBefore, setBeliefBefore] = useState(70);
  const [reviewDate, setReviewDate] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"ongoing" | "reflected">("ongoing");
  const [reflectingId, setReflectingId] = useState<string | null>(null);
  const [outcome, setOutcome] = useState("");
  const [learning, setLearning] = useState("");
  const [beliefAfter, setBeliefAfter] = useState(40);

  const records = [...progress.recordsFor("experiments")].sort((a, b) => b.updatedAt - a.updatedAt);
  const ongoing = records.filter((record) => !text(record.data.outcome));
  const reflected = records.filter((record) => text(record.data.outcome));
  const shown = tab === "ongoing" ? ongoing : reflected;

  async function create(event: React.FormEvent) {
    event.preventDefault();
    if (!belief.trim() || !action.trim() || !prediction.trim()) {
      setError("Add the belief, the action and your prediction.");
      return;
    }
    setError("");
    const result = await progress.saveRecord("experiments", {
      belief: belief.trim(),
      action: action.trim(),
      prediction: prediction.trim(),
      beliefBefore,
      reviewDate,
      outcome: "",
      learning: "",
      beliefAfter: null,
      reflectedAt: null,
    });
    if (result.ok) {
      setBelief("");
      setAction("");
      setPrediction("");
      setBeliefBefore(70);
      setReviewDate("");
      setTab("ongoing");
    }
  }

  function openReflection(record: ProgressRecord) {
    setReflectingId(record.id);
    setOutcome(text(record.data.outcome));
    setLearning(text(record.data.learning));
    setBeliefAfter(
      typeof record.data.beliefAfter === "number" ? record.data.beliefAfter : Number(record.data.beliefBefore ?? 50),
    );
  }

  async function saveReflection(record: ProgressRecord) {
    if (!outcome.trim()) {
      setError("Write what actually happened before saving the reflection.");
      return;
    }
    setError("");
    const result = await progress.saveRecord(
      "experiments",
      {
        ...record.data,
        outcome: outcome.trim(),
        learning: learning.trim(),
        beliefAfter,
        reflectedAt: nowMs(),
      },
      record.id,
    );
    if (result.ok) {
      setReflectingId(null);
      setTab("reflected");
    }
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={create}>
          <h2 className="card-title">Design a belief experiment</h2>
          <p className="muted">
            Choose a small, safe action you can actually try. A belief experiment is a way to gather real
            evidence, not a test you must pass.
          </p>
          <FieldLabel label="Belief to test" hint="Example: If I say no, they will hate me.">
            <textarea
              rows={2}
              maxLength={600}
              value={belief}
              onChange={(event) => setBelief(event.target.value)}
            />
          </FieldLabel>
          <FieldLabel label="Experiment action" hint="What will you do to test this belief?">
            <textarea
              rows={2}
              maxLength={600}
              value={action}
              onChange={(event) => setAction(event.target.value)}
            />
          </FieldLabel>
          <FieldLabel label="What do you predict will happen?">
            <textarea
              rows={2}
              maxLength={600}
              value={prediction}
              onChange={(event) => setPrediction(event.target.value)}
            />
          </FieldLabel>
          <div className="field-row">
            <FieldLabel label={`Belief strength before: ${beliefBefore}/100`}>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={beliefBefore}
                onChange={(event) => setBeliefBefore(Number(event.target.value))}
              />
            </FieldLabel>
            <FieldLabel label="When will you try it? (optional)">
              <input type="date" value={reviewDate} onChange={(event) => setReviewDate(event.target.value)} />
            </FieldLabel>
          </div>
          <div className="suggestions">
            <p className="field-hint">Need an idea? Press one to fill the form.</p>
            <div className="chip-row">
              {BELIEF_EXAMPLES.map((example) => (
                <button
                  type="button"
                  key={example.belief}
                  className="suggestion-chip"
                  onClick={() => {
                    setBelief(example.belief);
                    setAction(example.action);
                    setPrediction(example.prediction);
                  }}
                >
                  “{example.belief}”
                </button>
              ))}
            </div>
          </div>
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Save experiment" />
        </form>

        <section className="card">
          <div className="section-row">
            <h2 className="card-title">Your experiments</h2>
            <span className="count-badge">{records.length} saved</span>
          </div>
          <div className="filter-row">
            {(
              [
                ["ongoing", `Ongoing (${ongoing.length})`],
                ["reflected", `Reflected (${reflected.length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`filter-chip ${tab === id ? "is-active" : ""}`}
                aria-pressed={tab === id}
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>
          {shown.length === 0 ? (
            <p className="muted">
              {tab === "ongoing"
                ? "No ongoing experiments. Create one above."
                : "No reflected experiments yet. Return after trying your action."}
            </p>
          ) : (
            <ul className="record-list">
              {shown.map((record) => (
                <li key={record.id} className="record-item">
                  <div className="record-body">
                    <div className="record-head">
                      <strong>{text(record.data.belief)}</strong>
                      <span className="tag">Before {String(record.data.beliefBefore ?? "–")}/100</span>
                      {typeof record.data.beliefAfter === "number" && (
                        <span className="tag tag-good">After {record.data.beliefAfter}/100</span>
                      )}
                      <span className="muted small">{formatDate(record.createdAt)}</span>
                    </div>
                    <p className="small">
                      <strong>Action:</strong> {text(record.data.action)}
                    </p>
                    <p className="small">
                      <strong>Prediction:</strong> {text(record.data.prediction)}
                    </p>
                    {text(record.data.reviewDate) && (
                      <p className="muted small">Planned for {text(record.data.reviewDate)}</p>
                    )}
                    {text(record.data.outcome) && (
                      <>
                        <p className="small">
                          <strong>What happened:</strong> {text(record.data.outcome)}
                        </p>
                        {text(record.data.learning) && (
                          <p className="small balanced-quote">
                            <strong>What I learned:</strong> {text(record.data.learning)}
                          </p>
                        )}
                      </>
                    )}

                    {reflectingId === record.id && (
                      <div className="inline-reflection">
                        <FieldLabel label="What actually happened?">
                          <textarea
                            rows={2}
                            maxLength={1200}
                            value={outcome}
                            onChange={(event) => setOutcome(event.target.value)}
                          />
                        </FieldLabel>
                        <FieldLabel label="What did you learn?">
                          <textarea
                            rows={2}
                            maxLength={1200}
                            value={learning}
                            onChange={(event) => setLearning(event.target.value)}
                          />
                        </FieldLabel>
                        <FieldLabel label={`Belief strength after: ${beliefAfter}/100`}>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            step="5"
                            value={beliefAfter}
                            onChange={(event) => setBeliefAfter(Number(event.target.value))}
                          />
                        </FieldLabel>
                        <div className="button-row">
                          <button
                            type="button"
                            className="btn btn-primary btn-small"
                            onClick={() => void saveReflection(record)}
                          >
                            Save reflection
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-small"
                            onClick={() => setReflectingId(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="record-actions">
                    {!text(record.data.outcome) && reflectingId !== record.id && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-small"
                        onClick={() => openReflection(record)}
                      >
                        Reflect
                      </button>
                    )}
                    <DeleteEntryButton id={record.id} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

/* -------------------------------- Courage ladder ------------------------------ */

type LadderStep = { id: string; text: string; anxiety: number; done: boolean };

function readSteps(value: unknown): LadderStep[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((raw) => {
      if (!raw || typeof raw !== "object") return null;
      const item = raw as Record<string, unknown>;
      if (typeof item.text !== "string") return null;
      return {
        id: typeof item.id === "string" ? item.id : crypto.randomUUID(),
        text: item.text,
        anxiety: Number.isFinite(Number(item.anxiety)) ? Number(item.anxiety) : 5,
        done: item.done === true,
      };
    })
    .filter((item): item is LadderStep => item !== null);
}

function LadderCard({ record }: { record: ProgressRecord }) {
  const progress = useProgress();
  const steps = readSteps(record.data.steps).sort((a, b) => a.anxiety - b.anxiety);
  const [reflection, setReflection] = useState(text(record.data.reflection));
  const doneCount = steps.filter((step) => step.done).length;

  async function toggleStep(stepId: string) {
    const nextSteps = steps.map((step) =>
      step.id === stepId
        ? { ...step, done: !step.done, doneAt: !step.done ? Date.now() : null }
        : step,
    );
    await progress.saveRecord("fear-ladder", { ...record.data, steps: nextSteps }, record.id);
  }

  async function saveReflection() {
    await progress.saveRecord("fear-ladder", { ...record.data, steps, reflection }, record.id);
  }

  return (
    <article className="card ladder-card">
      <div className="record-head">
        <h3 className="card-title">{text(record.data.title, "Courage ladder")}</h3>
        <span className="tag tag-good">
          {doneCount}/{steps.length} steps done
        </span>
        <span className="muted small">{formatDate(record.createdAt)}</span>
      </div>
      {text(record.data.why) && <p className="muted small">Why it matters: {text(record.data.why)}</p>}
      {steps.length === 0 ? (
        <p className="muted">No steps in this ladder.</p>
      ) : (
        <ol className="ladder-steps">
          {steps.map((step, index) => (
            <li key={step.id} className={step.done ? "is-done" : ""}>
              <label className="ladder-step">
                <input type="checkbox" checked={step.done} onChange={() => void toggleStep(step.id)} />
                <span className="ladder-step-text">
                  <strong>Step {index + 1}:</strong> {step.text}
                </span>
                <span className="tag">Fear {step.anxiety}/10</span>
              </label>
            </li>
          ))}
        </ol>
      )}
      <FieldLabel label="Reflection after practice (optional)">
        <textarea
          rows={2}
          maxLength={1200}
          value={reflection}
          onChange={(event) => setReflection(event.target.value)}
          placeholder="What did you notice? What helped? What would you repeat?"
        />
      </FieldLabel>
      <div className="button-row">
        <button type="button" className="btn btn-secondary btn-small" onClick={() => void saveReflection()}>
          Save reflection
        </button>
        <DeleteEntryButton id={record.id} label="Delete ladder" />
      </div>
    </article>
  );
}

export function FearLadderTool() {
  const progress = useProgress();
  const [title, setTitle] = useState("");
  const [why, setWhy] = useState("");
  const [steps, setSteps] = useState<LadderStep[]>([
    { id: "start", text: "", anxiety: 3, done: false },
  ]);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"active" | "completed">("active");

  const records = progress.recordsFor("fear-ladder");
  const active = records.filter((record) => {
    const list = readSteps(record.data.steps);
    return list.length === 0 || list.some((step) => !step.done);
  });
  const completed = records.filter((record) => {
    const list = readSteps(record.data.steps);
    return list.length > 0 && list.every((step) => step.done);
  });
  const shown = tab === "active" ? active : completed;

  function addStep() {
    setSteps((current) => [
      ...current,
      { id: crypto.randomUUID(), text: "", anxiety: Math.min(10, 2 + current.length), done: false },
    ]);
  }

  async function create(event: React.FormEvent) {
    event.preventDefault();
    const clean = steps.filter((step) => step.text.trim());
    if (!title.trim() || clean.length === 0) {
      setError("Add a ladder title and at least one step.");
      return;
    }
    if (clean.length > 15) {
      setError("Keep a ladder to 15 steps or fewer. Small ladders are easier to use.");
      return;
    }
    setError("");
    const result = await progress.saveRecord("fear-ladder", {
      title: title.trim(),
      why: why.trim(),
      steps: clean.map((step) => ({ ...step, text: step.text.trim() })),
      reflection: "",
      completed: clean.every((step) => step.done),
    });
    if (result.ok) {
      setTitle("");
      setWhy("");
      setSteps([{ id: crypto.randomUUID(), text: "", anxiety: 3, done: false }]);
      setTab("active");
    }
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={create}>
          <h2 className="card-title">Build a courage ladder</h2>
          <p className="muted">
            Start with a step that feels manageable (around 3–4 out of 10). Move at your own pace. For
            overwhelming or trauma-related fears, work with a qualified professional.
          </p>
          <FieldLabel label="What fear do you want to work on?">
            <input
              type="text"
              maxLength={120}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Speaking up in a meeting"
            />
          </FieldLabel>
          <FieldLabel label="Why does facing this matter to you? (optional)">
            <textarea rows={2} maxLength={500} value={why} onChange={(event) => setWhy(event.target.value)} />
          </FieldLabel>
          <fieldset className="field">
            <legend className="field-label">Your steps (lowest fear first)</legend>
            <div className="step-builder">
              {steps.map((step, index) => (
                <div className="step-row" key={step.id}>
                  <input
                    type="text"
                    maxLength={240}
                    aria-label={`Step ${index + 1}`}
                    placeholder="A small, specific action"
                    value={step.text}
                    onChange={(event) =>
                      setSteps((current) =>
                        current.map((item) =>
                          item.id === step.id ? { ...item, text: event.target.value } : item,
                        ),
                      )
                    }
                  />
                  <label className="range-inline">
                    <span>Fear {step.anxiety}/10</span>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={step.anxiety}
                      aria-label={`Fear rating for step ${index + 1}`}
                      onChange={(event) =>
                        setSteps((current) =>
                          current.map((item) =>
                            item.id === step.id
                              ? { ...item, anxiety: Number(event.target.value) }
                              : item,
                          ),
                        )
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="btn btn-ghost btn-small"
                    aria-label={`Remove step ${index + 1}`}
                    disabled={steps.length === 1}
                    onClick={() => setSteps((current) => current.filter((item) => item.id !== step.id))}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              disabled={steps.length >= 15}
              onClick={addStep}
            >
              + Add a step
            </button>
          </fieldset>
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Save ladder" />
        </form>

        <section className="card">
          <div className="section-row">
            <h2 className="card-title">Your ladders</h2>
            <span className="count-badge">{records.length} saved</span>
          </div>
          <div className="filter-row">
            {(
              [
                ["active", `In progress (${active.length})`],
                ["completed", `Completed (${completed.length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`filter-chip ${tab === id ? "is-active" : ""}`}
                aria-pressed={tab === id}
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>
          {shown.length === 0 ? (
            <p className="muted">
              {tab === "active"
                ? "No ladders in progress. Create one above."
                : "Completed ladders will appear here."}
            </p>
          ) : (
            <div className="stack">
              {shown.map((record) => (
                <LadderCard key={record.id} record={record} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/* ----------------------------- Comfort-zone challenge ------------------------- */

export function ChallengesTool() {
  const progress = useProgress();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Social");
  const [predicted, setPredicted] = useState(5);
  const [actual, setActual] = useState(5);
  const [reflection, setReflection] = useState("");
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"active" | "completed">("active");

  const records = progress.recordsFor("challenges");
  const active = records.filter((record) => record.data.completed !== true);
  const done = records.filter((record) => record.data.completed === true);
  const shown = tab === "active" ? active : done;

  async function create(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Write the challenge you want to try.");
      return;
    }
    setError("");
    const result = await progress.saveRecord("challenges", {
      title: title.trim(),
      category,
      predicted,
      actual: completed ? actual : null,
      reflection: reflection.trim(),
      completed,
    });
    if (result.ok) {
      setTitle("");
      setPredicted(5);
      setActual(5);
      setReflection("");
      setCompleted(false);
      setTab("active");
    }
  }

  async function complete(record: ProgressRecord) {
    const actualValue = window.prompt("How anxious did you feel during it? Enter 0–10.", "5");
    if (actualValue === null) return;
    const parsed = Math.max(0, Math.min(10, Number(actualValue) || 0));
    const note = window.prompt("What did you learn? (optional)", text(record.data.reflection));
    if (note === null) return;
    await progress.saveRecord(
      "challenges",
      { ...record.data, actual: parsed, reflection: note.trim(), completed: true, completedAt: nowMs() },
      record.id,
    );
    setTab("completed");
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={create}>
          <h2 className="card-title">Plan a comfort-zone challenge</h2>
          <p className="muted">
            Pick something small and safe. Compare what you predict with what actually happens.
          </p>
          <FieldLabel label="Your challenge">
            <input
              type="text"
              maxLength={160}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Ask one question in a meeting"
            />
          </FieldLabel>
          <div className="field-row">
            <FieldLabel label="Category">
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {["Social", "Perfectionism", "Independence", "Work", "Personal", "Everyday life"].map(
                  (item) => (
                    <option key={item}>{item}</option>
                  ),
                )}
              </select>
            </FieldLabel>
            <FieldLabel label={`Predicted anxiety: ${predicted}/10`}>
              <input
                type="range"
                min="0"
                max="10"
                value={predicted}
                onChange={(event) => setPredicted(Number(event.target.value))}
              />
            </FieldLabel>
          </div>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={completed}
              onChange={(event) => setCompleted(event.target.checked)}
            />
            <span>I already tried this challenge</span>
          </label>
          {completed && (
            <>
              <FieldLabel label={`Actual anxiety: ${actual}/10`}>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={actual}
                  onChange={(event) => setActual(Number(event.target.value))}
                />
              </FieldLabel>
              <FieldLabel label="What did you learn?">
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={reflection}
                  onChange={(event) => setReflection(event.target.value)}
                />
              </FieldLabel>
            </>
          )}
          <div className="suggestions">
            <p className="field-hint">Suggested small challenges:</p>
            <div className="chip-row">
              {SUGGESTED_CHALLENGES.slice(0, 8).map((suggestion) => (
                <button
                  type="button"
                  key={suggestion.title}
                  className="suggestion-chip"
                  onClick={() => {
                    setTitle(suggestion.title);
                    setCategory(suggestion.category);
                    setPredicted(suggestion.anxietyLevel);
                  }}
                >
                  {suggestion.title} ({suggestion.category})
                </button>
              ))}
            </div>
          </div>
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Save challenge" />
        </form>

        <section className="card">
          <div className="section-row">
            <h2 className="card-title">Your challenges</h2>
            <span className="count-badge">{records.length} saved</span>
          </div>
          <div className="filter-row">
            <button
              type="button"
              className={`filter-chip ${tab === "active" ? "is-active" : ""}`}
              aria-pressed={tab === "active"}
              onClick={() => setTab("active")}
            >
              Active ({active.length})
            </button>
            <button
              type="button"
              className={`filter-chip ${tab === "completed" ? "is-active" : ""}`}
              aria-pressed={tab === "completed"}
              onClick={() => setTab("completed")}
            >
              Completed ({done.length})
            </button>
          </div>
          {shown.length === 0 ? (
            <p className="muted">{tab === "active" ? "No active challenges." : "No completed challenges yet."}</p>
          ) : (
            <ul className="record-list">
              {shown.map((record) => (
                <li key={record.id} className="record-item">
                  <div className="record-body">
                    <div className="record-head">
                      <strong>{text(record.data.title)}</strong>
                      <span className="tag">{text(record.data.category)}</span>
                      <span className="muted small">{formatDate(record.createdAt)}</span>
                    </div>
                    <p className="small">
                      Predicted {String(record.data.predicted ?? "–")}/10
                      {record.data.actual !== null && record.data.actual !== undefined
                        ? ` · Actual ${String(record.data.actual)}/10`
                        : ""}
                    </p>
                    {text(record.data.reflection) && (
                      <p className="small balanced-quote">{text(record.data.reflection)}</p>
                    )}
                  </div>
                  <div className="record-actions">
                    {record.data.completed !== true && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-small"
                        onClick={() => void complete(record)}
                      >
                        Complete & reflect
                      </button>
                    )}
                    <DeleteEntryButton id={record.id} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

/* ------------------------------------ Goals ---------------------------------- */

type GoalStep = { id: string; text: string; done: boolean };

function readGoalSteps(value: unknown): GoalStep[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((raw) => {
      if (!raw || typeof raw !== "object") return null;
      const item = raw as Record<string, unknown>;
      if (typeof item.text !== "string") return null;
      return {
        id: typeof item.id === "string" ? item.id : crypto.randomUUID(),
        text: item.text,
        done: item.done === true,
      };
    })
    .filter((item): item is GoalStep => item !== null);
}

export function GoalsTool() {
  const progress = useProgress();
  const [title, setTitle] = useState("");
  const [why, setWhy] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [steps, setSteps] = useState<GoalStep[]>([{ id: "goal-start", text: "", done: false }]);
  const [error, setError] = useState("");

  const records = [...progress.recordsFor("goals")].sort((a, b) => b.createdAt - a.createdAt);

  async function create(event: React.FormEvent) {
    event.preventDefault();
    const clean = steps.filter((step) => step.text.trim());
    if (!title.trim()) {
      setError("Give your goal a name.");
      return;
    }
    setError("");
    const result = await progress.saveRecord("goals", {
      title: title.trim(),
      why: why.trim(),
      targetDate,
      steps: clean.map((step) => ({ ...step, text: step.text.trim() })),
      completed: false,
    });
    if (result.ok) {
      setTitle("");
      setWhy("");
      setTargetDate("");
      setSteps([{ id: crypto.randomUUID(), text: "", done: false }]);
    }
  }

  async function toggleStep(record: ProgressRecord, stepId: string) {
    const nextSteps = readGoalSteps(record.data.steps).map((step) =>
      step.id === stepId ? { ...step, done: !step.done } : step,
    );
    await progress.saveRecord(
      "goals",
      {
        ...record.data,
        steps: nextSteps,
        completed: nextSteps.length > 0 && nextSteps.every((step) => step.done),
      },
      record.id,
    );
  }

  async function toggleGoal(record: ProgressRecord) {
    await progress.saveRecord(
      "goals",
      { ...record.data, completed: record.data.completed !== true },
      record.id,
    );
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={create}>
          <h2 className="card-title">Set a goal</h2>
          <FieldLabel label="Goal title" hint="A useful goal describes something you can do.">
            <input
              type="text"
              maxLength={160}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Walk for 10 minutes three times this week"
            />
          </FieldLabel>
          <FieldLabel label="Why this matters (optional)">
            <textarea rows={2} maxLength={600} value={why} onChange={(event) => setWhy(event.target.value)} />
          </FieldLabel>
          <FieldLabel label="Target date (optional)">
            <input type="date" value={targetDate} onChange={(event) => setTargetDate(event.target.value)} />
          </FieldLabel>
          <fieldset className="field">
            <legend className="field-label">Small steps (optional)</legend>
            <div className="step-builder">
              {steps.map((step, index) => (
                <div className="step-row" key={step.id}>
                  <input
                    type="text"
                    maxLength={240}
                    aria-label={`Goal step ${index + 1}`}
                    value={step.text}
                    placeholder="One small step"
                    onChange={(event) =>
                      setSteps((current) =>
                        current.map((item) =>
                          item.id === step.id ? { ...item, text: event.target.value } : item,
                        ),
                      )
                    }
                  />
                  <button
                    type="button"
                    className="btn btn-ghost btn-small"
                    disabled={steps.length === 1}
                    onClick={() => setSteps((current) => current.filter((item) => item.id !== step.id))}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              disabled={steps.length >= 10}
              onClick={() => setSteps((current) => [...current, { id: crypto.randomUUID(), text: "", done: false }])}
            >
              + Add step
            </button>
          </fieldset>
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Save goal" />
        </form>

        <section className="card">
          <div className="section-row">
            <h2 className="card-title">Your goals</h2>
            <span className="count-badge">{records.length} saved</span>
          </div>
          {records.length === 0 ? (
            <p className="muted">No goals yet. Add one above.</p>
          ) : (
            <ul className="record-list">
              {records.map((record) => {
                const goalSteps = readGoalSteps(record.data.steps);
                const doneCount = goalSteps.filter((step) => step.done).length;
                return (
                  <li key={record.id} className="record-item">
                    <div className="record-body">
                      <div className="record-head">
                        <strong className={record.data.completed === true ? "strike" : ""}>
                          {text(record.data.title)}
                        </strong>
                        <span className={`tag ${record.data.completed === true ? "tag-good" : ""}`}>
                          {record.data.completed === true ? "Completed" : "In progress"}
                        </span>
                        {text(record.data.targetDate) && (
                          <span className="muted small">Target {text(record.data.targetDate)}</span>
                        )}
                      </div>
                      {text(record.data.why) && <p className="muted small">{text(record.data.why)}</p>}
                      {goalSteps.length > 0 && (
                        <>
                          <p className="muted small">
                            {doneCount}/{goalSteps.length} steps complete
                          </p>
                          <ul className="check-list">
                            {goalSteps.map((step) => (
                              <li key={step.id}>
                                <label className="checkbox-row">
                                  <input
                                    type="checkbox"
                                    checked={step.done}
                                    onChange={() => void toggleStep(record, step.id)}
                                  />
                                  <span className={step.done ? "strike" : ""}>{step.text}</span>
                                </label>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>
                    <div className="record-actions">
                      <button
                        type="button"
                        className="btn btn-secondary btn-small"
                        onClick={() => void toggleGoal(record)}
                      >
                        {record.data.completed === true ? "Reopen" : "Mark complete"}
                      </button>
                      <DeleteEntryButton id={record.id} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

/* --------------------------------- Daily rituals ----------------------------- */

const DEFAULT_RITUALS = [
  { title: "Sleep Routine", detail: "Wind down 30 minutes before bed. Dim lights and reduce screens.", category: "Sleep Routine" },
  { title: "Morning Movement", detail: "20 minutes of activity that fits your energy, plus daylight.", category: "Morning Movement" },
  { title: "Nourishment", detail: "Hydrate first thing and eat something balanced when you can.", category: "Nutrition" },
  { title: "Connection", detail: "Share a meaningful moment or a specific gratitude with someone.", category: "Connection" },
] as const;

function todayKey(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function HabitsTool() {
  const progress = useProgress();
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [category, setCategory] = useState("Sleep Routine");
  const [error, setError] = useState("");
  const key = todayKey();
  const records = [...progress.recordsFor("habits")].sort((a, b) => a.createdAt - b.createdAt);
  const existingTitles = new Set(records.map((record) => text(record.data.title).toLowerCase()));

  async function addRitual(ritualTitle: string, ritualDetail: string, ritualCategory: string) {
    await progress.saveRecord("habits", {
      title: ritualTitle,
      detail: ritualDetail,
      category: ritualCategory,
      completions: {},
    });
  }

  async function create(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Name your ritual.");
      return;
    }
    setError("");
    await addRitual(title.trim(), detail.trim(), category);
    setTitle("");
    setDetail("");
  }

  async function toggleToday(record: ProgressRecord) {
    const completions =
      record.data.completions && typeof record.data.completions === "object" && !Array.isArray(record.data.completions)
        ? { ...(record.data.completions as Record<string, boolean>) }
        : {};
    if (completions[key]) delete completions[key];
    else completions[key] = true;
    await progress.saveRecord("habits", { ...record.data, completions }, record.id);
  }

  const completedToday = records.filter((record) => {
    const completions = record.data.completions as Record<string, boolean> | undefined;
    return completions?.[key] === true;
  }).length;

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <section className="card">
          <div className="section-row">
            <h2 className="card-title">Today&apos;s rituals</h2>
            <span className="count-badge">
              {completedToday}/{records.length} done today
            </span>
          </div>
          <p className="muted">
            Check off what fits today. A new day starts with a fresh list; there is no streak to lose here.
          </p>
          {records.length === 0 ? (
            <p className="muted">Add a ritual from the suggestions or create your own below.</p>
          ) : (
            <ul className="check-list ritual-list">
              {records.map((record) => {
                const completions = record.data.completions as Record<string, boolean> | undefined;
                const done = completions?.[key] === true;
                const totalDays = completions ? Object.values(completions).filter(Boolean).length : 0;
                return (
                  <li key={record.id} className="ritual-item">
                    <label className="checkbox-row">
                      <input type="checkbox" checked={done} onChange={() => void toggleToday(record)} />
                      <span>
                        <strong className={done ? "strike" : ""}>{text(record.data.title)}</strong>
                        {text(record.data.detail) && (
                          <span className="ritual-detail">{text(record.data.detail)}</span>
                        )}
                        <span className="muted small">
                          {text(record.data.category)} · practised on {totalDays} day{totalDays === 1 ? "" : "s"}
                        </span>
                      </span>
                    </label>
                    <DeleteEntryButton id={record.id} label="Remove" />
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {DEFAULT_RITUALS.some((ritual) => !existingTitles.has(ritual.title.toLowerCase())) && (
          <section className="card">
            <h2 className="card-title">Suggested daily rituals</h2>
            <div className="tool-grid compact-grid">
              {DEFAULT_RITUALS.filter((ritual) => !existingTitles.has(ritual.title.toLowerCase())).map(
                (ritual) => (
                  <article key={ritual.title} className="mini-card">
                    <h3>{ritual.title}</h3>
                    <p className="muted small">{ritual.detail}</p>
                    <button
                      type="button"
                      className="btn btn-secondary btn-small"
                      onClick={() => void addRitual(ritual.title, ritual.detail, ritual.category)}
                    >
                      Add ritual
                    </button>
                  </article>
                ),
              )}
            </div>
          </section>
        )}

        <form className="card form-card" onSubmit={create}>
          <h2 className="card-title">Add your own ritual</h2>
          <FieldLabel label="Ritual title">
            <input
              type="text"
              maxLength={120}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Put my phone away 20 minutes before bed"
            />
          </FieldLabel>
          <FieldLabel label="Details (optional)">
            <input
              type="text"
              maxLength={240}
              value={detail}
              onChange={(event) => setDetail(event.target.value)}
            />
          </FieldLabel>
          <FieldLabel label="Focus">
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {["Sleep Routine", "Morning Movement", "Nutrition", "Connection", "Other"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </FieldLabel>
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Add ritual" />
        </form>
      </div>
    </div>
  );
}

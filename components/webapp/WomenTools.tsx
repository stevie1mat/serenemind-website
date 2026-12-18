"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CYCLE_PHASE_NOTES,
  EMERGENCY_NOTE,
  LIFE_STAGE_CIRCLES,
  LIFE_STAGE_FOCUS_AREAS,
  LIFE_STAGES,
  PERIMENOPAUSE_FOCUS_AREAS,
  POSTPARTUM_FLAGS,
  WOMEN_RELIEF_PACKS,
} from "@/lib/mobile/content";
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

/* --------------------------------- Cycle log --------------------------------- */

function calendarEstimate(start: string, length: number) {
  if (!start) return null;
  const startDate = new Date(`${start}T12:00:00`);
  if (Number.isNaN(startDate.getTime())) return null;
  const today = new Date();
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  const diffDays = Math.floor((todayDate.getTime() - startDate.getTime()) / 86_400_000);
  if (diffDays < 0) return null;
  if (!Number.isFinite(length) || length < 21 || length > 45) return null;
  const day = (diffDays % length) + 1;
  const phase =
    day <= 5 ? "Menstrual" : day <= Math.round(length * 0.45) ? "Follicular" : day <= Math.round(length * 0.55) ? "Ovulation" : "Luteal";
  return { day, length, phase };
}

export function CycleTool() {
  const progress = useProgress();
  const today = new Date().toLocaleDateString("en-CA");
  const [start, setStart] = useState("");
  const [length, setLength] = useState("28");
  const [mood, setMood] = useState("Okay");
  const [symptoms, setSymptoms] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const records = progress.recordsFor("cycle");
  const latest = records[0];
  const estimate = useMemo(
    () => calendarEstimate(text(latest?.data.start, start), Number(latest?.data.length ?? length)),
    [latest, length, start],
  );

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!start) {
      setError("Add the start date of your last period.");
      return;
    }
    if (start > today) {
      setError("The period start date cannot be in the future.");
      return;
    }
    setError("");
    const result = await progress.saveRecord("cycle", {
      start,
      length: length.trim(),
      mood,
      symptoms: symptoms.trim(),
      notes: notes.trim(),
    });
    if (result.ok) {
      setSymptoms("");
      setNotes("");
    }
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">Log a cycle reflection</h2>
          <p className="muted">
            Cycle experiences vary. This log is for reflection and care conversations. Calendar estimates
            cannot confirm ovulation and must not be used for contraception.
          </p>
          <div className="field-row">
            <FieldLabel label="Last period start date">
              <input type="date" max={today} value={start} onChange={(event) => setStart(event.target.value)} />
            </FieldLabel>
            <FieldLabel label="Typical cycle length in days (optional)" hint="Usually 21–45 days. Leave as 28 if unknown.">
              <input
                type="number"
                min="21"
                max="45"
                value={length}
                onChange={(event) => setLength(event.target.value)}
              />
            </FieldLabel>
          </div>
          <FieldLabel label="Mood today">
            <select value={mood} onChange={(event) => setMood(event.target.value)}>
              {["Great", "Good", "Okay", "Bad", "Awful"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </FieldLabel>
          <FieldLabel label="What are you noticing? (optional)" hint="Mood, energy, pain, sleep, skin, appetite — whatever fits.">
            <textarea rows={3} maxLength={1200} value={symptoms} onChange={(event) => setSymptoms(event.target.value)} />
          </FieldLabel>
          <FieldLabel label="Anything else to remember? (optional)">
            <textarea rows={2} maxLength={1200} value={notes} onChange={(event) => setNotes(event.target.value)} />
          </FieldLabel>

          {estimate && (
            <div className="notice">
              <strong>Calendar estimate:</strong> day {estimate.day} of a {estimate.length}-day cycle (based on
              the latest saved start date). This is an arithmetic estimate only. It does not confirm a hormonal
              phase, predict fertility, or replace medical advice.
              <br />
              <span className="small">{CYCLE_PHASE_NOTES[estimate.phase]?.mind}</span>{" "}
              <Link className="text-link-inline" href={`/app/${CYCLE_PHASE_NOTES[estimate.phase]?.tool ?? "breathing"}`}>
                Open {CYCLE_PHASE_NOTES[estimate.phase]?.toolLabel ?? "Guided Breathing"} →
              </Link>
            </div>
          )}

          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Save cycle reflection" />
        </form>

        <RecordList
          title="Cycle reflections"
          records={records}
          empty="No reflections saved yet."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>Period started {text(record.data.start, "—")}</strong>
                {text(record.data.length) && <span className="tag">Cycle {text(record.data.length)} days</span>}
                {text(record.data.mood) && <span className="tag">{text(record.data.mood)}</span>}
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              {text(record.data.symptoms) && <p className="preserve-lines small">{text(record.data.symptoms)}</p>}
              {text(record.data.notes) && <p className="muted small">{text(record.data.notes)}</p>}
            </>
          )}
          actions={(record) => <DeleteEntryButton id={record.id} />}
        />
      </div>
    </div>
  );
}

/* ------------------------------- Life-stage check-in ------------------------- */

export function LifeStageTool() {
  const progress = useProgress();
  const [stage, setStage] = useState<string>(LIFE_STAGES[0].label);
  const [focus, setFocus] = useState<string[]>([]);
  const [distress, setDistress] = useState(5);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const records = progress.recordsFor("life-stage");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (focus.length === 0 && !notes.trim()) {
      setError("Select at least one area or add a short note.");
      return;
    }
    setError("");
    const result = await progress.saveRecord("life-stage", { stage, focus, distress, notes: notes.trim() });
    if (result.ok) {
      setFocus([]);
      setNotes("");
    }
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">Life-stage check-in</h2>
          <p className="muted">
            Name what is affecting you today. This is a reflection tool and does not diagnose the cause of
            symptoms.
          </p>
          <FieldLabel label="Life stage">
            <select value={stage} onChange={(event) => setStage(event.target.value)}>
              {LIFE_STAGES.map((item) => (
                <option key={item.id} value={item.label}>
                  {item.label} — {item.subtitle}
                </option>
              ))}
            </select>
          </FieldLabel>
          <ChipGroup
            legend="What is affecting you today?"
            options={LIFE_STAGE_FOCUS_AREAS}
            selected={focus}
            onChange={setFocus}
          />
          <FieldLabel label={`Overall distress right now: ${distress}/10`}>
            <input
              type="range"
              min="0"
              max="10"
              value={distress}
              onChange={(event) => setDistress(Number(event.target.value))}
            />
          </FieldLabel>
          <FieldLabel label="Anything specific today?" hint="Sleep, triggers, workload, support needs.">
            <textarea rows={3} maxLength={1500} value={notes} onChange={(event) => setNotes(event.target.value)} />
          </FieldLabel>
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Save check-in" />
        </form>

        <RecordList
          title="Life-stage history"
          records={records}
          empty="No life-stage check-ins saved yet."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>{text(record.data.stage, "Check-in")}</strong>
                <span className="tag">Distress {String(record.data.distress ?? "–")}/10</span>
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              {Array.isArray(record.data.focus) && record.data.focus.length > 0 && (
                <p className="muted small">{record.data.focus.join(", ")}</p>
              )}
              {text(record.data.notes) && <p className="small preserve-lines">{text(record.data.notes)}</p>}
            </>
          )}
          actions={(record) => <DeleteEntryButton id={record.id} />}
        />
      </div>
    </div>
  );
}

/* --------------------------------- Perimenopause ----------------------------- */

export function PerimenopauseTool() {
  const progress = useProgress();
  const [focus, setFocus] = useState<string[]>([]);
  const [distress, setDistress] = useState(5);
  const [sleep, setSleep] = useState("6");
  const [notes, setNotes] = useState("");
  const [questions, setQuestions] = useState("");
  const [error, setError] = useState("");
  const records = progress.recordsFor("perimenopause");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (focus.length === 0 && !notes.trim()) {
      setError("Select what is hardest today or add a note.");
      return;
    }
    setError("");
    const result = await progress.saveRecord("perimenopause", {
      focus,
      distress,
      sleep,
      notes: notes.trim(),
      questions: questions.trim(),
    });
    if (result.ok) {
      setFocus([]);
      setNotes("");
      setQuestions("");
    }
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">Perimenopause toolkit snapshot</h2>
          <p className="muted">
            Track what is hardest today, try one calming action and prepare questions for a qualified
            clinician. Persistent or disruptive changes deserve professional attention.
          </p>
          <ChipGroup
            legend="Today's focus areas"
            options={PERIMENOPAUSE_FOCUS_AREAS}
            selected={focus}
            onChange={setFocus}
          />
          <div className="field-row">
            <FieldLabel label={`Distress right now: ${distress}/10`}>
              <input
                type="range"
                min="0"
                max="10"
                value={distress}
                onChange={(event) => setDistress(Number(event.target.value))}
              />
            </FieldLabel>
            <FieldLabel label="Sleep last night (hours)">
              <input
                type="number"
                min="0"
                max="24"
                step="0.5"
                value={sleep}
                onChange={(event) => setSleep(event.target.value)}
              />
            </FieldLabel>
          </div>
          <FieldLabel label="What feels hardest today? (optional)">
            <textarea
              rows={2}
              maxLength={1200}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Work pressure, sleep disruption, mood swings, temperature changes…"
            />
          </FieldLabel>
          <FieldLabel label="Questions for my provider (optional)">
            <textarea
              rows={2}
              maxLength={1200}
              value={questions}
              onChange={(event) => setQuestions(event.target.value)}
            />
          </FieldLabel>
          <div className="button-row">
            <Link href="/app/breathing" className="btn btn-secondary btn-small">
              Open a calming exercise
            </Link>
            <Link href="/app/care-notes" className="btn btn-secondary btn-small">
              Prepare appointment notes
            </Link>
          </div>
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Save snapshot" />
        </form>

        <RecordList
          title="Perimenopause snapshots"
          records={records}
          empty="No snapshots saved yet."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>Snapshot</strong>
                <span className="tag">Distress {String(record.data.distress ?? "–")}/10</span>
                {text(record.data.sleep) && <span className="tag">Sleep {text(record.data.sleep)}h</span>}
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              {Array.isArray(record.data.focus) && record.data.focus.length > 0 && (
                <p className="muted small">{record.data.focus.join(", ")}</p>
              )}
              {text(record.data.notes) && <p className="small preserve-lines">{text(record.data.notes)}</p>}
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

/* --------------------------------- Postpartum -------------------------------- */

export function PostpartumTool() {
  const progress = useProgress();
  const [flags, setFlags] = useState<string[]>([]);
  const [load, setLoad] = useState(6);
  const [hardest, setHardest] = useState("");
  const [helpRequest, setHelpRequest] = useState("");
  const [error, setError] = useState("");
  const records = progress.recordsFor("postpartum");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!hardest.trim() && !helpRequest.trim() && flags.length === 0) {
      setError("Add what feels hardest, a support request, or select what you notice.");
      return;
    }
    setError("");
    const result = await progress.saveRecord("postpartum", {
      flags,
      load,
      hardest: hardest.trim(),
      helpRequest: helpRequest.trim(),
    });
    if (result.ok) {
      setFlags([]);
      setHardest("");
      setHelpRequest("");
    }
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <div className="notice">
          <strong>You do not have to manage everything alone.</strong> Persistent low mood or anxiety deserves
          professional attention. {EMERGENCY_NOTE}
        </div>
        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">Postpartum support snapshot</h2>
          <ChipGroup
            legend="What are you noticing? (optional)"
            options={POSTPARTUM_FLAGS}
            selected={flags}
            onChange={setFlags}
          />
          <FieldLabel label={`Support load today: ${load}/10`}>
            <input
              type="range"
              min="0"
              max="10"
              value={load}
              onChange={(event) => setLoad(Number(event.target.value))}
            />
          </FieldLabel>
          <FieldLabel label="What feels hardest right now?">
            <textarea rows={2} maxLength={1200} value={hardest} onChange={(event) => setHardest(event.target.value)} />
          </FieldLabel>
          <FieldLabel label="A practical request for help" hint="Example: Could you bring dinner on Tuesday so I can rest?">
            <textarea
              rows={2}
              maxLength={1200}
              value={helpRequest}
              onChange={(event) => setHelpRequest(event.target.value)}
            />
          </FieldLabel>
          <div className="button-row">
            <Link href="/app/anchor-plan" className="btn btn-secondary btn-small">
              Open Anchor Plan
            </Link>
            <Link href="/app/quick-relief" className="btn btn-secondary btn-small">
              Quick Relief
            </Link>
          </div>
          {error && (
            <p className="notice notice-error" role="alert">
              {error}
            </p>
          )}
          <SaveBar label="Save snapshot" />
        </form>

        <RecordList
          title="Postpartum snapshots"
          records={records}
          empty="No postpartum snapshots saved yet."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>Support snapshot</strong>
                <span className="tag">Load {String(record.data.load ?? "–")}/10</span>
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              {Array.isArray(record.data.flags) && record.data.flags.length > 0 && (
                <p className="muted small">{record.data.flags.join(", ")}</p>
              )}
              {text(record.data.hardest) && <p className="small preserve-lines">{text(record.data.hardest)}</p>}
              {text(record.data.helpRequest) && (
                <p className="small balanced-quote">
                  <strong>Help request:</strong> {text(record.data.helpRequest)}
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

/* ------------------------------ Relief packs --------------------------------- */

export function ReliefPacksTool() {
  const progress = useProgress();
  const [packIndex, setPackIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [seconds, setSeconds] = useState<number>(WOMEN_RELIEF_PACKS[0].seconds);
  const [running, setRunning] = useState(false);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const pack = WOMEN_RELIEF_PACKS[packIndex];

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  function choosePack(index: number) {
    setPackIndex(index);
    setStep(0);
    setSeconds(WOMEN_RELIEF_PACKS[index].seconds);
    setRunning(false);
    setResponses({});
    setDone(false);
  }

  async function finish() {
    setDone(true);
    setRunning(false);
    await progress.saveRecord("relief-packs", {
      packId: pack.id,
      title: pack.title,
      responses,
      completedAt: Date.now(),
    });
  }

  const current = step < pack.steps.length ? pack.steps[step] : null;
  const records = progress.recordsFor("relief-packs");

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <div className="filter-row" role="tablist" aria-label="Quick relief packs">
          {WOMEN_RELIEF_PACKS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={packIndex === index}
              className={`filter-chip ${packIndex === index ? "is-active" : ""}`}
              onClick={() => choosePack(index)}
            >
              {item.title}
            </button>
          ))}
        </div>

        <section className="card form-card">
          <p className="eyebrow">
            {pack.title} · Step {Math.min(step + 1, pack.steps.length)} of {pack.steps.length}
          </p>
          <h2 className="card-title">{done ? "You completed this pack." : current?.label}</h2>
          {!done && current && (
            <>
              <p className="muted">{current.hint}</p>
              {"tool" in current && current.tool && (
                <Link href={`/app/${current.tool}`} className="btn btn-secondary btn-small">
                  {"toolLabel" in current ? current.toolLabel : "Open tool"} →
                </Link>
              )}
              {"field" in current && current.field && (
                <FieldLabel label="Write it here (saved in this pack only if you finish)">
                  <textarea
                    rows={2}
                    maxLength={800}
                    value={responses[current.field] ?? ""}
                    onChange={(event) =>
                      setResponses((value) => ({ ...value, [current.field as string]: event.target.value }))
                    }
                  />
                </FieldLabel>
              )}
            </>
          )}
          {done && <p className="muted">Saved to this device. You can repeat the pack whenever it helps.</p>}

          {!done && (
            <>
              <div className="timer-row">
                <span className="timer-display" role="timer" aria-live="off">
                  {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={() => {
                    if (seconds === 0) setSeconds(pack.seconds);
                    setRunning((value) => !value);
                  }}
                >
                  {running ? "Pause timer" : seconds === 0 ? "Restart timer" : "Start timer"}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-small"
                  onClick={() => {
                    setRunning(false);
                    setSeconds(pack.seconds);
                  }}
                >
                  Reset timer
                </button>
              </div>
              <div className="button-row">
                {step > 0 && (
                  <button type="button" className="btn btn-secondary" onClick={() => setStep((value) => value - 1)}>
                    ← Previous
                  </button>
                )}
                {step < pack.steps.length - 1 ? (
                  <button type="button" className="btn btn-primary" onClick={() => setStep((value) => value + 1)}>
                    Next step →
                  </button>
                ) : (
                  <button type="button" className="btn btn-primary" onClick={() => void finish()}>
                    Finish & save session
                  </button>
                )}
              </div>
            </>
          )}
        </section>

        <RecordList
          title="Completed packs"
          records={records}
          empty="No completed packs yet."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>{text(record.data.title, "Relief pack")}</strong>
                <span className="tag tag-good">Completed</span>
                <span className="muted small">{formatDateTime(record.updatedAt)}</span>
              </div>
              {record.data.responses &&
                typeof record.data.responses === "object" &&
                Object.entries(record.data.responses as Record<string, string>).map(([key, value]) =>
                  value ? (
                    <p className="small" key={key}>
                      <strong>{key}:</strong> {value}
                    </p>
                  ) : null,
                )}
            </>
          )}
          actions={(record) => <DeleteEntryButton id={record.id} />}
        />
      </div>
    </div>
  );
}

/* ------------------------------ Life-stage circles --------------------------- */

export function LifeStageCirclesTool() {
  const progress = useProgress();
  const [circleId, setCircleId] = useState<string>(LIFE_STAGE_CIRCLES[0].id);
  const [reflection, setReflection] = useState("");
  const circle = LIFE_STAGE_CIRCLES.find((item) => item.id === circleId) ?? LIFE_STAGE_CIRCLES[0];
  const records = progress.recordsFor("life-stage-circles");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!reflection.trim()) return;
    const result = await progress.saveRecord("life-stage-circles", {
      circleId: circle.id,
      title: circle.title,
      prompt: circle.prompt,
      reflection: reflection.trim(),
      visibility: "private",
    });
    if (result.ok) setReflection("");
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <div className="notice">
          <strong>Private reflection only.</strong> Community posting is not enabled yet. Anything you write
          here stays in this browser and is never posted automatically. See{" "}
          <Link href="/app/community" className="text-link-inline">
            Support Circle
          </Link>{" "}
          for planned participation rules.
        </div>
        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">Life-stage circles</h2>
          <p className="muted">Choose a conversation lane and use the prompt as a private reflection.</p>
          <div className="choice-grid">
            {LIFE_STAGE_CIRCLES.map((item) => (
              <label key={item.id} className={`choice-chip ${circleId === item.id ? "is-selected" : ""}`}>
                <input
                  type="radio"
                  name="circle"
                  checked={circleId === item.id}
                  onChange={() => setCircleId(item.id)}
                />
                <span>
                  <span className="choice-title">{item.title}</span>
                  <span className="choice-subtitle">{item.subtitle}</span>
                </span>
              </label>
            ))}
          </div>
          <div className="summary-box">
            <h3>Starter prompt</h3>
            <p>{circle.prompt}</p>
          </div>
          <FieldLabel label="Your private reflection">
            <textarea
              rows={5}
              maxLength={2000}
              value={reflection}
              onChange={(event) => setReflection(event.target.value)}
            />
          </FieldLabel>
          <SaveBar label="Save private reflection" />
        </form>

        <RecordList
          title="Private reflections"
          records={records}
          empty="No reflections saved yet."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>{text(record.data.title, "Circle")}</strong>
                <span className="tag">Private</span>
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              <p className="small preserve-lines">{text(record.data.reflection)}</p>
            </>
          )}
          actions={(record) => <DeleteEntryButton id={record.id} />}
        />
      </div>
    </div>
  );
}

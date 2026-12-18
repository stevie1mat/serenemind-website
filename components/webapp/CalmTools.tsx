"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { THINKING_TRAPS } from "@/lib/mobile/thinkingTraps";
import { LEARN_ITEMS } from "@/lib/mobile/learnContent";
import { EMERGENCY_NOTE, QUICK_RELIEF_TOOLS } from "@/lib/mobile/content";
import { useProgress } from "./LocalProgressProvider";
import {
  DeleteEntryButton,
  FieldLabel,
  RecordList,
  StorageNotice,
  formatDateTime,
  text,
} from "./ui";

function nowMs(): number {
  return Date.now();
}

/* --------------------------------- Breathing --------------------------------- */

export function BreathingTool() {
  const progress = useProgress();
  const [mode, setMode] = useState<"gentle" | "478">("gentle");
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [savedNotice, setSavedNotice] = useState("");
  const total = 120;
  const cycle = mode === "478" ? 19 : 10;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setElapsed((value) => {
        if (value >= total - 1) {
          setRunning(false);
          return total;
        }
        return value + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, total]);

  const position = elapsed % cycle;
  let phase = "A moment for you";
  let remaining = cycle;
  if (mode === "478") {
    if (position < 4) {
      phase = "Breathe in";
      remaining = 4 - position;
    } else if (position < 11) {
      phase = "Hold gently";
      remaining = 11 - position;
    } else {
      phase = "Breathe out";
      remaining = 19 - position;
    }
  } else if (position < 4) {
    phase = "Breathe in";
    remaining = 4 - position;
  } else {
    phase = "Breathe out";
    remaining = 10 - position;
  }
  const displayPhase = elapsed >= total ? "Well done." : running ? phase : "Ready when you are";

  async function logSession() {
    if (elapsed === 0) return;
    const result = await progress.saveRecord("breathing", {
      mode,
      seconds: elapsed,
      completed: elapsed >= total,
      completedAt: Date.now(),
    });
    if (result.ok) setSavedNotice("Session saved on this device.");
  }

  const sessions = progress.recordsFor("breathing");

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <section className="card breathing-card">
          <div className="filter-row" role="tablist" aria-label="Breathing modes">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "gentle"}
              className={`filter-chip ${mode === "gentle" ? "is-active" : ""}`}
              onClick={() => {
                setMode("gentle");
                setElapsed(0);
                setRunning(false);
              }}
            >
              Gentle · 4 in, 6 out
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "478"}
              className={`filter-chip ${mode === "478" ? "is-active" : ""}`}
              onClick={() => {
                setMode("478");
                setElapsed(0);
                setRunning(false);
              }}
            >
              4–7–8 · with hold
            </button>
          </div>
          <p className="muted">
            Breathe comfortably. There is no need to fill your lungs or match the timer perfectly. Stop and
            breathe normally if you feel dizzy or uncomfortable.
          </p>
          <div className="breathing-stage">
            <div
              className={`breathing-orb ${running ? "is-breathing" : ""} ${
                running && phase === "Breathe in" ? "is-inhale" : ""
              }`}
              aria-hidden="true"
            >
              <span>{displayPhase}</span>
              <strong>{elapsed >= total ? "✓" : running ? remaining : "◡"}</strong>
            </div>
            <p className="timer-display" role="timer" aria-live="off">
              {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")} / 2:00
            </p>
          </div>
          <div className="button-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (elapsed >= total) setElapsed(0);
                setRunning((value) => !value);
              }}
            >
              {running
                ? "Pause"
                : elapsed >= total
                  ? "Start again"
                  : elapsed > 0
                    ? "Continue"
                    : "Begin breathing"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setRunning(false);
                setElapsed(0);
              }}
            >
              Reset
            </button>
            {elapsed > 0 && (
              <button type="button" className="btn btn-secondary" onClick={() => void logSession()}>
                Log this session
              </button>
            )}
          </div>
          {savedNotice && (
            <p className="muted small" role="status">
              {savedNotice}
            </p>
          )}
        </section>

        <RecordList
          title="Breathing sessions"
          records={sessions.slice(0, 6)}
          empty="No breathing sessions logged yet."
          renderSummary={(record) => (
            <div className="record-head">
              <strong>{record.data.mode === "478" ? "4–7–8 breathing" : "Gentle breathing"}</strong>
              <span className="tag">{String(record.data.seconds ?? 0)} seconds</span>
              {record.data.completed === true && <span className="tag tag-good">Full session</span>}
              <span className="muted small">{formatDateTime(record.updatedAt)}</span>
            </div>
          )}
          actions={(record) => <DeleteEntryButton id={record.id} />}
        />
      </div>
    </div>
  );
}

/* --------------------------------- Quick relief ------------------------------ */

const SENSES = [
  { count: "5", sense: "things you can see", hint: "Look around and name five things, silently or aloud." },
  { count: "4", sense: "things you can feel", hint: "Notice your feet on the floor, your clothes, or the chair supporting you." },
  { count: "3", sense: "things you can hear", hint: "Listen for nearby sounds and sounds further away." },
  { count: "2", sense: "things you can smell", hint: "Notice a familiar scent, or imagine a comforting one." },
  { count: "1", sense: "thing you can taste", hint: "Notice a taste, or take a small sip of water." },
];

export function QuickReliefTool() {
  const progress = useProgress();
  const [step, setStep] = useState(0);
  const [observed, setObserved] = useState("");
  const [notice, setNotice] = useState("");
  const done = step >= SENSES.length;

  async function finish() {
    const result = await progress.saveRecord("quick-relief", {
      completed: true,
      observed: observed.trim(),
      completedAt: Date.now(),
    });
    if (result.ok) setNotice("Grounding session saved on this device.");
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <div className="notice">
          <strong>If your anxiety is peaking right now, start here.</strong> Move slowly through the steps, or
          open the breathing timer. {EMERGENCY_NOTE}
        </div>
        <section className="card grounding-card">
          <p className="eyebrow">5 · 4 · 3 · 2 · 1 grounding</p>
          <h2 className="card-title">
            {!done ? `${SENSES[step].count} ${SENSES[step].sense}` : "You made space for this moment."}
          </h2>
          <p className="muted">
            {!done
              ? SENSES[step].hint
              : "Notice how you feel, without expecting a particular result. You can repeat this or choose another tool."}
          </p>
          <div className="grounding-dots" role="group" aria-label="Grounding steps">
            {SENSES.map((sense, index) => (
              <button
                key={sense.count}
                type="button"
                aria-label={`Grounding step ${index + 1}: ${sense.count} ${sense.sense}`}
                aria-pressed={step === index}
                className={step === index ? "is-active" : ""}
                onClick={() => setStep(index)}
              >
                {sense.count}
              </button>
            ))}
          </div>
          {!done ? (
            <>
              <FieldLabel label="Optional: write one thing you noticed">
                <textarea
                  rows={2}
                  maxLength={600}
                  value={observed}
                  onChange={(event) => setObserved(event.target.value)}
                />
              </FieldLabel>
              <div className="button-row">
                <button type="button" className="btn btn-primary" onClick={() => setStep((value) => value + 1)}>
                  Next →
                </button>
                {step > 0 && (
                  <button type="button" className="btn btn-secondary" onClick={() => setStep((value) => value - 1)}>
                    ← Back
                  </button>
                )}
                <Link href="/app/breathing" className="btn btn-secondary">
                  Open breathing timer
                </Link>
              </div>
            </>
          ) : (
            <div className="button-row">
              <button type="button" className="btn btn-primary" onClick={() => void finish()}>
                Save session on this device
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setStep(0)}>
                Start again
              </button>
            </div>
          )}
          {notice && (
            <p className="muted small" role="status">
              {notice}
            </p>
          )}
        </section>

        <div className="tool-grid compact-grid">
          {QUICK_RELIEF_TOOLS.map((tool) => (
            <Link key={tool.href} href={tool.href} className="mini-card">
              <h3>{tool.label}</h3>
              <p className="muted small">{tool.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- Thinking traps ----------------------------- */

export function ThinkingTrapsTool() {
  const progress = useProgress();
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [savedFor, setSavedFor] = useState<number | null>(null);
  const records = progress.recordsFor("thinking-traps");

  async function save(trapId: number, title: string) {
    const response = (drafts[trapId] ?? "").trim();
    if (!response) return;
    const result = await progress.saveRecord("thinking-traps", {
      trapId,
      trapTitle: title,
      response,
      savedAt: nowMs(),
    });
    if (result.ok) {
      setSavedFor(trapId);
      setDrafts((current) => ({ ...current, [trapId]: "" }));
    }
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <div className="tool-grid">
          {THINKING_TRAPS.filter((trap) => trap.id !== 10).map((trap) => (
            <article className="card trap-card" key={trap.id}>
              <h2 className="card-title">{trap.title}</h2>
              <p className="muted">{trap.description}</p>
              <div className="summary-box">
                <p className="small">
                  <strong>Anxious thought:</strong> {trap.unbalanced}
                </p>
                <p className="small">
                  <strong>Balanced thought:</strong> {trap.balanced}
                </p>
                <p className="small">
                  <strong>Ask yourself:</strong> {trap.question}
                </p>
              </div>
              <FieldLabel label="Practise a balanced response to your own thought">
                <textarea
                  rows={2}
                  maxLength={600}
                  value={drafts[trap.id] ?? ""}
                  onChange={(event) =>
                    setDrafts((current) => ({ ...current, [trap.id]: event.target.value }))
                  }
                  placeholder="Write a fairer thought that fits your situation."
                />
              </FieldLabel>
              <div className="button-row">
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  disabled={!(drafts[trap.id] ?? "").trim()}
                  onClick={() => void save(trap.id, trap.title)}
                >
                  Save practice
                </button>
                <Link href="/app/journal" className="btn btn-ghost btn-small">
                  Use in Thought Journal →
                </Link>
              </div>
              {savedFor === trap.id && (
                <p className="muted small" role="status">
                  Saved on this device.
                </p>
              )}
            </article>
          ))}
        </div>

        <RecordList
          title="Saved balanced responses"
          records={records}
          empty="No responses saved yet. Try one above."
          renderSummary={(record) => (
            <>
              <div className="record-head">
                <strong>{text(record.data.trapTitle, "Thinking trap")}</strong>
                <span className="muted small">{formatDateTime(record.createdAt)}</span>
              </div>
              <p className="small balanced-quote">{text(record.data.response)}</p>
            </>
          )}
          actions={(record) => <DeleteEntryButton id={record.id} />}
        />
      </div>
    </div>
  );
}

/* --------------------------------- Learn library ----------------------------- */

const LEARN_CATEGORIES = ["All", "Foundations", "Sleep", "Panic", "Relationships", "Work"] as const;

export function LearnLibraryTool() {
  const progress = useProgress();
  const [category, setCategory] = useState<string>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const readRecords = progress.recordsFor("learn");
  const readIds = new Set(readRecords.map((record) => text(record.data.lessonId)));
  const shown = LEARN_ITEMS.filter((item) => category === "All" || item.category === category);
  const current = LEARN_ITEMS.find((item) => item.id === openId);

  async function markRead(lessonId: string, title: string) {
    if (readIds.has(lessonId)) return;
    await progress.saveRecord("learn", { lessonId, title, readAt: Date.now() });
  }

  if (current) {
    return (
      <div className="tool-layout">
        <div className="tool-main">
          <article className="card lesson-article">
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setOpenId(null)}>
              ← All lessons
            </button>
            <p className="eyebrow">
              {current.category} · {current.duration}
            </p>
            <h2 className="lesson-title">{current.title}</h2>
            <p className="muted">{current.summary}</p>
            {current.sections.map((section) => (
              <section key={section.heading} className="lesson-section">
                <h3>{section.heading}</h3>
                <p className="preserve-lines">{section.body}</p>
              </section>
            ))}
            <div className="button-row">
              <button
                type="button"
                className="btn btn-primary"
                disabled={readIds.has(current.id)}
                onClick={() => void markRead(current.id, current.title)}
              >
                {readIds.has(current.id) ? "Marked as read" : "Mark as read on this device"}
              </button>
              <Link href="/app/journal" className="btn btn-secondary">
                Open Thought Journal →
              </Link>
            </div>
            <p className="muted small">
              This lesson is educational and is not a substitute for assessment or treatment by a qualified
              professional.
            </p>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="tool-layout">
      <div className="tool-main">
        <div className="filter-row">
          {LEARN_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              className={`filter-chip ${category === item ? "is-active" : ""}`}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
          <span className="count-badge">{readIds.size} read</span>
        </div>
        <div className="tool-grid">
          {shown.map((item) => (
            <article key={item.id} className="card lesson-card">
              <p className="eyebrow">{item.category}</p>
              <h2 className="card-title">{item.title}</h2>
              <p className="muted">{item.summary}</p>
              <div className="section-row">
                <small className="muted">{item.duration}</small>
                <button type="button" className="btn btn-secondary btn-small" onClick={() => setOpenId(item.id)}>
                  {readIds.has(item.id) ? "Read again" : "Read lesson"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Optional AI companion ------------------------ */

type ChatMessage = { role: "user" | "assistant"; content: string };

export function RenneTool() {
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const messageRef = useRef<HTMLTextAreaElement>(null);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    const content = message.trim();
    if (!content || !consent || busy) return;
    const nextMessages: ChatMessage[] = [...messages, { role: "user", content }];
    setBusy(true);
    setError("");
    setMessages(nextMessages);
    setMessage("");
    try {
      const response = await fetch("/api/renne", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-8) }),
      });
      const data = (await response.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Renne could not respond right now.");
      }
      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    } catch (sendError) {
      setError(
        sendError instanceof Error && sendError.message
          ? sendError.message
          : "Renne is not available right now. Your personal tools still work.",
      );
      setMessages(nextMessages.slice(0, -1));
      setMessage(content);
    } finally {
      setBusy(false);
      messageRef.current?.focus();
    }
  }

  return (
    <div className="tool-layout">
      <div className="tool-main">
        <section className="card form-card">
          <h2 className="card-title">Renne is optional</h2>
          <p className="muted">
            Renne offers a small CBT practice suggestion. It is not a therapist, does not diagnose, and does
            not promise safety or outcomes. All personal tools work without it.
          </p>
          <div className="summary-box">
            <h3>What is sent, and to whom</h3>
            <ul className="plain-list">
              <li>
                <strong>Sent:</strong> the text of this conversation (your messages and Renne&apos;s replies,
                up to the last 8 messages). Nothing else.
              </li>
              <li>
                <strong>Not sent:</strong> your journals, check-ins, goals, fear ladders, coping cards, cycle
                notes or other saved progress. This page does not read them.
              </li>
              <li>
                <strong>To whom:</strong> our server forwards the text to the AI provider configured on the
                server. API keys stay on the server and are never sent to your browser.
              </li>
              <li>
                <strong>Not saved:</strong> the conversation stays in this page and is cleared when you leave.
              </li>
            </ul>
          </div>
          <label className="checkbox-row">
            <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
            <span>I understand what is sent, and I choose to send this message.</span>
          </label>
          {error && (
            <p className="notice notice-error" role="alert">
              {error} You can close this page and use Thought Journal, breathing or other tools instead.
            </p>
          )}
          {messages.length > 0 && (
            <div className="chat-log" aria-live="polite">
              {messages.map((item, index) => (
                <p key={index} className={`chat-message ${item.role}`}>
                  <strong>{item.role === "user" ? "You" : "Renne"}:</strong> {item.content}
                </p>
              ))}
            </div>
          )}
          <form onSubmit={send} className="stack">
            <FieldLabel label="Your message">
              <textarea
                ref={messageRef}
                rows={3}
                maxLength={2000}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Describe a moment you want a small practice step for. Do not include anything you do not want to send."
              />
            </FieldLabel>
            <div className="button-row">
              <button type="submit" className="btn btn-primary" disabled={!consent || !message.trim() || busy}>
                {busy ? "Sending…" : "Send to Renne"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                disabled={busy || messages.length === 0}
                onClick={() => setMessages([])}
              >
                Clear conversation
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

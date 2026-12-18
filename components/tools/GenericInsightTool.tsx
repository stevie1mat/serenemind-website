"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { FreeTool } from "@/lib/tools";

type GenericInsightToolProps = {
  tool: FreeTool;
};

export function GenericInsightTool({ tool }: GenericInsightToolProps) {
  const [answers, setAnswers] = useState<Record<string, number>>(
    Object.fromEntries(tool.questions.map((question) => [question.id, 3]))
  );
  const [context, setContext] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(
    () => Object.values(answers).reduce((sum, value) => sum + value, 0),
    [answers]
  );

  const result = useMemo(() => {
    const sortedBands = [...tool.resultBands].sort((a, b) => b.minScore - a.minScore);
    return sortedBands.find((band) => score >= band.minScore) ?? sortedBands[sortedBands.length - 1];
  }, [score, tool.resultBands]);

  const topDrivers = useMemo(() => {
    return tool.questions
      .filter((question) => (answers[question.id] ?? 0) >= 4)
      .map((question) => question.label)
      .slice(0, 3);
  }, [answers, tool.questions]);

  return (
    <section className="card">
      <h2 className="card-title">Try this check now</h2>
      <p className="muted" style={{ marginBottom: 14 }}>
        Rate each area from 1 to 5. Your result appears instantly with a practical next step. Your answers
        stay in this page and are not saved or uploaded.
      </p>

      <div className="stack">
        {tool.questions.map((question) => (
          <label key={question.id} className="field">
            <span className="field-label">{question.label}</span>
            {question.helper && <span className="field-hint">{question.helper}</span>}
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={answers[question.id] ?? 3}
              onChange={(event) =>
                setAnswers((prev) => ({
                  ...prev,
                  [question.id]: Number(event.target.value),
                }))
              }
            />
            <span className="field-hint">Current: {answers[question.id] ?? 3}/5</span>
          </label>
        ))}

        <label className="field">
          <span className="field-label">Optional context (stays in this page)</span>
          <textarea
            rows={3}
            value={context}
            onChange={(event) => setContext(event.target.value)}
            placeholder="Add specific details to make your result more useful."
          />
        </label>

        <div>
          <button type="button" onClick={() => setSubmitted(true)} className="btn btn-primary">
            See my result
          </button>
        </div>
      </div>

      {submitted && (
        <div className="summary-box" role="status" aria-live="polite">
          <p className="eyebrow">Result profile</p>
          <h3 style={{ margin: "0 0 6px", fontSize: 24 }}>{result.title}</h3>
          <p className="muted">{result.summary}</p>
          <p className="muted">
            <strong>Score:</strong> {score}/{tool.questions.length * 5}
          </p>
          {topDrivers.length > 0 && (
            <p className="muted">
              <strong>Top stress drivers:</strong> {topDrivers.join(", ")}.
            </p>
          )}
          {context.trim().length > 0 && (
            <p className="muted">
              <strong>Your context noted:</strong> {context.trim().slice(0, 180)}
              {context.trim().length > 180 ? "..." : ""}
            </p>
          )}
          <ul className="plain-list">
            {result.actions.map((action) => (
              <li key={action}>{action}</li>
            ))}
          </ul>
          <div className="button-row">
            <Link href="/app" className="btn btn-primary">
              Open free CBT tools
            </Link>
            <Link href="/tools" className="btn btn-secondary">
              Try another check
            </Link>
          </div>
          <p className="muted small" style={{ marginTop: 10 }}>
            This is an educational self-help reflection, not a diagnosis. To save progress on your device,
            use the webapp tools.
          </p>
        </div>
      )}
    </section>
  );
}

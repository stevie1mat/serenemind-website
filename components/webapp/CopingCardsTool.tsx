"use client";

import { useMemo, useState } from "react";
import { COPING_CATEGORIES, SUGGESTED_COPING_CARDS } from "@/lib/mobile/content";
import { useProgress } from "./LocalProgressProvider";
import {
  DeleteEntryButton,
  FieldLabel,
  SaveBar,
  StorageNotice,
  formatDate,
  text,
} from "./ui";

export function CopingCardsTool() {
  const progress = useProgress();
  const [category, setCategory] = useState<string>("General");
  const [content, setContent] = useState("");
  const [filter, setFilter] = useState("All");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [formError, setFormError] = useState("");
  const [editingId, setEditingId] = useState<string | undefined>();

  const records = progress.recordsFor("coping-cards");
  const filtered = useMemo(
    () =>
      [...records]
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .filter((record) => filter === "All" || text(record.data.category) === filter)
        .filter((record) => !onlyFavorites || record.data.favorite === true),
    [records, filter, onlyFavorites],
  );

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!content.trim()) {
      setFormError("Write a short coping statement first.");
      return;
    }
    setFormError("");
    await progress.saveRecord(
      "coping-cards",
      {
        category,
        statement: content.trim(),
        favorite: false,
      },
      editingId,
    );
    setContent("");
    setEditingId(undefined);
  }

  async function toggleFavorite(id: string, current: boolean) {
    const record = records.find((item) => item.id === id);
    if (!record) return;
    await progress.saveRecord("coping-cards", { ...record.data, favorite: !current }, id);
  }

  return (
    <div className="tool-layout">
      <StorageNotice />
      <div className="tool-main">
        <form className="card form-card" onSubmit={submit}>
          <h2 className="card-title">{editingId ? "Edit coping card" : "New coping card"}</h2>
          <p className="muted">
            Write a statement that feels believable and kind. Save it on this device so you can return to it
            in a hard moment.
          </p>
          <FieldLabel label="Category">
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {COPING_CATEGORIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </FieldLabel>
          <FieldLabel label="Coping statement">
            <textarea
              rows={3}
              maxLength={400}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="e.g. I can handle this. This feeling will pass."
            />
          </FieldLabel>
          {!content && (
            <div className="suggestions">
              <p className="field-hint">Need inspiration? Press a statement to use it.</p>
              <div className="chip-row">
                {(SUGGESTED_COPING_CARDS[category] ?? []).map((suggestion) => (
                  <button
                    type="button"
                    key={suggestion}
                    className="suggestion-chip"
                    onClick={() => setContent(suggestion)}
                  >
                    “{suggestion}”
                  </button>
                ))}
              </div>
            </div>
          )}
          {formError && (
            <p className="notice notice-error" role="alert">
              {formError}
            </p>
          )}
          <SaveBar label={editingId ? "Update card" : "Save card"} />
          {editingId && (
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={() => {
                setEditingId(undefined);
                setContent("");
              }}
            >
              Cancel edit
            </button>
          )}
        </form>

        <section className="card">
          <div className="section-row">
            <h2 className="card-title">Your coping cards</h2>
            <span className="count-badge">{records.length} saved</span>
          </div>
          <div className="filter-row">
            {["All", ...COPING_CATEGORIES].map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-chip ${filter === item ? "is-active" : ""}`}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
            <label className="checkbox-inline">
              <input
                type="checkbox"
                checked={onlyFavorites}
                onChange={(event) => setOnlyFavorites(event.target.checked)}
              />
              Favourites only
            </label>
          </div>

          {filtered.length === 0 ? (
            <p className="muted">No cards here yet. Create one above or change the filter.</p>
          ) : (
            <div className="coping-grid">
              {filtered.map((record) => (
                <article key={record.id} className="coping-card">
                  <div className="record-head">
                    <span className="tag">{text(record.data.category, "General")}</span>
                    {record.data.favorite === true && <span className="tag tag-good">★ Favourite</span>}
                    <span className="muted small">{formatDate(record.createdAt)}</span>
                  </div>
                  <p className="coping-text">{text(record.data.statement)}</p>
                  <div className="button-row">
                    <button
                      type="button"
                      className="btn btn-secondary btn-small"
                      aria-pressed={record.data.favorite === true}
                      onClick={() => void toggleFavorite(record.id, record.data.favorite === true)}
                    >
                      {record.data.favorite === true ? "Remove favourite" : "Favourite"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-small"
                      onClick={() => {
                        setEditingId(record.id);
                        setCategory(text(record.data.category, "General"));
                        setContent(text(record.data.statement));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      Edit
                    </button>
                    <DeleteEntryButton id={record.id} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

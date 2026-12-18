"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Lock, ArrowUpRight } from "lucide-react";
import { GroundingMoment } from "./GroundingMoment";
import { putRecord } from "@/lib/local/db";

const MOODS = [
  { icon: "☀", label: "Great" }, { icon: "◡", label: "Good" },
  { icon: "—", label: "Okay" }, { icon: "☁", label: "Bad" }, { icon: "☂", label: "Awful" },
];
export function WebappPreview() {
  const [mood, setMood] = useState("");
  const [anxiety, setAnxiety] = useState(4);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!mood || saving) return;
    setSaving(true); setMessage("");
    try {
      const now = Date.now();
      await putRecord({id:crypto.randomUUID(),tool:"check-in",createdAt:now,updatedAt:now,data:{mood,anxiety,sleep:"",symptoms:[],triggers:"",notes:"",helped:""}});
      setSaved(true); setMessage("Your check-in is saved on this device.");
    } catch { setMessage("Couldn’t save in this browser. Please try again or check your storage settings."); }
    finally { setSaving(false); }
  }
  return <div className="landing-practice-grid">
    <form className="practice-card" onSubmit={save}>
      <h3>How are you, really?</h3>
      <p className="practice-description">Pick what feels closest.</p>
      <fieldset className="landing-moods"><legend className="sr-only">Choose your mood</legend>
        {MOODS.map(item => <label key={item.label} className={mood === item.label ? "is-selected" : ""}>
          <input type="radio" name="landing-mood" value={item.label} checked={mood === item.label} onChange={() => {setMood(item.label);setSaved(false);setMessage("");}} required />
          <span aria-hidden="true">{item.icon}</span><small>{item.label}</small>
        </label>)}
      </fieldset>
      <label className="landing-anxiety">Anxiety right now <strong>{anxiety}/10</strong>
        <input type="range" min="0" max="10" value={anxiety} onChange={event => {setAnxiety(Number(event.target.value));setSaved(false);setMessage("");}} />
      </label>
      <div className="anxiety-scale"><span>At ease</span><span>Very anxious</span></div>
      <button className="btn btn-primary" type="submit" disabled={!mood || saving || saved}>{saved && <Check size={16} aria-hidden="true" />}{saving ? "Saving…" : saved ? "Check-in saved" : "Save my check-in"}</button>
      <p className="practice-status" role="status">{message || <><Lock size={12} aria-hidden="true" /> Saved only on this device.</>}</p>
      <Link className="practice-link" href="/app/check-in">Your check-in history <ArrowUpRight size={15} aria-hidden="true" /></Link>
    </form>
    <GroundingMoment />
  </div>;
}

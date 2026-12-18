"use client";

import { useState } from "react";
import { Eye, Hand, Ear, Check, RotateCcw } from "lucide-react";

const STEPS = [
  { count: "3", icon: Eye, title: "Notice three things you can see.", hint: "A color, a shape, a patch of light.", action: "I noticed three things" },
  { count: "2", icon: Hand, title: "Notice two things you can feel.", hint: "Your feet on the floor. The fabric of your sleeve.", action: "I noticed two things" },
  { count: "1", icon: Ear, title: "Notice one thing you can hear.", hint: "A nearby sound, or one in the distance.", action: "I noticed one thing" },
];

export function GroundingMoment() {
  const [step, setStep] = useState(0);
  const finished = step === STEPS.length;
  const current = STEPS[Math.min(step, STEPS.length - 1)];
  const Icon = finished ? Check : current.icon;
  return <section className="practice-card grounding-card" aria-label="A short grounding exercise">
    <h3>Find your feet, right here.</h3>
    <p className="practice-description">Notice what’s around you. Take your time.</p>
    <div className="grounding-exercise">
      <ol className="grounding-steps" aria-label="Exercise progress">{STEPS.map((item, index) => <li key={item.count} aria-current={!finished && index === step ? "step" : undefined} className={index < step ? "is-done" : ""}><span>{index < step ? <Check size={14} aria-hidden="true" /> : item.count}</span>{["See", "Feel", "Hear"][index]}</li>)}</ol>
      <div className="grounding-symbol" aria-hidden="true"><Icon size={30} /></div>
      <div className="grounding-prompt" role="status" aria-live="polite"><h4>{finished ? "You made a little room." : current.title}</h4><p>{finished ? "Stay a moment, or move on when you’re ready." : current.hint}</p></div>
      {finished ? <button className="btn btn-secondary" onClick={() => setStep(0)} type="button"><RotateCcw size={15} aria-hidden="true" /> Try again</button> : <button className="btn btn-primary" onClick={() => setStep(value => value + 1)} type="button">{current.action}</button>}
      {!finished && <button className="grounding-skip" type="button" onClick={() => setStep(value => value + 1)}>Skip this sense</button>}
    </div>
  </section>;
}

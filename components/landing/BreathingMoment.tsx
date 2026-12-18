"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

const PACES = [
  { id: "3-3", inhale: 3, exhale: 3 },
  { id: "4-4", inhale: 4, exhale: 4 },
  { id: "4-6", inhale: 4, exhale: 6 },
];
export function BreathingMoment() {
  const [paceId, setPaceId] = useState("4-6");
  const pace = PACES.find(item => item.id === paceId)!;
  const inhaleMs = pace.inhale * 1000;
  const exhaleMs = pace.exhale * 1000;
  const cycleMs = inhaleMs + exhaleMs;
  const duration = cycleMs * 3;
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const complete = elapsed >= duration;
  const cycle = elapsed % cycleMs;
  const inhale = cycle < inhaleMs;
  useEffect(() => {
    if (!running || complete) return;
    let frame: number;
    let previous = performance.now();
    let accumulated = 0;
    function tick(now: number) {
      accumulated += now - previous;
      previous = now;
      if (accumulated >= 40) {
        const delta = accumulated;
        accumulated = 0;
        setElapsed(value => Math.min(duration, value + delta));
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, complete, duration]);
  const phase = complete ? "Well done" : running ? inhale ? "Breathe in" : "Breathe out" : elapsed ? "Paused" : "Ready?";
  const progress = elapsed / duration;
  const circumference = 2 * Math.PI * 80;
  const angle = progress * Math.PI * 2 - Math.PI / 2;
  const expansion = complete || !elapsed ? 0 : inhale ? cycle / inhaleMs : 1 - (cycle - inhaleMs) / exhaleMs;
  const phaseSeconds = Math.ceil((inhale ? inhaleMs - cycle : cycleMs - cycle) / 1000);
  function toggle() {
    if (complete) { setElapsed(0); setRunning(true); }
    else setRunning(value => !value);
  }
  return <div className="breathing-moment breathing-simple">
    <fieldset className="breath-pace-options">
      <legend>Breathing pace · in / out</legend>
      <div className="breath-pace-segments">
        {PACES.map(item => <label key={item.id} className={paceId === item.id ? "is-selected" : ""}>
          <input type="radio" name="breathing-pace" value={item.id} checked={paceId === item.id}
            aria-label={`${item.inhale} seconds in, ${item.exhale} seconds out`}
            onChange={() => { setPaceId(item.id); setRunning(false); setElapsed(0); }} />
          <span>{item.inhale}s / {item.exhale}s</span>
        </label>)}
      </div>
    </fieldset>
    <div className="breath-dial">
      <div className="breath-bloom" style={{transform:`scale(${.82 + expansion * .24})`}} aria-hidden="true" />
      <svg viewBox="0 0 184 184" aria-hidden="true">
        <circle className="breath-track" cx="92" cy="92" r="80" />
        <circle className="breath-progress" cx="92" cy="92" r="80" strokeDasharray={circumference} strokeDashoffset={circumference * (1-progress)} transform="rotate(-90 92 92)" />
        <circle className="breath-thumb" cx={92 + 80 * Math.cos(angle)} cy={92 + 80 * Math.sin(angle)} r="5" />
      </svg>
      <div className="breath-dial-label"><span role="status">{phase}</span><small>{complete ? "Complete" : running || elapsed ? `${phaseSeconds}s` : "3 gentle breaths"}</small></div>
    </div>
    <div className="moment-controls">
      <button type="button" onClick={toggle} className="btn btn-primary">{running && !complete ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}{complete ? "Again" : running ? "Pause" : elapsed ? "Resume" : "Start breathing"}</button>
      {(elapsed > 0 || running) && <button type="button" className="moment-reset" aria-label="Reset breathing" onClick={() => { setRunning(false); setElapsed(0); }}><RotateCcw size={17} /></button>}
    </div>
    <p className="moment-hint">Follow only if comfortable. Stop if dizzy or breathless.</p>
  </div>;
}

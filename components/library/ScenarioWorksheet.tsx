"use client";

import { useState } from "react";
import Link from "next/link";
import type { Scenario } from "@/lib/library/scenarios";

export function ScenarioWorksheet({scenario}:{scenario:Scenario}) {
  const [values,setValues]=useState({situation:"",thought:"",balanced:"",step:""});
  const [message,setMessage]=useState("");
  const fields=[
    {id:"situation" as const,label:"What happened?",placeholder:"Describe one specific moment, in your own words."},
    {id:"thought" as const,label:"What went through your mind?",placeholder:"A prediction, a rule or a judgement you noticed."},
    {id:"balanced" as const,label:"What else could be true?",placeholder:"Consider the facts, what is uncertain and a fairer response."},
    {id:"step" as const,label:"One small next step",placeholder:"Choose something realistic. You can also decide to pause."},
  ];
  async function copy(){
    try{
      await navigator.clipboard.writeText(`${scenario.title}\n\n`+fields.map(field=>`${field.label}\n${values[field.id]||"—"}`).join("\n\n"));
      setMessage("Copied. Keep your notes somewhere private.");
    }catch{setMessage("Copy is unavailable in this browser. You can select and copy your notes instead.");}
  }
  return <section className="card form-card" aria-label="Your private worksheet">
    <h2>Make this about your own experience.</h2>
    <p className="muted">Optional notes, held only in this open page. They are not saved or uploaded.</p>
    {fields.map(field=><label className="field" key={field.id}><span className="field-label">{field.label}</span><textarea rows={3} maxLength={3000} value={values[field.id]} placeholder={field.placeholder} onChange={event=>{setValues(current=>({...current,[field.id]:event.target.value}));setMessage("");}} /></label>)}
    <div className="button-row"><button type="button" className="btn btn-primary" disabled={!Object.values(values).some(value=>value.trim())} onClick={()=>void copy()}>Copy my reflection</button><Link href={`/app/${scenario.tool}`} className="btn btn-secondary">Open the related tool</Link></div>
    <p className="small" role="status">{message||"Leaving or refreshing clears these fields. Copy anything you want to keep."}</p>
  </section>;
}

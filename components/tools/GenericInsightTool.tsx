"use client";
import {useState} from 'react';
import Link from 'next/link';
import type {FreeTool} from '@/lib/tools';
export function GenericInsightTool({tool}:{tool:FreeTool}){
 const exercise=tool.exercise;
 const [notes,setNotes]=useState(['','','']);
 const [submitted,setSubmitted]=useState(false);
 if(!exercise)return null;
 return <section className="card"><h2>Your next-step plan</h2><p>Optional notes, held only in this open page. They are not saved or uploaded.</p>
 {exercise.prompts.map((prompt,index)=><label className="field" key={prompt}><span className="field-label">{prompt}</span><textarea rows={3} maxLength={3000} value={notes[index]} onChange={event=>{setNotes(current=>current.map((value,i)=>i===index?event.target.value:value));setSubmitted(false);}}/></label>)}
 <button className="btn btn-primary" type="button" disabled={!notes.some(note=>note.trim())} onClick={()=>setSubmitted(true)}>Review my plan</button>
 {submitted&&<div className="summary-box" role="status"><h3>Your reflection</h3>{notes.map((note,index)=>note.trim()?<p key={index}><strong>{exercise.prompts[index]}</strong><br/>{note}</p>:null)}<p>{exercise.step}</p><p className="small">{exercise.limit}</p><Link className="text-link-inline" href={exercise.href}>Continue in the related tool →</Link></div>}
 </section>;
}

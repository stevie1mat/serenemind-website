"use client";

import {useEffect,useState} from "react";
import Link from "next/link";

type Item={id:string;title:string;topic:string;topicId:string};
export function ContentLibrary({items}:{items:Item[]}){
 const [kind,setKind]=useState("all"),[query,setQuery]=useState(""),[page,setPage]=useState(0),[topicId,setTopicId]=useState("");
 useEffect(()=>{const topic=new URLSearchParams(window.location.search).get("topic");if(topic)setTopicId(topic);},[]);
 const results=items.flatMap(item=>[
  {...item,kind:"worksheet",label:`Worksheet: ${item.title}`,href:`/worksheets/${item.id}`},
  {...item,kind:"article",label:`${item.title}`,href:`/articles/${item.id}`}
 ]).filter(item=>(!topicId||item.topicId===topicId)&&(kind==="all"||kind===item.kind)&&`${item.title} ${item.topic}`.toLowerCase().includes(query.toLowerCase().trim()));
 const pageCount=Math.max(1,Math.ceil(results.length/12));
 const safePage=Math.min(page,pageCount-1);
 return <>
  <div className="library-controls">
   {topicId&&<p>{items.find(item=>item.topicId===topicId)?.topic} <button type="button" className="filter-chip" onClick={()=>{setTopicId("");setPage(0);}}>Show all topics</button></p>}
   <div className="filter-row" role="group" aria-label="Content type">{[["all","All resources"],["worksheet","Worksheets"],["article","Articles"]].map(([id,label])=><button key={id} type="button" className={`filter-chip ${kind===id?"is-active":""}`} aria-pressed={kind===id} onClick={()=>{setKind(id);setPage(0);}}>{label}</button>)}</div>
   <label className="field"><span className="field-label">Find a situation or topic</span><input type="search" value={query} onChange={event=>{setQuery(event.target.value);setPage(0);}} placeholder="Try boundaries, cycle, motherhood…" /></label>
  </div>
  <p className="muted" role="status">{results.length} {results.length===1?"resource":"resources"}{results.length?` · Page ${safePage+1} of ${pageCount}`:""}</p>
  <div className="guide-grid">{results.slice(safePage*12,safePage*12+12).map(item=><article className="card guide-card" key={`${item.id}-${item.kind}`}><p className="eyebrow">{item.topic} · {item.kind==="article"?"Article":"Worksheet"}</p><h2><Link href={item.href}>{item.label}</Link></h2><Link href={item.href} className="text-link-inline">Open this {item.kind==="article"?"guide":"worksheet"} →</Link></article>)}</div>
  <div className="button-row library-pagination"><button className="btn btn-secondary" type="button" disabled={safePage===0} onClick={()=>setPage(value=>value-1)}>Previous</button><button className="btn btn-secondary" type="button" disabled={safePage+1>=pageCount} onClick={()=>setPage(value=>value+1)}>Next</button></div>
 </>;
}

"use client";
import {useState} from 'react';

export function ShareSite(){
 const [message,setMessage]=useState('');
 async function share(){
  const data={title:'SereneMind CBT for Women',text:'Free CBT-informed tools for mood, anxious thoughts and everyday wellbeing.',url:'https://serenemindcbt.com/'};
  try{
   if(navigator.share){await navigator.share(data);setMessage('');}
   else if(navigator.clipboard){await navigator.clipboard.writeText(data.url);setMessage('Link copied.');}
   else setMessage('Share this link: https://serenemindcbt.com/');
  }catch(error){if(!(error instanceof DOMException&&error.name==='AbortError'))setMessage('Share this link: https://serenemindcbt.com/');}
 }
 return <div className="landing-share"><button type="button" className="quiet-link" onClick={()=>void share()}>Share these free tools</button><span role="status" aria-live="polite">{message}</span></div>;
}

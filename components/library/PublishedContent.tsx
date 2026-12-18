import Link from 'next/link';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {ScenarioWorksheet} from './ScenarioWorksheet';
import {getEditorial} from '@/lib/library/editorial';
import {scenarios,type Scenario} from '@/lib/library/scenarios';
import {siteConfig} from '@/lib/site';

export const contentDate='2026-12-18';
const methodUrl='https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/thought-record/';
const healthSources:Record<string,{title:string;url:string}>={
 'cycle-reflection':{title:'NHS: PMS and getting help for symptoms',url:'https://www.nhs.uk/conditions/pre-menstrual-syndrome/'},
 'postpartum-adjustment':{title:'NHS: Postnatal depression and seeking support',url:'https://www.nhs.uk/mental-health/conditions/postnatal-depression/'},
 perimenopause:{title:'NHS: Menopause and perimenopause symptoms',url:'https://www.nhs.uk/conditions/menopause-and-perimenopause/symptoms/'},
};
export function ContentSources({scenario}:{scenario:Scenario}){
 const health=healthSources[scenario.topicId];
 return <section className="content-sources"><h2>Background and further reading</h2><p>The reflection format is informed by thought-record self-help. The example and suggested language on this page are original illustrations, not an NHS exercise, clinical protocol or patient story.</p><ul><li><a href={methodUrl}>NHS Every Mind Matters: thought records</a></li>{health&&<li><a href={health.url}>{health.title}</a> — for health information and when to seek care; this reflection does not identify the cause of symptoms.</li>}</ul><p className="small">By <Link href="/about">SereneMind CBT</Link> · Published <time dateTime={contentDate}>18 December 2026</time>. Produced with AI assistance; not independently clinically reviewed. Sources do not imply endorsement.</p></section>;
}
export function ContentSchema({scenario,worksheet=false}:{scenario:Scenario;worksheet?:boolean}){
 const path=`/${worksheet?'worksheets':'articles'}/${scenario.id}`,url=siteConfig.url+path;
 const graph=[{'@type':worksheet?'WebPage':'Article','@id':url,headline:worksheet?`${scenario.title}: reflection worksheet`:scenario.title,name:scenario.title,description:worksheet?`Complete a private reflection for ${scenario.title.toLowerCase()}.`:`Practical steps for ${scenario.title.toLowerCase()}, with an example thought and a balanced response.`,url,mainEntityOfPage:url,datePublished:contentDate,dateModified:contentDate,inLanguage:'en',author:{'@type':'Organization',name:siteConfig.name,url:siteConfig.url+'/about'},publisher:{'@type':'Organization',name:siteConfig.name,url:siteConfig.url},isPartOf:{'@id':siteConfig.url+'/#website'},...(!worksheet?{image:siteConfig.url+'/opengraph-image'}:{})},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:siteConfig.url},{'@type':'ListItem',position:2,name:scenario.topic,item:`${siteConfig.url}/topics/${scenario.topicId}`},{'@type':'ListItem',position:3,name:worksheet?'Reflection worksheet':scenario.title,item:url}]}];
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}}/>;
}
export function ContentSafety({scenario}:{scenario:Scenario}){
 return <p className="small">Educational self-help, not diagnosis or treatment. {scenario.topicId==='postpartum-adjustment'?'If you are struggling to cope after birth, contact a qualified healthcare professional; you do not need to finish an exercise first. ':''}{['relationships','family-expectations','money-worries'].includes(scenario.topicId)?'A boundary script is not a solution to abuse, threats or coercion; seek appropriate independent support rather than testing a confrontation. ':''}For persistent, severe or disruptive symptoms, speak with a qualified professional. If you are in immediate danger, contact local emergency services.</p>;
}
export function ScenarioContent({scenario,worksheet=false}:{scenario:Scenario;worksheet?:boolean}){
 const copy=getEditorial(scenario.id);
 const related=scenarios.filter(item=>item.topicId===scenario.topicId&&item.id!==scenario.id).slice(0,3);
 return <div className="page-shell" data-scene={worksheet?'pond':'garden'}><Header/><main id="main-content"><ContentSchema scenario={scenario} worksheet={worksheet}/>
  <section className="page-hero"><div className="container-page content-narrow"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/content-library">Articles & worksheets</Link><span>/</span><Link href={`/topics/${scenario.topicId}`}>{scenario.topic}</Link></nav><p className="eyebrow">{worksheet?'Private reflection worksheet':'Everyday self-help guide'} · {scenario.topic}</p><h1>{scenario.title}{worksheet?': reflection worksheet':''}</h1><p>{worksheet?'Work through this situation in your own words. No account or score.':copy.insight}</p></div></section>
  <article className="content-page"><div className="container-page content-narrow">
   {worksheet?<><section className="card"><h2>A worked example before you begin</h2><p>These are illustrative words, not assumptions about your experience. Keep what fits and leave the rest.</p><dl className="draft-example"><dt>A thought that might appear</dt><dd>{scenario.thought}</dd><dt>A more balanced response</dt><dd>{copy.balanced}</dd><dt>A useful question</dt><dd>{copy.question}</dd></dl></section><ScenarioWorksheet scenario={scenario}/><h2>How to use your reflection</h2><p>Describe a single event, then separate what you observed from the meaning you attached to it. You can recognise an unfair or difficult situation without blaming yourself or forcing a positive interpretation. The aim is a workable response, not a particular feeling.</p><h2>A next step to consider</h2><p>{scenario.action}</p><p>Make the action small enough to fit your circumstances. You can change it, ask for support or decide that now is not a helpful time for reflection.</p><Link className="text-link-inline" href={`/articles/${scenario.id}`}>Read the guide for this situation →</Link></>:<>
   <section className="card"><h2>A thought you might notice</h2><blockquote>“{scenario.thought}”</blockquote><p>This fictional example separates a situation from an interpretation. You may have a different thought, mixed feelings or a practical problem that needs support rather than reframing.</p></section>
   <h2>Check the interpretation</h2><p>{copy.question}</p><p>Write down what you directly know before filling in the missing explanation. Include evidence that the situation is genuinely difficult. A balanced perspective can acknowledge that difficulty without turning it into a judgment about your entire character or future.</p>
   <h2>A balanced response</h2><blockquote>“{copy.balanced}”</blockquote><p>Use this as an example to adapt, not a sentence you must believe immediately. If it does not fit the facts, write a more accurate version in your own language.</p>
   <h2>One practical step</h2><p>{scenario.action}</p><h3>Words you could try</h3><blockquote>“{copy.script}”</blockquote><p>This may be a private reminder or language to use with another person. Adjust it for your relationship, responsibilities and safety. Another person’s response remains outside your control.</p>
   <h2>What to notice afterwards</h2><p>Record what you actually tried and what happened, even if it was less tidy than you hoped. Ask the same question again: {copy.question} A useful outcome may be clearer information, a named limit or an appropriate request for help; it does not have to be immediate calm.</p>
   <Link href={`/worksheets/${scenario.id}`} className="btn btn-primary">Try the private worksheet</Link><p className="small">Four optional fields. Notes stay only in the open page unless you copy them.</p>
   <h2>If the thought returns</h2><p>You do not need to restart the entire exercise every time. Reuse the response if it still fits, or check whether new information changes your next step. If reflection becomes repeated checking or self-criticism, stop and choose a practical action or appropriate support instead.</p>
   </>}
   <ContentSafety scenario={scenario}/><ContentSources scenario={scenario}/>
   <details className="card more-details"><summary>More in {scenario.topic.toLowerCase()}</summary><ul>{related.map(item=><li key={item.id}><Link href={`/${worksheet?'worksheets':'articles'}/${item.id}`}>{item.title}{worksheet?' worksheet':''}</Link></li>)}</ul><Link className="text-link-inline" href={`/topics/${scenario.topicId}`}>All guides and worksheets in this topic →</Link></details>
  </div></article>
 </main><Footer compact/></div>;
}

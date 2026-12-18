import Link from 'next/link';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {ScenarioWorksheet} from './ScenarioWorksheet';
import {getActionPlan} from '@/lib/library/action-plans';
import {topicGuidance} from '@/lib/library/topic-guidance';
import {getEditorial} from '@/lib/library/editorial';
import {scenarios,type Scenario} from '@/lib/library/scenarios';
import {siteConfig} from '@/lib/site';

export const contentDate='2026-12-18';
const methodUrl='https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/thought-record/';
const healthSources:Record<string,{title:string;url:string}>={
 'cycle-reflection':{title:'NHS: PMS and getting help for symptoms',url:'https://www.nhs.uk/conditions/pre-menstrual-syndrome/'},
 'postpartum-adjustment':{title:'NHS: Postnatal depression and seeking support',url:'https://www.nhs.uk/mental-health/conditions/postnatal-depression/'},
 'sleep-wind-down':{title:'NHS: Insomnia and when to seek help',url:'https://www.nhs.uk/conditions/insomnia/'},
 'body-kindness':{title:'NHS: Eating disorders and support',url:'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/eating-disorders/overview/'},
 loneliness:{title:'NHS: Getting help with loneliness',url:'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/feeling-lonely/'},
 perimenopause:{title:'NHS: Menopause and perimenopause symptoms',url:'https://www.nhs.uk/conditions/menopause-and-perimenopause/symptoms/'},
};
export function ContentSources({scenario}:{scenario:Scenario}){
 const health=healthSources[scenario.topicId];
 return <section className="content-sources"><h2>Background and further reading</h2><p>The reflection format is informed by thought-record self-help. The example and suggested language on this page are original illustrations, not an NHS exercise, clinical protocol or patient story.</p><ul><li><a href={methodUrl}>NHS Every Mind Matters: thought records</a></li>{health&&<li><a href={health.url}>{health.title}</a> — for health information and when to seek care; this reflection does not identify the cause of symptoms.</li>}</ul><p className="small">By <Link href="/about">SereneMind CBT</Link> · Published <time dateTime={contentDate}>18 December 2026</time>. Produced with AI assistance; not independently clinically reviewed. Sources do not imply endorsement.</p></section>;
}
export function ContentSchema({scenario,worksheet=false}:{scenario:Scenario;worksheet?:boolean}){
 const plan=getActionPlan(scenario.id);
 const path=`/${worksheet?'worksheets':'articles'}/${scenario.id}`,url=siteConfig.url+path;
 const graph=[{'@type':worksheet?'WebPage':'Article','@id':url,headline:worksheet?`${plan.title}: Worksheet`:plan.title,name:worksheet?`${plan.title}: Worksheet`:plan.title,description:worksheet?`Complete a private reflection for ${scenario.title.toLowerCase()}.`:`Practical steps for ${scenario.title.toLowerCase()}, with an example thought and a balanced response.`,url,mainEntityOfPage:url,datePublished:contentDate,dateModified:contentDate,inLanguage:'en',author:{'@type':'Organization',name:siteConfig.name,url:siteConfig.url+'/about'},publisher:{'@type':'Organization',name:siteConfig.name,url:siteConfig.url},isPartOf:{'@id':siteConfig.url+'/#website'},...(!worksheet?{image:siteConfig.url+'/opengraph-image'}:{})},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:siteConfig.url},{'@type':'ListItem',position:2,name:scenario.topic,item:`${siteConfig.url}/topics/${scenario.topicId}`},{'@type':'ListItem',position:3,name:worksheet?'Reflection worksheet':scenario.title,item:url}]}];
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}}/>;
}
export function ContentSafety({scenario}:{scenario:Scenario}){
 return <p className="small">Educational self-help, not diagnosis or treatment. {scenario.topicId==='postpartum-adjustment'?'If you are struggling to cope after birth, contact a qualified healthcare professional; you do not need to finish an exercise first. ':''}{['relationships','family-expectations','money-worries'].includes(scenario.topicId)?'A boundary script is not a solution to abuse, threats or coercion; seek appropriate independent support rather than testing a confrontation. ':''}For persistent, severe or disruptive symptoms, speak with a qualified professional. If you are in immediate danger, contact local emergency services.</p>;
}
export function ScenarioContent({scenario,worksheet=false}:{scenario:Scenario;worksheet?:boolean}){
 const copy=getEditorial(scenario.id),plan=getActionPlan(scenario.id);
 const siblings=scenarios.filter(item=>item.topicId===scenario.topicId&&item.id!==scenario.id);
 const position=scenarios.filter(item=>item.topicId===scenario.topicId).findIndex(item=>item.id===scenario.id);
 const related=[siblings[position%siblings.length],siblings[(position+1)%siblings.length],siblings[(position+2)%siblings.length]];
 return <div className="page-shell" data-scene={worksheet?'pond':'garden'}><Header/><main id="main-content"><ContentSchema scenario={scenario} worksheet={worksheet}/>
  <section className="page-hero"><div className="container-page content-narrow"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/content-library">Articles & worksheets</Link><span>/</span><Link href={`/topics/${scenario.topicId}`}>{scenario.topic}</Link></nav><p className="eyebrow">{worksheet?'Private worksheet':'Practical guide'} · {scenario.topic}</p><h1>{plan.title}{worksheet?' — Worksheet':''}</h1><p>{worksheet?`Use this reflection to decide: ${copy.question}`:copy.insight}</p></div></section>
  <article className="content-page"><div className="container-page content-narrow">
   <p className="small">By <Link href="/about">SereneMind CBT</Link> · AI-assisted educational self-help; not independently clinically reviewed.</p><p>{topicGuidance[scenario.topicId].scope}</p>
   <div data-content-core={worksheet?'worksheet':'guide'}>
   {worksheet?<>
    <p>{plan.prepare}</p>
    <ScenarioWorksheet scenario={scenario} prompts={{question:copy.question,action:plan.do,review:plan.review,example:scenario.thought}}/>
    <details className="card more-details"><summary>See an example response</summary><p>Illustrative words to adapt, not a description of what you should feel.</p><blockquote>{copy.balanced}</blockquote><p>{copy.script}</p></details>
    <h2>A pitfall to watch for</h2><p>{plan.pitfall}</p>
    <h2>After trying your next step</h2><p>{plan.review}</p>
   </>:<>
    <h2>Start with the practical situation</h2><ol><li>{plan.prepare}</li><li>{plan.do}</li></ol>
    <h2>Separate the thought from the facts</h2><blockquote>“{scenario.thought}”</blockquote><p>{copy.question}</p>
    <h3>A balanced way to put it</h3><blockquote>“{copy.balanced}”</blockquote>
    <h2>Words you could try</h2><blockquote>“{copy.script}”</blockquote>
    <h2>What to avoid</h2><p>{plan.pitfall}</p>
    <h2>Check what actually happened</h2><p>{plan.review}</p>
   </>}
   </div>
   <div className="button-row"><Link href={`/${worksheet?'articles':'worksheets'}/${scenario.id}`} className="btn btn-primary">{worksheet?'Read the practical guide':'Work through the private worksheet'}</Link>{worksheet&&<Link href={`/app/${scenario.tool}`} className="text-link-inline">Open the related tool →</Link>}</div>
   <details className="more-details"><summary>Scope and sources</summary><p>{topicGuidance[scenario.topicId].scope}</p><ContentSafety scenario={scenario}/><ContentSources scenario={scenario}/></details>
   <details className="card more-details"><summary>Related situations in {scenario.topic.toLowerCase()}</summary><ul>{related.map(item=><li key={item.id}><Link href={`/${worksheet?'worksheets':'articles'}/${item.id}`}>{getActionPlan(item.id).title}{worksheet?' — Worksheet':''}</Link></li>)}</ul><Link className="text-link-inline" href={`/topics/${scenario.topicId}`}>All guides and worksheets in this topic →</Link></details>
  </div></article>
 </main><Footer compact/></div>;
}

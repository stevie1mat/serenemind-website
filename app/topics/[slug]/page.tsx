import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {libraryTopics,scenarios} from '@/lib/library/scenarios';
import {getActionPlan} from '@/lib/library/action-plans';
import {topicGuidance} from '@/lib/library/topic-guidance';
import {getEditorial} from '@/lib/library/editorial';
import {publicPageMetadata} from '@/lib/seo';
export const dynamicParams=false;
export function generateStaticParams(){return libraryTopics.map(topic=>({slug:topic.id}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const topic=libraryTopics.find(item=>item.id===slug);if(!topic)return {title:'Topic not found',robots:{index:false}};return publicPageMetadata({title:`${topic.title}: Guides & Worksheets`,description:`Explore ten everyday situations around ${topic.title.toLowerCase()}, with practical self-help guides, worked examples and free private reflection worksheets.`,path:`/topics/${topic.id}`});}
export default async function TopicPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params,topic=libraryTopics.find(item=>item.id===slug);if(!topic)notFound();const items=scenarios.filter(item=>item.topicId===topic.id);
 return <div className="page-shell" data-scene="garden"><Header/><main id="main-content"><section className="page-hero"><div className="container-page content-narrow"><p className="eyebrow">Everyday wellbeing for women</p><h1>{topic.title}: guides & worksheets</h1><p>{topicGuidance[topic.id].intro}</p><Link href="/content-library" className="text-link-inline">Browse all topics →</Link></div></section><section className="content-page"><div className="container-page content-narrow"><p>{topicGuidance[topic.id].scope}</p>{items.map(item=><article key={item.id} className="card guide-card"><h2>{getActionPlan(item.id).title}</h2><p>{getEditorial(item.id).insight}</p><div className="button-row"><Link className="text-link-inline" href={`/articles/${item.id}`}>Read the guide →</Link><Link className="text-link-inline" href={`/worksheets/${item.id}`}>Open the worksheet →</Link></div></article>)}<p className="small">Educational self-help, not diagnosis or treatment. <Link href="/about">Read our editorial approach</Link>.</p></div></section></main><Footer compact/></div>;
}

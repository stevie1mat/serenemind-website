import {notFound} from 'next/navigation';
import {findScenario,scenarios} from '@/lib/library/scenarios';
import {ScenarioContent} from '@/components/library/PublishedContent';
import {getActionPlan} from '@/lib/library/action-plans';
import {publicPageMetadata} from '@/lib/seo';
export const dynamicParams=false;
export function generateStaticParams(){return scenarios.map(item=>({slug:item.id}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const scenario=findScenario((await params).slug);if(!scenario)return {title:'Worksheet not found',robots:{index:false}};
 return publicPageMetadata({title:`${getActionPlan(scenario.id).title} — Worksheet`,description:`Private reflection: ${getActionPlan(scenario.id).prepare} Choose a next step in your own words. No account required.`,path:`/worksheets/${scenario.id}`});
}
export default async function WorksheetPage({params}:{params:Promise<{slug:string}>}){
 const scenario=findScenario((await params).slug);if(!scenario)notFound();return <ScenarioContent scenario={scenario} worksheet/>;
}

import {notFound} from 'next/navigation';
import {findScenario,scenarios} from '@/lib/library/scenarios';
import {ScenarioContent} from '@/components/library/PublishedContent';
import {publicPageMetadata} from '@/lib/seo';
export const dynamicParams=false;
export function generateStaticParams(){return scenarios.map(item=>({slug:item.id}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const scenario=findScenario((await params).slug);if(!scenario)return {title:'Worksheet not found',robots:{index:false}};
 return publicPageMetadata({title:`${scenario.title}: Reflection Worksheet`,description:`A free, private worksheet for ${scenario.title.toLowerCase()}. Use a worked example, explore your own thought and choose a practical next step. No account needed.`,path:`/worksheets/${scenario.id}`});
}
export default async function WorksheetPage({params}:{params:Promise<{slug:string}>}){
 const scenario=findScenario((await params).slug);if(!scenario)notFound();return <ScenarioContent scenario={scenario} worksheet/>;
}

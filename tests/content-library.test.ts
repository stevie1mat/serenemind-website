import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {scenarios,libraryTopics} from '../lib/library/scenarios';
import {getEditorial} from '../lib/library/editorial';
import {findTool} from '../lib/workspace';

test('expanded library has 260 distinct situations across 26 balanced topics',()=>{
 assert.equal(scenarios.length,260);
 assert.equal(libraryTopics.length,26);
 assert.equal(new Set(scenarios.map(item=>item.id)).size,260);
 assert.equal(new Set(scenarios.map(item=>item.title)).size,260);
 for(const topic of libraryTopics)assert.equal(scenarios.filter(item=>item.topicId===topic.id).length,10);
});
test('every preview has a distinct example, action and registered related tool',()=>{
 for(const item of scenarios){
  assert.ok(item.thought.length>25,item.id);
  assert.ok(item.action.length>35,item.id);
  assert.ok(findTool(item.tool),`missing related tool ${item.tool}`);
  assert.match(item.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
 }
});
test('every published situation has complete unique editorial material',()=>{
 const entries=scenarios.map(item=>getEditorial(item.id));
 for(const key of ['insight','balanced','script','question'] as const){
  assert.equal(new Set(entries.map(item=>item[key])).size,260,`duplicate ${key}`);
  for(const item of entries)assert.ok(item[key].length>20,key);
 }
 const root=join(import.meta.dirname,'..');
 const sitemap=readFileSync(join(root,'app/sitemap.ts'),'utf8');
 assert.match(sitemap,/scenarios.flatMap/);
 assert.match(sitemap,/worksheets/);
 assert.match(sitemap,/topics/);
 const redirects=JSON.parse(readFileSync(join(root,'vercel.json'),'utf8')).redirects;
 assert.ok(redirects.some((rule:{source:string;destination:string;permanent:boolean})=>rule.source==='/article-drafts/:slug'&&rule.destination==='/articles/:slug'&&rule.permanent));
});
test('worksheet notes do not use network or persistent browser storage',()=>{
 const source=readFileSync(join(import.meta.dirname,'../components/library/ScenarioWorksheet.tsx'),'utf8');
 assert.ok(!/\bfetch\s*\(|XMLHttpRequest|sendBeacon|indexedDB|localStorage|sessionStorage/.test(source));
 assert.match(source,/navigator.clipboard.writeText/);
});

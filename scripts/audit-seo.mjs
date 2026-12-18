import {readFileSync,readdirSync,existsSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
const root=process.env.SEO_EXPORT_DIR||'out';
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()&&!e.name.startsWith('_')?files(join(dir,e.name)):e.isFile()&&e.name.endsWith('.html')&&e.name!=='404.html'?[join(dir,e.name)]:[]);}
const issues=[],titles=new Map(),descriptions=new Map(),rows=[],graph=new Map();
const value=(s,pattern)=>s.match(pattern)?.[1];
const decode=s=>s.replace(/&amp;/g,'&').replace(/&#x27;/g,"'").replace(/&quot;/g,'"');
const pages=files(root);
for(const file of pages){
 const html=readFileSync(file,'utf8'),isPrivate=/<meta name="robots" content="[^"]*noindex/.test(html);
 const title=value(html,/<title>([^<]+)<\/title>/),description=value(html,/<meta name="description" content="([^"]*)"/),canonical=value(html,/<link rel="canonical" href="([^"]*)"/);
 const currentPath=file.slice(root.length+1).replace(/\.html$/,'')==='index'?'/':'/'+file.slice(root.length+1).replace(/\.html$/,'');
 graph.set(currentPath,new Set());
 const h1=(html.match(/<h1[\s>]/g)||[]).length;
 if(!/<html[^>]*lang="[^"]+"/.test(html))issues.push(`${file}: missing document language`);
 const appleTag=[...html.matchAll(/<link\b[^>]*>/g)].find(match=>/rel="apple-touch-icon"/.test(match[0]))?.[0];
 const appleHref=appleTag?.match(/href="([^"]+)"/)?.[1];
 if(!appleHref)issues.push(`${file}: missing Apple touch icon`);
 else if(appleHref.startsWith('/')&&!existsSync(join(root,appleHref.split('?')[0])))issues.push(`${file}: missing Apple icon asset`);
 if(!isPrivate&&canonical){
  try{const parsed=new URL(canonical);if(parsed.origin!=='https://serenemindcbt.com'||parsed.pathname.replace(/\/$/,'')!==currentPath.replace(/\/$/,''))issues.push(`${file}: canonical does not match page URL`);}catch{issues.push(`${file}: invalid canonical URL`);}
 }

 for(const [name,v] of Object.entries({title,description,canonical})){if(!v)issues.push(`${file}: missing ${name}`);}
 if(h1!==1)issues.push(`${file}: ${h1} H1 headings`);
 if(!isPrivate){for(const [kind,v,map] of [['title',title,titles],['description',description,descriptions]]){if(map.has(v))issues.push(`${file}: duplicate ${kind} with ${map.get(v)}`);map.set(v,file);}}
 if(canonical&&!canonical.startsWith('https://serenemindcbt.com'))issues.push(`${file}: unexpected canonical ${canonical}`);
 const blocks=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
 for(const block of blocks){try{JSON.parse(block[1]);}catch{issues.push(`${file}: invalid structured JSON`);}}
 for(const image of html.matchAll(/<img\b[^>]*>/g)){if(!/\balt="/.test(image[0]))issues.push(`${file}: image missing alt`);}
 for(const link of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)){
  let href=decode(link[1]);
  if(href.startsWith('https://serenemindcbt.com'))href=href.slice('https://serenemindcbt.com'.length)||'/';
  if(!href.startsWith('/')||href.startsWith('//'))continue;
  const path=decodeURIComponent(href.split(/[?#]/)[0]);
  graph.get(currentPath).add(path||'/');
  if(!path||path==='/')continue;
  if(!existsSync(join(root,path))&&!existsSync(join(root,`${path}.html`))&&!existsSync(join(root,path,'index.html')))issues.push(`${file}: broken internal link ${href}`);
 }
 rows.push({path:file.slice(root.length+1),title:decode(title||''),descriptionLength:description?.length,h1,indexable:!isPrivate,structuredBlocks:blocks.length});
}
const sitemap=readFileSync(join(root,'sitemap.xml'),'utf8');
const sitemapUrls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
for(const url of sitemapUrls){const path=new URL(url).pathname;const file=path==='/'?'index.html':`${path.slice(1)}.html`;if(!existsSync(join(root,file)))issues.push(`sitemap missing export: ${url}`);else if(/<meta name="robots" content="[^"]*noindex/.test(readFileSync(join(root,file),'utf8')))issues.push(`noindex page in sitemap: ${url}`);}
for(const row of rows.filter(r=>r.indexable)){const path=row.path==='index.html'?'/':'/'+row.path.replace(/\.html$/,'');if(!sitemapUrls.includes('https://serenemindcbt.com'+path))issues.push(`public page missing from sitemap: ${path}`);}
const reachable=new Set(['/']);const queue=['/'];
while(queue.length){for(const path of graph.get(queue.shift())||[]){if(!reachable.has(path)){reachable.add(path);queue.push(path);}}}
for(const row of rows.filter(r=>r.indexable)){const path=row.path==='index.html'?'/':'/'+row.path.replace(/\.html$/,'');if(!reachable.has(path))issues.push(`indexable page not reachable from homepage links: ${path}`);}
mkdirSync('docs/seo',{recursive:true});writeFileSync('docs/seo/export-audit.json',JSON.stringify({pages:rows.length,sitemapUrls:sitemapUrls.length,issues:[...new Set(issues)],rows},null,2));
console.log(JSON.stringify({pages:rows.length,sitemapUrls:sitemapUrls.length,issues:[...new Set(issues)]},null,2));
process.exitCode=issues.length?1:0;

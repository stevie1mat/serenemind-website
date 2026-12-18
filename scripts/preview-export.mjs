import {createServer} from 'node:http';
import {createReadStream,existsSync,statSync} from 'node:fs';
import {resolve,sep,extname} from 'node:path';
import {fileURLToPath} from 'node:url';

export function resolveExportFile(root,pathname){
 let decoded;try{decoded=decodeURIComponent(pathname);}catch{return null;}
 const base=resolve(root),candidate=resolve(base,'.'+decoded);
 if(candidate!==base&&!candidate.startsWith(base+sep))return null;
 // Next exports route.html beside a route/ directory holding RSC segments.
 // The presence of that directory must not hide the actual HTML page.
 const candidates=decoded==='/'?[resolve(base,'index.html')]:[candidate+'.html',candidate,resolve(candidate,'index.html')];
 return candidates.find(file=>existsSync(file)&&statSync(file).isFile())||null;
}
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
export function createExportServer(root){
 return createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method||'')){res.writeHead(405,{Allow:'GET, HEAD'});return res.end();}
  const pathname=new URL(req.url||'/','http://localhost').pathname;
  const file=resolveExportFile(root,pathname);
  if(!file){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});return res.end('Not found');}
  const ext=extname(file),type=ext==='.txt'&&!file.endsWith(sep+'robots.txt')?'text/x-component':types[ext]||'application/octet-stream';
  res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','Content-Length':statSync(file).size});
  if(req.method==='HEAD')return res.end();
  createReadStream(file).pipe(res);
 });
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const root=resolve(process.env.SEO_EXPORT_DIR||'out');const port=Number(process.env.PORT||3001);
 createExportServer(root).listen(port,'127.0.0.1',()=>console.log(`Export preview: http://127.0.0.1:${port} (${root})`));
}

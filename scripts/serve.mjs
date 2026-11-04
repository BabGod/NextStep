import http from 'node:http';
import {readFile, realpath, stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.png':'image/png','.ico':'image/x-icon','.pdf':'application/pdf'};

export function createPreviewServer(){
  return http.createServer(async(req,res)=>{
    const reply=(code,body)=>{res.writeHead(code,{'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(body);};
    if(!['GET','HEAD'].includes(req.method))return reply(405,'Method not allowed');
    try{
      const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(name.includes('\\')||name.includes('\0')||name.split('/').some(part=>part.startsWith('.')))return reply(404,'Not found');
      const requested=path.resolve(root,'.'+(name==='/'?'/index.html':name));
      const resolved=await realpath(requested),base=await realpath(root);
      if(!resolved.startsWith(base+path.sep)||!types[path.extname(resolved)])return reply(404,'Not found');
      const info=await stat(resolved);
      if(!info.isFile())return reply(404,'Not found');
      const content=await readFile(resolved);
      res.writeHead(200,{'Content-Type':types[path.extname(resolved)],'Content-Length':content.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(req.method==='HEAD'?undefined:content);
    }catch{return reply(404,'Not found');}
  });
}

if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
  const server=createPreviewServer();
  server.on('error',error=>{console.error('Preview failed: '+error.message);process.exitCode=1;});
  server.listen(8876,'127.0.0.1',()=>console.log('NextStep preview: http://127.0.0.1:8876'));
  for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{server.close();server.closeAllConnections();});
}

import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
import {createPreviewServer} from './serve.mjs';
import {checkFeatures} from './feature-fixtures.mjs';
const sha=data=>createHash('sha256').update(data).digest('hex');
const read=p=>fs.readFileSync(p,'utf8');
const inventory=JSON.parse(read('docs/RECOVERY-MANIFEST.json'));
const html=read('dist/index.html');
const scripts=[...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]);
const walk=(root,base='')=>fs.readdirSync(path.join(root,base),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(root,path.join(base,e.name)):[path.join(base,e.name).replaceAll('\\','/')]);
const secretPatterns=[/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,/\bgh[pousr]_[A-Za-z0-9]{30,}\b/,/\bsk-proj-[A-Za-z0-9_-]{30,}\b/];
const hasSecret=text=>secretPatterns.some(p=>p.test(text));
const mode=process.argv[2];let result={};
if(mode==='source'){
 assert(fs.existsSync('.git'));assert(fs.existsSync('.openai/hosting.json'));
 for(const item of inventory.originals){assert(fs.existsSync(item.target),item.target);if(!item.modified)assert.equal(sha(fs.readFileSync(item.target)),item.sha256,item.target);}
 const actual=walk('.agents/skills/unlazy').sort();assert.deepEqual(actual,inventory.skillFiles.map(f=>f.name).sort(),'Full skill inventory');
 for(const item of inventory.skillFiles)assert.equal(sha(fs.readFileSync('.agents/skills/unlazy/'+item.name)),item.sha256,item.name);
 for(const file of walk('dist').filter(x=>x.endsWith('.js')))new vm.Script(read('dist/'+file),{filename:file});
 assert(hasSecret('ghp_'+'a'.repeat(40)),'Secret detector positive control');assert(!hasSecret('example placeholder'));
 for(const file of walk('dist')){assert(!/(^|\/)(?:\.env|profile|cache|node_modules|\.git)(\/|$)/.test(file));if(/\.(js|html|css|json|webmanifest)$/.test(file))assert(!hasSecret(read('dist/'+file)),file);}
 assert(read('AGENTS.md').includes('.agents/skills/unlazy/SKILL.md'));
 assert(read('README.md').includes('do not sync'));result={originalFiles:inventory.originals.length,skillFiles:actual.length};
}else if(mode==='web'){
 const manifest=JSON.parse(read('dist/manifest.webmanifest'));assert.equal(manifest.display,'standalone');assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./');
 assert(html.includes('viewport-fit=cover'));assert(html.includes('apple-mobile-web-app-capable'));assert(html.includes('manifest.webmanifest'));
 const png=fs.readFileSync('dist/'+manifest.icons[0].src);assert.equal(manifest.icons[0].sizes,png.readUInt32BE(16)+'x'+png.readUInt32BE(20));
 const server=createPreviewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const url='http://127.0.0.1:'+server.address().port;
  for(const file of walk('dist')){const response=await fetch(url+'/'+file);assert.equal(response.status,200,file);assert.equal(sha(Buffer.from(await response.arrayBuffer())),sha(fs.readFileSync('dist/'+file)),file);}
  assert.equal((await fetch(url+'/')).status,200);assert.equal((await fetch(url+'/.git/config')).status,404);assert.equal((await fetch(url+'/missing.html')).status,404);assert.equal((await fetch(url+'/index.html',{method:'POST'})).status,405);
  assert.equal((await fetch(url+'/%2e%2e%5cAGENTS.md')).status,404);
  const head=await fetch(url+'/index.html',{method:'HEAD'});assert.equal(head.status,200);assert.equal(await head.text(),'');
  result={servedFiles:walk('dist').length};
 }finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
}else if(mode==='features'){
 result=await checkFeatures();
}else if(mode==='performance'){
 const bytes=scripts.reduce((n,name)=>n+fs.statSync('dist/'+name).size,0);const saved=inventory.initialScriptBytes-bytes;
 assert(saved>1000000,'Startup must remove the eager PDF bundle');assert(!scripts.includes('packet-asset.js'));
 const packet=inventory.originals.find(f=>f.name==='resources/Consequences-of-Adjudication-2019-Edition.pdf');assert.equal(sha(fs.readFileSync(packet.target)),packet.sha256);
 assert(read('dist/app.js').includes("downloadUrl(PACKET_URL,'Consequences-of-Adjudication-2019-Edition.pdf')"));
 result={initialScriptBytesBefore:inventory.initialScriptBytes,initialScriptBytesAfter:bytes,bytesRemoved:saved,reductionPercent:Number((saved/inventory.initialScriptBytes*100).toFixed(1)),measurement:'Uncompressed script source bytes; not measured network or device timing'};
}else if(mode==='exports'){
 const output=execFileSync('python',['scripts/export-source.py'],{encoding:'utf8'});assert(output.includes('SOURCE_AND_SKILL_ZIPS_VERIFIED'));
 const exported=JSON.parse(read('exports/manifest.json'));
 for(const [name,hash] of Object.entries(exported.source))assert.equal(sha(fs.readFileSync(name)),hash,name);
 assert(exported.source['.agents/skills/unlazy/SKILL.md']);assert(exported.source['dist/app.js']);
 assert.equal(Object.keys(exported.skill).length,inventory.skillFiles.length);result={sourceFiles:Object.keys(exported.source).length,skillFiles:Object.keys(exported.skill).length};
}else throw Error('Unknown check mode: '+mode);
fs.mkdirSync('work',{recursive:true});fs.writeFileSync('work/'+mode+'-report.json',JSON.stringify({checkedAt:new Date().toISOString(),...result},null,2)+'\n');
console.log(JSON.stringify(result));
console.log({source:'NEXTSTEP_SOURCE_VERIFIED',web:'NEXTSTEP_WEB_VERIFIED',features:'NEXTSTEP_FEATURES_VERIFIED',performance:'NEXTSTEP_STARTUP_VERIFIED',exports:'NEXTSTEP_EXPORTS_VERIFIED'}[mode]);

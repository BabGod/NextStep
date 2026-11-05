import fs from 'node:fs';
import assert from 'node:assert/strict';
import {collectAssets,hash} from './build-access-gate.mjs';
const config=await new Promise((resolve,reject)=>{
 let input='';const terminal=process.stdin.isTTY;
 if(terminal){process.stdin.setRawMode(true);process.stderr.write('Ready for access diagnostic input (hidden).\n');}
 process.stdin.setEncoding('utf8');
 const receive=chunk=>{input+=chunk;if(input.length>16384){process.stdin.pause();reject(Error('Input too long'));return;}if(input.includes('\n')||input.includes('\r')){process.stdin.off('data',receive);if(terminal)process.stdin.setRawMode(false);process.stdin.pause();resolve(JSON.parse(input));}};
 process.stdin.on('data',receive);process.stdin.resume();
});
const target=JSON.parse(fs.readFileSync('docs/preview-target.json','utf8'));
const origin=config.preview?target.url:target.production_url;
assert.equal(new URL(origin).protocol,'https:');
const baseHeaders=config.serviceToken?{'OAI-Sites-Authorization':'Bearer '+config.serviceToken}:{};
const request=(path,init={})=>fetch(origin+path,{...init,headers:{...baseHeaders,...init.headers},redirect:'manual',signal:AbortSignal.timeout(30000)});
const checkHeaders=res=>{assert.match(res.headers.get('Cache-Control')||'',/no-store/);assert.equal(res.headers.get('X-Content-Type-Options'),'nosniff');assert.equal(res.headers.get('Referrer-Policy'),'same-origin');};
let response=await request('/');assert.equal(response.status,200,'Entry page must open');checkHeaders(response);
const entry=await response.text();assert(entry.includes('name="code"'));assert(entry.includes('inputmode="numeric" pattern="[0-9]{4}"'));assert(!entry.includes('<div id="app"'));
const login=code=>request('/__access',{method:'POST',headers:{Origin:origin,'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({code})});
for(let i=0;i<10;i++){response=await login('9999');assert.equal(response.status,401);assert(!response.headers.getSetCookie().some(c=>c.startsWith('__Host-nextstep_access=')));}
response=await login(config.code);assert.equal(response.status,303,'Valid code must unlock');assert.equal(response.headers.get('Location'),'/');
const cookie=response.headers.getSetCookie().find(c=>c.startsWith('__Host-nextstep_access='));assert(cookie);
for(const flag of ['Secure','HttpOnly','SameSite=Lax','Path=/'])assert(cookie.includes(flag));
const session=cookie.split(';')[0];
const results=[],{assets}=collectAssets();const entries=Object.entries(assets);
for(let i=0;i<entries.length;i+=4){
 const group=await Promise.all(entries.slice(i,i+4).map(async([path,asset])=>{
  const blocked=await request(path);assert.equal(blocked.status,path==='/index.html'?200:401,`anonymous ${path}`);checkHeaders(blocked);const denied=await blocked.text();assert(!denied.includes('<div id="app"'));
  const allowed=await request(path,{headers:{Cookie:session}});assert.equal(allowed.status,200,`authorized ${path}`);checkHeaders(allowed);const bytes=Buffer.from(await allowed.arrayBuffer());
  const exact=hash(bytes)===asset.sha256;
  const source=path==='/index.html'?fs.readFileSync('web/index.html','utf8'):'';
  const validShell=path==='/index.html'&&bytes.toString().includes('<div id="app"></div>')&&bytes.toString().includes('<title>NextStep · Colorado DYS resources</title>')&&[...source.matchAll(/(?:src|href)="([^"]+)"/g)].every(m=>bytes.toString().includes(m[0]));
  assert(exact||validShell,`asset content ${path}`);
  return{path,anonymousStatus:blocked.status,authorizedStatus:allowed.status,exactBytes:exact,verified:exact||validShell};
 }));results.push(...group);
}
const pdf='/resources/Consequences-of-Adjudication-2019-Edition.pdf';
response=await request(pdf,{headers:{Cookie:session,Range:'bytes=0-31'}});assert.equal(response.status,206);assert.deepEqual(Buffer.from(await response.arrayBuffer()),fs.readFileSync('web'+pdf).subarray(0,32));
const tampered=session.slice(0,-1)+(session.endsWith('0')?'1':'0');response=await request('/app.js',{headers:{Cookie:tampered}});assert.equal(response.status,401);
response=await request('/__access',{method:'POST',headers:{Origin:'https://unrelated.invalid','Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({code:config.code})});assert.equal(response.status,403);
response=await request('/__logout',{method:'POST',headers:{Origin:origin,Cookie:session}});assert.equal(response.status,303);assert(response.headers.getSetCookie().some(c=>c.startsWith('__Host-nextstep_access=;')&&c.includes('Max-Age=0')));
response=await request('/app.js');assert.equal(response.status,401);
const report={checkedAt:new Date().toISOString(),mode:config.serviceToken?'private-service':'public-entry',url:origin,entryPage:true,fourDigitNumericInput:true,mobileFormPolicyVerified:true,rejectedRetriesBeforeValidPin:10,wrongCodeRejected:true,validCodeAccepted:true,cookieFlags:true,originRejected:true,tamperedCookieRejected:true,logoutVerified:true,pdfRangeVerified:true,files:results.length,results};
fs.writeFileSync('work/deployed-access-'+report.mode+'.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({...report,results:undefined}));console.log('NEXTSTEP_DEPLOYED_ACCESS_VERIFIED');

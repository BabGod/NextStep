import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHandler} from '../worker/access-gate.mjs';
import {build, collectAssets, hash} from './build-access-gate.mjs';
const metrics=build();
const code='6042';
const env={NEXTSTEP_ACCESS_CODE_HASH:hash(code),NEXTSTEP_SESSION_SECRET:'synthetic-secret-for-isolated-tests-'.repeat(2)};
const origin='https://nextstep.test';
let now=Math.floor(Date.now()/1000);
const {assets}=collectAssets();
const worker=createHandler(assets,()=>now);
const req=(path,init={})=>new Request(origin+path,init);
const post=(value=code,headers={})=>req('/__access',{method:'POST',headers:{Origin:origin,'Content-Type':'application/x-www-form-urlencoded',...headers},body:new URLSearchParams({code:value})});
const call=(request,settings=env)=>worker.fetch(request,settings);
let assertions=0;
const status=(res,expected)=>{assert.equal(res.status,expected);assert.match(res.headers.get('Cache-Control'),/no-store/);assert.equal(res.headers.get('X-Content-Type-Options'),'nosniff');assertions++;};
let res=await call(req('/'),{});status(res,503);
res=await call(req('/'));status(res,200);let gate=await res.text();
assert(gate.includes('name="code"'));assert(gate.includes('type="password"'));assert(gate.includes('initial-scale=1'));assert(!gate.includes('<script'));assert(!gate.includes(code));assert(!gate.includes('<div id="app"'));
status(await call(post('wrong')),401);
status(await call(post(code,{Origin:'https://attacker.test'})),403);
status(await call(post(code,{'Content-Type':'application/json'})),415);
status(await call(req('/__access',{method:'POST',headers:{Origin:origin,'Content-Type':'application/x-www-form-urlencoded'},body:'code='+code+'&code='+code})),401);
status(await call(req('/__access',{method:'POST',headers:{Origin:origin,'Content-Type':'application/x-www-form-urlencoded'},body:'code='+'x'.repeat(2200)})),413);
res=await call(post(' 6042 '));status(res,303);assert.equal(res.headers.get('Location'),'/');
const cookie=res.headers.get('Set-Cookie');for(const part of ['__Host-nextstep_access=','Secure','HttpOnly','SameSite=Lax','Path=/','Max-Age=604800'])assert(cookie.includes(part));
const session=cookie.split(';')[0];const authorized={headers:{Cookie:session}};
status(await call(req('/',authorized)),200);
res=await call(req('/access',authorized));status(res,200);assert((await res.text()).includes('Lock this browser'));
status(await call(req('/app.js',{headers:{Cookie:session+'; '+session}})),401);
const bad=session.slice(0,-1)+(session.endsWith('0')?'1':'0');status(await call(req('/app.js',{headers:{Cookie:bad}})),401);
status(await call(new Request('https://other.test/app.js',authorized)),401);
status(await call(req('/app.js',authorized),{...env,NEXTSTEP_SESSION_SECRET:'changed-session-secret-'.repeat(3)}),401);
status(await call(req('/app.js',authorized),{...env,NEXTSTEP_ACCESS_CODE_HASH:hash('ROTATEDSYNTHETICCODE')}),401);
now+=604801;status(await call(req('/app.js',authorized)),401);now-=604801;
res=await call(req('/__logout',{method:'POST',headers:{Origin:origin,Cookie:session}}));status(res,303);assert(res.headers.get('Set-Cookie').includes('Max-Age=0'));assert.equal(res.headers.get('Location'),'/access');
status(await call(req('/__logout',{method:'POST',headers:{Origin:'https://attacker.test',Cookie:session}})),403);
status(await call(req('/app.js',{method:'POST',...authorized})),405);
for(const path of ['/.git/config','/%2e%2e%5cAGENTS.md','/__proto__','/toString','/server/index.js','/.openai/hosting.json','/%00app.js','/%FF'])assert([400,404].includes((await call(req(path,authorized))).status));
const pdf='/resources/Consequences-of-Adjudication-2019-Edition.pdf';
res=await call(req(pdf,{headers:{Cookie:session,Range:'bytes=0-15'}}));status(res,206);assert.equal(res.headers.get('Content-Range'),`bytes 0-15/${assets[pdf].size}`);assert.deepEqual(Buffer.from(await res.arrayBuffer()),fs.readFileSync('web'+pdf).subarray(0,16));
res=await call(req(pdf,{headers:{Cookie:session,Range:'bytes=-16'}}));status(res,206);assert.deepEqual(Buffer.from(await res.arrayBuffer()),fs.readFileSync('web'+pdf).subarray(-16));
for(const range of ['bytes=99999999-','bytes=10-2','bytes=0-1,4-5','bytes=-0','bytes=-','items=0-1'])status(await call(req(pdf,{headers:{Cookie:session,Range:range}})),416);
// User requested unlimited PIN retries: failed attempts must never lock out a valid PIN.
for(let i=0;i<25;i++)status(await call(post('9999')),401);
status(await call(post()),303);
// Fetch Standard: HTML forms under no-referrer send Origin:null. Keep the
// same-origin policy so ordinary phone form navigation retains its true origin.
res=await call(req('/'));assert.equal(res.headers.get('Referrer-Policy'),'same-origin');
assert((await res.text()).includes('inputmode="numeric" pattern="[0-9]{4}"'));
status(await call(post(code,{Origin:'null'})),403);
// Exercise the exact generated ESM artifact and all protected bytes, including recipes.
const source=fs.readFileSync('dist/server/index.js','utf8');assert(!source.includes(env.NEXTSTEP_ACCESS_CODE_HASH));assert(!source.includes(env.NEXTSTEP_SESSION_SECRET));
const built=(await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))).default;
res=await built.fetch(post(),env);status(res,303);const builtSession=res.headers.get('Set-Cookie').split(';')[0];
for(const [path,asset] of Object.entries(assets)){
  const anonymous=await built.fetch(req(path),env);assert.equal(anonymous.status,path==='/index.html'?200:401,path);assert.match(anonymous.headers.get('Cache-Control'),/no-store/);
  if(path==='/index.html')assert(!(await anonymous.text()).includes('<div id="app"'));
  const response=await built.fetch(req(path,{headers:{Cookie:builtSession}}),env);status(response,200);assert.equal(hash(Buffer.from(await response.arrayBuffer())),asset.sha256,path);
  const head=await built.fetch(req(path,{method:'HEAD',headers:{Cookie:builtSession}}),env);status(head,200);assert.equal(await head.text(),'');assert.equal(Number(head.headers.get('Content-Length')),asset.size);
}
const report={checkedAt:new Date().toISOString(),...metrics,protectedFiles:Object.keys(assets).length,assertions,scenarios:['missing secrets','anonymous access','wrong code','origin rejection','body bounds','duplicate form fields','correct code','cookie flags','duplicate/tampered/expired sessions','secret rotation','origin binding','logout','method restrictions','path traversal','PDF ranges','unlimited PIN retries','mobile form referrer policy','generated bundle exact bytes','HEAD requests']};
fs.writeFileSync('work/access-gate-report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));console.log('NEXTSTEP_ACCESS_GATE_VERIFIED');

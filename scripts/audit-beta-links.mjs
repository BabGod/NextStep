import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {checkFeatures} from './feature-fixtures.mjs';
const OUT='docs/verification/beta-links.json',FIX='docs/verification/beta-link-decisions.json';
const sha=x=>createHash('sha256').update(x).digest('hex');
const walk=(base,rel='')=>fs.readdirSync(path.join(base,rel),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(base,path.join(rel,e.name)):[path.join(rel,e.name).replaceAll('\\','/')]);
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"');
async function inventory(){
 const urls=new Map(),schemes=new Map(),internal=new Set(),resources=new Map(),pages=[];
 const add=(raw,location)=>{let u;try{u=new URL(decode(raw));}catch{return;}if(!['https:','http:'].includes(u.protocol))return;if(['www.w3.org','www.w3.org/2000/svg'].includes(u.host))return;
  const url=u.href; if(!urls.has(url))urls.set(url,{url,locations:[]});const row=urls.get(url);if(!row.locations.includes(location))row.locations.push(location);
 };
 const strings=(v,p)=>{if(typeof v==='string'){for(const m of v.matchAll(/https?:\/\/[^\s<>"'`]+/g))add(m[0],p)}else if(v&&typeof v==='object')for(const [k,x] of Object.entries(v))strings(x,p+'.'+k)};
 let entities;
 await checkFeatures({inspect:async({app,win})=>{
  for(const key of ['DYS_DATA','RESOURCE_DETAILS','MATCHED_DOCUMENT_DATA','GAL_CONTACT_DATA','GAL_RESOURCES','LEAP_DATA','DYS_NEWS','NEWS_PRESENTATION'])strings(win[key],key);
  entities={resources:Object.keys(win.RESOURCE_DETAILS).sort(),galTopics:win.GAL_RESOURCES.map(x=>x.id).sort(),documents:Object.keys(win.MATCHED_DOCUMENT_DATA.documents).sort(),facilities:win.DYS_DATA.facilities.map(x=>x.id).sort(),counties:win.DYS_DATA.counties.map(x=>x.id).sort(),galDirectoryPeople:win.DYS_DATA.gals.map(x=>x.id).sort(),contactPeople:Object.keys(win.GAL_CONTACT_DATA.contacts).sort(),news:win.DYS_NEWS.items.map(x=>x.id).sort(),newsSources:win.DYS_NEWS.sources.map(x=>x.id).sort(),leapMembers:win.LEAP_DATA.members.map(x=>x.id).sort()};
  function html(text,label){
   assert(!text.includes('href="undefined"')&&!text.includes('href="null"'),label);pages.push(label);
   for(const m of text.matchAll(/\b(?:href|src)="([^"]*)"/g)){
    const v=decode(m[1]);if(/^https?:/.test(v))add(v,label);else if(/^(mailto|tel):/.test(v)){assert(v.split(':').slice(1).join(':').trim(),label);schemes.set(v,(schemes.get(v)||0)+1)}
    else if(v.startsWith('#')){
     internal.add(v);const m=v.match(/^#(resource|gal|document|news)\/(.+)$/);if(m){const list={resource:entities.resources,gal:entities.galTopics,document:entities.documents,news:entities.news}[m[1]];assert(list.includes(m[2]),label+' '+v)}
    }else if(v==='/access'||v.startsWith('blob:')){}else if(v){const file=v.split(/[?#]/)[0].replace(/^\//,'');assert(fs.existsSync('web/'+file),label+' missing '+v)}
   }
   for(const m of text.matchAll(/data-nav="([^"]+)"/g))assert(['home','explore','saved','profile','documents','people','calendar','gal-resources','records','sources','news','leap','onboarding'].includes(m[1]),'unknown navigation '+m[1]);
  }
  for(const role of ['',...app.roles.map(r=>r.id)]){
   app.profile().role=role;
   for(const r of app.resourceCatalog()){resources.set(r.id,r);assert(win.RESOURCE_DETAILS[r.id],'Resource has a detail page: '+r.id);app.setView('resource');app.setDetail(r.id);html(app.resourcePage(),(role||'no-profile')+'/resource/'+r.id)}
   for(const view of ['home','explore','saved','profile','documents','people','calendar','gal-resources','records','sources','news','leap']){app.setView(view);html(app.page(),(role||'no-profile')+'/'+view)}
  }
  for(const g of win.GAL_RESOURCES){app.setDetail(g.id);html(app.galTopicPage(),'gal/'+g.id)}
  for(const d of Object.values(win.MATCHED_DOCUMENT_DATA.documents)){assert.equal(sha(fs.readFileSync('web/'+d.file)),d.sha256,d.id);app.setDetail(d.id);html(app.matchedDocumentPage(),'document/'+d.id)}
  // Include every directory contact card, not only contacts selected in a fixture profile.
  for(const g of win.DYS_DATA.gals)html(app.galPersonCard(g),'person/'+g.id);
  app.setView('home');
 }});
 strings([...resources.values()],'resources');
 for(const file of walk('web').filter(f=>/\.(js|html|css|json|webmanifest)$/.test(f))){let s=fs.readFileSync('web/'+file,'utf8').replace(/\/\/ BEGIN_LEGACY_RESOURCE_LINKS[\s\S]*?\/\/ END_LEGACY_RESOURCE_LINKS/g,'');strings(s,'web/'+file)}
 const assets=walk('web').map(file=>{const bytes=fs.readFileSync('web/'+file);if(file.endsWith('.pdf'))assert(bytes.subarray(0,5).equals(Buffer.from('%PDF-')),file);return {file,bytes:bytes.length,sha256:sha(bytes)}});
 const external=[...urls.values()].sort((a,b)=>a.url.localeCompare(b.url));
 return {entities,external,assets,pages:pages.length,internal:[...internal].sort(),contactSchemes:[...schemes].map(([url,occurrences])=>({url,occurrences,status:'format checked; no phone call or email sent'})),exclusions:['SVG XML namespace is not a link destination','Legacy contact URL migration keys are not rendered destinations','Private browser data and user-entered links are not collected']};
}
async function probe(url){
 const at=new Date().toISOString();
 if(/(?:127\.0\.0\.1|localhost)/.test(new URL(url).hostname))return {url,checkedAt:at,classification:'local-development-only',status:null,note:'Hosted mode is tested not to contact visitor localhost'};
 if(url.startsWith('https://calendar.google.com/calendar/render'))return {url,checkedAt:at,classification:'generated-service-template',status:null,note:'Calendar copies use generated event parameters, covered by calendar export fixtures'};
 try{
  const res=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Mozilla/5.0 (compatible; NextStepLinkCheck/1.0)','Accept':'text/html,application/pdf;q=0.9,*/*;q=0.8'}});
  const reader=res.body?.getReader();let bytes=0,parts=[];if(reader){while(bytes<65536){const {done,value}=await reader.read();if(done)break;parts.push(value);bytes+=value.length;}await reader.cancel().catch(()=>{});}
  const text=Buffer.concat(parts.map(x=>Buffer.from(x))).toString('utf8');const title=(text.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'').replace(/\s+/g,' ').trim().slice(0,240);
  let classification=res.status===404||res.status===410?'missing':res.status===401?'sign-in-required':[403,429].includes(res.status)?'access-restricted':res.status>=500?'upstream-error':res.ok?'reachable':'http-error';
  if(res.ok&&(/accounts\.google\.|\/acc\/l\//.test(res.url)||/^(Log in|Sign in)/i.test(title)))classification='sign-in-required';
  if(res.ok&&/^(404|Page not found|Not Found|Just a moment|Access denied)/i.test(title))classification=/404|not found/i.test(title)?'possible-soft-404':'access-restricted';
  return {url,checkedAt:at,status:res.status,finalUrl:res.url,classification,contentType:res.headers.get('content-type'),title};
 }catch(e){return {url,checkedAt:at,status:null,classification:'network-unverified',error:e.name+': '+(e.cause?.code||e.message).slice(0,150)}}
}
const mode=process.argv[2],current=await inventory();
const fingerprint=sha(JSON.stringify(current));
if(mode==='inventory'){console.log(JSON.stringify({entities:Object.fromEntries(Object.entries(current.entities).map(([k,v])=>[k,v.length])),urls:current.external.length,assets:current.assets.length,pages:current.pages}));fs.writeFileSync('work/beta-link-inventory.json',JSON.stringify(current,null,2)+'\n');}
else if(mode==='audit'){
 const old=fs.existsSync(OUT)?JSON.parse(fs.readFileSync(OUT,'utf8')).results:[],results=[];let index=0;
 async function worker(){while(index<current.external.length){const {url}=current.external[index++];const saved=old.find(x=>x.url===url&&Date.now()-Date.parse(x.checkedAt)<6*3600000);const result=saved||await probe(url);results.push(result);if(results.length%20===0)console.log('Checked '+results.length+'/'+current.external.length)}}
 await Promise.all(Array.from({length:6},worker));results.sort((a,b)=>a.url.localeCompare(b.url));
 const report={checkedAt:new Date().toISOString(),fingerprint,...current,results};fs.writeFileSync(OUT,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({urls:results.length,classifications:results.reduce((a,x)=>(a[x.classification]=(a[x.classification]||0)+1,a),{})}));
}else if(mode==='verify'){
 const report=JSON.parse(fs.readFileSync(OUT,'utf8')),decisions=JSON.parse(fs.readFileSync(FIX,'utf8'));assert.equal(report.fingerprint,fingerprint,'Audit inventory must match current source');
 assert.deepEqual(report.results.map(x=>x.url).sort(),current.external.map(x=>x.url).sort());
 for(const r of report.results){assert(Date.now()-Date.parse(r.checkedAt)<24*3600000,'Fresh link evidence: '+r.url);if(['missing','possible-soft-404','http-error','upstream-error','network-unverified','access-restricted'].includes(r.classification)){const d=decisions.urls[r.url];assert(d?.disposition&&d.evidence,'Reviewed exception: '+r.url);assert(!/pending|todo|unreviewed/i.test(d.disposition));}}
 assert.throws(()=>{const invalid={url:'https://fixture.invalid/',classification:'missing'};assert(decisions.urls[invalid.url]?.disposition)},'Unknown failed link is not accepted');
 console.log(JSON.stringify({entities:Object.fromEntries(Object.entries(current.entities).map(([k,v])=>[k,v.length])),uniqueUrls:report.results.length,localFiles:current.assets.length,renderedPages:current.pages,reviewedExceptions:Object.keys(decisions.urls).length}));console.log('NEXTSTEP_BETA_LINKS_ACCOUNTED');
}else throw Error('Choose inventory, audit or verify');

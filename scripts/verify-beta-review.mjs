import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {checkFeatures} from './feature-fixtures.mjs';
const sha=x=>createHash('sha256').update(x).digest('hex');
const checks=[],findings=[];
async function check(name,fn){try{const detail=await fn();checks.push({name,passed:true,...(detail||{})});}catch(error){checks.push({name,passed:false,error:error.message});findings.push({id:name,status:'unresolved',severity:'P2',detail:error.message});}}
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>');
await check('rendered-navigation-and-reference-coverage',async()=>{
 const seen={resources:new Set(),gal:new Set(),documents:new Set(),news:new Set(),people:new Set(),facilities:new Set()},urls=new Set();let screens=0,links=0;
 await checkFeatures({inspect:async({app,win})=>{
  const allowedViews=new Set(['home','explore','gal-resources','people','calendar','documents','news','leap','saved','records','profile','sources']);
  function inspect(html,label){
   assert(!/\bundefined\b|\bNaN\b/.test(html),label+' has no unresolved values');
   const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,label+' unique DOM IDs');
   for(const [,target] of html.matchAll(/data-nav="([^"]+)"/g))assert(allowedViews.has(target),label+' known navigation '+target);
   for(const [,raw] of html.matchAll(/\bhref="([^"]*)"/g)){
    const href=decode(raw);assert(href,label+' nonempty link');links++;urls.add(href);
    if(/^https?:\/\//.test(href)){const u=new URL(href);assert(!u.username&&!u.password);continue;}
    if(/^(?:mailto:|tel:)/.test(href))continue;
    if(href==='/access')continue;
    if(href.startsWith('#')){
     const m=href.match(/^#(resource|document|gal|news)\/([a-z0-9-]+)$/);
     if(m){
      if(m[1]==='resource')assert(app.resourceCatalog().some(r=>r.id===m[2]),label+' resource target '+m[2]);
      if(m[1]==='document')assert(app.referenceDocument(m[2]),label+' document target '+m[2]);
      if(m[1]==='gal')assert(win.GAL_RESOURCES.some(t=>t.id===m[2]),label+' GAL target '+m[2]);
      if(m[1]==='news')assert(win.DYS_NEWS.items.some(n=>n.id===m[2]),label+' news target '+m[2]);
     }else assert(ids.includes(href.slice(1)),label+' local anchor '+href);
     continue;
    }
    assert(!/^[a-z]+:/i.test(href),label+' unsupported URL scheme');
    const local=path.resolve('web',href.split(/[?#]/)[0]);assert(local.startsWith(path.resolve('web')+path.sep));assert(fs.existsSync(local),label+' local file '+href);
   }
   for(const [,attrs] of html.matchAll(/<a\b([^>]+)>/g))if(/target="_blank"/.test(attrs))assert(/rel="[^"]*noopener[^\"]*"/.test(attrs),label+' isolated external tab');
   screens++;
  }
  for(const role of ['',...app.roles.map(r=>r.id)]){
   app.profile().role=role;
   for(const view of allowedViews){app.setView(view);inspect(app.page(),(role||'no-profile')+'/'+view);}
   for(const r of app.resourceCatalog()){app.setView('resource');app.setDetail(r.id);assert(win.RESOURCE_DETAILS[r.id],r.id+' detail exists');inspect(app.resourcePage(),'resource/'+r.id);seen.resources.add(r.id);}
   for(const t of win.GAL_RESOURCES){app.setDetail(t.id);inspect(app.galTopicPage(),'gal/'+t.id);seen.gal.add(t.id);}
   for(const d of Object.values(win.MATCHED_DOCUMENT_DATA.documents)){app.setDetail(d.id);inspect(app.matchedDocumentPage(),'document/'+d.id);seen.documents.add(d.id);}
   const normalized=app.normalizeNews(win.DYS_NEWS);
   for(const n of normalized.items){app.setView('news-detail');app.setDetail(n.id);inspect(app.page(),'news/'+n.id);seen.news.add(n.id);}
  }
  for(const g of win.DYS_DATA.gals){app.profile().gals=[g.id];inspect(app.galPersonCard(g),'directory-contact/'+g.id);seen.people.add(g.id);}
  app.profile().gals=[];
  for(const f of win.DYS_DATA.facilities){inspect(app.detailLink(app.facilityResource(f)),'facility/'+f.id);seen.facilities.add(f.id);}
  assert.deepEqual([...seen.resources].sort(),Object.keys(win.RESOURCE_DETAILS).sort());
  app.setView('home');
 }});
 return {screens,renderedLinks:links,distinctLinkTargets:urls.size,resources:seen.resources.size,galTopics:seen.gal.size,referenceDocuments:seen.documents.size,newsPosts:seen.news.size,galDirectoryContacts:seen.people.size,facilities:seen.facilities.size};
});
await check('new-visitor-people-entry',async()=>{
 await checkFeatures({startup:true,inspect:async({app,node})=>{
  assert.equal(app.profileAdded(),false);app.navigate('people');
  const html=app.peoplePage();assert(!html.includes('data-edit='),'Fresh People must not expose GAL edit controls that silently redirect Home');
  assert(html.includes('id="add-profile"'),'Fresh People offers explicit Add profile');
  const id=app.profile().id;node('add-profile').onclick();assert.equal(app.getView(),'onboarding');assert.equal(app.profile().id,id);assert.equal(app.getState().profiles.length,1);
  app.profile().role='care-detention';app.profile().ready=true;app.navigate('people');assert(app.peoplePage().includes('data-edit="3"'),'Existing profile can edit GAL choices');
 }});return {emptyProfileEntry:true,existingProfileEdit:true};
});
await check('profile-removal-transaction-isolation',async()=>{
 await checkFeatures({inspect:async({app,context,node,local})=>{
  const documents=new Map();let aborted=0;
  const database={transaction(){
   const deleted=new Set(),tx={};let stopped=false;
   tx.abort=()=>{stopped=true;aborted++;queueMicrotask(()=>tx.onabort?.())};
   tx.objectStore=()=>({openCursor(){
    const req={},entries=[...documents.entries()];let index=0;
    const step=()=>queueMicrotask(()=>{
     if(stopped)return;
     const entry=entries[index++];
     req.result=entry?{value:entry[1],delete(){deleted.add(entry[0])},continue:step}:null;
     req.onsuccess?.();
     if(!entry&&!stopped)queueMicrotask(()=>{
      if(!stopped){for(const id of deleted)documents.delete(id);tx.oncomplete?.()}
     });
    });
    step();return req;
   }});
   return tx;
  }};
  context.indexedDB={open(){const req={result:database};queueMicrotask(()=>req.onsuccess());return req}};
  const first=app.profile();first.started=true;first.ready=true;first.nickname='Remove fixture';first.saved=['211'];
  const other=app.fresh();other.started=true;other.ready=true;other.nickname='Keep fixture';app.getState().profiles.push(other);
  for(const p of [first,other])documents.set('upload-'+p.id,{id:'upload-'+p.id,profileId:p.id,blob:new Blob(['Synthetic '+p.nickname])});
  app.save();app.navigate('profile');node('profile-remove-dialog').removeAttribute=()=>{};
  node('remove-profile').onclick();assert(node('profile-remove-dialog').innerHTML.includes('Confirmation 1 of 2'));node('confirm-profile-remove').onclick();assert(node('profile-remove-dialog').innerHTML.includes('Confirmation 2 of 2'));assert.equal(app.getState().profiles.length,2);
  const before=local.get('nextstep-dys-demo-v1'),set=context.localStorage.setItem;context.localStorage.setItem=()=>{throw Error('Synthetic quota failure')};
  await node('confirm-profile-remove').onclick();assert.equal(aborted,1);assert.equal(app.getState().profiles.length,2);assert.equal(documents.size,2);assert.equal(local.get('nextstep-dys-demo-v1'),before);
  context.localStorage.setItem=set;await node('confirm-profile-remove').onclick();assert.equal(app.getState().profiles.length,1);assert.equal(app.profile().id,other.id);assert.equal(documents.size,1);assert(documents.has('upload-'+other.id));assert.equal(app.getView(),'home');
  app.navigate('profile');node('remove-profile').onclick();node('confirm-profile-remove').onclick();await node('confirm-profile-remove').onclick();assert.equal(app.getState().profiles.length,1);assert.equal(app.profileAdded(),false);assert.equal(app.getView(),'home');assert.equal(documents.size,0);
  delete context.indexedDB;app.resetDocumentDatabase();app.profile().ready=true;app.save();
 }});return {twoConfirmations:true,quotaRollback:true,otherProfileFilesPreserved:true,lastProfileReturnsHome:true};
});
for(const args of [['scripts/verify-home-start.mjs'],['scripts/verify-home-nav.mjs'],['scripts/verify-documents.mjs','catalog'],['scripts/verify-documents.mjs','storage'],['scripts/verify-contact-calendar.mjs'],['scripts/verify-preview-refinement.mjs']])await check(args.join(' '),()=>{const output=execFileSync(process.execPath,args,{encoding:'utf8',timeout:60000});return {outputSha256:sha(output),outputBytes:Buffer.byteLength(output)};});
const sourceFiles=['web/app.js','web/document-library.js','web/device-formats.js','web/resource-details.js','web/gal-resources.js','web/matched-document-data.js','web/news-data.js','web/news-presentation.js','web/warm.css','web/compact-tiles.css'];
const report={checkedAt:new Date().toISOString(),reviewer:'Independent beta app review leaf',reviewedFiles:Object.fromEntries(sourceFiles.map(file=>[file,sha(fs.readFileSync(file))])),checks,findings,limits:['No browser rendering or native iPhone interaction claim: saved Browser Use permissions cannot be verified.','Calendar/Contacts handoffs are generated copies, not live synchronization or invitations.','Remote publisher reachability and editorial truth are audited in sibling/root link reports, not established by these DOM-template and data-flow fixtures.','Synthetic fixtures use isolated in-memory state and a transactional database simulation; no real profiles or files are accessed.']};
fs.writeFileSync('docs/verification/beta-app-review.json',JSON.stringify(report,null,2)+'\n');
fs.writeFileSync('docs/verification/beta-app-review.md','# Independent beta application review\n\nChecked '+report.checkedAt+'.\n\n'+checks.map(c=>'- '+(c.passed?'PASS':'FAIL')+': '+c.name+(c.error?' — '+c.error:'')).join('\n')+'\n\n## Findings\n\n'+(findings.length?findings.map(f=>'- '+f.id+': '+f.detail).join('\n'):'No unresolved application-flow finding after the current checks. The fresh-profile People entry issue found during review is covered by a regression check.')+'\n\n## Limits\n\n'+report.limits.map(x=>'- '+x).join('\n')+'\n');
assert.equal(findings.length,0,'Unresolved application review findings: '+findings.map(f=>f.id).join(', '));
console.log(JSON.stringify({passed:checks.filter(c=>c.passed).length,unresolved:findings.length,coverage:checks[0]}));
console.log('NEXTSTEP_BETA_APP_REVIEWED');

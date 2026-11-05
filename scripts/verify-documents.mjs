import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash,webcrypto} from 'node:crypto';
import {createRequire} from 'node:module';
import {checkFeatures} from './feature-fixtures.mjs';
const require=createRequire(import.meta.url),library=require('../web/document-library.js');
const hash=async bytes=>createHash('sha256').update(Buffer.from(bytes)).digest('hex');
const mode=process.argv[2];
if(mode==='catalog'){
 await checkFeatures({inspect:async({app,win})=>{
  for(const role of ['',...app.roles.map(r=>r.id)]){
   const p=app.profile();p.role=role;p.caseCounties=[];p.gals=[];p.facilities=[];
   const docs=app.matchedDocuments();assert.deepEqual(Array.from(docs,d=>d.id),['dys-youth-handbook','adjudication-packet']);
   const html=app.documentsPage();for(const text of ['DYS youth handbook','Consequences of Adjudication','GAL directories','directory-choice'])assert(html.includes(text));
   assert(html.indexOf('DYS youth handbook')<html.indexOf('document-file'));
   for(const doc of Object.values(win.MATCHED_DOCUMENT_DATA.documents)){
    assert.equal(await hash(fs.readFileSync('web/'+doc.file)),doc.sha256,doc.id);
    app.setDetail(doc.id);const page=app.matchedDocumentPage();assert(page.includes('Open full PDF'));assert(!page.includes('undefined'));assert(page.includes('data-reference-open="'+doc.id+'"'));
   }
   p.caseCounties=[win.DYS_DATA.counties[0].id];assert(app.matchedDocuments().some(d=>d.district===win.DYS_DATA.counties[0].district));
   p.caseCounties=[];p.gals=[win.DYS_DATA.gals[0].id];for(const district of win.DYS_DATA.gals[0].districts)assert(app.matchedDocuments().some(d=>d.district===district));
  }
 }});
 console.log('NEXTSTEP_DOCUMENT_CATALOG_VERIFIED');
}else if(mode==='storage'){
 const bytes=Buffer.from('%PDF-1.4\nSynthetic document fixture\n%%EOF'),doc={id:'guide',title:'Guide',file:'resources/test-guide.pdf',sha256:await hash(bytes)},records=new Map();let fetches=0,writes=0,failRead=false,failWrite=false,badResponse=false;
 const deps={read:async id=>{if(failRead)throw Error('Storage disabled');return records.get(id)},write:async value=>{if(failWrite)throw Error('Quota exceeded');writes++;records.set(value.id,value)},fetchFile:async()=>{fetches++;return new Response(badResponse?'Sign in required':bytes,{status:200})},hash};
 let store=library.createStore(deps);const [first,duplicate]=await Promise.all([store.ensure(doc,'profile-a'),store.ensure(doc,'profile-a')]);assert.equal(first,duplicate);assert.equal(writes,1);assert.equal(fetches,1);
 store=library.createStore({...deps,fetchFile:async()=>{throw Error('Network offline')}});assert.equal(await store.ensure(doc,'profile-a'),first);
 store=library.createStore(deps);await store.ensure(doc,'profile-b');assert.equal(writes,2);assert.notEqual(records.get('reference:profile-a:guide').profileId,records.get('reference:profile-b:guide').profileId);
 records.set('uploaded-file',{id:'uploaded-file',profileId:'profile-a',blob:new Blob(['Private fixture'])});
 failRead=true;await assert.rejects(()=>store.ensure(doc,'read-failure'));failRead=false;
 failWrite=true;await assert.rejects(()=>store.ensure(doc,'quota-failure'));assert(!records.has('reference:quota-failure:guide'));failWrite=false;
 badResponse=true;await assert.rejects(()=>store.ensure(doc,'wrong-response'));badResponse=false;
 await assert.rejects(()=>store.ensure({...doc,sha256:'0'.repeat(64)},'wrong-hash'));
 await assert.rejects(()=>store.ensure({...doc,file:'https://unrelated.invalid/file.pdf'},'external'));
 await assert.rejects(()=>library.createStore({...deps,fetchFile:async()=>new Response('Denied',{status:401})}).ensure(doc,'unauthorized'));
 assert(records.has('uploaded-file'));assert.equal((await store.ensure(doc,'profile-a')).blob.type,'application/pdf');
 // Exercise app wiring with a transaction fixture; no browser/profile storage is accessed.
 await checkFeatures({inspect:async({app,context,doc:dom,node,win,reload})=>{
  const database=new Map();let requests=0,blocked=false;
  const fakeDb={transaction(){const tx={};tx.objectStore=()=>Object.fromEntries(['get','getAll','put','delete'].map(method=>[method,value=>{const req={};queueMicrotask(()=>{try{if(blocked)throw Error('Storage blocked');req.result=method==='get'?database.get(value):method==='getAll'?[...database.values()]:method==='put'?(database.set(value.id,value),value.id):database.delete(value);tx.oncomplete?.()}catch(error){tx.error=error;tx.onerror?.()}});return req}]));return tx}};
  context.indexedDB={open(){const req={result:fakeDb};queueMicrotask(()=>req.onsuccess());return req}};context.crypto=webcrypto;context.AbortSignal=AbortSignal;
  context.fetch=async file=>{requests++;return new Response(fs.readFileSync('web/'+file),{status:200})};
  const nodes=new Map(),query=dom.querySelectorAll;dom.querySelectorAll=selector=>{if(!nodes.has(selector))nodes.set(selector,[{href:'online',textContent:''}]);return selector.startsWith('[data-reference-open=')||selector.startsWith('[data-document-status=')?nodes.get(selector):[]};
  app.setView('documents');const pid=app.profile().id;database.set('upload',{id:'upload',profileId:pid,name:'my-fixture.pdf',category:'Uploaded',date:Date.now(),blob:new Blob([bytes],{type:'application/pdf'})});
  await app.loadReferenceCopies(app.matchedDocuments());assert.equal(requests,2);assert.equal(database.size,3);assert(app.referenceUrls.get('dys-youth-handbook').startsWith('blob:'));assert(nodes.get('[data-document-status="dys-youth-handbook"]')[0].textContent.includes('Saved'));
  await app.loadDocuments();assert(node('document-list').innerHTML.includes('my-fixture.pdf'));assert(node('document-list').innerHTML.includes('Open PDF'));assert(!node('document-list').innerHTML.includes('Consequences'));
  app.save();app=reload();app.setView('documents');await app.loadReferenceCopies(app.matchedDocuments());assert.equal(requests,2,'Reload reopens stored copies without network');
  blocked=true;app.resetDocumentLinks();await app.loadReferenceCopies([app.referenceDocument('ocr-district-1')]);assert(nodes.get('[data-document-status="ocr-district-1"]')[0].textContent.includes('Online PDF available'));assert(app.documentsPage().includes('resources/matched/dys-youth-handbook.pdf'));
  blocked=false;dom.querySelectorAll=query;delete context.indexedDB;app.resetDocumentDatabase();app.setView('home');
 }});
 console.log('NEXTSTEP_DOCUMENT_STORAGE_VERIFIED');
}else if(mode==='tiles'){
 const css=fs.readFileSync('web/compact-tiles.css','utf8'),index=fs.readFileSync('web/index.html','utf8');
 const grid=css.match(/\.content :is\(([^)]+)\)\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\);gap:10px\}/);assert(grid);
 const selectors=grid[1].split(',');for(const required of ['.resource-grid','.news-grid','.people-grid','.gal-grid','.quick-grid','.route-grid','.reference-guide-grid','.leap-activities'])assert(selectors.includes(required));
 for(const reading of ['.grid-2','.calendar-grid','.news-detail-layout','.event-form-dates'])assert(!selectors.includes(reading));
 assert(index.indexOf('compact-tiles.css')>index.indexOf('warm.css'));assert(css.includes('@media(max-width:900px)'));
 console.log('Responsive rules verified; rendered phone layout remains a manual gate.');console.log('NEXTSTEP_TILES_VERIFIED');
}else if(mode==='resource-layout'){
 let checked=0;
 await checkFeatures({inspect:async({app,win})=>{
  const p=app.profile();p.role='care-detention';p.facilities=[win.DYS_DATA.facilities[0].id];p.facilityStatus={};
  for(const r of app.resourceCatalog()){
   const detail=win.RESOURCE_DETAILS[r.id];if(!detail)continue;
   app.setDetail(r.id);const html=app.resourcePage();
   const contact=html.indexOf('<aside class="detail-contact"'),reading=html.indexOf('<div class="detail-main">'),footer=html.indexOf('<footer class="detail-sources">'),facts=html.indexOf('<dl class="detail-facts">');
   assert(contact>html.indexOf('</header>')&&contact<reading,r.id+': contacts first');
   assert(footer>reading&&facts>footer,r.id+': metadata at end');
   assert(html.includes('<details><summary>Sources & guide details</summary>'));
   assert(!html.includes('detail-guide-label')&&!html.includes('detail-jumps'));
   if(r.id==='dys-faq'){
    assert(html.slice(contact,reading).includes('data-add-contact="facility:'));
    assert(html.includes('Common questions'));
   }else{
    detail.contacts.forEach((_,i)=>assert(html.slice(contact,reading).includes('data-add-contact="resource:'+r.id+':'+i+'"')));
    for(const [,url] of detail.sources)assert(html.slice(footer).includes(url.replaceAll('&','&amp;')));
    assert(html.includes('id="resource-documents"')&&html.includes('id="resource-overview"'));
   }
   checked++;
  }
 }});
 assert(checked>10,'Representative resource catalog');
 console.log('Verified contact/source ordering and actions for '+checked+' resource templates; visual review remains pending.');
 console.log('NEXTSTEP_RESOURCE_LAYOUT_VERIFIED');
}else throw Error('Choose catalog, storage, tiles or resource-layout');

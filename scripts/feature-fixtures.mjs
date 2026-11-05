// Isolated logic fixtures, not a browser or iOS compatibility certificate.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),F=require('../web/device-formats.js');

export async function checkFeatures({inspect,startup=false}={}){
 const local=new Map(),nodes=new Map(),downloads=[],timers=[];let network=0,denyStorage=false;
 const node=id=>{if(!nodes.has(id))nodes.set(id,{value:'',files:[],textContent:'',innerHTML:'',disabled:false,classList:{add(){},remove(){}},querySelectorAll(){return []},focus(){},addEventListener(){},reset(){},reportValidity(){return true},showModal(){this.open=true},close(){this.open=false},setAttribute(){},scrollIntoView(){}});return nodes.get(id)};
 const doc={getElementById:node,querySelector:()=>null,querySelectorAll:()=>[],hidden:false,body:{appendChild(a){a.attached=true}},createElement(tag){return {tag,click(){assert(this.attached,'Downloads attach their anchor before click');downloads.push({href:this.href,name:this.download})},remove(){this.attached=false}}}};
 const win={matchMedia:()=>({addEventListener(){}}),addEventListener(){}};
 const localStorage={getItem:k=>local.get(k)||null,setItem(k,v){if(denyStorage)throw Error('Quota exceeded');local.set(k,v)}};
 const context=vm.createContext({window:win,document:doc,localStorage,location:{protocol:'https:',href:'https://fixture.invalid/',hash:'',pathname:'/',search:''},history:{state:null,replaceState(s){this.state=s},pushState(s){this.state=s}},navigator:{},URL,URLSearchParams,Blob,File,TextEncoder,TextDecoder,Uint8Array,Intl,Date,Math,console,AbortController,atob,btoa,setTimeout(fn){timers.push(fn);return timers.length},clearTimeout(){},setInterval(){},scrollY:0,scrollTo(){},fetch(){network++;throw Error('Unexpected network request')},CSS:{escape:s=>s}});
 let fixtureSource='';
 const html=fs.readFileSync('web/index.html','utf8');
 const scripts=[...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]);
 for(const name of scripts){
  let source=fs.readFileSync('web/'+name,'utf8');
  if(name==='app.js'){
   assert(source.includes('save();restoreLocation();render();'),'Known fixture entry point');
   source=source.replace('save();restoreLocation();render();',`window.fixture={profileAdded,profilePage,render,advance,labelName,dashboard,homeProfiles,bind,navigate,switchProfile,addProfile,openDetail,detailLink,summaryPanel,facilityResource,galTopicPage,resourcePage,resourceCatalog,resetDocumentDatabase:()=>dbPromise=undefined,referenceDocument,matchedDocumentsSection,documentsPage,matchedDocumentPage,loadReferenceCopies,loadDocuments,referenceStore,referenceUrls,resetDocumentLinks,setDetail:id=>detailId=id,calendarContacts,calendarContactFields,bindCalendar,calendarDialog,eventCard,shareCalendar,peoplePage,galPersonCard,extras,roles,profile,fresh,save,saveMessageDraft,toggleSavedResource,onboardingSteps,onboarding,page,sidebar,refreshNews,normalizeNews,download,downloadUrl,shareContacts,uploadDocument,restoreLocation,contactExportData,matchedDocuments,downloadMatchedDocument,getState:()=>state,setActive:id=>state.active=id,setView:v=>view=v,getView:()=>view};`+(startup?'save();restoreLocation();render();':''));
  }
  if(name==='app.js')fixtureSource=source;
  new vm.Script(source,{filename:name}).runInContext(context);
 }
 let app=win.fixture;let screens=0;
 if(inspect){await inspect({app,win,doc,node,context,local,downloads,reload(){new vm.Script(fixtureSource).runInContext(context);return win.fixture}});app=win.fixture;}
 for(const role of app.roles){
  const p=app.profile();p.role=role.id;p.nickname='<sample>';p.priorities=['housing','mentor'];
  const steps=Array.from(app.onboardingSteps());assert.equal(steps.length,role.id==='care-detention'?8:10);
  for(const step of steps){p.step=step;const html=app.onboarding();assert(html.includes('<h1'));assert(!/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/u.test(html),'No rendered emoji');assert(!html.includes('undefined'));screens++;}
  for(const view of ['home','explore','saved','documents','people','calendar','leap','news','gal-resources','records','profile','sources']){
   app.setView(view);const html=app.page();assert(html&&html.length>100,role.id+' '+view);assert(!/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/u.test(html),'No rendered emoji');assert(!html.includes('<sample>'),'User text is escaped');screens++;
  }
  const nav=app.sidebar();for(const name of ['home','explore','gal-resources','people','calendar'])assert(nav.includes('data-nav="'+name+'"'));const home=app.dashboard();for(const name of ['documents','news','leap','saved','records','profile'])assert(home.includes('data-nav="'+name+'"'));
 }
 const first=app.profile();first.saved.push('211');first.messages.push({id:'fixture-draft',to:'Sample advocate',body:'Fixture only',date:Date.now()});assert(app.save());
 const other=app.fresh();app.getState().profiles.push(other);app.setActive(other.id);assert.equal(app.profile().saved.length,0);assert.equal(app.profile().messages.length,0);app.setActive(first.id);
 assert(app.save());const restored=JSON.parse(local.get('nextstep-dys-demo-v1'));assert(restored.profiles.find(p=>p.id===first.id).saved.includes('211'));assert.equal(restored.profiles.find(p=>p.id===other.id).saved.length,0);
 denyStorage=true;assert.equal(app.save(),false);assert(node('toast').textContent.includes('could not be saved'));
 const draftCount=first.messages.length,oldSaved=JSON.stringify(first.saved);
 assert.equal(app.saveMessageDraft('Example','Preserve my draft on failure'),false);assert.equal(first.messages.length,draftCount);
 assert.equal(app.toggleSavedResource('211'),false);assert.equal(JSON.stringify(first.saved),oldSaved);
 denyStorage=false;assert(app.saveMessageDraft(' Example ',' Fixture message '));assert.equal(first.messages[0].body,'Fixture message');
 assert(app.toggleSavedResource('211'));assert(!first.saved.includes('211'));assert(app.toggleSavedResource('211'));assert(first.saved.includes('211'));
 first.ready=true;context.history.state={view:'leap',profileId:first.id};app.restoreLocation();assert.equal(app.getView(),'leap','LEAP survives reload state');
 app.setView('home');await app.refreshNews(true);assert.equal(network,0,'Hosted News never fetches visitor localhost');
 const bad=JSON.parse(JSON.stringify(win.DYS_NEWS));bad.items[0].title='Unreviewed modified headline';const normalized=app.normalizeNews(bad);assert(!normalized.items.some(i=>i.title==='Unreviewed modified headline'));
 assert.throws(()=>app.normalizeNews({...bad,reviewedThrough:'wrong'}));
 app.download('sample.txt','fixture bytes');assert.equal(downloads.at(-1).name,'sample.txt');assert(downloads.at(-1).href.startsWith('blob:'));
 app.downloadUrl('resources/Consequences-of-Adjudication-2019-Edition.pdf','packet.pdf');assert.equal(downloads.at(-1).name,'packet.pdf');
 const contact={id:'fixture-contact',label:'Sample Office',email:'sample@example.org',phone:'303-555-0123'};first.contacts=[contact];
 await app.shareContacts(['saved:fixture-contact']);assert.equal(downloads.at(-1).name,'nextstep-contact.vcf');
 context.navigator.canShare=()=>{throw Error('Unsupported')};await app.shareContacts(['saved:fixture-contact']);assert.equal(downloads.at(-1).name,'nextstep-contact.vcf');
 let shared=false;context.navigator.canShare=()=>true;context.navigator.share=async data=>{shared=data.files[0].name==='nextstep-contact.vcf'};await app.shareContacts(['saved:fixture-contact']);assert(shared);
 let before=downloads.length;context.navigator.share=async()=>{const e=Error('Canceled');e.name='AbortError';throw e};await app.shareContacts(['saved:fixture-contact']);assert.equal(downloads.length,before,'Cancel does not unexpectedly download');
 context.navigator.share=async()=>{throw Error('Unavailable')};await app.shareContacts(['saved:fixture-contact']);assert(node('toast').textContent.includes('Download contacts'));
 await app.uploadDocument();assert(node('document-error').textContent.includes('Choose a file'));
 node('document-file').files=[{size:10*1024*1024+1}];await app.uploadDocument();assert(node('document-error').textContent.includes('larger than 10 MB'));
 app.setView('documents');node('document-file').files=[new File(['fixture'],'sample.txt')];await app.uploadDocument();assert(node('document-error').textContent.includes('could not be saved'));assert.equal(node('upload-document').disabled,false);
 const e={id:'sample-event',title:'Meet advocate',allDay:false,startDate:'2026-11-10',endDate:'2026-11-10',startTime:'09:00',endTime:'10:00',createdAt:'2026-11-04T12:00:00Z',updatedAt:'2026-11-04T12:00:00Z',reminderMinutes:60};
 const ics=F.calendar([e]);assert(ics.includes('DTSTART:20261110T160000Z'));assert(ics.includes('TRIGGER:-PT60M'));
 const allday=F.calendar([{...e,allDay:true}]);assert(allday.includes('DTEND;VALUE=DATE:20261111'));
 assert.equal(F.mountainInstant('2026-07-01','09:00'),'2026-07-01T15:00:00.000Z');
 assert.throws(()=>F.mountainInstant('2026-03-08','02:30'),/skipped/);assert.throws(()=>F.mountainInstant('2026-11-01','01:30'),/twice/);
 assert.throws(()=>F.normalizeEvent({...e,endTime:'08:00'}));assert.throws(()=>F.normalizeEvent({...e,startDate:'2026-02-30'}));
 const card=F.vCards([{...contact,label:'García, Zoë 💜',notes:'PRIVATE_CASE',role:'PRIVATE_ROLE'}]);assert(card.includes('VERSION:3.0'));assert(!card.includes('PRIVATE_'));
 for(const text of [ics,card,F.calendar([{...e,title:'é'.repeat(100)+'\nATTENDEE:unexpected'}])]){assert(text.endsWith('\r\n'));for(const line of text.split('\r\n'))assert(Buffer.byteLength(line)<=75);assert(!text.includes('\r\nATTENDEE:unexpected'))}
 for(const fn of timers)fn();
 return {routeCount:app.roles.length,generatedScreens:screens,checks:['per-profile persistence and quota failure','LEAP reload state','hosted news without loopback requests','reviewed news rejection','attached download anchors','share success, unsupported, cancellation and error','document missing, oversized and unavailable-storage failures','calendar DST and invalid date failures','calendar and vCard serialization']};
}

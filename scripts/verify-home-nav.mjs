import fs from 'node:fs';
import assert from 'node:assert/strict';
import {checkFeatures} from './feature-fixtures.mjs';
const primary=['home','explore','gal-resources','people','calendar'];
const hub=['documents','news','leap','gal-resources','saved','records','profile'];
function inspectNavigation(html){
 const targets=[...html.matchAll(/data-nav="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(targets,primary);
 assert(!/mobile-more|nav-more|Your space|menu-scrim/.test(html));
 assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
}
assert.throws(()=>inspectNavigation('<button data-nav="documents">Documents</button><button id="mobile-more">More</button>'),'Old navigation fails the new contract');
let flows=0;
await checkFeatures({inspect:async({app,win,doc,node,context,local})=>{
 for(const role of app.roles){
  app.profile().role=role.id;app.setView('home');const home=app.dashboard();
  for(const target of hub)assert(home.includes('data-nav="'+target+'"'),role.id+' '+target);
  assert(home.includes('id="profile-switch"')&&home.includes('id="add-profile"'));
  assert(!/document-hub|reference-guide-grid|data-open-document|document-file|nav-more|Your space/.test(home),'Home opens Documents without embedding it');
  assert.equal((home.match(/class="home-shortcut"/g)||[]).length,role.id==='care-detention'?8:7);inspectNavigation(app.sidebar());
 }
 const originalQuery=doc.querySelectorAll,originalGet=doc.getElementById;
 let controls=[],resources=[];
 doc.querySelectorAll=selector=>{
  if(selector==='[data-nav]'){
   controls=[...node('app').innerHTML.matchAll(/data-nav="([^"]+)"/g)].map(m=>({dataset:{nav:m[1]}}));return controls;
  }
  if(selector==='[data-open-resource]'){
   resources=[...node('app').innerHTML.matchAll(/data-open-resource="([^"]+)"/g)].map(m=>({dataset:{openResource:m[1]}}));return resources;
  }
  return originalQuery(selector);
 };
 doc.getElementById=id=>['app','toast'].includes(id)||node('app').innerHTML.includes('id="'+id+'"')?originalGet(id):null;
 for(const target of hub){
  app.navigate('home');const control=controls.find(x=>x.dataset.nav===target);assert.equal(typeof control?.onclick,'function');control.onclick();
  assert.equal(app.getView(),target);assert(node('app').innerHTML.includes(app.page().slice(0,80)),target+' renders');
  const active=target==='gal-resources'?'gal-resources':'home';assert(app.sidebar().includes('data-nav="'+active+'" class="active"'));flows++;
 }
 for(const target of primary){app.navigate('home');controls.find(x=>x.dataset.nav===target).onclick();assert.equal(app.getView(),target);assert(app.sidebar().includes('data-nav="'+target+'" class="active"'));}
 app.navigate('documents');app.openDetail('document','dys-youth-handbook');assert.equal(app.getView(),'matched-document');assert(app.sidebar().includes('data-nav="home" class="active"'));
 app.navigate('documents');app.profile().caseCounties=[];app.profile().gals=[];app.openDetail('document','ocr-district-23');assert.equal(app.getView(),'matched-document');assert(node('app').innerHTML.includes('District 23'));context.location.hash='#document/ocr-district-23';app.restoreLocation();assert.equal(app.getView(),'matched-document');assert(app.page().includes('District 23'));context.location.hash='';app.openDetail('document','not-a-document');assert.equal(app.getView(),'matched-document');assert.equal(app.referenceDocument('constructor'),null);app.openDetail('document','constructor');assert.equal(app.getView(),'matched-document');
 app.navigate('gal-resources');app.openDetail('gal',win.GAL_RESOURCES[0].id);assert.equal(app.getView(),'gal-topic');assert(app.sidebar().includes('data-nav="gal-resources" class="active"'));
 app.profile().role='care-detention';app.navigate('home');resources.find(x=>x.dataset.openResource==='dys-faq').onclick({preventDefault(){}});assert.equal(app.getView(),'resource');assert(app.sidebar().includes('data-nav="home" class="active"'));
 // Exercise the controls after moving them out of the persistent sidebar.
 const first=app.profile();first.ready=true;first.saved=['211'];app.save();
 app.navigate('home');node('add-profile').onclick();const second=app.profile();assert.notEqual(second.id,first.id);assert.equal(app.getView(),'onboarding');assert.equal(second.saved.length,0);
 app.navigate('home');node('profile-switch').onchange({target:{value:first.id}});assert.equal(app.profile().id,first.id);assert.equal(app.getView(),'home');assert(first.saved.includes('211'));
 assert.equal(app.switchProfile('missing-id'),false);assert.equal(app.profile().id,first.id);
 const count=app.getState().profiles.length,save=context.localStorage.setItem;
 context.localStorage.setItem=()=>{throw Error('Fixture quota failure')};
 assert.equal(app.addProfile(),false);assert.equal(app.getState().profiles.length,count);assert.equal(app.profile().id,first.id);
 assert.equal(app.switchProfile(second.id),false);assert.equal(app.profile().id,first.id);assert.equal(node('profile-switch').value,first.id);
 context.localStorage.setItem=save;
 assert.equal(JSON.parse(local.get('nextstep-dys-demo-v1')).active,first.id);
 doc.querySelectorAll=originalQuery;doc.getElementById=originalGet;app.setView('home');
}});
const css=fs.readFileSync('web/warm.css','utf8');assert(css.includes('.nav{grid-template-columns:repeat(5,minmax(0,1fr))'));
assert(css.includes('.home-shortcut-grid{grid-template-columns:repeat(2,minmax(0,1fr))'));
assert(fs.readFileSync('web/styles.css','utf8').includes('env(safe-area-inset-bottom,0px)'));
assert(!/mobile-more|close-more|menu-scrim|Your space/.test(fs.readFileSync('web/app.js','utf8')));
console.log(JSON.stringify({routes:4,primaryTabs:primary,homeDestinations:flows,documentOpener:true,profileSwitchAndCreate:true,storageFailureRollback:true,phoneLayout:'manual review pending'}));
console.log('NEXTSTEP_HOME_NAV_VERIFIED');

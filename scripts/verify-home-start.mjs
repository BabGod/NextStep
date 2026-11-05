import fs from 'node:fs';
import assert from 'node:assert/strict';
import {checkFeatures} from './feature-fixtures.mjs';
const STORE='nextstep-dys-demo-v1';
function home(app,node){assert.equal(app.getView(),'home');assert(node('app').innerHTML.includes('A place to begin.'));assert(!node('app').innerHTML.includes('class="step-body"'));}
assert.throws(()=>home({getView:()=> 'onboarding'},()=>({innerHTML:''})),'Old forced-questionnaire behavior must fail');
let completed=0;
await checkFeatures({startup:true,inspect:async({app,context,node,local,reload})=>{
 home(app,node);assert.equal(app.profileAdded(),false);assert(node('app').innerHTML.includes('>(not added)</option>'));
 assert(!app.homeProfiles().includes('class="button secondary" id="add-profile"'));
 const firstId=app.profile().id;assert.equal(app.getState().profiles.length,1);
 app.navigate('profile');assert(app.page().includes('(not added)'));assert(!app.page().includes('data-edit='));assert(app.page().includes('id="add-profile"'));
 app.navigate('home');assert(!app.dashboard().includes('data-edit='));
 // Saved browsing data and document ownership must survive the first Add profile action.
 app.profile().saved=['211'];app.profile().contacts=[{id:'fixture-office',label:'Sample office',phone:'303-555-0101'}];
 app.profile().events=[{id:'fixture-date',title:'Sample appointment'}];app.profile().messages=[{id:'legacy-draft',body:'Synthetic only'}];app.save();
 const before=JSON.parse(JSON.stringify(app.profile())),persisted=local.get(STORE),set=context.localStorage.setItem;
 context.localStorage.setItem=()=>{throw Error('Fixture storage full')};
 assert.equal(node('add-profile').onclick(),false);assert.equal(app.profileAdded(),false);assert.equal(app.profile().id,firstId);assert.equal(local.get(STORE),persisted);home(app,node);
 context.localStorage.setItem=set;
 node('add-profile').onclick();assert.equal(app.getView(),'onboarding');assert.equal(app.profile().id,firstId);assert.equal(app.getState().profiles.length,1);assert.equal(app.profile().step,0);assert(app.profileAdded());
 for(const field of ['saved','contacts','events','messages'])assert.equal(JSON.stringify(app.profile()[field]),JSON.stringify(before[field]),field+' preserved');
 assert(node('app').innerHTML.includes('Let’s find your next step.'));
 // Follow the actual Skip/Continue bindings through each supported questionnaire.
 for(const [i,role] of app.roles.entries()){
  if(i){app.navigate('home');node('add-profile').onclick();assert.notEqual(app.profile().id,firstId);}
  app.profile().role=role.id;app.render();
  const expected=role.id==='care-detention'?8:10;let steps=0;
  while(app.getView()==='onboarding'&&steps<11){node('skip').onclick();steps++;}
  assert.equal(steps,expected);assert.equal(app.getView(),'home');assert.equal(app.profile().ready,true);completed++;
 }
 // An unfinished profile stays available, but reopening or switching does not force its questionnaire.
 app.navigate('home');node('add-profile').onclick();app.profile().role='care-detention';app.profile().step=3;app.profile().caseCounties=['Denver'];app.save();
 const unfinishedId=app.profile().id;context.history.state={view:'onboarding',profileId:unfinishedId};app=reload();home(app,node);
 assert.equal(app.profile().id,unfinishedId);assert.equal(app.profile().step,3);assert(app.profileAdded());
 app.navigate('profile');assert(app.page().includes('id="continue-profile"'));node('continue-profile').onclick();assert.equal(app.getView(),'onboarding');assert.equal(app.profile().step,3);
 app.switchProfile(firstId);assert.equal(app.getView(),'home');assert(app.profile().saved.includes('211'));
 app.switchProfile(unfinishedId);assert.equal(app.getView(),'home');assert.equal(app.profile().caseCounties[0],'Denver');
 // Older empty profiles have no marker: they should be shown as not added and reused.
 const legacy=app.fresh();delete legacy.started;legacy.saved=['211'];
 local.set(STORE,JSON.stringify({version:1,active:legacy.id,profiles:[legacy]}));context.history.state={view:'onboarding',profileId:legacy.id};app=reload();home(app,node);
 assert.equal(app.labelName(app.profile()),'(not added)');node('add-profile').onclick();assert.equal(app.profile().id,legacy.id);assert.equal(app.getState().profiles.length,1);assert(app.profile().saved.includes('211'));
 // Legacy partially answered profiles retain their identity and skip retired steps only when resumed.
 const existing=app.fresh();delete existing.started;existing.role='care-detention';existing.step=4;existing.caseCounties=['Denver'];
 local.set(STORE,JSON.stringify({version:1,active:existing.id,profiles:[existing]}));context.history.state=null;app=reload();home(app,node);
 assert(app.profileAdded());assert.equal(app.profile().id,existing.id);assert.equal(app.profile().step,5);assert.equal(app.profile().caseCounties[0],'Denver');
 app.navigate('profile');node('continue-profile').onclick();assert.equal(app.getView(),'onboarding');assert.equal(app.profile().step,5);
 app.profile().ready=true;app.save();app.navigate('home');
}});
const css=fs.readFileSync('web/warm.css','utf8');assert(css.includes('#add-profile{background:var(--accent);border-color:var(--accent);color:#fff}'));
console.log(JSON.stringify({freshHome:true,legacyEmptyHome:true,profileMarker:'(not added)',firstProfileReusesStorage:true,quotaRollback:true,questionnairesCompleted:completed,unfinishedProfileResume:true,button:'crimson rule verified; phone appearance pending'}));
console.log('NEXTSTEP_HOME_START_VERIFIED');

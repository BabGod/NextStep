import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {checkFeatures} from './feature-fixtures.mjs';
const arrows=/[\u2190-\u21ff\u2794\u27a1\u27a4]/u;
assert(arrows.test('View resource \u2197'));assert(!arrows.test('View resource'));
const retired=/\bsex(?:ual\w*)?\b|\bSOMB\b/i;
assert(retired.test('Sexually aggravated'));assert(retired.test('Sex Offender Management Board'));
for(const file of fs.readdirSync('web').filter(f=>f.endsWith('.js')&&f!=='packet-asset.js')){
 const source=fs.readFileSync('web/'+file,'utf8');assert(!arrows.test(source),file);assert(!retired.test(source),file);
}
await checkFeatures({inspect:async({app,win,reload})=>{
 const p=app.profile();p.nickname='Preserved fixture';p.extras=['ajo','sexually-aggravated','registration','treatment','restrictions','other'];p.messages=[{id:'old-draft',body:'Preserved old text'}];app.save();
 app=reload();assert.deepEqual(Array.from(app.profile().extras),['ajo','restrictions','other']);assert.equal(app.profile().nickname,'Preserved fixture');assert.equal(app.profile().messages[0].body,'Preserved old text');
 app.profile().gals=[win.DYS_DATA.gals[0].id];app.profile().otherGal='Sample advocate';
 const people=app.peoplePage();assert(people.includes('Selections don’t confirm an assignment.'));assert(people.includes('<details class="people-contact-info"><summary>About these contacts</summary>'));
 assert(!people.includes('data-draft-contact'));assert(!people.includes('message-compose'));
 const card=app.galPersonCard(win.DYS_DATA.gals[0]);assert(!card.includes('source-links'));assert(!card.includes('OCR · District'));assert(card.includes('data-plan-contact='));assert(card.includes('data-share-contact='));
 const cached=JSON.parse(JSON.stringify(win.DYS_NEWS));cached.items.push({id:'removed',url:'https://content.govdelivery.com/accounts/CODCJ/bulletins/42a84fd',title:'SOMB BUZZ Update!',publishedAt:new Date().toISOString()});assert(!app.normalizeNews(cached).items.some(i=>i.id==='removed'));
 for(const role of app.roles){app.profile().role=role.id;for(const step of app.onboardingSteps()){app.profile().step=step;assert(!arrows.test(app.onboarding()));assert(!retired.test(app.onboarding()))}}
 for(const view of ['home','explore','saved','people','calendar','gal-resources','news']){app.setView(view);assert(!arrows.test(app.page()));assert(!retired.test(app.page()))}
}});
// Broad published guides are retained byte-for-byte, per the clarified request.
const inventory=JSON.parse(fs.readFileSync('docs/RECOVERY-MANIFEST.json','utf8'));let pdfs=0;
for(const file of inventory.originals.filter(f=>f.target.endsWith('.pdf'))){assert.equal(createHash('sha256').update(fs.readFileSync(file.target)).digest('hex'),file.sha256);pdfs++}
const css=fs.readFileSync('web/warm.css','utf8');assert(css.includes('.content .resource-grid{grid-template-columns:repeat(2,minmax(0,1fr))'));
console.log(JSON.stringify({preservedGuides:pdfs,legacyPreferences:true,oldDraftsPreserved:true,collapsedContactSources:true,retiredCachedNewsRejected:true,phoneGridRule:'two columns (visual review pending)'}));
console.log('NEXTSTEP_PREVIEW_REFINEMENT_VERIFIED');

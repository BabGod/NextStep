import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {checkFeatures} from './feature-fixtures.mjs';
const evidence=JSON.parse(fs.readFileSync('docs/verification/second-chance-review.json','utf8'));
const guide='https://highered.colorado.gov/colorado-second-chance-scholarship-program',portal='https://cosi.smapply.io/acc/sr/';
let routes=0;
await checkFeatures({inspect:async({app,win,node,doc})=>{
 const d=win.RESOURCE_DETAILS['second-chance'];assert(d);assert.equal(d.reviewed,evidence.reviewed);
 assert.equal(createHash('sha256').update(JSON.stringify(d)).digest('hex'),evidence.resourceSha256,'Reviewed resource matches deployed copy');
 assert.equal(d.links.length,2);assert.equal(d.links[0].url,guide);assert.equal(d.links[1].url,portal);
 const text=JSON.stringify(d);for(const detail of ['five years','$5,000','four years','ASSET','financial need','Detention alone','2025 deadlines','current dates'])assert(text.includes(detail),detail);
 assert(!/guaranteed|currently open|applications are open/i.test(text));assert(evidence.limitations.length);
 for(const role of ['',...app.roles.map(r=>r.id)]){
  app.profile().role=role;const found=app.resourceCatalog().filter(r=>r.id==='second-chance');assert.equal(found.length,1);assert(found[0].tags.includes('school'));
  app.navigate('explore');node('resource-search').value='second chance';node('resource-search').oninput();assert(node('resource-results').innerHTML.includes('data-open-resource="second-chance"'));
  app.openDetail('resource','second-chance');assert.equal(app.getView(),'resource');const html=node('app').innerHTML;
  for(const content of ['Colorado Second Chance Scholarship','resource-summary',guide,portal,'303-862-3001','questions@dhe.state.co.us','2025 deadlines'])assert(html.includes(content),role+' '+content);
  assert(html.indexOf('Contact information')<html.indexOf('At a glance'));assert(html.indexOf('<footer class="detail-sources">')>html.indexOf('At a glance'));
  routes++;
 }
 app.setView('home');
}});
console.log(JSON.stringify({routesIncludingNoProfile:routes,resource:'second-chance',links:2,currentApplicationAvailability:'not confirmed; guidance says to check with COSI',primarySources:evidence.primarySources.length}));
console.log('NEXTSTEP_SECOND_CHANCE_VERIFIED');

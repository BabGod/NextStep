// Refresh copy fingerprints only after editorial review. Protected facts are checked against the published beta.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {inventory,baseline,sha} from './verify-copy-review.mjs';
for(const group of ['resources','gal-news'])assert.deepEqual(inventory(group).protectedData,inventory(group,true).protectedData);
const win={};const context=vm.createContext({window:win});
for(const file of ['resource-details.js','gal-resources.js'])vm.runInContext(fs.readFileSync('web/'+file,'utf8'),context);
const file='docs/verification/resource-summary-review.json',review=JSON.parse(fs.readFileSync(file,'utf8'));
const actual=[];
for(const [id,d] of Object.entries(win.RESOURCE_DETAILS))d.links.forEach((x,i)=>actual.push({key:id+':'+i,...x}));
for(const t of win.GAL_RESOURCES)t.documents.forEach((x,i)=>actual.push({key:'gal/'+t.id+':'+i,...x}));
assert.deepEqual(actual.map(x=>x.key).sort(),review.items.map(x=>x.key).sort());
for(const item of review.items){const x=actual.find(x=>x.key===item.key);assert.equal(item.url,x.url);item.summarySha256=sha(x.desc);item.wordCount=x.desc.trim().split(/\s+/).length;}
review.priorPreservedDataSha256??=review.preservedDataSha256;
review.preservationBaseline=baseline;
review.copyReview='All descriptions reviewed again for natural language without a word minimum; source-access notes retained. Copy-only structural comparison uses the published beta commit in verify-copy-review.mjs.';
const resources=Object.fromEntries(Object.entries(win.RESOURCE_DETAILS).filter(([id])=>review.preservedResourceIds.includes(id)));
const normalized=JSON.parse(JSON.stringify({resources,gal:win.GAL_RESOURCES},(k,v)=>['desc','faq','summary','start','takeaways'].includes(k)?undefined:v));
review.preservedDataSha256=sha(JSON.stringify(normalized));
fs.writeFileSync(file,JSON.stringify(review,null,2)+'\n');
const secondFile='docs/verification/second-chance-review.json',second=JSON.parse(fs.readFileSync(secondFile,'utf8'));
second.priorResourceSha256??=second.resourceSha256;second.resourceSha256=sha(JSON.stringify(win.RESOURCE_DETAILS['second-chance']));second.copyReview='Plain-language revision; eligibility facts, primary sources and application-availability limitations unchanged from the published beta.';
fs.writeFileSync(secondFile,JSON.stringify(second,null,2)+'\n');
console.log('COPY_EVIDENCE_REFRESHED');

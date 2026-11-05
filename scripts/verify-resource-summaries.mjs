import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {checkFeatures} from './feature-fixtures.mjs';
const sha=x=>createHash('sha256').update(x).digest('hex');
const review=JSON.parse(fs.readFileSync('docs/verification/resource-summary-review.json','utf8'));
const words=text=>text.trim().split(/\s+/).length;
function requireBrief(text){assert.equal(typeof text,'string');assert(text.trim(),'Missing summary');assert(!/^(?:Open|Read|Use) (?:the |this )?(?:document|link|page)(?: here)?\.?$/i.test(text.trim()),'Link actions are not summaries');assert(!/^Use this (?:English|Spanish)\b/i.test(text),'Do not repeat document language labels');}
assert.throws(()=>requireBrief('Open the document here.'),'Thin-caption positive control');
assert.throws(()=>requireBrief('Use this English authorization to request records.'),'Redundant-language positive control');
requireBrief('Authorizes DYS to release education records to the person or organization you name.');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
let resources=0,links=0,topics=0,documents=0,facilities=0;
await checkFeatures({inspect:async({app,win})=>{
 const items=[];
 for(const [id,d] of Object.entries(win.RESOURCE_DETAILS))for(const [index,item] of d.links.entries())items.push({key:id+':'+index,item});
 for(const topic of win.GAL_RESOURCES)for(const [index,item] of topic.documents.entries())items.push({key:'gal/'+topic.id+':'+index,item});
 assert.deepEqual(items.map(x=>x.key).sort(),review.items.map(x=>x.key).sort(),'Every heading has review coverage');
 for(const {key,item} of items){
  requireBrief(item.desc);const evidence=review.items.find(x=>x.key===key);
  assert.equal(evidence.summarySha256,sha(item.desc),key+' review matches copy');
  assert.equal(evidence.url,item.url);assert(evidence.supportingSources.length&&evidence.scopeNote);
  const html=app.detailLink(item);assert(html.includes('class="resource-summary"'));assert(html.includes(escape(item.desc)));assert(html.includes(escape(item.url)));assert(html.indexOf('document-actions')>html.indexOf(escape(item.desc)));
 }
 const rendered=new Set();
 for(const role of app.roles){
  const p=app.profile();p.role=role.id;p.facilities=[win.DYS_DATA.facilities[0].id];p.facilityStatus={};p.caseCounties=[win.DYS_DATA.counties[0].id];
  app.setView('resource');
  for(const r of app.resourceCatalog()){
   const d=win.RESOURCE_DETAILS[r.id];if(!d)continue;app.setDetail(r.id);const html=app.resourcePage();
   for(const item of d.links)assert(html.includes(escape(item.desc)),r.id+' actually renders its summary');
   assert(html.indexOf('<aside class="detail-contact"')<html.indexOf('<div class="detail-main">'));
   rendered.add(r.id);
  }
 }
 assert.deepEqual([...rendered].sort(),Object.keys(win.RESOURCE_DETAILS).sort(),'All routes covered');resources=rendered.size;links=Object.values(win.RESOURCE_DETAILS).reduce((n,d)=>n+d.links.length,0);
 for(const t of win.GAL_RESOURCES){app.setDetail(t.id);const html=app.galTopicPage();for(const item of t.documents)assert(html.includes(escape(item.desc)));topics++;documents+=t.documents.length;}
 for(const f of win.DYS_DATA.facilities){const item=app.facilityResource(f);requireBrief(item.desc);assert.equal(item.url,f.url);assert.equal(item.contactKey,'facility:'+f.id);if(f.linkNote)assert(item.desc.includes(f.linkNote));facilities++;}
 const hostile=app.detailLink({title:'<img src=x>',url:'https://example.invalid/',kind:'Guide',desc:'<script>alert(1)</script>'});assert(!hostile.includes('<script>')&&!hostile.includes('<img'));assert(hostile.includes('&lt;script&gt;'));
 const normalize=value=>JSON.parse(JSON.stringify(value,(key,val)=>['desc','faq','summary','start','takeaways'].includes(key)?undefined:val));
 assert.deepEqual(Object.keys(win.RESOURCE_DETAILS).sort(),[...review.preservedResourceIds,...review.addedResourceIds].sort(),'Baseline plus explicitly reviewed additions');
 const baseline=Object.fromEntries(Object.entries(win.RESOURCE_DETAILS).filter(([id])=>review.preservedResourceIds.includes(id)));
 assert.equal(sha(JSON.stringify(normalize({resources:baseline,gal:win.GAL_RESOURCES}))),review.preservedDataSha256,'Existing contact information, URLs, legal excerpts and other data preserved');
 app.setView('home');
}});
const css=fs.readFileSync('web/warm.css','utf8');assert(css.includes('.resource-summary{background:var(--paper)'));assert(css.includes('.resource-detail .detail-document{display:block}'));
assert(fs.readFileSync('AGENTS.md','utf8').includes('Resource writing standard'));assert(fs.existsSync('docs/RESOURCE-EDITORIAL.md'));
console.log(JSON.stringify({resources,links,topics,documents,facilities,negativeCaptionControl:true,escapedContent:true,visualReview:'pending'}));
console.log('NEXTSTEP_RESOURCE_SUMMARIES_VERIFIED');

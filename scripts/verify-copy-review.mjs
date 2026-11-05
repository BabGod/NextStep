import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
export const baseline='0816312388e78d2d69d87f6b659fa968fe194919';
export const sha=x=>createHash('sha256').update(x).digest('hex');
export function inventory(group,old=false){
 const files=group==='resources'?['resource-details.js']:['gal-resources.js','news-data.js','news-presentation.js'];
 const win={};const ctx=vm.createContext({window:win});
 for(const f of files)vm.runInContext(old?execFileSync('git',['show',baseline+':web/'+f],{encoding:'utf8'}):fs.readFileSync('web/'+f,'utf8'),ctx);
 const data=JSON.parse(JSON.stringify(win));const items=[];
 const take=(obj,key,path)=>{const text=obj[key];assert.equal(typeof text,'string',path);items.push({key:path,text});obj[key]='<reviewed copy>';};
 if(group==='resources')for(const [id,d] of Object.entries(data.RESOURCE_DETAILS)){
  d.summary.forEach((_,i)=>take(d.summary,i,id+'/summary/'+i));
  if(d.start)take(d,'start',id+'/start');
  d.links.forEach((x,i)=>take(x,'desc',id+'/links/'+i));
  (d.faq||[]).forEach((x,i)=>take(x,1,id+'/faq/'+i));
 }else{
  for(const t of data.GAL_RESOURCES){
   take(t,'summary','gal/'+t.id+'/summary');
   t.documents.forEach((x,i)=>take(x,'desc','gal/'+t.id+'/documents/'+i));
   t.takeaways.forEach((_,i)=>take(t.takeaways,i,'gal/'+t.id+'/takeaways/'+i));
  }
  for(const x of data.DYS_NEWS.items){take(x,'summary','news/'+x.id+'/summary');delete x.reviewedAt;}
  for(const x of data.DYS_NEWS.reviewPolicy.articles){x.summary='<reviewed copy>';delete x.reviewedAt;}
  delete data.DYS_NEWS.reviewedThrough;
  for(const [id,p] of Object.entries(data.NEWS_PRESENTATION))take(p,'preview','news/'+id+'/preview');
 }
 return {items,protectedData:data};
}
const group=process.argv[2];
if(group){
 assert(['resources','gal-news'].includes(group));
 const now=inventory(group),before=inventory(group,true);
 assert.deepEqual(now.protectedData,before.protectedData,'Only reviewed copy may change; preserve URLs, contacts, article titles/hashes, legal quotations and eligibility facts');
 if(process.argv.includes('--inventory'))console.log(JSON.stringify(now.items,null,2));
 else{
  const report=JSON.parse(fs.readFileSync('docs/verification/copy-'+group+'.json','utf8'));
  assert.equal(report.baseline,baseline);assert(report.editorialNote);
  assert.deepEqual(report.items.map(x=>x.key).sort(),now.items.map(x=>x.key).sort(),'Every summary reviewed');
  for(const x of now.items){const r=report.items.find(y=>y.key===x.key);assert.equal(r.sha256,sha(x.text),x.key);assert(r.disposition==='rewritten'||r.disposition==='retained');assert(x.text.trim());assert(!/^Use this (English|Spanish)\b/i.test(x.text),x.key);assert(!/^Open (?:the |this )?(?:link|document)(?: here)?\.?$/i.test(x.text),x.key);}
  if(group==='gal-news'){
   const n=JSON.parse(JSON.stringify(now.protectedData.DYS_NEWS));const original={};const c=vm.createContext({window:original});vm.runInContext(fs.readFileSync('web/news-data.js','utf8'),c);
   for(const i of original.DYS_NEWS.items)assert.equal(i.summary,original.DYS_NEWS.reviewPolicy.articles.find(a=>a.url===i.url).summary);
  }
  console.log(JSON.stringify({group,reviewed:now.items.length,rewritten:now.items.filter(x=>x.text!==before.items.find(y=>x.key===y.key).text).length}));
  console.log('NEXTSTEP_COPY_'+group.toUpperCase().replaceAll('-','_')+'_VERIFIED');
 }
}

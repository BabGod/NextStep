import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {inventory,baseline} from './verify-copy-review.mjs';
import vm from 'node:vm';
import {checkFeatures} from './feature-fixtures.mjs';
const review=JSON.parse(fs.readFileSync('docs/verification/copy-app.json','utf8'));
assert.equal(review.baseline,baseline);
const remaining=[...review.rewrites];
for(const file of ['web/app.js','web/leap-data.js']){
 let old=execFileSync('git',['show',baseline+':'+file],{encoding:'utf8'}).replaceAll('\r\n','\n');
 for(const edit of review.rewrites)if(old.includes(edit.before)){
  assert.equal(old.split(edit.before).length,2,'Unique copy replacement');old=old.replace(edit.before,edit.after);remaining.splice(remaining.indexOf(edit),1);
 }
 assert.equal(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'),old,file+' only reviewed prose changed');
}
assert.equal(remaining.length,0);
for(const group of ['resources','gal-news'])assert.deepEqual(inventory(group).protectedData,inventory(group,true).protectedData);
for(const file of ['AGENTS.md','docs/RESOURCE-EDITORIAL.md']){
 const text=fs.readFileSync(file,'utf8');assert(/no (?:minimum word count|word or sentence minimum)/i.test(text));assert(!/roughly 40[–-]75/.test(text));
}
const oldWindow={};vm.runInNewContext(execFileSync('git',['show',baseline+':web/news-data.js'],{encoding:'utf8'}),{window:oldWindow});
await checkFeatures({inspect:async({app,win,local,reload,node})=>{
 assert.notEqual(win.DYS_NEWS.reviewedThrough,oldWindow.DYS_NEWS.reviewedThrough,'Copy release must advance news cache edition');
 assert.throws(()=>app.normalizeNews(oldWindow.DYS_NEWS),/Different editorial edition/);
 assert.equal(app.normalizeNews(win.DYS_NEWS).items.length,win.DYS_NEWS.items.length);
 local.set('nextstep-reviewed-news-v3',JSON.stringify(oldWindow.DYS_NEWS));
 const fresh=reload();fresh.navigate('news');
 assert.equal((node('app').innerHTML.match(/data-news-story=/g)||[]).length,win.DYS_NEWS.items.length,'Old cache reloads current summaries instead of empty news');
 fresh.setView('home');
}});
for(const args of [['scripts/verify-copy-review.mjs','resources'],['scripts/verify-copy-review.mjs','gal-news'],['scripts/audit-beta-links.mjs','verify'],['scripts/verify-beta.mjs']])process.stdout.write(execFileSync(process.execPath,args,{encoding:'utf8',timeout:120000}));
console.log('NEXTSTEP_COPY_INTEGRATED');

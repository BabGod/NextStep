import fs from 'node:fs';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';
for(const args of [
 ['scripts/audit-beta-news.mjs','verify'],['scripts/verify-beta-review.mjs'],
 ['scripts/verify-home-start-integration.mjs'],['scripts/verify-second-chance.mjs'],['scripts/verify-delivery.mjs','web'],['scripts/verify-delivery.mjs','performance']
])process.stdout.write(execFileSync(process.execPath,args,{encoding:'utf8',timeout:120000}));
const source=fs.readFileSync('web/app.js','utf8'),html=fs.readFileSync('web/index.html','utf8'),manifest=JSON.parse(fs.readFileSync('.openai/hosting.json','utf8'));
assert.equal(manifest.project_id,'appgprj_6aebbc6003688191ad31432a57cb5f24');assert(!manifest.static);assert(!html.includes('preview-banner'));assert(source.includes("STORE='nextstep-dys-demo-v1'"));assert(source.includes("indexedDB.open('nextstep-demo-documents',1)"));assert(source.includes('Beta 1</span>'));
console.log('NEXTSTEP_BETA_VERIFIED');

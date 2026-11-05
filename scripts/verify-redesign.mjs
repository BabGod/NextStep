import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {checkFeatures} from './feature-fixtures.mjs';
const emoji=/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/u;
assert(emoji.test('\u{1F60A}'),'Positive control detects emoji');assert(!emoji.test('NextStep'));
for(const file of ['app.js','illustrations.js','warm.css'])assert(!emoji.test(fs.readFileSync('web/'+file,'utf8')),file);
const context={window:{}};vm.runInNewContext(fs.readFileSync('web/illustrations.js','utf8'),context);
for(const scene of ['home','people','path','folder','growth']){const art=context.window.NEXTSTEP_ART(scene);assert(art.includes('<svg'));assert(art.includes('aria-hidden="true"'));assert(art.includes('focusable="false"'));assert(!emoji.test(art));}
const html=fs.readFileSync('web/index.html','utf8');assert(html.indexOf('illustrations.js')<html.indexOf('src="app.js"'));assert(html.includes('warm.css'));
const results=await checkFeatures();
console.log(JSON.stringify(results));console.log('NEXTSTEP_REDESIGN_VERIFIED');

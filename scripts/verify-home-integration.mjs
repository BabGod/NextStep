import {execFileSync} from 'node:child_process';
for(const args of [['scripts/verify-documents.mjs','catalog'],['scripts/verify-documents.mjs','storage'],['scripts/verify-contact-calendar.mjs'],['scripts/verify-resource-summaries.mjs'],['scripts/verify-preview-refinement.mjs'],['scripts/verify-delivery.mjs','source'],['scripts/verify-access-gate.mjs']])process.stdout.write(execFileSync(process.execPath,args,{encoding:'utf8',timeout:60000}));
console.log('NEXTSTEP_HOME_INTEGRATION_VERIFIED');

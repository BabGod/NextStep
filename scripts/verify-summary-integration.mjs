import {execFileSync} from 'node:child_process';
const checks=[['scripts/verify-documents.mjs','catalog'],['scripts/verify-documents.mjs','storage'],['scripts/verify-documents.mjs','resource-layout'],['scripts/verify-preview-refinement.mjs'],['scripts/verify-contact-calendar.mjs'],['scripts/verify-delivery.mjs','source'],['scripts/verify-access-gate.mjs']];
for(const args of checks)process.stdout.write(execFileSync(process.execPath,args,{encoding:'utf8',timeout:60000}));
console.log('NEXTSTEP_SUMMARY_INTEGRATION_VERIFIED');

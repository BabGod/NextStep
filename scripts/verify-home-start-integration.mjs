import {execFileSync} from 'node:child_process';
for(const script of ['scripts/verify-home-nav.mjs','scripts/verify-home-integration.mjs'])process.stdout.write(execFileSync(process.execPath,[script],{encoding:'utf8',timeout:60000}));
console.log('NEXTSTEP_HOME_START_INTEGRATION_VERIFIED');

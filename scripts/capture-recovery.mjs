import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const hash=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
function files(root,base=''){return fs.readdirSync(path.join(root,base),{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(root,path.join(base,e.name)):[path.join(base,e.name).replaceAll('\\','/')]);}
const original='G:/AI/Documents/Codex/2026-09-26/unlazy-c-users-braeden-codex-skills/outputs/dys-demo';
const skill='G:/AI/Codex/Home/skills/unlazy';
const legacyDocs=['README.md','MOBILE-INTEGRATION.md','native-integration.d.ts'];
const legacyScripts=['launch.ps1','START-DEMO.cmd','news-service.cjs'];
const originals=files(original).map(name=>({name,target:(legacyDocs.includes(name)?'docs/legacy/':legacyScripts.includes(name)?'scripts/legacy/':'dist/')+name,bytes:fs.statSync(path.join(original,name)).size,sha256:hash(path.join(original,name)),modified:['index.html','app.js','editorial.css'].includes(name)}));
const skillFiles=files(skill).map(name=>({name,sha256:hash(path.join(skill,name))}));
const html=fs.readFileSync(path.join(original,'index.html'),'utf8');
const initialScripts=[...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]);
fs.writeFileSync('docs/RECOVERY-MANIFEST.json',JSON.stringify({recovered:'2026-11-04',original,originals,skillFiles,initialScripts,initialScriptBytes:initialScripts.reduce((n,p)=>n+fs.statSync(path.join(original,p)).size,0)},null,2)+'\n');
console.log('Recovery inventory captured');

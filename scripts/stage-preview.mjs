// Prepare an isolated review checkout. This command never pushes or deploys.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=fileURLToPath(new URL('../',import.meta.url));
const walk=(base,rel='')=>fs.readdirSync(path.join(base,rel),{withFileTypes:true}).flatMap(e=>{
 assert(!e.isSymbolicLink(),'No symlinks in a staging tree');
 return e.isDirectory()?walk(base,path.join(rel,e.name)):[path.join(rel,e.name).replaceAll('\\','/')];
});
export function validateTarget(source,target,config){
 source=fs.realpathSync(source);target=fs.realpathSync(target);
 assert(target!==source&&!target.startsWith(source+path.sep)&&!source.startsWith(target+path.sep),'Preview must be a separate directory');
 const production=JSON.parse(fs.readFileSync(path.join(source,'.openai/hosting.json'),'utf8'));
 const destination=JSON.parse(fs.readFileSync(path.join(target,'.openai/hosting.json'),'utf8'));
 assert.equal(production.project_id,config.production_project_id,'Source must retain production identity');
 assert(config.project_id&&config.project_id!==production.project_id,'Preview cannot use production identity');
 assert.equal(destination.project_id,config.project_id,'Destination must be the registered preview');
 assert(!destination.static,'Preview must retain Worker protection');
 const preview=new URL(config.url),live=new URL(config.production_url);
 assert.equal(preview.protocol,'https:');assert.equal(live.protocol,'https:');assert.notEqual(preview.origin,live.origin);
 // Validate all existing files before any writes, including possible junctions.
 for(const rel of ['web','worker','scripts','docs','.agents'])if(fs.existsSync(path.join(target,rel))){
  assert(!fs.lstatSync(path.join(target,rel)).isSymbolicLink(),'No redirected destination');walk(path.join(target,rel));
 }
 return {source,target};
}
export function stagePreview(source,target,config){
 ({source,target}=validateTarget(source,target,config));
 const branch=execFileSync('git',['branch','--show-current'],{cwd:source,encoding:'utf8'}).trim();
 assert(branch.startsWith('codex/'),'Stage review changes from a codex branch, never main');
 const dirs=['web','worker','scripts','docs','.agents'];
 const files=dirs.flatMap(d=>walk(path.join(source,d)).map(f=>d+'/'+f));
 files.push('package.json','.gitignore','AGENTS.md','README.md',...fs.readdirSync(source).filter(name=>/^GATES(?:-[A-Z-]+)?\.md$/.test(name)));
 // Removed source files fail closed instead of silently retaining stale app assets.
 if(fs.existsSync(path.join(target,'web')))for(const f of walk(path.join(target,'web')))assert(files.includes('web/'+f),'Stale preview file: '+f);
 for(const rel of files){const dest=path.join(target,rel);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(source,rel),dest);}
 const index=path.join(target,'web/index.html');
 let html=fs.readFileSync(index,'utf8');
 assert(!html.includes('preview-banner'),'Source must not contain staging-only banner');
 html=html.replace('<body>','<body><aside class="preview-banner" aria-label="Design preview"><strong>Design preview</strong> · Your shared app has not changed. Use sample information here.</aside>');
 fs.writeFileSync(index,html);
 const worker=path.join(target,'worker/access-gate.mjs');
 fs.writeFileSync(worker,fs.readFileSync(worker,'utf8').replace('Your next step starts here','Private design preview').replace('No ChatGPT account is needed.','This preview is restricted to its owner’s ChatGPT account.'));
 const manifest=path.join(target,'web/manifest.webmanifest');const pwa=JSON.parse(fs.readFileSync(manifest,'utf8'));pwa.name='NextStep Design Preview';pwa.short_name='NextStep Preview';fs.writeFileSync(manifest,JSON.stringify(pwa,null,2)+'\n');
 const commit=execFileSync('git',['rev-parse','HEAD'],{cwd:source,encoding:'utf8'}).trim();
 fs.writeFileSync(path.join(target,'docs/preview-snapshot.json'),JSON.stringify({sourceBranch:branch,sourceCommit:commit,includesWorkingChanges:!!execFileSync('git',['status','--porcelain'],{cwd:source,encoding:'utf8'}).trim(),previewProject:config.project_id,productionProject:config.production_project_id},null,2)+'\n');
 return {target,files:files.length,project_id:config.project_id};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const target=process.argv[2];assert(target,'Pass the existing registered preview checkout path');
 const config=JSON.parse(fs.readFileSync(path.join(root,'docs/preview-target.json'),'utf8'));
 console.log(JSON.stringify(stagePreview(root,target,config)));
}

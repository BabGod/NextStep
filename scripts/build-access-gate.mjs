import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
export const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.pdf':'application/pdf','.png':'image/png','.ico':'image/x-icon'};
const walk = (root, relative = '') => fs.readdirSync(path.join(root,relative),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(root,path.join(relative,e.name)):[path.join(relative,e.name).replaceAll('\\','/')]);
export function collectAssets() {
  const assets = Object.create(null), binaries = new Map();
  for (const file of walk('web').sort()) {
    const bytes = fs.readFileSync('web/'+file); const ext = path.extname(file);
    const item = {size:bytes.length,sha256:hash(bytes),type:mime[ext]||'application/octet-stream'};
    if (['.js','.html','.css','.json','.webmanifest'].includes(ext)) item.text = bytes.toString('utf8');
    else { item.base64=bytes.toString('base64'); binaries.set(item.sha256,'/'+file); }
    assets['/'+file]=item;
  }
  let deduplicated = 0;
  // Preserve legacy PDF wrapper bytes while storing their identical PDF payload once.
  for (const [file,item] of Object.entries(assets)) {
    if (!file.endsWith('.js') || !item.text) continue;
    for (const match of item.text.matchAll(/[A-Za-z0-9+/]{4000,}={0,2}/g)) {
      const reference = binaries.get(hash(Buffer.from(match[0],'base64')));
      if (!reference || assets[reference].base64 !== match[0]) continue;
      item.ref=reference; item.prefix=item.text.slice(0,match.index); item.suffix=item.text.slice(match.index+match[0].length);
      assert.equal(hash(Buffer.from(item.prefix+assets[reference].base64+item.suffix)),item.sha256);
      delete item.text; deduplicated++; break;
    }
  }
  return {assets,deduplicated};
}
export function build() {
  const manifest=JSON.parse(fs.readFileSync('.openai/hosting.json','utf8'));
  assert(!manifest.static,'Code protection requires a Worker, never a public static bundle');
  const {assets,deduplicated}=collectAssets();
  const source=fs.readFileSync('worker/access-gate.mjs','utf8')+'\nconst bundledAssets = '+JSON.stringify(assets)+';\nexport default createHandler(bundledAssets);\n';
  const gzipBytes=gzipSync(source).length;
  assert(gzipBytes<10_000_000,'Worker exceeds the hosting script limit; do not publish');
  fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true});
  fs.writeFileSync('dist/server/index.js',source);
  fs.writeFileSync('dist/.openai/hosting.json',JSON.stringify(manifest,null,2)+'\n');
  assert.deepEqual(walk('dist').sort(),['.openai/hosting.json','server/index.js'],'No unprotected static assets may appear in the deployment');
  const result={files:Object.keys(assets).length,deduplicated,workerBytes:Buffer.byteLength(source),gzipBytes};
  fs.mkdirSync('work',{recursive:true});fs.writeFileSync('work/access-build-report.json',JSON.stringify(result,null,2)+'\n');
  return result;
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve('scripts/build-access-gate.mjs'))console.log(JSON.stringify(build()));

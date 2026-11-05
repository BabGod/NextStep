import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const REPORT='docs/verification/beta-news.json',NOTE='docs/verification/beta-news.md';
const files=['web/news-data.js','web/news-presentation.js'];
const sha=x=>createHash('sha256').update(x).digest('hex');
const targetedBulletin='https://content.govdelivery.com/accounts/CODCJ/bulletins/42a84fd';
function load(){const ctx={window:{}};for(const p of files)vm.runInNewContext(fs.readFileSync(p,'utf8'),ctx,{filename:p});return{data:JSON.parse(JSON.stringify(ctx.window.DYS_NEWS)),presentation:JSON.parse(JSON.stringify(ctx.window.NEWS_PRESENTATION)),hashes:Object.fromEntries(files.map(p=>[p,sha(fs.readFileSync(p))]))};}
function inventory(state){
 const refs=new Map();const add=(url,where)=>{assert.equal(new URL(url).protocol,'https:',where);if(!refs.has(url))refs.set(url,[]);refs.get(url).push(where)};
 const {data,presentation}=state;
 data.items.forEach((x,i)=>add(x.url,`items[${i}]:${x.id}`));data.reviewPolicy.articles.forEach((x,i)=>add(x.url,`reviewPolicy.articles[${i}]`));data.sources.forEach((x,i)=>add(x.url,`sources[${i}]:${x.id}`));Object.entries(presentation).forEach(([id,x])=>add(x.url,`presentation:${id}`));
 return [...refs].map(([url,locations])=>({url,locations})).sort((a,b)=>a.url.localeCompare(b.url));
}
function structures({data,presentation}){
 assert.equal(data.items.length,new Set(data.items.map(x=>x.id)).size);assert.equal(data.items.length,new Set(data.items.map(x=>x.url)).size);
 assert.deepEqual(data.items.map(x=>x.url).sort(),data.reviewPolicy.articles.map(x=>x.url).sort(),'Every bundled item exactly matches one approval record');
 assert.deepEqual(data.items.map(x=>x.id).sort(),Object.keys(presentation).sort(),'Every card has exactly one presentation record');
 const excluded=/\b(?:shooting|gun violence|sexually aggravated|sex.offen[cd]|sexual assault|registration requirement)\b/i;
 assert(excluded.test('sexually aggravated'),'Exclusion detector positive control');
 for(const source of data.sources){assert(source.id!=='dcj-bulletins'&&source.url!==targetedBulletin,'Targeted SOMB bulletin must remain excluded');assert(!excluded.test(source.name),'Excluded targeted source title');}
 let last=Infinity;
 for(const item of data.items){
  const approval=data.reviewPolicy.articles.find(x=>x.url===item.url);assert(approval);
  for(const key of ['title','publishedAt','sourceId','category','summary','reviewedAt'])assert.equal(item[key],approval[key],item.id+' '+key);
  assert.equal(item.reviewedHash,approval.bodyHash);assert(/^[a-f0-9]{64}$/.test(item.reviewedHash));
  assert(data.sources.some(x=>x.id===item.sourceId));assert.equal(presentation[item.id].url,item.url);
  const when=Date.parse(item.publishedAt);assert(Number.isFinite(when)&&when<=Date.now());assert(when<=last,'Newest first');last=when;
  assert(Date.parse(item.reviewedAt)>=when);assert(Date.parse(data.reviewedThrough)>=Date.parse(item.reviewedAt));
  for(const text of [item.title,item.summary,presentation[item.id].title,presentation[item.id].preview])assert(!excluded.test(text),'Excluded targeted content: '+item.id);
 }
}
async function probe(entry){
 const start=Date.now(),checkedAt=new Date().toISOString();
 try{
  const res=await fetch(entry.url,{headers:{'User-Agent':'NextStep link audit (read-only)','Accept':'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'},redirect:'follow',signal:AbortSignal.timeout(20000)});
  const type=res.headers.get('content-type')||'';const body=await res.text();const title=(body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim().slice(0,250);
  let classification=res.status===404||res.status===410?'missing':res.status===401?'sign-in-required':res.status===403||res.status===429?'automated-access-denied':res.ok?'reachable':'http-error';
  if(res.ok&&/just a moment|access denied|captcha|verify you are human/i.test(title))classification='challenge';
  if(res.ok&&/^log ?in|^sign ?in/i.test(title))classification='sign-in-required';
  return{...entry,checkedAt,status:res.status,finalUrl:res.url,contentType:type,classification,title,responseBytes:Buffer.byteLength(body),elapsedMs:Date.now()-start,evidence:res.ok?'HTTP response received; classification also checks page title for access challenges.':'HTTP response status; a denied request does not establish a dead link.'};
 }catch(e){return{...entry,checkedAt,status:null,finalUrl:null,classification:e.name==='TimeoutError'?'timeout':'network-error',error:e.cause?.code||e.name,elapsedMs:Date.now()-start,evidence:'No successful HTTP response; no claim that the URL works or is missing.'};}
}
const reviewNotes={
 'aecb17d78eb10dc1ca1f':{scope:'Organizational advocacy award; no individual youth case.',evidence:'Official NCYL Medium article read using web research on November 5; title, award, organization and Colorado advocacy scope match.',supportingSources:['https://medium.com/ncyl-news/ncyls-dana-flores-honored-with-game-changer-award-8277ff164f0e']},
 'aa638c0190cd04b0bddf':{scope:'Agency leadership and systemic oversight.',evidence:'Publisher article read November 5. October 7 publication, Barnes resignation and planned interim leadership match. Frame as dated reporting rather than a guarantee of the current officeholder.',supportingSources:['https://www.denvergazette.com/2026/10/07/michelle-barnes-resigns-from-the-state-dept-of-human-services/']},
 'f237114e83c132070c7e':{scope:'Agency leadership and systemic oversight.',evidence:'Publisher article retrieved directly November 5 (HTTP 200) after the web reader could not open it. It names the planned October 23 departure and Natalie Chrastil interim appointment. Use dated historical framing; the stored fingerprint remains the original approval hash.',supportingSources:['https://www.denverpost.com/2026/10/02/colorado-division-youth-services-director-resigns/']},
 '79443994329f654ed82d':{scope:'Institutional disability-rights settlement in California; Colorado distinction retained.',evidence:'Publisher release read November 5. Reform settlement, pending education-office claims and organizational focus match.',supportingSources:['https://dralegal.org/press/kings-county-juvenile-center-settlement/']},
 '580c162e4b366bd914f3':{scope:'Dated national reentry award, not guaranteed Colorado eligibility.',evidence:'Publisher article retrieved directly November 5 (HTTP 200) confirms October 1–31, 2026. The linked official application was read and confirms a participating PbS site, staff recommendation and expected November–December release. The deadline has passed; retain as a past opportunity, not an open application round.',supportingSources:['https://users.pbstandards.org/news/article/840','https://improvingyouthjustice.org/reentry-award-upload/','https://improvingyouthjustice.org/wp-content/uploads/2026/10/2026ReentryAwardApplication.pdf']},
 '0471b83290efca08e4b4':{scope:'Past community event in Grand Junction.',evidence:'Publisher event page read November 5 explicitly marks the October 15, 2026 meeting as past. Retain as past-event information, not an invitation to attend.',supportingSources:['https://coloradocpo.org/event/cpo-annual-out-of-town-community-meeting/']},
 '9c368053debe4100b3a2':{scope:'Funding for organizations; no direct family payment.',evidence:'Current OJJDP page read November 5 explicitly says the November 2 first-stage deadline passed. Only applicants who submitted at Grants.gov may continue to November 9 JustGrants stage. Do not invite fresh applications after the first deadline.',supportingSources:['https://ojjdp.ojp.gov/funding/opportunities/o-ojjdp-2026-172751']},
 'c458f1347b9647c866e3':{scope:'Structural policy commentary; not a new law or individual youth case.',evidence:'Publisher commentary read November 5. Ten-state comparison including Colorado and recommendations for clear decision rules match.',supportingSources:['https://www.jurist.org/commentary/2026/09/us-juvenile-justice-reform-should-start-with-who-decides-a-childs-future/']},
 '1f3bbf6e132bf7ac8215':{scope:'National health-policy bulletin with careful Colorado implementation distinction.',evidence:'CMS bulletin read November 5 confirms September 23 release and FAQs. CMS approved-states page separately lists Colorado, corroborating that part of the summary.',supportingSources:['https://content.govdelivery.com/accounts/USCMSMEDICAID/bulletins/42c2db8','https://www.medicaid.gov/medicaid/section-1115-demonstrations/reentry-section-1115-demonstrations']}
};
function findings(state){const {data,presentation}=state;const get=id=>{const item=data.items.find(x=>x.id===id);return[item,presentation[id]]};const list=[];
 const add=(id,summary,condition)=>list.push({id,summary,status:condition?'needs-fix':'resolved-in-source'});
 let [x,p]=get('580c162e4b366bd914f3');add('ciyj-deadline','October 31 application deadline passed; show closed/past framing on card and summary.',/accepting applications|applications open/i.test(p.title+' '+p.preview)||!/(?:passed|closed|ended|was|had)/i.test(x.summary));
 [x,p]=get('0471b83290efca08e4b4');add('cpo-past-event','October 15 event is past; card and summary must not invite attendance.',!/past|passed|held|was|took place/i.test(p.title+' '+p.preview+' '+p.format)||!/past|passed|held|was|took place/i.test(x.summary));
 [x,p]=get('9c368053debe4100b3a2');add('ojjdp-first-stage','November 2 first-stage deadline passed; November 9 continuation requires a timely first-stage submission.',!/(?:passed|closed)/i.test(x.summary)||!/first|Grants.gov/i.test(x.summary)||!/November 9|Nov(?:ember)?\.? 9/.test(x.summary));
 [x,p]=get('f237114e83c132070c7e');add('dys-departure-tense','Do not frame the reported October 23 departure as a future current event.',/plans to leave|will leave|will depart/i.test(p.preview));
 add('targeted-source','Removed the targeted SOMB bulletin from the news source list; broad third-party guides are outside this news audit.',data.sources.some(s=>s.id==='dcj-bulletins'||s.url===targetedBulletin));
 return list;
}
function makeReport(state,links){structures(state);return{checkedAt:new Date().toISOString(),clientDate:'2026-11-05',sourceHashes:state.hashes,counts:{posts:state.data.items.length,approvals:state.data.reviewPolicy.articles.length,sourceEntries:state.data.sources.length,presentationCards:Object.keys(state.presentation).length,uniqueUrls:links.length},links,articles:state.data.items.map(x=>({id:x.id,url:x.url,title:x.title,publishedAt:x.publishedAt,reviewedAt:x.reviewedAt,approvalHash:x.reviewedHash,presentationTitle:state.presentation[x.id].title,review:reviewNotes[x.id]})),findings:findings(state),limitations:['HTTP reachability is not a mobile rendering or subscription-access certificate.','Publisher pages can change; no authenticated paywall or sign-in flow was exercised.','Historical article approval hashes were checked for internal consistency, not recomputed from unavailable publisher bodies.','No new articles or live collector edition was introduced.'],reviewedSources:state.data.sources.map(x=>({id:x.id,url:x.url,status:x.status,lastSuccessAt:x.lastSuccessAt}))};}
function write(report){fs.writeFileSync(REPORT,JSON.stringify(report,null,2)+'\n');let text='# First beta news audit — November 5, 2026\n\n'+`${report.counts.posts} posts, ${report.counts.approvals} approval records, ${report.counts.sourceEntries} source entries, ${report.counts.presentationCards} cards and ${report.counts.uniqueUrls} unique URLs are accounted for.\n\n`;
 text+='## Editorial findings\n\n'+report.findings.map(x=>'- '+x.status+': '+x.summary).join('\n')+'\n\n## URL outcomes\n\n'+report.links.map(x=>'- ['+(x.title||new URL(x.url).hostname).replace(/[\[\]]/g,'')+']('+x.url+'): '+x.classification+(x.status?' (HTTP '+x.status+')':'')+'.').join('\n')+'\n\n## Limits\n\n'+report.limitations.map(x=>'- '+x).join('\n')+'\n';fs.writeFileSync(NOTE,text);}
const state=load(),mode=process.argv[2]||'verify',urls=inventory(state);
if(mode==='scan'){
 const links=[];for(let i=0;i<urls.length;i+=3){const group=await Promise.all(urls.slice(i,i+3).map(probe));links.push(...group);console.log(JSON.stringify(group.map(x=>({url:x.url,status:x.status,classification:x.classification}))));}write(makeReport(state,links));
}else if(mode==='refresh'){
 const previous=JSON.parse(fs.readFileSync(REPORT,'utf8'));assert.deepEqual(previous.links.map(x=>x.url).sort(),urls.map(x=>x.url).sort(),'URL changes require a fresh scan');write(makeReport(state,previous.links.map(x=>({...x,locations:urls.find(y=>y.url===x.url).locations}))));
}else if(mode==='verify'){
 const r=JSON.parse(fs.readFileSync(REPORT,'utf8'));structures(state);const bad=structuredClone(state);bad.data.items[0].summary='Unreviewed replacement';assert.throws(()=>structures(bad),'Changed unapproved summary must fail');const badSource=structuredClone(state);badSource.data.sources.push({id:'dcj-bulletins',name:'DCJ public board updates',url:targetedBulletin});assert.throws(()=>structures(badSource),'Targeted bulletin restoration must fail');assert.deepEqual(r.sourceHashes,state.hashes,'Source changed; rereview and run refresh or scan');assert.deepEqual(r.links.map(x=>({url:x.url,locations:x.locations})),urls);
 assert.equal(r.articles.length,state.data.items.length);for(const a of r.articles)assert(a.review?.evidence&&a.review?.scope&&a.review.supportingSources.length);
 for(const link of r.links){assert(link.classification&&link.evidence);assert(Date.parse(link.checkedAt)<=Date.now()+5000&&Date.now()-Date.parse(link.checkedAt)<86400000,'Link evidence must be fresh, not future dated');assert(!['missing','http-error'].includes(link.classification),'Resolve confirmed failing news URLs: '+link.url);}
 assert.deepEqual(r.findings,findings(state));assert(r.findings.every(x=>x.status==='resolved-in-source'),'Resolve editorial findings before publication');assert(r.limitations.length);assert(fs.existsSync(NOTE));console.log(JSON.stringify({...r.counts,outcomes:Object.fromEntries([...new Set(r.links.map(x=>x.classification))].map(k=>[k,r.links.filter(x=>x.classification===k).length])),editorialFindings:r.findings}));console.log('NEXTSTEP_BETA_NEWS_AUDITED');
}else throw Error('Use scan, refresh or verify');

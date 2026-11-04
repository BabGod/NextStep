'use strict';
// Public announcements only. No user profile, case, calendar or contact data is read or sent.
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const POLICY_VERSION = 3;
const MAX_AGE_DAYS = 90;
const DEFAULT_CACHE = 'G:\\AI\\AppData\\NextStep-DYS-Demo\\news';
const PORT = 18767;
const MAX_BYTES = 2 * 1024 * 1024;
const REFRESH_MS = 30 * 60 * 1000;
const COOLDOWN_MS = 30 * 1000;
const IDLE_MS = 15 * 60 * 1000;
const SOURCE_TIMEOUT_MS = 40 * 1000;
const SOURCES = Object.freeze([
  { id: 'cdhs', name: 'CDHS · Division of Youth Services', url: 'https://cdhs.colorado.gov/about-cdhs/news/cdhs-press-releases', category: 'DYS', kind: 'cdhs', host: 'cdhs.colorado.gov' },
  { id: 'ocr', name: "Office of the Child’s Representative", url: 'https://coloradochildrep.org/feed/', category: 'OCR', kind: 'rss', host: 'coloradochildrep.org' },
  { id: 'dcj', name: 'Colorado Division of Criminal Justice', url: 'https://dcj.colorado.gov/taxonomy/term/100014', category: 'Juvenile justice', kind: 'dcj', host: 'dcj.colorado.gov' },
  { id:'denverpost', name:'The Denver Post', url:'https://www.denverpost.com/?s=youth+services', category:'Oversight', kind:'listing', host:'www.denverpost.com' },
  { id:'denvergazette', name:'The Denver Gazette', url:'https://www.denvergazette.com/tag/colorado-dept-of-human-services/', category:'Oversight', kind:'listing', host:'www.denvergazette.com' },
  { id:'dcj-bulletins', name:'DCJ · Public board updates', url:'https://content.govdelivery.com/accounts/CODCJ/bulletins/42a84fd', category:'Policy & participation', kind:'bulletin', host:'content.govdelivery.com' },
  {"id":"cpo","name":"Colorado Child Protection Ombudsman","url":"https://coloradocpo.org/event/cpo-annual-out-of-town-community-meeting/","category":"Policy & participation","kind":"reviewed","host":"coloradocpo.org","bodyClass":"elementor-location-single","structuredDate":true},
  {"id":"cms-reentry","name":"CMS · Reentry policy","url":"https://content.govdelivery.com/accounts/USCMSMEDICAID/bulletins/42c2db8","category":"Juvenile justice","kind":"reviewed","host":"content.govdelivery.com"},
  {"id":"ojjdp-reentry","name":"OJJDP · Youth reentry funding","url":"https://ojjdp.ojp.gov/funding/opportunities/o-ojjdp-2026-172751","category":"Policy & participation","kind":"reviewed","host":"ojjdp.ojp.gov","bodyClass":"layout__region--first","dateClass":"field--name-field-posting-date"},
  {"id":"dra","name":"Disability Rights Advocates","url":"https://dralegal.org/press/kings-county-juvenile-center-settlement/","category":"Oversight","kind":"reviewed","host":"dralegal.org","bodyTag":"article"},
  {"id":"ciyj","name":"Center for Improving Youth Justice","url":"https://users.pbstandards.org/news/article/840","category":"Policy & participation","kind":"reviewed","host":"users.pbstandards.org","bodyClass":"newsarticle","titleTag":"h2","bodyDate":true},
  {"id":"jurist","name":"JURIST · Commentary","url":"https://www.jurist.org/commentary/2026/09/us-juvenile-justice-reform-should-start-with-who-decides-a-childs-future/","category":"Juvenile justice","kind":"reviewed","host":"www.jurist.org","bodyTag":"article","titleTag":"strong","structuredDate":true},
  {"id":"ncyl-colorado","name":"National Center for Youth Law · Colorado advocacy","url":"https://medium.com/ncyl-news/ncyls-dana-flores-honored-with-game-changer-award-8277ff164f0e","category":"Policy & participation","kind":"reviewed","host":"medium.com","bodyTag":"article","omitReadingMetadata":true}
]);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…' };

function decode(value = '') {
  return String(value).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, name) => {
    if (name[0] === '#') {
      const n = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
      return Number.isInteger(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
    }
    return ENTITIES[name.toLowerCase()] ?? entity;
  });
}
function text(value = '') {
  return decode(String(value)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<(script|style|iframe|nav)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]*>/g, ' '))
    .replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
}
function attr(tag, name) {
  const m = String(tag).match(new RegExp('\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27)', 'i'));
  if(m)return decode(m[1] ?? m[2]);
  const bare=String(tag).match(new RegExp('\\b'+name+'\\s*=\\s*([^\\s"\\x27=<>`]+)','i'));
  return bare?decode(bare[1]):'';
}
function tagValue(xml, tag) {
  const m = xml.match(new RegExp('<' + tag + '(?:\\s[^>]*)?>([\\s\\S]*?)<\\/' + tag + '\\s*>', 'i'));
  return m ? text(m[1]) : '';
}
function published(value) {
  // Date must actually be in the source. Never replace an absent date with "today".
  if (!value) return null;
  const raw = String(value).trim();
  if (!/\b(?:19|20)\d{2}\b/.test(raw)) return null;
  const d = new Date(raw);
  return Number.isFinite(d.getTime()) ? d.toISOString() : null;
}
function sourceById(id) { return SOURCES.find(s => s.id === id); }
function allowedUrl(input, source, base = source.url) {
  try {
    const u = new URL(decode(input), base);
    if (u.protocol !== 'https:' || u.hostname !== source.host || u.username || u.password || (u.port && u.port !== '443')) return null;
    const p = u.pathname;
    // Curated sources permit only their exact reviewed public article destination.
    if(source.kind==='reviewed')return u.href===source.url?u.href:null;
    const allowedPath = ['listing','bulletin'].includes(source.kind) ? (u.href===source.url || (source.kind==='listing' ? /^\/20\d{2}\/\d{2}\/\d{2}\/[^/]+\/?$/.test(p) : /^\/accounts\/CODCJ\/bulletins\/[a-f0-9]+$/.test(p))) : source.kind === 'rss' ? (p === '/feed/' || /^\/news-archives\/[^/]+\/?$/.test(p))
      : source.kind === 'cdhs' ? (p === '/about-cdhs/news/cdhs-press-releases' || /^\/press-release\/[^/]+\/?$/.test(p))
        : (p === '/taxonomy/term/100014' || /^\/news-article\/[^/]+\/?$/.test(p));
    if (!allowedPath) return null;
    if (u.search) {
      if(source.kind==='listing' && u.href===source.url) { /* fixed public discovery page only */ }
      else if (source.kind === 'dcj' && p === '/taxonomy/term/100014' && /^\?page=[0-3]$/.test(u.search)) { /* bounded archive pages */ }
      else return null;
    }
    u.hash = '';
    return u.href;
  } catch { return null; }
}
function articleUrl(input, source) {
  const url = allowedUrl(input, source);
  if (!url) return null;
  const p = new URL(url).pathname;
  if(source.kind==='reviewed')return url;
  if(['listing','bulletin'].includes(source.kind))return (source.kind==='bulletin' || /^\/20\d{2}\//.test(p))?url:null;
  return p.startsWith(source.kind === 'rss' ? '/news-archives/' : source.kind === 'cdhs' ? '/press-release/' : '/news-article/') ? url : null;
}
function relevant(value, source) {
  if (source.id === 'ocr') return true; // OCR title filtering is applied before article retrieval.
  const cleaned = text(value).replace(/Office of Adult and Juvenile Justice Assistance(?:\s*\(OAJJA\))?/gi, '');
  return /\bDYS\b|division of youth services|youth (?:crime|justice|detention|center|centre|services|offender|violence)|juvenile|delinquen|justice[- ](?:involved|engaged) youth|detained youth|incarcerated youth|youth.*(?:justice system|diversion|reentry|re-entry)/i.test(cleaned);
}
function excerpt(value, title) {
  // A short source excerpt, without carrying full articles into the app.
  const max = Math.max(0, Math.min(18, 25 - title.split(/\s+/).length));
  const words = text(value).replace(/\s*\[.*?Read more.*?\][\s\S]*$/i, '').split(/\s+/).filter(Boolean);
  return max >= 5 ? words.slice(0, max).join(' ') + (words.length > max ? '…' : '') : '';
}
function itemFrom(raw, source, checkRelevance = true) {
  const title = text(raw.title).slice(0, 400);
  const url = articleUrl(raw.url, source);
  if (!url || title.length < 5 || (checkRelevance && (source.id === 'ocr' ? !institutionalTitle(title) : !relevant(title + ' ' + (raw.relevanceText || raw.summary || ''), source)))) return null;
  const date = published(raw.publishedAt);
  return { id: crypto.createHash('sha256').update(url.replace(/\/$/, '')).digest('hex').slice(0, 20),
    title, url, publishedAt: date, sourceId: source.id, sourceName: source.name,
    summary: excerpt(raw.summary || '', title), category: source.category };
}
function isRecent(value,now=Date.now()) { const d=Date.parse(value);return Number.isFinite(d)&&d<=now+86400000&&d>=now-MAX_AGE_DAYS*86400000; }
function dedupeSort(items) {
  const unique = new Map();
  for (const item of items) {
    const key = item.url.replace(/\/$/, '');
    const prev = unique.get(key);
    if (!prev || (!prev.publishedAt && item.publishedAt)) unique.set(key, item);
  }
  return [...unique.values()].sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || '') || a.title.localeCompare(b.title)).slice(0, 160);
}
function parseRSS(xml, source = SOURCES[1]) {
  if (!/<rss\b/i.test(xml) || !/<channel\b/i.test(xml)) throw new Error('Source no longer has the expected RSS format.');
  const blocks = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item\s*>/gi)];
  if (!blocks.length) throw new Error('The RSS feed contains no readable articles.');
  return dedupeSort(blocks.map(m => itemFrom({title: tagValue(m[1], 'title'), url: tagValue(m[1], 'link'),
    publishedAt: tagValue(m[1], 'pubDate'), summary: tagValue(m[1], 'description')}, source)).filter(Boolean));
}
function parseCDHS(html, source = SOURCES[0]) {
  if (!/<h[23][^>]*>[\s\S]{0,160}?20\d\d press releases/i.test(html)) throw new Error('CDHS release listing format changed.');
  let year = null; const items = [];
  for (const m of html.matchAll(/<(h[23]|p)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi)) {
    const raw = m[2], clean = text(raw);
    if (m[1][0] === 'h') { const y = clean.match(/\b(20\d\d) press releases/i); if (y) year = y[1]; continue; }
    if (!year) continue;
    const a = raw.match(/<a\b([^>]*)>([\s\S]*?)<\/a>/i);
    if (!a) continue;
    const date = clean.match(/\(([A-Za-z]+\.?\s+\d{1,2})\)/);
    const item = itemFrom({title:text(a[2]),url:attr(a[1],'href'),publishedAt:date ? date[1] + ', ' + year : null,summary:''},source);
    if (item) items.push(item);
  }
  return dedupeSort(items);
}
function parseDCJ(html, source = SOURCES[2]) {
  const blocks = [...html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/gi)];
  if (!blocks.length) throw new Error('DCJ news archive format changed.');
  return dedupeSort(blocks.map(m => {
    const a=m[1].match(/<h2\b[^>]*>[\s\S]*?<a\b([^>]*)>([\s\S]*?)<\/a>[\s\S]*?<\/h2>/i);
    if (!a) return null;
    const body=m[1].match(/class="[^"]*field--name-body[^"]*"[^>]*>([\s\S]*?)<\/div>/i)?.[1] || '';
    return itemFrom({title:text(a[2]),url:attr(a[1],'href'),summary:body,relevanceText:body}, source);
  }).filter(Boolean));
}
function institutionalTitle(value) {
  const title=text(value);
  if (/\b(?:people (?:v\.?|in (?:the )?interest)|case law|v\.\s|youth voice|LEAP member|award|podcast|success stor|personal stor)/i.test(title)) return false;
  return /\b(?:CDHS|DYS|OCR|CARES|Colorado|division|department|agency|office|SOMB|Lookout Mountain)\b/i.test(title) &&
    /\b(?:resigns?|resignation|investigations?|oversight|accountability|conditions|reform|safety|rights|standards|BUZZ|director|leadership|retires?|retirement|retire|CARES|system|funding|grants?|program|polic(?:y|ies)|operations|workforce|budget|standards|report|years of advocacy|anniversary|training|webinar|crime prevention)\b/i.test(title);
}
function privacyDecision(title,body,{reviewedSystemSource=false}={}) {
  // Exact curated source URLs still require a complete body and unchanged editorial hash.
  if(!reviewedSystemSource && !institutionalTitle(title))return {allowed:false,reason:'Outside system-level reporting.'};
  if(!body || body.length<100)return {allowed:false,reason:'The full article body was unavailable.'};
  const checks=[
    /\bpeople\s+(?:v\.?|in\s+(?:the\s+)?interest\s+of)\b/i,
    /\b(?:19|20)\d{2}\s*(?:COA?\s*\d+|(?:JV|JD|CR|CV|SC)\s*\d+)/i,
    /\bcase\s*(?:no\.?|number|#)\s*[:#]?\s*[A-Z0-9-]{4,}/i,
    /\b(?:charged with|arrested for|convicted of|sentenced to|pleaded guilty|pled guilty|found guilty)\b/i,
    /\b(?:his|her|their|the youth['’]s|the child['’]s)\s+(?:case|conviction|sentence|arrest|detention|custody)\b/i,
    /\b(?:\d{1,2}|thirteen|fourteen|fifteen|sixteen|seventeen)[ -]year[ -]old\b/i,
    /\b(?:boy|girl|teen(?:ager)?|youth|child|young person)\s+(?:named|identified as|known as)\b/i,
    /\b(?:case study|case studies|success story|personal story|individual case|specific case|individual youth|case narrative)\b/i,
    /\b(?:he|she|they)\s+(?:was|were|had been)\s+(?:detained|incarcerated|abused|assaulted|arrested|placed in|taken into|sentenced)\b/i,
    /\b(?:one youth|one child|one teenager|a young man|a young woman)\b/i
  ];
  if(checks.some(re=>re.test(title+' '+body)))return {allowed:false,reason:'Possible individual youth or case information; excluded.'};
  return {allowed:true,reason:'System-level subject; still requires a reviewed full-body hash.'};
}
function elementBody(html,className) {
  const tags=/<([a-z][a-z0-9:-]*)\b[^>]*>/gi;
  let start;
  while((start=tags.exec(html))){
    if(!attr(start[0],'class').split(/\s+/).includes(className))continue;
    const name=start[1],begin=tags.lastIndex,parts=new RegExp('<\\/?'+name+'\\b[^>]*>','gi');
    parts.lastIndex=begin;let depth=1,m;
    while((m=parts.exec(html))){
      if(m[0].startsWith('</'))depth--;else if(!/\/>$/.test(m[0]))depth++;
      if(depth===0)return html.slice(begin,m.index);
    }
    return '';
  }
  return '';
}
function articleData(html,source={}) {
  const articleHTML=html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1]||'';
  const title=tagValue(source.bodyTag==='article'?articleHTML:html,source.titleTag||'h1');
  let bodyHTML=(source.bodyTag==='article'?articleHTML:'') || (source.bodyClass?elementBody(html,source.bodyClass):'') || elementBody(elementBody(html,'full'),'field--name-body') || elementBody(html,'elementor-widget-theme-post-content') || elementBody(html,'body-copy') || elementBody(html,'fn-body') || elementBody(html,'bulletin_body');
  // Medium's reading-time header has a relative date; exclude only that metadata text.
  if(source.omitReadingMetadata)bodyHTML=bodyHTML.replace(/(<span\b[^>]*data-testid=["']storyReadTime["'][^>]*>[^<]*<\/span><div\b[^>]*aria-hidden=["']true["'][^>]*>[\s\S]*?<\/div>)[^<]*(?=<\/div>)/i,'$1');
  // Remove publisher recommendations/ads, never paragraphs from the actual reporting.
  bodyHTML=bodyHTML.replace(/<aside\b[^>]*>[\s\S]*?<\/aside>/gi,'').replace(/<section\b[^>]*class=["'][^"']*explore-more-section[^"']*["'][^>]*>[\s\S]*?<\/section>/gi,'');
  const imageText=[...bodyHTML.matchAll(/<img\b[^>]*>/gi)].map(m=>attr(m[0],'alt')).filter(Boolean).join(' ');
  const body=text(bodyHTML)+(imageText?' '+text(imageText):'');
  const meta=[...html.matchAll(/<meta\b[^>]*>/gi)].find(m=>attr(m[0],'property')==='article:published_time');
  let date=meta?attr(meta[0],'content'):attr(html.match(/<time\b[^>]*>/i)?.[0]||'','datetime');
  if(source.dateClass)date=attr(elementBody(html,source.dateClass).match(/<time\b[^>]*>/i)?.[0]||'','datetime');
  if(!date && source.bodyDate){const d=text(bodyHTML).match(/\b(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, 20\d{2}(?= at)/);if(d)date=d[0]+' UTC';}
  if(!date){for(const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){try{const j=JSON.parse(m[1]);const a=(j['@graph']||[j]).find(x=>/Article|BlogPosting/.test(x['@type']) || (source.structuredDate && /WebPage/.test(x['@type'])));if(a?.datePublished){date=a.datePublished;break;}}catch{}}}
  if(!date){const d=text(elementBody(html,'dateline')).match(/(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2}) (AM|PM) (MDT|MST|EDT|EST)/);if(d)date=d[3]+'-'+d[1]+'-'+d[2]+'T'+String(Number(d[4])%12+(d[6]==='PM'?12:0)).padStart(2,'0')+':'+d[5]+':00'+({MDT:'-06:00',MST:'-07:00',EDT:'-04:00',EST:'-05:00'}[d[7]]);}
  return {title,publishedAt:published(date),summary:body,body,bodyHash:crypto.createHash('sha256').update(body.normalize('NFC')).digest('hex')};
}
function parseListing(html,source){
  return dedupeSort([...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map(m=>itemFrom({url:attr(m[1],'href'),title:text(m[2]),summary:''},source)).filter(Boolean));
}
function approvalFor(item,policy){
  const entry=policy?.version===POLICY_VERSION && policy.articles?.find(a=>a.url===item.url);
  return entry && /^[a-f0-9]{64}$/.test(entry.bodyHash) && item.reviewedHash===entry.bodyHash &&
    item.title===entry.title && item.publishedAt===entry.publishedAt && item.summary===entry.summary && item.sourceId===entry.sourceId && item.category===entry.category && item.reviewedAt===entry.reviewedAt && published(entry.reviewedAt) ? entry:null;
}
async function fetchText(input, source, {signal, fetchImpl=fetch, maxBytes=MAX_BYTES, timeoutMs=12000} = {}) {
  let url = allowedUrl(input, source);
  if (!url) throw new Error('Source URL is outside the news allowlist.');
  const controller = new AbortController();
  const abort=()=>controller.abort();
  if (signal?.aborted) controller.abort(); else signal?.addEventListener('abort', abort, {once:true});
  const timeout=setTimeout(abort,timeoutMs);
  try {
    for (let i=0;i<4;i++) {
      const res=await fetchImpl(url,{redirect:'manual',signal:controller.signal,headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) NextStepPublicNews/1.0','Accept':'application/rss+xml, application/xml, text/html;q=0.9'}});
      if ([301,302,303,307,308].includes(res.status)) {
        const next=allowedUrl(res.headers.get('location')||'',source,url);
        await res.body?.cancel();
        if (!next) throw new Error('Source redirected outside its allowed news pages.');
        url=next; continue;
      }
      if (!res.ok) { await res.body?.cancel(); throw new Error('Source returned HTTP '+res.status+'.'); }
      const contentType=res.headers.get('content-type')||'';
      if (!/text\/html|(?:application|text)\/(?:rss\+xml|atom\+xml|xml)/i.test(contentType)) { await res.body?.cancel(); throw new Error('Source returned an unexpected file type.'); }
      if (Number(res.headers.get('content-length'))>maxBytes) { await res.body?.cancel(); throw new Error('Source response exceeded the size limit.'); }
      const reader=res.body.getReader(); const chunks=[]; let length=0;
      for (;;) {
        const {done,value}=await reader.read();
        if (done) break;
        length+=value.length;
        if (length>maxBytes) { await reader.cancel(); throw new Error('Source response exceeded the size limit.'); }
        chunks.push(Buffer.from(value));
      }
      return {text:Buffer.concat(chunks).toString('utf8'),url};
    }
    throw new Error('Source redirected too many times.');
  } catch(e) {
    if (e.name === 'AbortError' || controller.signal.aborted) throw new Error('Source request timed out.');
    throw e;
  } finally {clearTimeout(timeout);signal?.removeEventListener('abort',abort);}
}
async function mapLimit(values, limit, fn) {
  const out=new Array(values.length); let next=0;
  await Promise.all(Array.from({length:Math.min(limit,values.length)},async()=>{for(;;){const i=next++;if(i>=values.length)return;out[i]=await fn(values[i],i);}}));
  return out;
}
async function collectSource(source, {fetcher=fetchText, signal, approved=[]}={}) {
  let first; const problems=[];
  try{first=await fetcher(source.url,source,{signal});}catch(e){if(!approved.length)throw e;first={text:''};problems.push('Discovery unavailable; reviewed destinations checked directly.');}
  let privacyExcludedCount=0;
  const excludedUrls=[];
  let candidates;
  if(!first.text)candidates=[];
  else if(source.kind==='listing')candidates=parseListing(first.text,source);
  else if(source.kind==='bulletin'||source.kind==='reviewed')candidates=[];
  else if (source.kind==='rss') {
    candidates=parseRSS(first.text,source);
  } else if(source.kind==='cdhs') {
    candidates=parseCDHS(first.text,source);
  } else {
    candidates=parseDCJ(first.text,source);
    const pages=await mapLimit([1,2,3],2,async page=>{
      try{return parseDCJ((await fetcher(source.url+'?page='+page,source,{signal})).text,source);}
      catch(e){problems.push('An older archive page could not be checked.');return [];}
    });
    candidates=dedupeSort(candidates.concat(...pages));
  }
  candidates=dedupeSort(candidates.concat(approved)).filter(i=>!i.publishedAt || isRecent(i.publishedAt));
  // Verify each selected story resolves to an article, and use its own publication date.
  const articles=await mapLimit(candidates.slice(0,24),3,async candidate=>{
    try {
      const response=await fetcher(candidate.url,source,{signal});
      if(response.url!==candidate.url)excludedUrls.push(candidate.url);
      const a=articleData(response.text,source);
      if (!a.title || /^(page not found|access denied|404\b)/i.test(a.title)) throw new Error('No readable article.');
      if(!isRecent(a.publishedAt||candidate.publishedAt)){excludedUrls.push(candidate.url);return null;}
      if(!privacyDecision(a.title,a.body,{reviewedSystemSource:source.kind==='reviewed'}).allowed){privacyExcludedCount++;excludedUrls.push(candidate.url);return null;}
      const candidateWords=candidate.title.toLowerCase().match(/[a-z0-9]{4,}/g)||[];
      const actualWords=new Set(a.title.toLowerCase().match(/[a-z0-9]{4,}/g)||[]);
      if (candidateWords.filter(w=>actualWords.has(w)).length/Math.max(1,candidateWords.length)<0.45) throw new Error('Article title did not match its listing.');
      const updated=itemFrom({...candidate,title:a.title,url:response.url,summary:a.summary||candidate.summary,
        publishedAt:a.publishedAt||candidate.publishedAt,relevanceText:a.body||candidate.title},source,source.kind!=='reviewed');
      if(!updated)throw new Error('Article was outside the relevant news collection.');
      return {...updated,bodyHash:a.bodyHash};
    } catch(e) {
      problems.push('An article destination could not be verified.');
      return null;
    }
  });
  // A valid listing may have no relevant new stories. This is not a network failure.
  if (candidates.length && !articles.some(Boolean) && !privacyExcludedCount && !excludedUrls.length) throw new Error('Article destinations could not be verified; saved news retained.');
  return {items:dedupeSort(articles.filter(Boolean)),privacyExcludedCount,excludedUrls,warning:problems.length ? [...new Set(problems)].join(' ') : null};
}
function cleanSnapshot(input,policy=input?.reviewPolicy) {
  if (!input || input.version!==1 || input.policyVersion!==POLICY_VERSION || !Array.isArray(input.items)) throw new Error('Invalid or obsolete news cache.');
  const items=[];
  for(const row of input.items.slice(0,300)){
    const source=sourceById(row.sourceId);if(!source || !approvalFor(row,policy) || !isRecent(row.publishedAt))continue;
    const item=itemFrom(row,source,false);
    if(item)items.push({...item,summary:row.summary,reviewedHash:row.reviewedHash,reviewedAt:row.reviewedAt});
  }
  return {version:1,policyVersion:POLICY_VERSION,reviewPolicy:policy,reviewedThrough:published(input.reviewedThrough),checkedAt:published(input.checkedAt),items:dedupeSort(items),sources:SOURCES.map(s=>{
    const prior=Array.isArray(input.sources)?input.sources.find(x=>x.id===s.id):null;
    return {id:s.id,name:s.name,url:s.url,status:'cached',lastSuccessAt:published(prior?.lastSuccessAt)};
  })};
}
async function loadSeed() {
  // JSON wrapper read as data, never evaluated or executed.
  const raw=await fs.readFile(path.join(__dirname,'news-data.js'),'utf8');
  const match=raw.match(/window\.DYS_NEWS\s*=\s*(\{[\s\S]*\})\s*;\s*$/);
  return cleanSnapshot(match?JSON.parse(match[1]):null);
}
async function createStore({cacheDir=DEFAULT_CACHE,seed,collector=collectSource,now=()=>Date.now(),cooldownMs=COOLDOWN_MS,sourceTimeoutMs=SOURCE_TIMEOUT_MS}={}) {
  let state;
  const seedData=seed?cleanSnapshot(seed):await loadSeed();
  const policy=seedData.reviewPolicy;
  try{const cached=JSON.parse(await fs.readFile(path.join(cacheDir,'news-cache.json'),'utf8'));if(cached.reviewedThrough!==seedData.reviewedThrough)throw Error('Previous editorial edition');state=cleanSnapshot(cached,policy);}
  catch{state=seedData;}
  let running=null,lastAttempt=0;
  const snapshot=()=>JSON.parse(JSON.stringify({...state,items:state.items.filter(i=>isRecent(i.publishedAt,now()))}));
  async function runRefresh(){
    const time=new Date(now()).toISOString();
    const results=await Promise.all(SOURCES.map(async source=>{
      const controller=new AbortController();let timeout;
      try{
        const result=await Promise.race([
          collector(source,{signal:controller.signal,approved:seedData.items.filter(i=>i.sourceId===source.id)}),
          new Promise((_,reject)=>{timeout=setTimeout(()=>{controller.abort();reject(new Error('Source refresh timed out.'));},sourceTimeoutMs);})
        ]);
        return {source,...result};
      }catch(e){return {source,error:String(e.message||'Source unavailable.').slice(0,180)};}
      finally{clearTimeout(timeout);}
    }));
    let nextItems=[...state.items];
    const pendingReview=[];
    const sourceStates=[];
    for(const result of results){
      const s=result.source,prior=state.sources.find(x=>x.id===s.id);
      if(!result.error){
        const additions=[];
        nextItems=nextItems.filter(i=>!result.excludedUrls?.includes(i.url));
        for(const row of result.items){
          const approval=policy.articles.find(a=>a.url===row.url);
          // A changed article is removed, even when a prior copy was once approved.
          nextItems=nextItems.filter(i=>i.url!==row.url);
          const proposed={...row,summary:approval?.summary||'',reviewedHash:row.bodyHash,reviewedAt:approval?.reviewedAt};
          if(approvalFor(proposed,policy)){
            const item=itemFrom({...row,summary:approval.summary},s,false);
            if(item)item.summary=approval.summary;
            if(item)additions.push({...item,reviewedHash:approval.bodyHash,reviewedAt:approval.reviewedAt});
          }else pendingReview.push({sourceId:s.id,url:row.url,bodyHash:row.bodyHash,checkedAt:time});
        }
        nextItems=dedupeSort(nextItems.concat(additions));
        sourceStates.push({id:s.id,name:s.name,url:s.url,status:result.warning?'partial':'ok',lastSuccessAt:time,
          pendingReviewCount:pendingReview.filter(i=>i.sourceId===s.id).length,privacyExcludedCount:result.privacyExcludedCount||0,
          ...(result.warning?{error:result.warning}:{})});
      }else sourceStates.push({id:s.id,name:s.name,url:s.url,status:'unavailable',lastSuccessAt:prior?.lastSuccessAt||null,error:result.error});
    }
    state={version:1,policyVersion:POLICY_VERSION,reviewPolicy:policy,reviewedThrough:seedData.reviewedThrough,checkedAt:time,items:dedupeSort(nextItems.filter(i=>isRecent(i.publishedAt,now()))),sources:sourceStates};
    try{
      await fs.mkdir(cacheDir,{recursive:true});
      const file=path.join(cacheDir,'news-cache.json'),temp=path.join(cacheDir,'news-cache.'+process.pid+'.tmp');
      await fs.writeFile(temp,JSON.stringify(state,null,2)+'\n','utf8');
      await fs.rename(temp,file);
      await fs.writeFile(path.join(cacheDir,'pending-review.json'),JSON.stringify({checkedAt:time,items:pendingReview},null,2)+'\n','utf8');
    }catch{state.cacheWarning='News is available for this session, but the local news cache could not be saved.';}
    return snapshot();
  }
  function refresh(){
    if(running)return running;
    if(lastAttempt && now()-lastAttempt<cooldownMs)return Promise.resolve(snapshot());
    lastAttempt=now();
    running=runRefresh().finally(()=>{running=null;});
    return running;
  }
  return {snapshot,refresh,isRefreshing:()=>Boolean(running),isStale:()=>!state.checkedAt || now()-Date.parse(state.checkedAt)>REFRESH_MS};
}
function allowedOrigin(origin) {
  if (origin === undefined || origin === 'null') return true;
  try {const u=new URL(origin);return u.origin===origin && ['http:','https:'].includes(u.protocol) && ['localhost','127.0.0.1'].includes(u.hostname) && !u.username && !u.password;}
  catch{return false;}
}
async function startServer({port=PORT,cacheDir=DEFAULT_CACHE,seed,collector,idleMs=IDLE_MS,refreshOnStart=true,sourceTimeoutMs}={}) {
  const store=await createStore({cacheDir,seed,collector,sourceTimeoutMs});
  let lastRequest=Date.now(),actualPort=port;
  const server=http.createServer(async(req,res)=>{
    const send=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));};
    const host=req.headers.host;
    if(![ '127.0.0.1:'+actualPort,'localhost:'+actualPort ].includes(host) || !allowedOrigin(req.headers.origin))return send(403,{error:'This service is available only to the local NextStep demo.'});
    if(req.headers.origin!==undefined){res.setHeader('Access-Control-Allow-Origin',req.headers.origin);res.setHeader('Vary','Origin');}
    if(!['/news','/health','/refresh'].includes(req.url))return send(404,{error:'Unknown news endpoint.'});
    const expected=req.url==='/refresh'?'POST':'GET';
    if(req.method==='OPTIONS'){
      if(req.headers['access-control-request-method']!==expected)return send(405,{error:'Method not allowed.'});
      const headers=(req.headers['access-control-request-headers']||'').toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
      if(headers.some(x=>x!=='content-type'))return send(403,{error:'Headers not allowed.'});
      res.setHeader('Access-Control-Allow-Methods',expected);
      res.setHeader('Access-Control-Allow-Headers','Content-Type');
      if(req.headers['access-control-request-private-network']==='true')res.setHeader('Access-Control-Allow-Private-Network','true');
      res.setHeader('Access-Control-Max-Age','600');return send(204,{});
    }
    if(req.method!==expected)return send(405,{error:'Method not allowed.'});
    if(req.method==='POST' && !/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(415,{error:'Use application/json for refresh.'});
    if(req.headers['transfer-encoding'] || Number(req.headers['content-length']||0)>2)return send(413,{error:'No request data is needed.'});
    lastRequest=Date.now();
    try{
      if(req.url==='/health')return send(200,{service:'nextstep-news',version:1,port:actualPort,checkedAt:store.snapshot().checkedAt,refreshing:store.isRefreshing()});
      if(req.url==='/refresh')return send(200,{...await store.refresh(),refreshing:store.isRefreshing()});
      if(store.isStale())void store.refresh().catch(()=>{});
      return send(200,{...store.snapshot(),refreshing:store.isRefreshing()});
    }catch{return send(503,{error:'News could not refresh. Your saved copy is still available.'});}
  });
  server.headersTimeout=5000;server.requestTimeout=45000;server.keepAliveTimeout=1000;
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',()=>{server.removeListener('error',reject);resolve();});});
  actualPort=server.address().port;
  const timer=setInterval(()=>{if(Date.now()-lastRequest>=idleMs){clearInterval(timer);server.close();server.closeAllConnections();}},Math.min(idleMs,30000));
  timer.unref();server.on('close',()=>clearInterval(timer));
  if(refreshOnStart)void store.refresh().catch(()=>{});
  return {server,store,port:actualPort,close:()=>new Promise(resolve=>{clearInterval(timer);server.close(resolve);server.closeAllConnections();})};
}
if(require.main===module){
  startServer().then(({port})=>console.log('NextStep public news available on 127.0.0.1:'+port))
    .catch(e=>{if(e.code==='EADDRINUSE'){console.error('NextStep news port is already in use.');process.exitCode=2;}else{console.error('Could not start NextStep news: '+e.message);process.exitCode=1;}});
}
module.exports={MAX_AGE_DAYS,isRecent,parseListing,SOURCES,DEFAULT_CACHE,PORT,POLICY_VERSION,institutionalTitle,privacyDecision,elementBody,approvalFor,decode,text,published,allowedUrl,articleUrl,relevant,excerpt,itemFrom,dedupeSort,parseRSS,parseCDHS,parseDCJ,articleData,fetchText,collectSource,cleanSnapshot,loadSeed,createStore,allowedOrigin,startServer};


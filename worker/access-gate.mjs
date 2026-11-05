// Server-only access control. Secrets are supplied by the hosting environment.
const COOKIE = '__Host-nextstep_access';
const SESSION_SECONDS = 7 * 24 * 60 * 60;
const encoder = new TextEncoder();
const hex = bytes => [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
const digest = async value => hex(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
const unhex = value => Uint8Array.from(value.match(/../g) || [], pair => parseInt(pair, 16));
const normalizeCode = value => value.toUpperCase().replace(/[\s-]/g, '');
const commonHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  'Pragma': 'no-cache',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow',
};
function response(body, status = 200, headers = {}) {
  return new Response(body, { status, headers: { ...commonHeaders, ...headers } });
}
function gatePage(message = '', status = 200, unlocked = false, headers = {}) {
  // Only fixed server strings reach this page. No submitted value is reflected.
  return response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><title>NextStep · Access code</title><style>
  *{box-sizing:border-box}body{margin:0;min-height:100svh;background:#f4edf0;color:#29232a;font:17px/1.5 system-ui,sans-serif;display:grid;place-items:center;padding:24px;padding-top:max(24px,env(safe-area-inset-top));padding-bottom:max(24px,env(safe-area-inset-bottom))}main{width:100%;max-width:440px;background:#fff;border:1px solid #dcd1d7;border-radius:22px;padding:clamp(24px,6vw,40px);box-shadow:0 12px 40px #29232a10}h1{font-size:34px;line-height:1.15;letter-spacing:-1px;margin:0 0 16px}.eyebrow{text-transform:uppercase;letter-spacing:.12em;font-size:12px;font-weight:700;color:#671c34;margin-bottom:14px}p{color:#584c54}label{display:block;font-weight:650;margin-top:24px}input{display:block;width:100%;font:18px/1.4 system-ui;letter-spacing:.04em;border:1px solid #9c7d8d;border-radius:10px;padding:14px;margin:8px 0 18px}button,.button{display:block;width:100%;border:0;border-radius:10px;background:#671c34;color:white;font:650 17px system-ui;padding:16px;text-align:center;text-decoration:none;cursor:pointer}a{color:#671c34}input:focus-visible,button:focus-visible,a:focus-visible{outline:3px solid #d9a847;outline-offset:3px}.error{color:#9b2727}.hint{font-size:14px;margin:18px 0 0}.secondary{margin-top:12px;background:#f4edf0;color:#29232a}</style></head><body><main><div class="eyebrow">Your next step starts here</div><h1>NextStep</h1><p>${unlocked ? 'This browser is unlocked.' : 'Enter the access code shared with you to open NextStep.'}</p>${message ? `<p class="error" role="alert">${message}</p>` : ''}${unlocked ? '<a class="button" href="/">Open NextStep</a><form method="post" action="/__logout"><button class="secondary" type="submit">Lock this browser</button></form>' : '<form method="post" action="/__access"><label for="code">Access code</label><input id="code" name="code" type="password" autocomplete="current-password" autocapitalize="characters" spellcheck="false" maxlength="80" required aria-describedby="access-hint"><button type="submit">Open NextStep</button></form><p class="hint" id="access-hint">Ask the person who shared this app for the code. No ChatGPT account is needed.</p>'}</main></body></html>`, status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
    ...headers,
  });
}
async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}
function cookieValue(request) {
  const parts = (request.headers.get('Cookie') || '').split(';').map(p => p.trim()).filter(p => p.startsWith(COOKIE + '='));
  return parts.length === 1 ? parts[0].slice(COOKIE.length + 1) : '';
}
async function validSession(request, env, origin, now) {
  const token = cookieValue(request);
  if (!/^\d{10}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(token)) return false;
  const [expiration, nonce, signature] = token.split('.');
  const expires = Number(expiration);
  if (expires <= now || expires > now + SESSION_SECONDS + 60) return false;
  const content = `v1|${origin}|${expiration}|${nonce}|${env.NEXTSTEP_ACCESS_CODE_HASH}`;
  return crypto.subtle.verify('HMAC', await hmacKey(env.NEXTSTEP_SESSION_SECRET), unhex(signature), encoder.encode(content));
}
async function sessionCookie(env, origin, now) {
  const expiration = now + SESSION_SECONDS;
  const nonce = hex(crypto.getRandomValues(new Uint8Array(16)));
  const content = `v1|${origin}|${expiration}|${nonce}|${env.NEXTSTEP_ACCESS_CODE_HASH}`;
  const signature = hex(await crypto.subtle.sign('HMAC', await hmacKey(env.NEXTSTEP_SESSION_SECRET), encoder.encode(content)));
  return `${COOKIE}=${expiration}.${nonce}.${signature}; Path=/; Max-Age=${SESSION_SECONDS}; Secure; HttpOnly; SameSite=Lax`;
}
async function readSmallBody(request) {
  if (Number(request.headers.get('Content-Length')) > 2048) return null;
  const reader = request.body?.getReader();
  if (!reader) return '';
  const chunks = []; let length = 0;
  while (true) {
    const {value, done} = await reader.read(); if (done) break;
    length += value.byteLength;
    if (length > 2048) { await reader.cancel(); return null; }
    chunks.push(value);
  }
  const bytes = new Uint8Array(length); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return new TextDecoder().decode(bytes);
}
export function assetBytes(asset, assets) {
  if (asset.ref) return encoder.encode(asset.prefix + assets[asset.ref].base64 + asset.suffix);
  if (asset.text !== undefined) return encoder.encode(asset.text);
  return Uint8Array.from(atob(asset.base64), c => c.charCodeAt(0));
}
export function createHandler(assets, clock = () => Math.floor(Date.now() / 1000)) {
  // Supplementary per-isolate throttling. The generated code has 100 bits of entropy;
  // access control does not depend on a globally shared attempt counter.
  const attempts = new Map();
  return {
    async fetch(request, env) {
      try {
        if (!/^[a-f0-9]{64}$/.test(env?.NEXTSTEP_ACCESS_CODE_HASH || '') || (env?.NEXTSTEP_SESSION_SECRET || '').length < 43) {
          return response('NextStep access is being configured. Please try again shortly.', 503, { 'Retry-After': '60' });
        }
        const url = new URL(request.url); const now = clock();
        const authenticated = await validSession(request, env, url.origin, now);
        if (request.method === 'POST' && (url.pathname === '/__access' || url.pathname === '/__logout')) {
          if (request.headers.get('Origin') !== url.origin) return response('Request origin not allowed.', 403);
          if (url.pathname === '/__logout') return response(null, 303, { Location: '/access', 'Set-Cookie': `${COOKIE}=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Lax` });
          if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/x-www-form-urlencoded')) return response('Unsupported form format.', 415);
          const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
          for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
          const prior = attempts.get(ip);
          if (prior && prior.count >= 8) return gatePage('Too many attempts. Wait a minute, then try again.', 429, false, { 'Retry-After': String(prior.until - now) });
          const body = await readSmallBody(request);
          if (body === null) return response('Form is too large.', 413);
          const form = new URLSearchParams(body); const codes = form.getAll('code');
          const code = codes.length === 1 ? normalizeCode(codes[0]) : '';
          const actual = await digest(code); let difference = 0;
          for (let i = 0; i < 64; i++) difference |= actual.charCodeAt(i) ^ env.NEXTSTEP_ACCESS_CODE_HASH.charCodeAt(i);
          if (code.length < 16 || code.length > 64 || difference !== 0) {
            if (attempts.size >= 512 && !prior) attempts.delete(attempts.keys().next().value);
            attempts.set(ip, {count: (prior?.count || 0) + 1, until: prior?.until || now + 60});
            return gatePage('That code did not work. Check it and try again.', 401);
          }
          attempts.delete(ip);
          return response(null, 303, { Location: '/', 'Set-Cookie': await sessionCookie(env, url.origin, now) });
        }
        if (!['GET', 'HEAD'].includes(request.method)) return response('Method not allowed.', 405, { Allow: 'GET, HEAD' });
        if (url.pathname === '/access' || url.pathname === '/__access') {
          const page = gatePage('', 200, authenticated);
          return request.method === 'HEAD' ? new Response(null, { status: page.status, headers: page.headers }) : page;
        }
        if (!authenticated) {
          const blocked = url.pathname === '/' || url.pathname === '/index.html' ? gatePage() : response('Enter the NextStep access code at /.', 401, {'Content-Type': 'text/plain; charset=utf-8'});
          return request.method === 'HEAD' ? new Response(null, { status: blocked.status, headers: blocked.headers }) : blocked;
        }
        let key;
        try { key = decodeURIComponent(url.pathname); } catch { return response('Invalid path.', 400); }
        if (key === '/') key = '/index.html';
        if (key.includes('\\') || key.includes('\0') || !Object.hasOwn(assets, key)) return response('Not found.', 404);
        const asset = assets[key];
        const headers = { 'Content-Type': asset.type, 'Content-Length': String(asset.size) };
        if (asset.type === 'application/pdf') headers['Accept-Ranges'] = 'bytes';
        if (request.method === 'HEAD') return response(null, 200, headers);
        let start = 0, end = asset.size - 1, status = 200;
        const range = request.headers.get('Range');
        if (range && asset.type === 'application/pdf') {
          const match = /^bytes=(\d*)-(\d*)$/.exec(range);
          if (!match || (!match[1] && !match[2])) return response(null, 416, { 'Content-Range': `bytes */${asset.size}` });
          if (match[1]) { start = Number(match[1]); end = match[2] ? Math.min(Number(match[2]), end) : end; }
          else { const suffix = Number(match[2]); start = Math.max(0, asset.size - suffix); if (!suffix) start = asset.size; }
          if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= asset.size) return response(null, 416, { 'Content-Range': `bytes */${asset.size}` });
          status = 206; headers['Content-Range'] = `bytes ${start}-${end}/${asset.size}`; headers['Content-Length'] = String(end - start + 1);
        }
        const bytes = assetBytes(asset, assets);
        return response(status === 206 ? bytes.subarray(start, end + 1) : bytes, status, headers);
      } catch {
        // Do not include requests, cookies, code values or environment values in errors.
        return response('NextStep is temporarily unavailable. Please try again.', 503);
      }
    },
  };
}

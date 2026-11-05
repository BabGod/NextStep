# Shared-code access

Braeden requested access for people who have a code, without requiring a ChatGPT account. The GitHub repository remains private. The hosted Worker checks access before serving every browser asset, including scripts, images and reference PDFs. No public static asset directory is packaged alongside it.

Braeden explicitly requested one memorable four-digit PIN and no attempt limits or lockouts for the demo. The form uses the phone's numeric keyboard. Only the PIN's SHA-256 hash is stored as the secret `NEXTSTEP_ACCESS_CODE_HASH`. The separate secret `NEXTSTEP_SESSION_SECRET` signs sessions. Do not store either runtime secret or a PIN configuration value in Git, build artifacts, URLs, browser scripts or logs. Missing configuration fails closed with HTTP 503. No rate-limit database or extra service is used.

A successful form submission sets a host-only, Secure, HttpOnly, SameSite=Lax cookie for seven days. The signature binds the expiry, random nonce, site origin and current code hash. Changing the code hash or session secret invalidates existing sessions. `/access` provides a lock button; the app's About page links there. Locking clears that browser's cookie. It does not delete local profiles, uploaded documents or previously downloaded files, and it does not revoke a separately copied session token before expiry. This is shared prototype access, not individual accounts, identity verification or an encrypted document vault.

Login and logout require a same-origin POST. Input is bounded; incorrect PINs can be retried without an attempt limit, as requested. Protected responses disable HTTP caching; cookies and PIN values are never logged by the Worker. Responses use `Referrer-Policy: same-origin`: `no-referrer` caused Chrome on the actual iPhone to send `Origin: null` for its HTML form POST and fail the origin check. Preserve rejection of null/cross-origin submissions while retaining the compatible form policy. See the [Fetch Standard](https://fetch.spec.whatwg.org/#append-a-request-origin-header).

## Build and verify

Run `node scripts/verify-access-gate.mjs`. It builds the exact ESM artifact and exercises missing configuration, access failures, valid sessions, expiry, tampering, rotation, logout, traversal, unlimited retries, phone form headers, HEAD and PDF range requests. It compares every authenticated asset with its source hash and checks every anonymous asset request is blocked. Physical iPhone behavior remains a separate check.

The dependency-free Worker embeds the browser files. Twenty-five legacy PDF JavaScript wrappers reference the same embedded PDF bytes, reconstructed exactly on request, rather than duplicating them in the bundle. The build refuses a compressed Worker of 10,000,000 bytes or more and refuses extra files under generated `dist/`. Original wrappers and PDFs remain in Git. If future additions exceed the limit, evaluate supported protected file storage; do not omit files silently or publish an unprotected asset directory.

## Deployment and rollback

Keep the existing Site identity. Use Sites secret settings, build the Worker, push source through the Sites helper, package the generated `dist/` and deploy. Before allowing visitors to reach the entry page, verify code rejection and authenticated assets through supported private service access. Then verify anonymous entry, blocked direct assets and successful code entry again without the platform service credential. Keep a prior Site version for rollback.

Restore the platform's owner-private access policy before rolling back to any historical static deployment; an old static version does not enforce the shared code. Never roll back an exposed endpoint to an unprotected static version. Rotate the code and session secret together when Braeden requests a reset or revocation, then deploy and retest rejection of old sessions.

The PC loopback preview deliberately serves `web/` for development. It is bound to 127.0.0.1 and is not the protected hosted app. User uploads remain browser-local; the access-code server does not receive them.

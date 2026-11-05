# NextStep

Braeden's Colorado youth and caregiver resource app prototype, recovered from the existing PC demo on November 4, 2026. This is the existing app including LEAP, News, resources, documents, People and Calendar.

## Open or run

Open https://nextstep-braeden-demo.blbabcock03.chatgpt.site in Chrome or Safari on iPhone, enter the shared four-digit PIN, then use Share → Add to Home Screen. Current verification status is in [docs/STATUS.md](docs/STATUS.md). Home Screen installation does not add offline support or data sync.

For local development, install Node.js 20 or later and run:

```sh
node scripts/serve.mjs
```

Open http://127.0.0.1:8876 on the same computer. No npm install is needed. `web/` contains the source HTML, CSS, JavaScript and reference assets. The local preview does not require a code. `node scripts/build-access-gate.mjs` builds the protected hosted Worker into ignored `dist/`. Stop the preview with Ctrl+C.

## Work from iPhone

Follow [docs/IPHONE-SETUP.md](docs/IPHONE-SETUP.md). The phone sends instructions to the connected PC; Codex edits and tests the repository there. The PC supplies its local tools and unlazy skill. The full portable skill is also included in `.agents/skills/unlazy/`, including its license, scripts, templates, references and tests. Merely uploading SKILL.md into an ordinary chat does not supply a terminal, files or repository access.

Source and history: https://github.com/BabGod/NextStep (private). Local source: G:/AI/Documents/Codex/NextStep. GitHub is the primary development remote, `origin`. The `sites` remote is retained for the hosting service's source mirror.

Phone prompt → connected PC → edit/test → commit and push to GitHub → build and deploy the protected app → refresh Chrome. A Git push alone does not deploy. Sign in as BabGod on GitHub to view the private source; the app uses its separate shared PIN. GitHub stores code; the hosted server serves the app after checking its access code.

Access-code behavior, rotation and rollback are documented in [docs/ACCESS.md](docs/ACCESS.md). The code opens the prototype; it does not synchronize personal data or create individual accounts.

## Storage and current limits

Profiles, saved resources, contact cards, calendar entries and drafts use browser-local storage. Uploaded documents use IndexedDB. Each device, browser and origin has separate data; they do not sync across devices. Existing PC demo data is preserved in its original browser profile and is not transferred to the hosted app. Clearing browser/site data can remove stored items.

Messages are drafts. Records actions link to official resources. Calendar and contact files are exports, not continuous sync. There is no production account system, secure document vault, agency messaging or App Store release. Use sample data for this prototype. Resource and news links require internet. Hosted News shows the bundled reviewed edition and does not use the desktop-only news service.

## Verify and publish

```sh
node scripts/verify-delivery.mjs source
node scripts/verify-delivery.mjs web
```

The web check creates and stops its own isolated loopback server. Browser and physical-device evidence is recorded separately in GATES.md and docs/STATUS.md. An emulated phone viewport is not a physical iPhone test.

Use the Sites workflow with the existing `.openai/hosting.json` identity. A short-lived source credential is obtained from Sites and kept in memory. The helper commits/pushes verified source and builds the protected Worker and packages only generated `dist/`; deploy the saved version and confirm the returned HTTPS URL. Never store tokens in Git or an export. Braeden requested code-based sharing. The app must remain protected by the server gate even when its entry page is publicly reachable; keep GitHub private.

The original app's documentation and launcher/service source are retained under `docs/legacy/` and `scripts/legacy/` for provenance. Those launcher paths describe the original PC demo; use the new Node preview command here.

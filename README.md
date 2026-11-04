# NextStep

Braeden's Colorado youth and caregiver resource app prototype, recovered from the existing PC demo on November 4, 2026. This is the existing app including LEAP, News, resources, documents, People and Calendar.

## Open or run

Open https://nextstep-braeden-demo.blbabcock03.chatgpt.site in Chrome or Safari on iPhone, sign in with the owning ChatGPT account if prompted, then use Share → Add to Home Screen. Current verification status is in [docs/STATUS.md](docs/STATUS.md). Home Screen installation does not add offline support or data sync.

For local development, install Node.js 20 or later and run:

```sh
node scripts/serve.mjs
```

Open http://127.0.0.1:8876 on the same computer. No npm install or build is needed. `dist/` contains the source HTML, CSS, JavaScript and public reference assets. Stop the preview with Ctrl+C.

## Work from iPhone

Follow [docs/IPHONE-SETUP.md](docs/IPHONE-SETUP.md). The phone sends instructions to the connected PC; Codex edits and tests the repository there. The PC supplies its local tools and unlazy skill. The full portable skill is also included in `.agents/skills/unlazy/`, including its license, scripts, templates, references and tests. Merely uploading SKILL.md into an ordinary chat does not supply a terminal, files or repository access.

A repository stores code and change history. Hosting serves the app to Safari. Save/push and deploy are separate steps in this setup; changes appear on the hosted app after a verified deployment and refresh. The private Sites source remote is a Git repository, but it is not a GitHub repository.

Working source: `G:/AI/Documents/Codex/NextStep`. Private Git remote: https://git.chatgpt-team.site/62641c01-0939-4d66-a981-655d4b6860fe/appgprj_6aebbc6003688191ad31432a57cb5f24.git. This is an authenticated Git endpoint, not a browser code viewer. GitHub installation and account connection are pending; no GitHub repository URL exists yet.

## Storage and current limits

Profiles, saved resources, contact cards, calendar entries and drafts use browser-local storage. Uploaded documents use IndexedDB. Each device, browser and origin has separate data; they do not sync across devices. Existing PC demo data is preserved in its original browser profile and is not transferred to the hosted app. Clearing browser/site data can remove stored items.

Messages are drafts. Records actions link to official resources. Calendar and contact files are exports, not continuous sync. There is no production account system, secure document vault, agency messaging or App Store release. Use sample data for this prototype. Resource and news links require internet. Hosted News shows the bundled reviewed edition and does not use the desktop-only news service.

## Verify and publish

```sh
node scripts/verify-delivery.mjs source
node scripts/verify-delivery.mjs web
```

The web check creates and stops its own isolated loopback server. Browser and physical-device evidence is recorded separately in GATES.md and docs/STATUS.md. An emulated phone viewport is not a physical iPhone test.

Use the Sites workflow with the existing `.openai/hosting.json` identity. A short-lived source credential is obtained from Sites and kept in memory. The helper commits/pushes verified source and packages `dist/`; deploy the saved version and confirm the returned HTTPS URL. Never store tokens in Git or an export. Keep the Site private unless sharing is requested.

The original app's documentation and launcher/service source are retained under `docs/legacy/` and `scripts/legacy/` for provenance. Those launcher paths describe the original PC demo; use the new Node preview command here.

# NextStep working agreement

This repository contains Braeden's existing Colorado youth and caregiver resource prototype. Preserve the four starting routes, multiple counties/cases/facilities/GALs and separate profiles. Preserve the established UI and opt-in LEAP contact list. Braeden is listed through OCR's public contact; do not add unconfirmed members or invent contact details.

For substantial work, use `.agents/skills/unlazy/SKILL.md`, including its supporting scripts and references. Write observable gates before implementation, inspect checks before executing them, verify behavior and report unfinished gates honestly. Simple edits need proportionate checks. No hook is installed by including this skill.

`web/` is the preserved browser app source. `worker/access-gate.mjs` enforces the hosted access code; `node scripts/build-access-gate.mjs` generates the ignored `dist/` Worker bundle. Never publish `web/` as public static files: that would bypass code protection. There is no framework or dependency installation. `node scripts/serve.mjs` starts a loopback-only app preview without the hosted gate; `node scripts/verify-access-gate.mjs` checks the generated protected bundle. Read the current GATES.md and docs/STATUS.md when resuming.

Data belongs to each browser origin. Profiles, documents, drafts, contacts and dates do not sync across devices. Do not claim secure accounts, encrypted storage, messaging, records retrieval, calendar sync, background notifications or offline installation. Use only synthetic data in checks, never real youth records.

Keep gun-violence coverage and individual youth cases out of News unless Braeden changes the audience preference. Hosted News shows the reviewed bundled edition with its date; it must not contact the visitor's localhost. Updating source collectors does not authorize publishing unreviewed stories.

The original demo remains at G:/AI/Documents/Codex/2026-09-26/unlazy-c-users-braeden-codex-skills/outputs/dys-demo. This repository is the phone/hosted working copy. New source, exports and caches stay on G:/AI. Do not copy browser profiles or private runtime data into Git.

GitHub repository: https://github.com/BabGod/NextStep, private. Use `origin` for GitHub and retain `sites` for the deployment source mirror. Preserve the original history. Publishing uses the existing Site identity in `.openai/hosting.json` and the Sites skill. Build and package only the generated Worker `dist/`, then verify deployed code protection. Braeden authorized access for people with a code; the entry page may be publicly reachable only after the server gate is verified. Never expose app assets without the gate. Keep the GitHub source private. Git pushes alone do not publish automatically. Read docs/ACCESS.md before authentication changes.

## Preview approval workflow

Braeden requested a warm crimson redesign on a separate sample before any changes reach main or the shared app. Read `docs/PREVIEW.md`, `docs/preview-target.json` and `GATES-REDESIGN.md`. The sample is owner-private by his explicit choice. Keep production identity in this checkout. Use `scripts/stage-preview.mjs` to prepare the separate preview checkout. Do not merge to main or deploy production until Braeden approves the actual sample. Unlazy is already bundled; use it for this workflow.

The next preview revision uses `GATES-PREVIEW-REFINEMENT.md`: remove decorative link arrows, keep People contact-source explanations collapsed, and show two compact resource cards per phone row. Remove targeted sexual-offense topic options, registration guidance and targeted News content; Braeden explicitly chose to retain broad unmodified third-party guides. Do not restore the retired options when loading old profile preferences. Remove People message drafting controls; preserve stored legacy drafts without presenting a messaging feature. Keep phone/email contact details, contact-card sharing and contact-linked calendar dates. Calendar handoffs create copies for the user to review, not invitations or background synchronization.

`GATES-DOCUMENTS.md` covers the next preview: show both bundled guides in Documents for all profiles, plus matching GAL directories and a district chooser. Keep verified reference copies in browser storage for reopening and direct PDF links as fallback. Downloads/Files are separate; do not claim access to them or full offline app support. Preserve uploaded files. `compact-tiles.css` extends the approved two-column phone resource treatment to other card collections; do not compress forms or reading layouts into tiles. Production approval is still required.

Resource details put contacts immediately below the introduction, followed by white reading panels. Keep source citations and background facts in the collapsed footer. Preserve phone/email links, Add to People and the underlying source content while reducing introductory clutter.

## Resource writing standard

Braeden wants substantive crimson headings to have useful, digestible explanations written for youth and families. There is no minimum word count or sentence count. Explain what the service, guide or form offers and why it matters; stop when the reader has enough information. Keep concrete details and necessary eligibility, edition, availability or case-type qualifications. Do not repeat the title or language label, begin every paragraph with “Use this,” narrate obvious link actions, add generic advice to fill space, or describe an article instead of summarizing its substance. English and Spanish labels belong on the document choices, not repeated in their summaries. Shared forms can share a concise description. Read every summary aloud during review and remove anything that sounds like instructions to a machine. Verify factual claims against the primary source and record access limitations; do not invent details. Keep distinct useful headings and compact action labels.

Use the shared `summaryPanel` treatment for resource summaries: tan matching the surrounding paper color, readable dark text, natural height and a separate concise Open link/Open PDF action. Preserve compact browsing tiles; fuller explanations belong in opened resources. Apply this standard to new and revised resources, including GAL reference documents. See `docs/RESOURCE-EDITORIAL.md` and `GATES-RESOURCE-SUMMARIES.md`.

## Home and navigation

Home is the hub for Documents, News, LEAP, GAL Resources, saved resources, record requests and profile settings. Keep profile switching and adding profiles available on Home. Documents opens its separate library; do not embed the library on Home. Do not restore the Your space/More drawer. The five primary tabs are Home, Resources, GAL Resources, People and Calendar, in that order. Keep the phone bar to one row with safe-area padding and the Home shortcuts in a compact two-column grid. Read `GATES-HOME-NAV.md`; production promotion still needs approval.

New visitors begin on Home, not in the questionnaire. A profile with no answers and no explicit start is labeled `(not added)`. The crimson Add profile action starts the questionnaire; reuse the initial storage identity so saved browsing data and files stay available. Existing or unfinished profiles must not be wiped or forced into onboarding on reload/switch. Recognize legacy answers without requiring the new optional `started` marker. An unfinished profile can be continued from My profile. See `GATES-HOME-START.md`.

Second Chance Scholarship is a standalone resource visible before setup and across all routes. Preserve its verified commitment/release requirement and funding limits; do not claim that applications are currently open or turn old published deadlines into current dates. See `docs/verification/second-chance-review.json` before revising its eligibility or application guidance.


On November 5, 2026, Braeden approved the warm-design preview for the first shared beta and then requested a complete plain-language summary revision. Those two releases are authorized. Future design previews still require their own approval before promotion.

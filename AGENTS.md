# NextStep working agreement

This repository contains Braeden's existing Colorado youth and caregiver resource prototype. Preserve the four starting routes, multiple counties/cases/facilities/GALs and separate profiles. Preserve the established UI and opt-in LEAP contact list. Braeden is listed through OCR's public contact; do not add unconfirmed members or invent contact details.

For substantial work, use `.agents/skills/unlazy/SKILL.md`, including its supporting scripts and references. Write observable gates before implementation, inspect checks before executing them, verify behavior and report unfinished gates honestly. Simple edits need proportionate checks. No hook is installed by including this skill.

`dist/` is the actual source and deployable static app, not disposable generated output. There is no framework build and no dependency installation is required. `node scripts/serve.mjs` starts a loopback preview; `node scripts/verify-delivery.mjs source` and `node scripts/verify-delivery.mjs web` check the portable delivery contract. Read the current GATES.md and docs/STATUS.md when resuming.

Data belongs to each browser origin. Profiles, documents, drafts, contacts and dates do not sync across devices. Do not claim secure accounts, encrypted storage, messaging, records retrieval, calendar sync, background notifications or offline installation. Use only synthetic data in checks, never real youth records.

Keep gun-violence coverage and individual youth cases out of News unless Braeden changes the audience preference. Hosted News shows the reviewed bundled edition with its date; it must not contact the visitor's localhost. Updating source collectors does not authorize publishing unreviewed stories.

The original demo remains at G:/AI/Documents/Codex/2026-09-26/unlazy-c-users-braeden-codex-skills/outputs/dys-demo. This repository is the phone/hosted working copy. New source, exports and caches stay on G:/AI. Do not copy browser profiles or private runtime data into Git.

Publishing uses the existing Site identity in `.openai/hosting.json` and the Sites skill. Push the exact source, package only `dist/`, and verify deployment success. Keep owner-private access unless Braeden requests sharing. Git pushes alone do not currently publish automatically. GitHub is not configured for this repository.

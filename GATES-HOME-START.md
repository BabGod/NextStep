# Gates: Home first, optional profiles and Second Chance Scholarship

OWNS: web/**, scripts/**, docs/**, AGENTS.md, GATES-HOME-START.md

Scope: Start new visitors on A place to begin, show (not added) until a profile is started, make Add profile crimson and launch the questionnaire from that action. Preserve existing profiles and browser files. Add the Colorado Second Chance Scholarship with current primary-source qualifications and helpful summaries. Publish only the owner-private preview.

- [x] S1: New and legacy empty profiles open Home without a questionnaire; Add profile reuses their storage identity, starts the questionnaire, preserves browsing data and rolls back on failure. Existing profiles survive reload and switching.
  CHECK: node scripts/verify-home-start.mjs
  EXPECT: NEXTSTEP_HOME_START_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=30014f9d946eff56ee2231d725a164c6481ef1058f98abd14ec7367179f73e8f; exit=0; EXPECT=matched; output-sha256=546e2069206cb01705f510fa13f33d4b654e3b556598b2286748ace9de530012; output-bytes=273; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] S2: Second Chance is discoverable without a profile and across the four routes, with verified eligibility, award limits, application links and candid deadline information; new summaries follow the resource writing standard.
  CHECK: node scripts/verify-second-chance.mjs
  EXPECT: NEXTSTEP_SECOND_CHANCE_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=9c592a57d417dac12f9aa9bba86c842a99bda78231993077b30efe95608d612d; exit=0; EXPECT=matched; output-sha256=8ff4c2a3bee0ccf63660f04c4a86667fb046a689bcafad614a18c7440657ae64; output-bytes=202; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] S3: The existing navigation, document persistence, contacts/calendar, resource summaries and protected Worker retain their tested behavior.
  CHECK: node scripts/verify-home-start-integration.mjs
  EXPECT: NEXTSTEP_HOME_START_INTEGRATION_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=fc148ace48efdabbe419257d526b66cc7b309ca37e978ef2472883a2ad4eefb8; exit=0; EXPECT=matched; output-sha256=a0da4c07c10869bdaa374db624d9c836ec4c02bffbd2507c5cc6a614372a195a; output-bytes=1472; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] S4: The updated preview remains owner-private and its deployed assets are verified; production and GitHub main remain unchanged.
  EVIDENCE: Owner-private preview version 6 deployed from 05f96e3c5d5b72e6f3654dcb6f59aa98eb4d85e3 at 2026-11-05T09:37:16Z. All 96 deployed assets, PIN/session/origin handling and PDF ranges passed (docs/verification/home-start-preview-http.json). Anonymous access is 401/sign-in; the owner is the sole allowed user. Production remains version 4 and GitHub main remains 2b586b6d6eb205e3ca48572720befcc6128fd0aa.

- [ ] S5: Braeden checks the Home-first flow, crimson button and new resource on iPhone before production promotion.
  EVIDENCE: pending; Browser Use cannot verify saved permissions. Isolated logic and HTTP checks do not establish rendered phone behavior.

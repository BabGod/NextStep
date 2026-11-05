# Gates: Home hub and five-tab navigation

OWNS: web/**, scripts/**, docs/**, AGENTS.md, GATES-HOME-NAV.md

Scope: Remove the Your space/More navigation, bring every former menu destination and profile controls onto Home, replace the embedded Home document library with an opener, and put GAL Resources in the bottom bar in place of Documents. Publish only the private preview.

- [x] H1: All four routes have a Home hub with Documents and every former More destination, profile switching/creation, and no embedded document library or More drawer; navigation and active states work through the new paths.
  CHECK: node scripts/verify-home-nav.mjs
  EXPECT: NEXTSTEP_HOME_NAV_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=2dcfed47e6f59309d33c203d89591521e4a57e1eaffb2c10d82d94a39820960c; exit=0; EXPECT=matched; output-sha256=e348af3bb6f6ad9da532a24083e615976085d4032df735de71a30e053ca14d55; output-bytes=250; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] H2: The protected bundle, stored documents, contacts/calendar and resource summaries retain their behavior after the navigation change.
  CHECK: node scripts/verify-home-integration.mjs
  EXPECT: NEXTSTEP_HOME_INTEGRATION_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=0c392c23d830a1cc6ae0196c36f760100e9ee129bc36e7028056e06909cea5bb; exit=0; EXPECT=matched; output-sha256=b9b7fdfed2ce68e70d25e2489e7b4ea4cb88e1555068fc46dc13bc89e6e87578; output-bytes=1181; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] H3: The owner-private preview serves the Home/navigation revision while production and GitHub main remain unchanged.
  EVIDENCE: Preview version 5 deployed successfully from bfae582087b6418ccad3b68b7755c3345ae314c4 at 2026-11-05T09:13:15Z. Owner-only access and anonymous 401/sign-in were confirmed. Deployed checks verified all 96 assets, PIN/session/origin handling and PDF ranges (docs/verification/home-nav-preview-http.json). Production remains version 4 and GitHub main remains 2b586b6d6eb205e3ca48572720befcc6128fd0aa.

- [ ] H4: Braeden reviews the Home hub and five-tab bar on iPhone before production promotion.
  EVIDENCE: pending; Browser Use cannot verify saved permissions. No browser or native-phone rendering claim is made by template/logic checks.

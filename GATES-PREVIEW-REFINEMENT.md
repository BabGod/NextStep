# Gates: Preview content and compact layout revision

OWNS: web/**, scripts/**, docs/**, AGENTS.md, GATES-PREVIEW-REFINEMENT.md

Scope: Remove decorative link arrows, quiet People source/disclaimer text, remove targeted sexual-offense topics while retaining broad third-party guides per Braeden's clarification, and show two compact resource cards per phone row. Publish only to the existing owner-private preview.

Amendment: Remove People message drafting; preserve contact cards and add contact-linked dates with Google Calendar handoff and Apple calendar file/share options. Existing stored drafts are not erased.

- [x] C1: All route/page fixtures are arrow-free; selected GALs have a brief disclaimer and collapsed source details; retired topics disappear from onboarding and saved-profile preferences without losing unrelated selections.
  CHECK: node scripts/verify-preview-refinement.mjs
  EXPECT: NEXTSTEP_PREVIEW_REFINEMENT_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=2b944918a5711d903d12d24f22cfaf7596c50cffca5b3219f1b8579285602f59; exit=0; EXPECT=matched; output-sha256=df91aa7f6194e59f0f7f0122b282fd84109ee859dd949041befa9838edb29819; output-bytes=229; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] C2: Browser assets and generated Worker pass access, session, unlimited PIN retry and content checks.
  CHECK: node scripts/verify-access-gate.mjs
  EXPECT: NEXTSTEP_ACCESS_GATE_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=308ffa0ad928be45c592811c640a2745459e9e8f2f58c62668c13a0e706a58eb; exit=0; EXPECT=matched; output-sha256=bfd6129754bdf88cc285a03346dc7e1381bb212576292d208273706a32c8d3e3; output-bytes=566; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] C3: The private preview serves the revised content; production remains version 4 and GitHub main retains its baseline.
  EVIDENCE: Preview version 2, deployment appgdep_6aec336292c8819183e66c6a15928225, source 24f7d81dab77d2141acd267712b5ec1feb56fd02 succeeded. Owner-only account access is preserved and anonymous HTTP returns 401. Private-service verification at 2026-11-05T07:42:59Z checked all 94 deployed assets against this staged revision plus PIN/session/range behavior. Production remains version 4; GitHub main remains 2b586b6d6eb205e3ca48572720befcc6128fd0aa. See docs/verification/preview-refinement-http.json.

- [ ] C4: The two-column phone resource grid and quieter People layout are visually approved in the preview.
  EVIDENCE: pending; Browser Use previously failed saved-permission verification. User review of the deployed sample is required before promotion.

- [x] C5: People has no message action; contact-linked dates retain their person through save/edit and export, Google URLs and Apple calendar files include the selected contact without sending invitations, and share failure/cancellation paths behave correctly.
  CHECK: node scripts/verify-contact-calendar.mjs
  EXPECT: NEXTSTEP_CONTACT_CALENDAR_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=305fa27cdb2b212e8c3959508f241ed9528f6d269287d5357c6c86f77f677d14; exit=0; EXPECT=matched; output-sha256=f35a430a7e166e7a29910b2ce8be51fb4b44c9524fe942b522f19993599343af; output-bytes=35; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

No production promotion or main push is authorized by this revision request.

# Gates: Useful summaries under resource headings

OWNS: web/**, scripts/**, docs/**, AGENTS.md, GATES-RESOURCE-SUMMARIES.md

Scope: Review resource subheadings and linked documents, replace thin captions with original source-grounded summaries, present them in pale tan panels, retain compact overview tiles and contact-first detail pages, and deploy only the owner-private preview. Persist the editorial standard for future additions.

- [x] S1: Every resource document/link heading has a substantive summary; representative templates render the summaries and links with no missing coverage.
  CHECK: node scripts/verify-resource-summaries.mjs
  EXPECT: NEXTSTEP_RESOURCE_SUMMARIES_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=50a4a1f4accfb97309024fb7f2f75d7b96a2992aab2515fdbc44d1d5a48bc3fd; exit=0; EXPECT=matched; output-sha256=cf8a9e19a4fef1f4589eeb84d2246d961162da3a4d4a04cde53cf10b94b22699; output-bytes=184; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] S2: Editorial review checks each summary against the linked source or preserved local document, records source-access limitations, and confirms that headings represent distinct useful content.
  EVIDENCE: Reviewed all 57 document/link entries and generated facility/district descriptions. docs/verification/resource-summary-review.json binds each summary to its supporting URLs and records unavailable downloads; publisher descriptions and the prior reviewed catalog constrain those summaries rather than invented detail. docs/RESOURCE-EDITORIAL.md records the distinctions and ongoing standard. The local 2019 packet was read; legal excerpts, contacts and PDF bytes are unchanged. Briefs explain destination content, audience/use and next steps, with 39–59 words per document/link entry. Visual preference remains S5.

- [x] S3: Existing document, contact/calendar, content-exclusion and access-control behavior remains intact.
  CHECK: node scripts/verify-summary-integration.mjs
  EXPECT: NEXTSTEP_SUMMARY_INTEGRATION_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=c2fd0d8c3aff7c853a2325dcaed55263ada1413be1784222f256456bf9eb8c2d; exit=0; EXPECT=matched; output-sha256=cd7de257b44f9d7c58fb57109739213fb518bbf5cd1c13241880ad3ea5d18d46; output-bytes=1137; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] S4: The private preview serves the new summaries and tan styling; production and GitHub main remain unchanged.
  EVIDENCE: Owner-private preview version 4 deployed from bb8295aa2785b03d101410c479966498596bd5ed (deployment appgdep_6aec41a3589c81918e93fb1315c364e9). All 96 deployed assets and PIN/session/PDF-range checks passed; docs/verification/resource-summaries-preview-http.json. Anonymous access returns 401/sign-in. Native access still lists only the owner. Production remains version 4 and GitHub main remains 2b586b6d6eb205e3ca48572720befcc6128fd0aa.

- [ ] S5: Braeden reviews the tan summary panels and reading length on iPhone before promotion.
  EVIDENCE: pending; Browser Use saved-permission verification is unavailable. User review of the deployed sample is required before production publication.

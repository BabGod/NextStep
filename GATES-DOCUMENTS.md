# Gates: Documents ready to open

OWNS: web/**, scripts/**, docs/**, AGENTS.md, GATES-DOCUMENTS.md

Scope: Put the youth handbook and Consequences of Adjudication in Documents for every route, automatically show matching GAL directories with a district chooser, keep browser-local reference copies for reopening, retain PDF opening/download fallbacks and existing uploads, and publish only to the private preview.

Amendment: Extend the approved compact two-column resource-card treatment to other tile collections, including News and Documents; preserve full-width forms and reading sections.

Amendment: Resource details bring contact information directly below the introduction, reduce empty spacing and move background facts and source notes to a compact footer.

- [x] D1: Every route exposes both guides without onboarding selections, matching GAL directories and all-district selection; bundled PDF bytes are preserved.
  CHECK: node scripts/verify-documents.mjs catalog
  EXPECT: NEXTSTEP_DOCUMENT_CATALOG_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=9c82249edb5dc45940a3ff6fe7be32c0f53b18a850d2f435a86b13e6efd0a867; exit=0; EXPECT=matched; output-sha256=00b839669241f933f91b82f7f840f8155a7f8d241c9525f2aef71ff5dde44b10; output-bytes=35; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] D2: Reference copies persist and reopen without fetching again, are separated by profile, avoid duplicate writes and reject wrong content; storage/network failures leave online PDFs accessible and uploaded documents intact.
  CHECK: node scripts/verify-documents.mjs storage
  EXPECT: NEXTSTEP_DOCUMENT_STORAGE_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=fed12aa4ea9f2d7c4486f5c67a2b1ea2cfcf4719bbf176262557f297c43602ef; exit=0; EXPECT=matched; output-sha256=5c5402e1ed3cf2af19a5e75d0d2cfbf53f27b9c708a438e53625e3bd58e0eea9; output-bytes=35; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] D3: The generated Worker retains asset protection and correct PDF bytes/ranges.
  CHECK: node scripts/verify-access-gate.mjs
  EXPECT: NEXTSTEP_ACCESS_GATE_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=308ffa0ad928be45c592811c640a2745459e9e8f2f58c62668c13a0e706a58eb; exit=0; EXPECT=matched; output-sha256=69b3edfb64d84a08959f015e542f8bd4362c229fa5699af1fd063760336cfc48; output-bytes=566; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] D4: The private preview serves the document revision while production and GitHub main remain unchanged.
  EVIDENCE: Preview version 3 deployed successfully (appgdep_6aec391567b88191afe55a0803b7540f) from 73d1007d860c432aa9cf8677a7a132db8dcddbf7. All 96 deployed assets and PIN/session/PDF checks passed; docs/verification/documents-resource-preview-http.json. Native access remains owner-only, anonymous Node fetch returns 401/sign-in. Production remains version 4 and GitHub main remains 2b586b6d6eb205e3ca48572720befcc6128fd0aa. Verified November 5, 2026.

- [ ] D5: Braeden can open, download and reopen a saved PDF from Documents on iPhone Chrome and approve the compact tiles and contact-first resource layout.
  EVIDENCE: pending; Browser Use cannot verify saved permissions. Actual iPhone PDF-viewer and Files behavior requires user review of the deployed sample.

- [x] D6: The responsive tile stylesheet uses two columns for News, People, directories, onboarding choices and other card collections while leaving form and reading grids unaffected.
  CHECK: node scripts/verify-documents.mjs tiles
  EXPECT: NEXTSTEP_TILES_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=9ab90be77118b7b88721578ee32385356b76d3f80b0f3b31d6bb8ab632f7d6e4; exit=0; EXPECT=matched; output-sha256=f9fca5f1382e0132d0231fc959f82bc80663e2fd8413a16bf0a5aa51ac7e98c1; output-bytes=96; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] D7: Resource and FAQ templates put contact information before long reading, preserve contact actions and move facts and citations to the footer.
  CHECK: node scripts/verify-documents.mjs resource-layout
  EXPECT: NEXTSTEP_RESOURCE_LAYOUT_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=4bea85da433b2cc1daa9b9635f756e296241ca46af24f66b16f7fca65e428868; exit=0; EXPECT=matched; output-sha256=29d6ddf34aad0b920ab5716585b94bee6dbc01ce19d18d06e2dba882a231dda6; output-bytes=137; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

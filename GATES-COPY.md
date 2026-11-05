# Gates: Natural summary revision

- [x] C1: Every resource overview, next step, FAQ and linked summary is individually reviewed, natural and fact preserving.
  CHECK: node scripts/verify-copy-review.mjs resources
  EXPECT: NEXTSTEP_COPY_RESOURCES_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=e35766394ff4b9c4813db8d7333b73831add4ca3c9d02af10dfb912ca5958521; exit=0; EXPECT=matched; output-sha256=c6c8146a13c7d1c561f934a02d3d0cfca24ff8761d6b9d43441ea33ff017b375; output-bytes=85; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] C2: GAL and news summaries are individually reviewed; legal excerpts, source metadata and expired-date qualifications are preserved.
  CHECK: node scripts/verify-copy-review.mjs gal-news
  EXPECT: NEXTSTEP_COPY_GAL_NEWS_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=19c4b05649a57b89c07bddad907e7de86fb607197d48c479ffc60a7336f0d977; exit=0; EXPECT=matched; output-sha256=ed94e81a9b662ce7a90c1895cf9a888eb0974469540820ad4c8c143392a48034; output-bytes=82; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] C3: Remaining app and LEAP summaries are reviewed, writing guidance has no minimum word count, and integrated resource/news/access checks pass.
  CHECK: node scripts/verify-copy-integration.mjs
  EXPECT: NEXTSTEP_COPY_INTEGRATED
  EVIDENCE: automatic-evidence=v1; definition-sha256=56f3ddd8d172ddde5998b40539f34c7064ebae204c18e3e6f16350a24cc73bf3; exit=0; EXPECT=matched; output-sha256=d3523d90ef088f2689f328e18fda7c84f13823a209c49d7051d39fbd05023c38; output-bytes=3727; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] C4: Root independently reviewed all summaries and confirmed plain language without redundant language labels or padding.
  EVIDENCE: Parent read all 115 resource fields and 65 GAL/news fields, requested and verified final filler/language-label cuts, and reviewed all resource cards, generated facility/district explanations, Documents introductions and LEAP copy. Both exact leaf ledgers reverified with zero failures and leases released. No minimum word or sentence rule remains. Copy comparison preserves noncopy data and app logic; sources, PDFs and legal quotations are unchanged.

- [ ] C5: Corrected summaries are on private GitHub main and the existing PIN-protected shared app; exact deployed files verified.
  EVIDENCE: pending

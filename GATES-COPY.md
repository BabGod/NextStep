# Gates: Natural summary revision

- [ ] C1: Every resource overview, next step, FAQ and linked summary is individually reviewed, natural and fact preserving.
  CHECK: node scripts/verify-copy-review.mjs resources
  EXPECT: NEXTSTEP_COPY_RESOURCES_VERIFIED
  EVIDENCE: pending

- [ ] C2: GAL and news summaries are individually reviewed; legal excerpts, source metadata and expired-date qualifications are preserved.
  CHECK: node scripts/verify-copy-review.mjs gal-news
  EXPECT: NEXTSTEP_COPY_GAL_NEWS_VERIFIED
  EVIDENCE: pending

- [ ] C3: Remaining app and LEAP summaries are reviewed, writing guidance has no minimum word count, and integrated resource/news/access checks pass.
  CHECK: node scripts/verify-copy-integration.mjs
  EXPECT: NEXTSTEP_COPY_INTEGRATED
  EVIDENCE: pending

- [ ] C4: Root independently reviewed all summaries and confirmed plain language without redundant language labels or padding.
  EVIDENCE: pending

- [ ] C5: Corrected summaries are on private GitHub main and the existing PIN-protected shared app; exact deployed files verified.
  EVIDENCE: pending

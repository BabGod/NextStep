# Gates: NextStep first beta

Scope: User authorized promotion of the latest preview plus audit fixes on November 5, 2026. Audit all content and links, preserve PIN/browser data, publish GitHub main and the existing shared Site.

- [x] B1: All current resources, news posts, reference documents, directories, facilities and LEAP entries and their URLs are accounted for; local targets exist and external results have fresh evidence or reviewed exceptions, with no undispositioned confirmed failures.
  CHECK: node scripts/audit-beta-links.mjs verify
  EXPECT: NEXTSTEP_BETA_LINKS_ACCOUNTED
  EVIDENCE: automatic-evidence=v1; definition-sha256=9e91fd8ab6cd7386905f27d92f16157bcc6b86a1212e65f24e8abe52ee039495; exit=0; EXPECT=matched; output-sha256=3e64a8c688adc961cdcfdc025d52f76b086ddc29f8ea2fcc52024babcb8a77bc; output-bytes=282; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] B2: Independent news/app review gates reverify and the complete beta behavior and protected bundle pass integration after fixes.
  CHECK: node scripts/verify-beta.mjs
  EXPECT: NEXTSTEP_BETA_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=c6c7b5f081c5fd39d01bac3b614f033b6dd6da12dbd0d91d7dc2878a364b4771; exit=0; EXPECT=matched; output-sha256=2edf3c3f79588f76fd05529d6a1121b68e5b40177886e20b70952d4541572be1; output-bytes=3253; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] B3: The private GitHub main branch contains the complete approved beta source and preserved history.
  CHECK: node scripts/verify-github.mjs
  EXPECT: NEXTSTEP_GITHUB_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=6250f2e5fba3443de5cda441c0b2296eea606c681a865466b0056d2ae23d946c; exit=0; EXPECT=matched; output-sha256=d8f44b161ce104b71441220cf6b00533ebbfcac110d8f8ad9ee74c5854967052; output-bytes=199; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] B4: The beta is deployed to the existing shared Site with a shared PIN and unchanged browser storage keys, all deployed assets/access checks pass, and the previous protected deployment remains recorded for rollback.
  EVIDENCE: Shared Site version 6 deployed from 2147ae77bd21dfd1dbb80b534f5848a14854975f; deployment appgdep_6aec576d4f2c8191b1bd0dc99dcbe01c. Live verification at 2026-11-05T10:17:05Z passed all 96 assets, PIN retries/session/origin/logout and PDF ranges. See beta-production-http.json, beta-production-worker.json and beta-1-rollback.json. GitHub main contains the exact source.

- [x] B5: Root reviewed child findings, released both exact leases after re-verification, and documented external-link and native-phone limits without claiming untested compatibility.
  EVIDENCE: Both exact child ledgers independently reverified with zero unresolved findings on November 5, 2026. Exact leaf leases released after parent review. All five news findings and the People entry regression were corrected. Four direct-network exceptions are explained in beta-link-decisions.json; native phone rendering, subscription login and third-party certificate availability remain unverified.

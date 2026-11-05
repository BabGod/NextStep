# Gates: Warm crimson design preview

OWNS: web/**, scripts/**, docs/**, GATES-REDESIGN.md, AGENTS.md

Scope: Refine the full UI with crimson line illustrations and warm surrounding surfaces; provide an isolated PIN-protected phone preview and an explicit approval workflow before main or live publication. Preserve application behavior and browser data contracts. Existing delivery gates remain in GATES.md.

- [x] R1: All route and page fixtures pass with no rendered emoji, decorative SVG illustrations, and unchanged profile persistence behavior.
  CHECK: node scripts/verify-redesign.mjs
  EXPECT: NEXTSTEP_REDESIGN_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=7e0de2a2f33c321611eb6dcf019d34cbb2fa979c4016ced07d819ad86ffae04b; exit=0; EXPECT=matched; output-sha256=a54060acbfd36c3e9d1362b44743facc886198d5687307d9e7520607ec696bee; output-bytes=427; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] R2: The generated preview Worker protects every asset and retains four-digit PIN access with unlimited retries.
  CHECK: node scripts/verify-access-gate.mjs
  EXPECT: NEXTSTEP_ACCESS_GATE_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=308ffa0ad928be45c592811c640a2745459e9e8f2f58c62668c13a0e706a58eb; exit=0; EXPECT=matched; output-sha256=87419f9d4ecdc68eab5d2a5b1cd68615f10ce0ae2ca9a4a28d1d79a31cdab65a; output-bytes=566; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

- [x] R3: A separate hosted sample opens behind its PIN; sample identity differs from production and main and live production remain at their baseline.
  EVIDENCE: Preview deployment appgdep_6aec2dfc8b288191ace496ce0aefb1b8 succeeded, source 3e810f19afb068b5502cfdc38f006478a09a4332. Native access state is custom with only the owner allowed; anonymous HTTP returns 401 with sign-in required. Supported private-service diagnostics verified all 94 app assets, PIN access, sessions and PDF ranges at 2026-11-05T07:20:20Z. Production remains version 4 and GitHub main remains 2b586b6d6eb205e3ca48572720befcc6128fd0aa. See docs/verification/design-preview-http.json.

- [ ] R4: The sample is visually reviewed on available browser surfaces, with any unavailable phone rendering explicitly recorded.
  EVIDENCE: Browser Use failed before navigation because saved browser permissions could not be verified. No alternative browser or indirect screenshot workaround was used. The actual private sample is deployed for Braeden to review; phone login, layout and visual approval remain unverified. Automated template checks do not prove rendering.

- [x] R5: The reusable staging process rejects production destinations and documents approval, promotion, rollback and separate sample data; the full bundled Unlazy skill is preserved.
  CHECK: node scripts/verify-preview-workflow.mjs
  EXPECT: NEXTSTEP_PREVIEW_WORKFLOW_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=cefcea977246f447cc795907c82f3b48cfde21744348595aa4b23b8be52f15c8; exit=0; EXPECT=matched; output-sha256=c8629433e26cf970e46c656fd254c3a19c988d47feb86260b9197fdc498d2a13; output-bytes=70; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=2c59a07aa33f/35 entries

Production promotion is outside this preview task and requires Braeden's explicit approval of the sample. Do not push main or deploy the production Site.

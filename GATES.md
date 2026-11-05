# Gates: NextStep repository and iPhone delivery

OWNS: **

Scope: Preserve the current NextStep demo in a portable repository, bundle unlazy, provide a phone-accessible app, and explain and verify the mobile development connection.

GitHub follow-up: migrate the complete source and Git history to BabGod's private GitHub repository, with GitHub as the primary development remote. Keep the existing Site available until replacement hosting is verified. Phone app access remains required by G6.

- [x] G1: The repository contains the original app assets, portable startup and complete unlazy skill without private runtime data.
  CHECK: node scripts/verify-delivery.mjs source
  EXPECT: NEXTSTEP_SOURCE_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=c2694416fc17f1f233b1c5c0d8b1bc5478827d0733fc1d5af9f93e5b4447c00a; exit=0; EXPECT=matched; output-sha256=c0b55ed2e92a0a3d773b2b150be79d11d1eebf7a3d8ce0fcafcaf3d88e8cefd8; output-bytes=62; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [x] G2: The browser app serves its full asset set and phone installation metadata is valid.
  CHECK: node scripts/verify-delivery.mjs web
  EXPECT: NEXTSTEP_WEB_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=47c2d8eebf46e083e48e46ae4c67809c19319de1aa3b35e312f534fdedf63569; exit=0; EXPECT=matched; output-sha256=ccdde925386c8a912abe891edfb68882462beff456b9c2a2e4f1e181d6ffd5f2; output-bytes=41; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [ ] G3: The recovered app works through onboarding, LEAP, resources, documents and calendar in the available browser with a readable phone layout.
  EVIDENCE: pending; Browser Use could not verify saved browser permissions for the preview, before navigation. Current isolated template/logic checks do not prove rendering, interactive UI or iOS behavior.

- [x] G4: The repository is pushed to an authenticated remote and the deployed app has a working HTTPS URL.
  EVIDENCE: private GitHub repository https://github.com/BabGod/NextStep holds the original history and current source; the Sites source mirror is retained for deployment. PIN-protected deployment appgdep_6aebccd47c90819187d35e29475a0bc5 succeeded November 4, 2026 at https://nextstep-braeden-demo.blbabcock03.chatgpt.site. G9 verifies GitHub tree/commit identity; G11 verifies hosted protection.

- [x] G5: The complete app and unlazy export archives contain the verified source with setup and storage limitations documented.
  CHECK: node scripts/verify-delivery.mjs exports
  EXPECT: NEXTSTEP_EXPORTS_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=35bd041f0895d78115118ac03046b020c5c3899b716390ef572142b8ae5b9ccf; exit=0; EXPECT=matched; output-sha256=7dada7398bc41fce51ab0bfb0791f3d0a46277f3e9c8e39ef1a9a3cc583cb032; output-bytes=62; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [x] G6: Braeden can open NextStep in preferred iPhone Chrome and continue this PC project from the iPhone ChatGPT Codex connection.
  EVIDENCE: Braeden confirmed "Yes, NextStep opens" on iPhone Chrome after entering the requested four-digit PIN. His phone screenshot arrived in this PC chat at the local codex-remote-attachments path, and subsequent phone requests changed the PC repository and deployed the requested PIN. This exercises the phone-to-PC development conversation; full feature interactions are still G3.

- [x] G7: All four route templates, per-profile persistence, document validation, reviewed news, calendar/contact serialization and download/share failure handling pass isolated logic fixtures.
  CHECK: node scripts/verify-delivery.mjs features
  EXPECT: NEXTSTEP_FEATURES_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=457a3511089fdf2847f444d47f2e258e3d3d3ef1dc87923b1ed55f9865ad9dec; exit=0; EXPECT=matched; output-sha256=4c7a667e392a8e45a19b1c75f4afffe3e629fe5450728517423c2fdd629f571a; output-bytes=427; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [x] G8: Initial page script bytes are reduced from the recovered baseline while reference PDFs remain byte-identical and directly downloadable.
  CHECK: node scripts/verify-delivery.mjs performance
  EXPECT: NEXTSTEP_STARTUP_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=b6c078f58564682b1b776af0d2a084615ac65fa7bd08919aa28e038ff83b082f; exit=0; EXPECT=matched; output-sha256=9115693ad4b1e3f42e60fc32e8b0e36bc8c585c51d5b5df930347d84d77be7e6; output-bytes=231; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [x] G9: GitHub holds the complete NextStep history in a private BabGod/NextStep repository, and the local primary remote and branch point to that verified repository.
  CHECK: node scripts/verify-github.mjs
  EXPECT: NEXTSTEP_GITHUB_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=6250f2e5fba3443de5cda441c0b2296eea606c681a865466b0056d2ae23d946c; exit=0; EXPECT=matched; output-sha256=66742a7e9b9059496ce9db67ed51274d1c5b4648e8aab0d549e5de6beb294a5f; output-bytes=198; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [x] G10: The server protects every app asset with the requested four-digit PIN and unlimited retries; compatible phone form headers, valid sessions, rejection, expiry, rotation, logout and PDF ranges pass isolated tests without embedded runtime secrets.
  CHECK: node scripts/verify-access-gate.mjs
  EXPECT: NEXTSTEP_ACCESS_GATE_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=308ffa0ad928be45c592811c640a2745459e9e8f2f58c62668c13a0e706a58eb; exit=0; EXPECT=matched; output-sha256=782b7412c164838dea93ae33787cb2c0d85027f03c8fc44eb24b58500cb53ae4; output-bytes=566; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [x] G11: The deployed URL opens the code entry page without ChatGPT sign-in and requires a valid code/session for every app asset, including direct file requests.
  EVIDENCE: deployment appgdep_6aebccd47c90819187d35e29475a0bc5, environment revision 2, succeeded. Fresh anonymous HTTP verification at 2026-11-05T00:25:22Z opened the four-digit numeric PIN form without ChatGPT; ten wrong attempts were rejected before a correct PIN succeeded. All 92 assets remained protected; authenticated bytes/app shell, cookies, origin rejection, tampering, logout and PDF ranges passed. See docs/verification/2026-11-04-http.json. Braeden subsequently confirmed phone startup in G6.

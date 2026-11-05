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
  EVIDENCE: Sites source helper verified push fc16ed330b5e5869aebe68ae1b7f9fe69f30e6fe; private deployment appgdep_6aebbe4b70d88191868f56b61e600d64 returned succeeded on 2026-11-04 at https://nextstep-braeden-demo.blbabcock03.chatgpt.site. No GitHub repository was created.

- [x] G5: The complete app and unlazy export archives contain the verified source with setup and storage limitations documented.
  CHECK: node scripts/verify-delivery.mjs exports
  EXPECT: NEXTSTEP_EXPORTS_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=35bd041f0895d78115118ac03046b020c5c3899b716390ef572142b8ae5b9ccf; exit=0; EXPECT=matched; output-sha256=d1cf5ec2a95234ddb71099d302a5959b027695c993d7a280995b154a9a931113; output-bytes=62; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [ ] G6: Braeden can open NextStep in preferred iPhone Chrome and continue this PC project from the iPhone ChatGPT Codex connection.
  EVIDENCE: pending; Braeden reports pairing should now be connected but the app link returned 404, then the direct sign-in link opened ordinary web ChatGPT. Authenticated service requests verify hosted assets; anonymous requests return a sign-in page and the sign-in route supplies the correct NextStep callback. The landing-page logo links to ordinary ChatGPT while its Continue with ChatGPT button starts Site login; whether this explains the phone behavior is unconfirmed. Actual phone app access and a phone-origin coding turn remain unconfirmed.

- [x] G7: All four route templates, per-profile persistence, document validation, reviewed news, calendar/contact serialization and download/share failure handling pass isolated logic fixtures.
  CHECK: node scripts/verify-delivery.mjs features
  EXPECT: NEXTSTEP_FEATURES_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=457a3511089fdf2847f444d47f2e258e3d3d3ef1dc87923b1ed55f9865ad9dec; exit=0; EXPECT=matched; output-sha256=4c7a667e392a8e45a19b1c75f4afffe3e629fe5450728517423c2fdd629f571a; output-bytes=427; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [x] G8: Initial page script bytes are reduced from the recovered baseline while reference PDFs remain byte-identical and directly downloadable.
  CHECK: node scripts/verify-delivery.mjs performance
  EXPECT: NEXTSTEP_STARTUP_VERIFIED
  EVIDENCE: automatic-evidence=v1; definition-sha256=b6c078f58564682b1b776af0d2a084615ac65fa7bd08919aa28e038ff83b082f; exit=0; EXPECT=matched; output-sha256=202902ff06a11920be1cfc74751185ff3697407b33a2db99c7363deda0070274; output-bytes=231; shell=C:\Windows\system32\cmd.exe; cwd=G:\AI\Documents\Codex\NextStep; path=cd162ee1c813/35 entries

- [ ] G9: GitHub holds the complete NextStep history in a private BabGod/NextStep repository, and the local primary remote and branch point to that verified repository.
  CHECK: node scripts/verify-github.mjs
  EXPECT: NEXTSTEP_GITHUB_VERIFIED
  EVIDENCE: pending; GitHub connector confirms BabGod. PC Git authentication is awaiting device authorization before repository creation and push.

- [ ] G10: The access-code server fails closed and protects every app asset; valid sessions, rejection, expiry, rotation, logout and PDF ranges pass isolated tests without exposing credentials in the bundle.
  CHECK: node scripts/verify-access-gate.mjs
  EXPECT: NEXTSTEP_ACCESS_GATE_VERIFIED
  EVIDENCE: pending implementation.

- [ ] G11: The deployed URL opens the code entry page without ChatGPT sign-in and requires a valid code/session for every app asset, including direct file requests.
  EVIDENCE: pending deployment and fresh anonymous, incorrect-code and valid-code HTTP checks; physical iPhone checks remain separate in G6.

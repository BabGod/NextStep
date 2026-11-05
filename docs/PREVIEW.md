# Preview before publication

Braeden requires approval of the actual sample before changes reach main or the shared app. Unlazy is already fully bundled in `.agents/skills/unlazy/`; use `GATES-REDESIGN.md` for this change and a new scoped ledger for subsequent substantial previews. No app-facing Unlazy chatbot or runtime feature is implied.

Production: https://nextstep-braeden-demo.blbabcock03.chatgpt.site

Design preview: https://nextstep-design-preview.blbabcock03.chatgpt.site

The preview is restricted to Braeden's ChatGPT account, at his explicit request. It also retains the existing server PIN guard. Runtime secrets stay in Sites settings. Its session signing key is separate from production. Do not change the preview audience without a new request.

The different origin keeps preview profiles, documents and dates separate from the shared app. Use synthetic information for review. Preview data is not migrated to production. A tan banner identifies the sample; it is inserted only while staging and is not part of the production source page.

## Repeatable review

1. Work on `codex/warm-design-preview` (or a new `codex/` branch for a later change). Read current status and write observable Unlazy gates. Keep main unchanged.
2. Run the changed-behavior checks and Worker access checks; inspect browser rendering when Browser Use is available. Record the limits when it is not.
3. Run `node scripts/stage-preview.mjs G:/AI/Documents/Codex/NextStep-design-preview`. The destination must already have the exact preview identity in `.openai/hosting.json`; the script refuses production, nested directories, redirected files and stale browser assets. It does not push or deploy.
4. In that preview checkout, build with `node scripts/build-access-gate.mjs`. Use the Sites skill's source helper and a fresh credential for the preview project from `docs/preview-target.json`. Package only the protected Worker. Never use the production Site credential here. Save and deploy the preview version with owner-private access, then verify its access and deployed content using the supported Site service header. Share the preview link for review.
5. Save source to a GitHub review branch if desired. A review-branch push does not alter main or publish the app. Keep preview Git identity and generated banner out of the primary checkout.

## Approval and promotion

After Braeden explicitly approves a specific preview, compare that snapshot with the review branch, resolve any later edits, run the necessary checks, and merge the reviewed source to main. The primary `.openai/hosting.json` must still name production. Rebuild from main without the preview banner. Push GitHub and the production Sites mirror, save the matching artifact, and deploy only that version. Verify the shared app. These are deliberate steps; there is no publish-on-save or publish-on-push automation.

Preserve storage keys/schema unless a separately tested migration is part of the approved update. Visitors see changes on reload/reopen. Existing open pages remain until refreshed.

## Rollback

Retain the last known-good PIN-protected production version and its source SHA before each release. If needed, redeploy that saved protected version and revert the corresponding source change through Git. Never deploy old unprotected static artifacts to a public audience. The current protected baseline is version 4; production main starts this review at `2b586b6d6eb205e3ca48572720befcc6128fd0aa`.

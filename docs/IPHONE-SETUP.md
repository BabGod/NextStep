# NextStep on iPhone

## Use the app

Open https://nextstep-braeden-demo.blbabcock03.chatgpt.site in Chrome on your iPhone (your preferred browser); Safari is also an option. Sign in with the same ChatGPT account when the private Site requests it. Choose a youth/caregiver route, or skip the optional setup. In Chrome, use Share beside the address bar → Add to Home Screen → Add. Choose Open as Web App if offered. Test reopening the icon before relying on it. Saved data belongs to the browser/web-app storage; switching browsers does not transfer it. This has not been tested on your physical iPhone yet.

Google's iPhone instructions: https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DiOS&hl=en

If the private root link shows a 404 before sign-in, open https://nextstep-braeden-demo.blbabcock03.chatgpt.site/signin-with-chatgpt?return_to=%2F in Chrome and choose the same ChatGPT account as the desktop. If an existing Chrome session selects a different account, use an Incognito tab to choose the owning account. This is an authentication troubleshooting step, not a confirmed fix for every 404. Report if the error remains; do not make the app public merely to avoid sign-in.

On November 4, Braeden reported that the direct sign-in link instead opened ordinary web ChatGPT. The private landing page has a ChatGPT logo linking to `https://chatgpt.com/` and a separate **Continue with ChatGPT** sign-in button. Paste the full NextStep URL into Chrome's address bar and use that button if the sign-in page appears. Clicking the logo could explain the report, but this cause is unconfirmed. HTTP inspection confirms that the sign-in route supplies the correct NextStep `/callback` return URL; it does not verify completion on the phone.

## Work on the code from your phone

1. Update ChatGPT on your PC and iPhone and use the same account and workspace.
2. In the desktop app, open Settings → Connections → Control this Mac or PC → Set up/Add, or open codex://settings/connections/computer. Complete the remote-access verification and scan its QR code with the iPhone. Labels may vary by installed version. This setup must be completed by you; no pairing or access grant has been performed by the agent.
3. On iPhone, open Codex (or Remote on versions using that label), select this PC and continue the NextStep chat. Use G:/AI/Documents/Codex/NextStep as the project folder for future coding chats.
4. Keep the PC awake, online and the desktop app running. The app's keep-awake connection setting can help when available. No router port forwarding is needed.
5. Ask: “Use $unlazy to work on NextStep. Read AGENTS.md and docs/STATUS.md. Edit and test the app, then deploy the verified update to its existing private Site.”

The phone is a control surface. Files, shell commands and skills run on the connected PC. An iPad Pro is not required for this workflow. A separate ordinary iPhone ChatGPT chat does not automatically have this PC's source or tools.

## How an update reaches your phone

Phone prompt → connected PC → edit and test source → Git commit/push → deploy the verified Site version → refresh Chrome.

This setup does not automatically deploy on every save or Git push. It also does not synchronize user profiles/documents between PC and phone. Code updates and personal-data synchronization are different features.

Official setup: https://learn.chatgpt.com/docs/remote-connections (read November 4, 2026).

## Physical phone check

- Open the private link and complete sign-in.
- Complete/skip onboarding, open Resources and LEAP, save a sample resource and reopen it.
- Open a reference PDF; test contact and calendar exports before relying on iOS imports.
- Close and reopen Chrome/Home Screen and confirm the sample profile persists.
- Send a follow-up in the connected PC chat from the phone and confirm Codex reads this repository and unlazy.

These actions need the actual iPhone; desktop verification cannot certify them.

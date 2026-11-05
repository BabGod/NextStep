# NextStep on iPhone

## Use the app

App: https://nextstep-braeden-demo.blbabcock03.chatgpt.site. Open it in Chrome on your iPhone, enter the four-digit PIN shared by Braeden, then choose a youth/caregiver route or skip optional setup. PIN entry is live and Braeden confirmed that NextStep opens on his iPhone. No ChatGPT account is needed. Incorrect PIN attempts are unlimited, as requested.

In Chrome, use Share beside the address bar → Add to Home Screen → Add. Choose Open as Web App if offered. Test reopening the icon before relying on it. Browser and Home Screen storage may be separate; saved data does not transfer automatically. Home Screen installation, persistence and file imports still need physical iPhone tests. Google's instructions: https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DiOS&hl=en

An unlocked browser session lasts up to seven days. About this demo → Access settings provides a lock button. Locking does not delete local profiles or documents. Share the code separately from the link; anyone with that code can open the prototype.

Code repository: https://github.com/BabGod/NextStep (private; sign into GitHub as BabGod to browse it). GitHub access and the app access code are separate.

The previous ChatGPT sign-in flow was replaced with server-enforced PIN entry. A separate screenshot showed GitHub's private-repository 404; browsing the source requires signing into GitHub as BabGod. Do not send the old `/signin-with-chatgpt` link as the app entry point.

## Work on the code from your phone

1. Update ChatGPT on your PC and iPhone and use the same account and workspace.
2. In the desktop app, open Settings → Connections → Control this Mac or PC → Set up/Add, or open codex://settings/connections/computer. Complete the remote-access verification and scan its QR code with the iPhone. Labels may vary by installed version. This setup must be completed by you; no pairing or access grant has been performed by the agent.
3. On iPhone, open Codex (or Remote on versions using that label), select this PC and continue the NextStep chat. Use G:/AI/Documents/Codex/NextStep as the project folder for future coding chats.
4. Keep the PC awake, online and the desktop app running. The app's keep-awake connection setting can help when available. No router port forwarding is needed.
5. Ask: “Use $unlazy to work on NextStep. Read AGENTS.md and docs/STATUS.md. Edit and test the app, then deploy the verified update to its existing code-protected Site.”

The phone is a control surface. Files, shell commands and skills run on the connected PC. An iPad Pro is not required for this workflow. A separate ordinary iPhone ChatGPT chat does not automatically have this PC's source or tools.

## How an update reaches your phone

Phone prompt → connected PC → edit and test source → Git commit/push → deploy the verified Site version → refresh Chrome.

This setup does not automatically deploy on every save or Git push. It also does not synchronize user profiles/documents between PC and phone. Code updates and personal-data synchronization are different features.

Official setup: https://learn.chatgpt.com/docs/remote-connections (read November 4, 2026).

## Physical phone check

- Open the app link and enter the shared access code.
- Complete/skip onboarding, open Resources and LEAP, save a sample resource and reopen it.
- Open a reference PDF; test contact and calendar exports before relying on iOS imports.
- Close and reopen Chrome/Home Screen and confirm the sample profile persists.
- Send a follow-up in the connected PC chat from the phone and confirm Codex reads this repository and unlazy.

These actions need the actual iPhone; desktop verification cannot certify them.

The initial PIN form was rejected on the iPhone because no-referrer suppressed its Origin header. The deployed response now uses same-origin. Close any old error page and reopen the app root; do not resubmit a stale page. Braeden confirmed this correction works.

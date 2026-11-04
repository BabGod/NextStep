# NextStep — Colorado DYS resource app demo

Double-click **START-DEMO.cmd** in this folder. It opens the app in its own Edge or Chrome window. No installation is needed on this PC. The launcher also starts the small local helper used for news updates.

All demo files are on the G: AI drive. Use the launcher so its browser profile, document storage, temporary files and default downloads also stay on G:. Opening index.html directly would instead use your normal browser's storage settings.

## Try it

1. Choose one of the four youth/caregiver routes, or skip it.
2. Choose multiple counties on the map or searchable list. Try Denver and Douglas.
3. Choose DYS facilities and GAL names. Every setup screen has Skip. The parent/guardian detention route has eight screens and omits additional requirements and Making it work; the other routes have ten.
4. Choose a service community and priorities, then open your resources.
5. Save a resource. Add a second profile to see that its saved items are separate.
6. Use My documents with a sample file, save a local message draft, and use Get my records to find the right starting point.
7. Close and reopen with START-DEMO.cmd to continue with the same data.

Use My profile to edit previous answers. Case labels can distinguish multiple cases in the same county. Case and service locations are separate.

## What is connected

Resource links open real official or nonprofit websites and need internet access. The app itself, including the county map, works offline. Local profiles, documents and drafts persist in the dedicated browser profile.

The message feature saves drafts locally; it does not send them. The records feature points to the court, DYS or defense counsel as appropriate; it does not prepare, submit or retrieve records. Try the demo with sample documents: there is no sign-in, encryption vault, agency integration or cloud backup. Profile switching separates information for organization, not access control.

This is a PC concept demo for the future Android app, not an APK or an official OCR/DYS product.

## Storage

- App: outputs/dys-demo/ on G:
- Browser profile and file storage: G:/AI/AppData/NextStep-DYS-Demo/profile/
- Browser cache and temporary data: G:/AI/AppData/NextStep-DYS-Demo/
- Default downloads: outputs/demo-downloads/ on G:
- Tests, screenshots, research and scripts: work/ on G:

Do not clear the dedicated browser profile if you want to keep sample profiles and documents. Download files you want to retain independently. The launcher stops if copied away from G:\AI to prevent accidentally using another drive.

## Sources and design

County districts: Colorado Judicial Branch, including the current 18th and 23rd districts. County geometry: US Atlas (Census-derived), embedded locally. DYS center data and OCR FY2027 appointment lists were reviewed September 26, 2026; local copies and extraction scripts are in work/sources/.

GAL names are suggestions from relevant appointment categories, not verified assignments. Current lists may omit past GALs; manual entry is available. Source lists retain county-specific and conflict rules. Regional facility suggestions are for navigation and never exclude other DYS centers.

Resource ordering responds to audience, priorities, selected resource topics, transition timing and service location. Age, language and interests are saved as planning preferences; this version does not assert age eligibility or translate provider information. Local coverage is a small demonstration catalog, not an exhaustive Colorado service directory.

Braeden is a LEAP member and helped write the Transition to Adulthood Checklist. That work helped establish this app's direction. The app provides direction to resources, documents and contacts.



## Consequences of Adjudication packet

The original 67-page Colorado State Public Defender packet supplied by Braeden is included at resources/Consequences-of-Adjudication-2019-Edition.pdf, unchanged. It is clearly labeled 2019 edition because the document does not include later legal changes. Find it as a regular card in Explore resources; it can also appear among matched resources and in Saved resources when bookmarked. The card opens its in-app summary, where Open PDF and Download PDF actions work offline. There are no onboarding or pinned dashboard packet panels.

The additional resource topic is now labeled “Sexually aggravated.” Existing selections under the earlier label are preserved during upgrade.

## Presentation update for Chris Henderson

The interface uses a maroon-and-white palette and the original OCR logo assets from coloradochildrep.org. The OCR mark is used for the browser/app icon. The source image artwork is unchanged. This remains a review prototype, with working local tools and existing profile data preserved.

## Parent/guardian detention route

The additional requirements and Making it work screens are omitted from this route, including Back navigation and My profile editing. Progress shows eight steps. Priorities leads directly to profile review. Existing profiles saved on the removed additional-requirements screen resume at community/location; those saved on Making it work resume at review. Previously saved topic choices and access needs are preserved for later route changes but do not affect recommendations on this route. Other youth and caregiver routes keep both optional screens.

The priorities page for detention parents offers only “An advocate or mentor” and “Case records.” Either or both may be selected, and Skip remains available. Earlier selections from other categories are preserved for route changes, but are excluded from this route’s profile summary, dashboard priority labels and resource ranking.

## Detained-parent resource catalog

This route excludes OCR youth resources, Urban Peak, 2-1-1, the transition checklist, health coverage, education transition, work and requirements-explanation cards across recommendations, Explore, search and Saved. Existing bookmarks are retained if the profile later changes routes. Other routes keep their existing catalogs.

The DYS family card now focuses on Family Advisory Councils and family support groups, using the supplied CDHS families page. Friends for Youth’s mentoring/family advocacy programs are included. The MENTOR Colorado directory has been replaced by Royal Rise, HALO Youth Reentry and Denver Area Youth for Christ. Friends for Youth is labeled Denver metro; families should confirm current service area, referrals and whether support can begin during detention. These additions appear in the detained-parent route. Filters now offer Family involvement, Advocacy & mentors and Records.

Provider sources reviewed September 26, 2026; research and limitations are recorded in work/detained-parent-resource-research.md.


## Resource summary pages

All 12 detained-parent cards open dedicated in-app pages with a snapshot, next steps, published contacts, forms/documents and provider links. Shared resources use the same summary pages in other profiles. All 20 resource cards now use the same summary pattern across the four routes.

The detail page preserves the originating search/filter and bookmark state, supports browser Back/Forward and reload, and uses selected case districts/facilities to show relevant official links. Phone/email links hand off to the user’s configured apps. Referrals and forms open on the provider’s site; the demo does not submit them.

YFC is explicitly identified as Christian and voluntary. Provider coverage, current detention-facility access and openings must be confirmed directly. The DYS family handbook link is labeled fifth edition (2020). Provider forms and unbundled PDFs require internet. The 2019 adjudication packet, December 2024 DYS youth handbook and all 23 OCR FY2027 district directory PDFs are bundled for offline reading/downloading. The original 12 summaries were reviewed September 26, 2026; the eight additional summaries were reviewed October 13, 2026.


## Automatic documents for detained parents

The dashboard shows a compact matched-document overview; My documents holds the full collection, and Explore provides a library shortcut. Current or unspecified selected facilities populate the youth handbook; facilities marked Stayed before are excluded. All 12 official facility pages currently link the same December 2024 DYS handbook (21 PDF pages), so it appears once with the matching facility names. This is the publicly linked DYS handbook, not a claim that every center has identical local rules or supplements.

Case counties populate one original OCR appointment/contact directory PDF per unique judicial district, covering all 23 districts. Resource-location counties do not affect these documents. Each document has a dedicated summary, first-page preview, full original PDF, offline download and live source link. Source copies checked September 26, 2026. PDFs are unchanged; asset scripts load only when downloading.

The collection updates when selections or profiles change and remains separate from personally uploaded files. No account or additional form is required. Skipped selections show optional links to the relevant profile question; manually entered unrecognized facilities point to the official directory. These automatic documents are limited to the detained-parent route.


## FAQ and responsive interface update

The detained-parent dashboard gives the DYS FAQ a prominent entry. The in-app FAQ guide includes five expandable questions, an explicit statewide/online label, the original DYS FAQ link and current or unspecified selected facility links. It can be searched and saved like other resources. No facility FAQ PDF is invented or presented as available offline. Source audit: work/dys-faq-research.md and work/faq-research/.

The home screen now presents a compact document overview and three recommendations; full resource descriptions and all PDFs remain in their dedicated collections. Maroon feature panels, clearer spacing and consistent controls carry across the app. Phone layouts use a six-item bottom navigation with a More sheet for Saved, Records, Profile and switching profiles. The sheet supports keyboard focus, Escape and return focus. Safe-area spacing, 16px inputs and touch controls support a future iOS/Android interface; native builds and platform integration are still future work.


September 26: Removed “Connect with other parents” (Circle of Parents Colorado) from the catalog, detail pages and About sources at Braeden’s request. Old saved IDs cannot surface the retired resource.


## People contact update

Selected GALs now appear as contact cards with public phone and email details from the bundled OCR FY2027 directories, linked to the exact source page. All 139 selectable GAL entries, including the El Paso GAL office, are covered. These selections remain associated with their own profile.

Use Add to People beside a resource contact to keep its name, available phone/email, address, hours and source website in the active profile. Selected facility links can also be saved; website-only entries clearly direct users to the current contact page. Saved contacts survive reopening, prevent duplicates, and can be removed and re-added. Call/email links open the user’s configured apps; Draft a message only saves a local draft. The demo does not send messages.


September 26: Removed the Prepare a request form and request-draft download from Get my records. The page now focuses on the retained Find the right starting point guidance, official court/DYS links and discovery/defense-file directions.

## Calendar and device sharing

Calendar is available on every route and in the desktop sidebar / phone navigation. Add all-day or timed dates, choose an optional date range, add a location and notes, and edit or remove entries. Undo restores the last removal while staying in the current session/profile. Each profile keeps its own dates after reopening. Timed events use Mountain time (Colorado).

Use in my calendar opens a Google Calendar review form or downloads an .ics file for Apple/other calendar import. Export all dates downloads the active profile's collection. Optional reminders are included in calendar files and are handled by the receiving calendar; the PC demo does not schedule alerts. Exported copies do not stay synchronized with later edits or removals.

People now has Share contact on saved GAL/resource/manual contact cards and Download contacts for a combined .vcf file. Available contact details and public sources are included; profile/case data and message drafts are excluded. Compatible browsers use the OS file-share sheet, with download fallback. The person chooses whether and where to import a card.

Automatic Apple/Google device-calendar sync and direct native contact insertion are planned for the mobile builds. MOBILE-INTEGRATION.md and native-integration.d.ts describe the platform permissions, account/calendar selection, stable identity, update/conflict handling and contact-review flow. They do not claim an installed native adapter or a connected account in this PC demo.



## October 13, 2026 — complete resource guides and GAL Resources

All 20 curated resource cards now open their own in-app summary with an overview, practical next steps, source links, documents and relevant contacts. Eight new summaries complete the youth and commitment routes. Add to People preserves public contact information in the active profile. The DYS facility directory link was updated after its former URL returned 404. Original document editions remain labeled; newly linked PDFs require internet, while the existing packet, handbook and district PDFs stay available offline.

GAL Resources is a dedicated desktop tab, also available under More on phones. Seven searchable references cover GAL/defense/CFY roles, GAL communication and confidentiality, detention hearings, records access, expungement, return to school, and whether a GAL appointment continues. References contain exact selected excerpts from the 2026 Colorado statutes and the current CJD 04-06, with scope notes, full sources, documents, questions and contact actions. Copy or download a public text reference without profile or case data. This remains resource information and is not a determination of eligibility, appointments or legal advice for a case.

The resource interface has clearer card contents, overview/document/contact shortcuts and a consistent maroon-and-white layout at phone, tablet and desktop widths. Calendar and contacts remain exports/handoffs, not live device sync. Existing profile data is not migrated to another drive or reset.

Research: work/oct13-catalog and work/oct13-legal. Isolated browser evidence: work/oct13-update/evidence. Paid-development and ongoing-role meeting notes: ../chris-payment-proposal.md. Scope and acceptance ledger: .unlazy/oct13-resources in the project root.


## October 14, 2026 — repaired links and reviewed News

The resource audit checks final destinations and document content, including the facility links, all four tracks, GAL references and PDF downloads. Former center pages that now use Mount View or Lookout Mountain are labeled with their current destination. Stored facility IDs and saved profiles are preserved; saved resource contacts receive the corrected URLs when the app opens. The original bundled PDF editions are unchanged. Audit evidence: work/oct14-links/REVIEW.md and report.json.

News is available in the desktop sidebar and under More on phones. It presents a scrollable list with original publication dates, source names, summaries, source links, search, topic/source filters and refresh. It covers selected CDHS/DYS, OCR and Colorado Division of Criminal Justice announcements, not every article published across Colorado. Older announcements remain dated as originally published.

**Publication rule: no individual youth cases or case details.** Only agency, program, facility, policy and general resource announcements reviewed in full may appear. Each approved article is bound to its exact URL, title, publication date, summary and full-body content hash. New or changed articles stay out until reviewed; future publication is deliberately not unrestricted automatic syndication. No personal youth stories, alleged offenses or individual case outcomes belong in this feed. Browser cache, seed and news service enforce the same review policy.

Use START-DEMO.cmd or the existing desktop shortcut to start the app and its small public-news helper. The app retains its original file URL and browser profile. The helper listens only on 127.0.0.1:18767, retrieves fixed public sources, stores public news under G:/AI/AppData/NextStep-DYS-Demo/news and exits after 15 minutes without API requests. It receives no case/profile/contact/calendar data. The current Node runtime is reused; no dependency or system service is installed. Stop/remove the helper by closing its process and removing the news startup block from launch.ps1; the offline app still works.

Refresh checks the approved articles and discovers candidates for editorial review. It preserves a reviewed saved edition during source outages and reports partial failures. Definitively changed articles are removed pending review. A successful source check is not a new publication date. Opening index.html directly without the desktop launcher can still show the bundled/saved edition, but cannot start the helper. For future mobile builds, the same publication rules will need a hosted editorial service; this PC helper is not an iOS/Android background service.

Verification uses isolated browser profiles on G, covering all routes, actual document downloads, contact identity, Calendar, GAL references, News filters and failure states. No sample records are written into the active user profile.


## October 14 — current news correction

News now includes independently reported DYS/CDHS leadership changes and current juvenile-policy/public-meeting updates. The earlier stale edition has been replaced. Publications older than 90 days expire; the editorial review date is distinct from source refresh, with a review-due message after seven days. New or changed articles require full-body editorial review before publication. See work/oct14-current-news/README.md and its acceptance evidence.


## October 14, 2026 — News audience preference and replacement

Keep gun-violence coverage out of the News tab until Braeden explicitly revisits it after audience feedback. The removed Casey gun-violence item must not be restored from older seeds or approvals. No individual youth case stories remain the standing rule.

Latest approved edition and builder: work/dys-news-replacement/editorial-review.json and work/dys-news-replacement/build-seed.cjs. Replaces that item with NCYL’s October 8 Colorado Youth Justice Collaborative advocacy update, retaining ten stories. Prior news folders are historical evidence, not current publication input.

## October 14 — News cards and summaries

News now uses responsive square cards: three columns on wide desktop screens, two on tablet-sized layouts, and one readable column on phones. Cards open an in-app summary with the complete publisher headline, approved summary, publication date, source, coverage, source type and a separate original-source link. Back preserves filters, scroll position and keyboard focus. Summary URLs support reload and browser Back/Forward. Offline summaries use the reviewed local edition; withdrawn or expired stories show an unavailable page.

Presentation labels live in `news-presentation.js`, bound to the approved article URL. When adding future stories, supply a concise card headline and verify narrow-screen layout. The original source headline and approved summary remain in `news-data.js`. IDs are taken from the local approved edition, not from refresh responses.

Photos and illustrations are deferred at Braeden's request. None were added to the News interface. This update does not change the approved news edition or the exclusions for individual youth cases and gun-violence coverage.

Verification: `node work/news-cards/verify-content.cjs` and `node work/news-cards/verify-ui.cjs` from the project root. Evidence and screenshots are under `work/news-cards/evidence/`. Original-source navigation is tested with a popup fixture; the source URLs are unchanged from the previously reviewed edition. Older list-layout screenshot tests are historical and their selectors no longer describe the News grid.

News tiles now include two complete preview sentences from the reviewed summary. Preview text is stored with each URL-bound presentation entry and remains fully visible without line clamping, including on narrow phone screens.

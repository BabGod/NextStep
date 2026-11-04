# Calendar and device contacts — mobile implementation handoff

Prepared September 26, 2026 for Braeden's NextStep DYS prototype.

## What is implemented now

The offline PC demo has a Calendar tab for every profile. Dates can be added, edited, removed and restored immediately with Undo. Each event stores a stable ID, created/updated timestamps, revision, date range, optional times, type, location, notes and calendar reminder. Timed dates use America/Denver; all-day entries remain date-only. A month view, day filtering and All dates view use only the active profile's events.

The Calendar exports one event or the full profile collection as RFC 5545 .ics. All-day export ends are exclusive. Timed entries export UTC instants calculated for Mountain time, including seasonal offset changes. The editor rejects invalid dates, end-before-start, nonexistent spring-forward times and ambiguous fall-back times. Calendar reminders are optional VALARM records. The PC demo schedules no notifications.

The Google Calendar action opens a prefilled event for the person to review/save; it does not claim that a remote save occurred. Calendar files and this handoff are copies, not ongoing sync. Google’s web compose URL is a convenience link, not the authenticated Calendar API. The portable .ics file remains available if the handoff is unsupported.

People exports individual contact cards and all current-profile contacts as vCard 3.0 .vcf. Available public phone, email, address, hours and source link are included. Case data, profile role, GAL assignment status and message drafts are omitted. On compatible browsers, Share contact opens the OS file share sheet; otherwise it downloads a .vcf. Download contacts is always an explicit file-export fallback. No contact is silently inserted into a device address book.

Implementation: device-formats.js holds portable serializers; app.js holds screens and profile persistence. native-integration.d.ts defines the future native boundary. That declaration is a contract, not an installed native plugin. Existing profiles initialize events without resetting their prior information.

## Native calendar connection

Use a user-selected calendar on the device so the person can choose an iCloud calendar on iOS or a Google-account calendar supported by the device. A local-only calendar must be labeled as local. Do not call it cloud-synced merely because a local save succeeds.

On iOS, EventKit / EventKitUI supports user-reviewed event insertion. For ongoing read/update reconciliation, implement full event access with the current purpose string and permission flow. A one-time editor insertion or write-only permission must not be represented as two-way synchronization. Keep denial/cancellation recoverable and offer exports. See [Apple EventKit access guidance](https://developer.apple.com/documentation/eventkit/accessing-calendar-using-eventkit-and-eventkitui). Copies of the official Markdown documentation used for this handoff are in work/device-integration-research/.

On Android, Calendar Provider offers calendar/event records and insertion/editing intents. User-reviewed insert intents can add events without broad calendar access; direct reads/writes for reconciliation require the relevant calendar permissions. A Google account's configured device sync handles its provider calendar; never create an app-specific imitation of that sync status. See [Android Calendar Provider](https://developer.android.com/identity/providers/calendar-provider).

If a later web/cloud version needs direct Google synchronization, register the application's OAuth client and use appropriate Calendar API scopes. Keep tokens in platform secure storage, never in this demo's localStorage. Use incremental sync and handle expired tokens with a scoped full refresh. See [Google incremental synchronization](https://developers.google.com/workspace/calendar/api/guides/sync). This project currently has no registered OAuth client, cloud backend, iOS project, Android project or connected account.

## Identity, edits and offline behavior

Scope every event link by profile ID, local event ID, destination account/calendar and external event ID. Preserve app-owned event identity and provider version; never deduplicate by title alone. Maintain a local revision and a durable outbox before implementing native sync.

After consent, save only events the user explicitly chooses to connect. Retry offline writes idempotently. Show pending/error states without claiming success. Reconcile linked app events on foreground and provider-change notifications. If both sides changed since the last successful sync, show the two versions for a choice instead of overwriting either silently. If the provider deleted a linked event, ask whether to restore or remove the link. Do not recreate deleted events automatically.

When a connected event is deleted in the app, offer removal of its linked calendar copy and keep a tombstone until confirmed. Disconnect preserves device copies by default and removes credentials/links for that profile. Switching youth/caregiver profiles never changes the destination or queue of another profile. Do not import the person's unrelated appointments into the DYS profile.

## Device contacts

On iOS, use ContactsUI's new-contact editor populated from the public contact payload, or a vCard share/import fallback. On Android, use the contact insert/edit intent so the person reviews the destination and details. A canceled editor is not a saved contact. Do not claim automatic updates to contacts after exporting them.

Sources: [Apple ContactsUI](https://developer.apple.com/documentation/contactsui/cncontactviewcontroller), [Android contact intents](https://developer.android.com/identity/providers/contacts-provider/modify-data), [Apple vCard import](https://support.apple.com/guide/iphone/import-contacts-iph356499f31/ios), [Google vCard import](https://support.google.com/contacts/answer/15147365).

## Mobile release checks still required

Real iPhone and Android tests must confirm account selection, allowed/denied/revoked permissions, OS editor cancellation, same-ID retries, edit/delete conflicts, offline recovery, reminders and account removal. Test with iCloud and Google destinations, including a Google account on an iPhone. Test contact import for individual and multiple cards, Unicode names, long email addresses, shared office numbers and existing duplicates. These device/provider checks have not been run in the PC demo.

Current verification covers local persistence, profile isolation, event editing/removal/Undo, DST and date validation, export bytes, stable event IDs, text/UTF-8 encoding and a simulated OS-share success/cancellation. It does not verify actual provider account synchronization.

Format and import references: [RFC 5545](https://www.rfc-editor.org/rfc/rfc5545), [vCard 3.0 RFC 2426](https://www.rfc-editor.org/rfc/rfc2426), [Google Calendar imports](https://support.google.com/calendar/answer/37118), [Apple Calendar imports](https://support.apple.com/guide/calendar/import-or-export-calendars-icl1023/mac).


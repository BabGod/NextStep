/**
 * Native implementation contract for the planned iOS / Android apps.
 * This file declares the boundary; the PC demo does not implement native sync.
 * Do not display "connected" until permissions and destination are confirmed.
 */
export interface ImportantDate {
  id: string;
  title: string;
  category: string;
  startDate: string; // YYYY-MM-DD in timeZone; all-day dates are date-only
  endDate: string; // inclusive UI end; provider payload must use exclusive end
  allDay: boolean;
  startTime: string;
  endTime: string;
  timeZone: 'America/Denver';
  startUtc: string | null;
  endUtc: string | null;
  location: string;
  notes: string;
  reminderMinutes: 15 | 60 | 1440 | 10080 | null;
  createdAt: string;
  updatedAt: string;
  revision: number;
}
export interface CalendarDestination {
  calendarId: string;
  accountId: string;
  accountKind: 'icloud' | 'google' | 'other' | 'local';
  name: string;
  writable: boolean;
}
export interface EventLink {
  profileId: string;
  localEventId: string;
  destination: CalendarDestination;
  externalEventId: string;
  externalVersion: string;
  lastLocalRevision: number;
  lastSyncedAt: string;
}
export type SyncResult =
  | { status: 'saved'; link: EventLink }
  | { status: 'permission-denied' | 'offline' | 'unavailable'; message: string }
  | { status: 'conflict'; local: ImportantDate; remote: ImportantDate; link: EventLink }
  | { status: 'remote-deleted'; link: EventLink };
export interface DeviceContact {
  id: string;
  label: string;
  familyName?: string;
  givenName?: string;
  phones: string[];
  emails: string[];
  address?: string;
  sourceUrl?: string;
  hours?: string;
}
export interface NativeCalendarAdapter {
  // User-invoked connect. A canceled chooser is not an authorized connection.
  chooseDestination(): Promise<CalendarDestination | null>;
  // Query only app-owned linked events after access is granted.
  readLinkedEvents(links: EventLink[]): Promise<Array<{ link: EventLink; event: ImportantDate | null }>>;
  // Stable local id / destination pair makes retries idempotent.
  upsert(profileId: string, event: ImportantDate, destination: CalendarDestination, prior?: EventLink): Promise<SyncResult>;
  // Caller has separately confirmed removing a linked device copy.
  removeLinkedEvent(link: EventLink): Promise<{ status: 'removed' | 'permission-denied' | 'offline' | 'conflict' }>;
  disconnect(profileId: string): Promise<void>; // Keep device copies unless explicitly chosen otherwise.
}
export interface NativeContactAdapter {
  // Present the OS editor for user review. Do not upload the device address book.
  presentContactEditor(contact: DeviceContact): Promise<
    { status: 'saved'; externalContactId?: string } | { status: 'cancelled' | 'unavailable' }
  >;
}


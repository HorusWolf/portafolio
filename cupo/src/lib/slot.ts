/**
 * Availability is a pure function. No database, no clock, no framework.
 * That makes the most fragile part of a booking system trivial to test.
 */

export type BusyInterval = { start: Date; end: Date };

export type Slot = {
  /** ISO instant, safe to store and compare. */
  start: string;
  /** Human label in the tenant's time zone, e.g. "09:40". */
  label: string;
};

export type GenerateSlotsInput = {
  /** Calendar date in the tenant time zone, YYYY-MM-DD. */
  date: string;
  timeZone: string;
  openMinute: number;
  closeMinute: number;
  duration: number;
  buffer: number;
  /** Existing appointments for one staff member. Defaults to none. */
  busy?: BusyInterval[];
  now?: Date;
  leadMinutes?: number;
  step?: number;
};

const DAY_MS = 86_400_000;

export function isValidDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/** Offset of a time zone at a given instant, in minutes east of UTC. */
export function getTimeZoneOffsetMinutes(timeZone: string, instant: Date): number {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const parts = formatter.formatToParts(instant);
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);

  const asUtc = Date.UTC(
    pick("year"),
    pick("month") - 1,
    pick("day"),
    pick("hour"),
    pick("minute"),
    pick("second"),
  );

  return (asUtc - instant.getTime()) / 60_000;
}

/** Converts a wall-clock date/time in a time zone to the corresponding UTC instant. */
export function zonedTimeToUtc(date: string, minutes: number, timeZone: string): Date {
  const [year, month, day] = date.split("-").map(Number);
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const guess = Date.UTC(year, month - 1, day, hour, minute);

  // Two passes handle offsets around DST boundaries correctly.
  const firstOffset = getTimeZoneOffsetMinutes(timeZone, new Date(guess));
  const adjusted = guess - firstOffset * 60_000;
  const secondOffset = getTimeZoneOffsetMinutes(timeZone, new Date(adjusted));

  return new Date(guess - secondOffset * 60_000);
}

export function formatMinute(minutes: number): string {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function todayInTimeZone(timeZone: string, now = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now);
}

export function addDays(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day) + days * DAY_MS);
  return next.toISOString().slice(0, 10);
}

export function generateSlots({
  date,
  timeZone,
  openMinute,
  closeMinute,
  duration,
  buffer,
  busy = [],
  now = new Date(),
  leadMinutes = 30,
  step,
}: GenerateSlotsInput): Slot[] {
  if (!isValidDateString(date)) return [];
  if (duration <= 0 || closeMinute <= openMinute) return [];

  const interval = Math.max(step ?? duration + buffer, 5);
  const earliest = now.getTime() + leadMinutes * 60_000;
  const slots: Slot[] = [];

  for (let start = openMinute; start + duration <= closeMinute; start += interval) {
    const startDate = zonedTimeToUtc(date, start, timeZone);
    const endDate = new Date(startDate.getTime() + (duration + buffer) * 60_000);

    if (startDate.getTime() < earliest) continue;

    const overlaps = busy.some(
      (item) =>
        startDate.getTime() < item.end.getTime() + buffer * 60_000 &&
        endDate.getTime() > item.start.getTime(),
    );

    if (overlaps) continue;

    slots.push({
      start: startDate.toISOString(),
      label: formatMinute(start),
    });
  }

  return slots;
}

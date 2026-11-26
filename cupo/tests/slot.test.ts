import { describe, expect, it } from "vitest";
import {
  addDays,
  formatMinute,
  generateSlots,
  getTimeZoneOffsetMinutes,
  isValidDateString,
  todayInTimeZone,
  zonedTimeToUtc,
} from "../src/lib/slot";

const base = {
  timeZone: "America/Managua",
  openMinute: 540, // 09:00
  closeMinute: 1080, // 18:00
  duration: 30,
  buffer: 10,
  date: "2026-03-10",
  now: new Date("2026-03-10T12:00:00Z"), // 06:00 in Managua
};

describe("time zone conversion", () => {
  it("maps 09:00 in Managua to 15:00 UTC", () => {
    const utc = zonedTimeToUtc("2026-03-10", 540, "America/Managua");
    expect(utc.toISOString()).toBe("2026-03-10T15:00:00.000Z");
  });

  it("reports the correct offset", () => {
    expect(getTimeZoneOffsetMinutes("America/Managua", new Date("2026-03-10T12:00:00Z"))).toBe(-360);
  });

  it("handles DST boundaries in other zones", () => {
    // New York is UTC-5 in January and UTC-4 in July.
    expect(getTimeZoneOffsetMinutes("America/New_York", new Date("2026-01-15T12:00:00Z"))).toBe(-300);
    expect(getTimeZoneOffsetMinutes("America/New_York", new Date("2026-07-15T12:00:00Z"))).toBe(-240);
  });

  it("builds the local calendar date for a zone", () => {
    expect(todayInTimeZone("America/Managua", new Date("2026-03-11T03:00:00Z"))).toBe("2026-03-10");
  });
});

describe("generateSlots", () => {
  it("creates back-to-back slots that fit the business hours", () => {
    const slots = generateSlots(base);
    expect(slots).toHaveLength(13);
    expect(slots[0].label).toBe("09:00");
    expect(slots.at(-1)?.label).toBe("17:00");
  });

  it("keeps the last slot inside closing time once the buffer is added", () => {
    const slots = generateSlots(base);
    const last = new Date(slots.at(-1)!.start);
    const end = new Date(last.getTime() + (base.duration + base.buffer) * 60_000);
    const close = zonedTimeToUtc(base.date, base.closeMinute, base.timeZone);
    expect(end.getTime()).toBeLessThanOrEqual(close.getTime());
  });

  it("removes slots that collide with an appointment", () => {
    const busyStart = zonedTimeToUtc(base.date, 600, base.timeZone); // 10:00
    const slots = generateSlots({
      ...base,
      busy: [{ start: busyStart, end: new Date(busyStart.getTime() + 30 * 60_000) }],
    });

    expect(slots.some((slot) => slot.label === "10:00")).toBe(false);
    expect(slots.some((slot) => slot.label === "10:20")).toBe(false);
    expect(slots.some((slot) => slot.label === "11:00")).toBe(true);
  });

  it("protects the buffer after an appointment", () => {
    const busyStart = zonedTimeToUtc(base.date, 600, base.timeZone);
    const slots = generateSlots({
      ...base,
      busy: [{ start: busyStart, end: new Date(busyStart.getTime() + 60 * 60_000) }],
    });
    // 11:00 is inside the appointment, 11:40 respects the 11:00 + 10 minute buffer.
    expect(slots.some((slot) => slot.label === "11:00")).toBe(false);
    expect(slots.some((slot) => slot.label === "11:40")).toBe(true);
  });

  it("drops slots that are too close to now", () => {
    const slots = generateSlots({
      ...base,
      now: new Date("2026-03-10T16:20:00Z"), // 10:20 in Managua
      leadMinutes: 30,
    });
    expect(slots[0].label).toBe("11:00");
  });

  it("returns nothing for malformed dates", () => {
    expect(generateSlots({ ...base, date: "2026-02-31" })).toEqual([]);
  });

  it("returns nothing when the service does not fit", () => {
    expect(generateSlots({ ...base, duration: 600 })).toEqual([]);
  });
});

describe("date helpers", () => {
  it("validates calendar dates", () => {
    expect(isValidDateString("2026-02-28")).toBe(true);
    expect(isValidDateString("2026-13-01")).toBe(false);
    expect(isValidDateString("10/03/2026")).toBe(false);
  });

  it("adds days across month boundaries", () => {
    expect(addDays("2026-01-30", 3)).toBe("2026-02-02");
  });

  it("formats minutes as HH:mm", () => {
    expect(formatMinute(0)).toBe("00:00");
    expect(formatMinute(545)).toBe("09:05");
  });
});

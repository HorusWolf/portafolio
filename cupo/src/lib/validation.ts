import { z } from "zod";
import { isValidDateString } from "./slot";

export const loginSchema = z.object({
  email: z.email().max(200),
  password: z.string().min(8).max(200),
});

export const serviceSchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(240).optional().default(""),
  duration: z.coerce.number().int().min(10).max(240),
  price: z.coerce.number().min(0).max(10_000),
});

export const settingsSchema = z.object({
  name: z.string().trim().min(2).max(80),
  timezone: z
    .string()
    .trim()
    .min(3)
    .max(64)
    .refine((value) => {
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: value });
        return true;
      } catch {
        return false;
      }
    }, "Invalid time zone"),
  open: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  close: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  buffer: z.coerce.number().int().min(0).max(120),
});

export const bookingSchema = z.object({
  slug: z.string().trim().min(2).max(80),
  serviceId: z.uuid(),
  staffId: z.uuid(),
  date: z.string().refine(isValidDateString, "Invalid date"),
  start: z.iso.datetime(),
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(30),
  email: z.union([z.email(), z.literal("")]).optional().default(""),
  notes: z.string().trim().max(500).optional().default(""),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export function toMinutes(value: string): number {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

export function fromMinutes(value: number): string {
  return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;
}

export function priceToCents(value: number): number {
  return Math.round(value * 100);
}

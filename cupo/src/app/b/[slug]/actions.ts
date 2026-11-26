"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { insertBooking } from "@/lib/booking";
import { getBusyIntervals, getServices, getStaff, getTenantBySlug } from "@/lib/queries";
import { generateSlots, isValidDateString, zonedTimeToUtc } from "@/lib/slot";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { bookingSchema } from "@/lib/validation";

export type SlotOption = {
  start: string;
  label: string;
  staffId: string;
  staffName: string;
};

export type SlotsResult = {
  slots: SlotOption[];
  error?: string;
};

const slotsSchema = z.object({
  slug: z.string().trim().min(2).max(80),
  serviceId: z.uuid(),
  date: z.string().refine(isValidDateString),
});

export async function getSlotsAction(input: {
  slug: string;
  serviceId: string;
  date: string;
}): Promise<SlotsResult> {
  const parsed = slotsSchema.safeParse(input);
  if (!parsed.success) return { slots: [], error: "Solicitud inválida." };

  const tenant = await getTenantBySlug(parsed.data.slug);
  if (!tenant) return { slots: [], error: "Negocio no encontrado." };

  const [services, staff] = await Promise.all([
    getServices(tenant.id, true),
    getStaff(tenant.id, true),
  ]);

  const service = services.find((item) => item.id === parsed.data.serviceId);
  if (!service) return { slots: [], error: "Servicio no disponible." };

  const dayStart = zonedTimeToUtc(parsed.data.date, 0, tenant.timezone);
  const dayEnd = new Date(dayStart.getTime() + 26 * 60 * 60 * 1000);

  const perStaff = await Promise.all(
    staff.map(async (member) => {
      const busy = await getBusyIntervals(tenant.id, member.id, dayStart, dayEnd);
      return generateSlots({
        date: parsed.data.date,
        timeZone: tenant.timezone,
        openMinute: tenant.open_minute,
        closeMinute: tenant.close_minute,
        duration: service.duration,
        buffer: tenant.slot_buffer,
        busy,
        step: 10,
      }).map((slot) => ({
        ...slot,
        staffId: member.id,
        staffName: member.name,
      }));
    }),
  );

  // Merge staff availability: the same clock time is one option for the customer.
  const byStart = new Map<string, SlotOption>();
  for (const slot of perStaff.flat()) {
    if (!byStart.has(slot.start)) byStart.set(slot.start, slot);
  }

  return { slots: [...byStart.values()].sort((a, b) => a.start.localeCompare(b.start)) };
}

export type BookingState = {
  ok: boolean;
  error?: string;
  booking?: {
    id: string;
    startsAt: string;
    label: string;
    serviceName: string;
    staffName: string;
    customerName: string;
  };
};

export async function createBookingAction(
  _previous: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const requestHeaders = await headers();
  if (rateLimit(`booking:${clientIp(requestHeaders)}`, 8, 10 * 60_000)) {
    return { ok: false, error: "Demasiados intentos. Espera unos minutos." };
  }

  const parsed = bookingSchema.safeParse({
    slug: formData.get("slug"),
    serviceId: formData.get("serviceId"),
    staffId: formData.get("staffId"),
    date: formData.get("date"),
    start: formData.get("start"),
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    notes: formData.get("notes"),
  });

  if (!parsed.success) {
    return { ok: false, error: "Revisa los datos del formulario." };
  }

  const input = parsed.data;
  const tenant = await getTenantBySlug(input.slug);
  if (!tenant) return { ok: false, error: "Negocio no encontrado." };

  const [services, staff] = await Promise.all([
    getServices(tenant.id, true),
    getStaff(tenant.id, true),
  ]);

  const service = services.find((item) => item.id === input.serviceId);
  const member = staff.find((item) => item.id === input.staffId);

  if (!service || !member) {
    return { ok: false, error: "El servicio o el profesional ya no está disponible." };
  }

  const start = new Date(input.start);
  if (Number.isNaN(start.getTime())) {
    return { ok: false, error: "Horario inválido." };
  }

  // Never trust the client's slot: recompute availability and check membership.
  const busy = await getBusyIntervals(
    tenant.id,
    member.id,
    new Date(start.getTime() - 24 * 60 * 60 * 1000),
    new Date(start.getTime() + 24 * 60 * 60 * 1000),
  );

  const allowed = generateSlots({
    date: input.date,
    timeZone: tenant.timezone,
    openMinute: tenant.open_minute,
    closeMinute: tenant.close_minute,
    duration: service.duration,
    buffer: tenant.slot_buffer,
    busy,
    step: 10,
  });

  if (!allowed.some((slot) => slot.start === start.toISOString())) {
    return { ok: false, error: "Ese horario acaba de ocuparse. Elige otro." };
  }

  const result = await insertBooking({
    tenantId: tenant.id,
    staffId: member.id,
    serviceId: service.id,
    startsAt: start,
    endsAt: new Date(start.getTime() + service.duration * 60_000),
    customerName: input.name,
    customerPhone: input.phone,
    customerEmail: input.email ?? "",
    notes: input.notes ?? "",
  });

  if (!result.ok) {
    return { ok: false, error: "Ese horario acaba de ocuparse. Elige otro." };
  }

  return {
    ok: true,
    booking: {
      id: result.appointmentId,
      startsAt: start.toISOString(),
      label: new Intl.DateTimeFormat("es-NI", {
        timeZone: tenant.timezone,
        weekday: "long",
        day: "numeric",
        month: "long",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(start),
      serviceName: service.name,
      staffName: member.name,
      customerName: input.name,
    },
  };
}

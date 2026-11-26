import { sql } from "./db";

export type CreateBookingInput = {
  tenantId: string;
  staffId: string;
  serviceId: string;
  startsAt: Date;
  endsAt: Date;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes: string;
};

export type CreateBookingResult =
  | { ok: true; appointmentId: string }
  | { ok: false; error: "slot_taken" | "not_found" };

/**
 * The booking transaction is the only place where a slot becomes real.
 * The unique partial index is the final guarantee against double booking;
 * the row lock keeps concurrent transactions from racing on the same staff.
 */
export async function insertBooking(
  input: CreateBookingInput,
): Promise<CreateBookingResult> {
  try {
    return await sql.begin(async (tx) => {
      const staff = await tx<{ id: string }[]>`
        SELECT id FROM staff
        WHERE id = ${input.staffId}
          AND tenant_id = ${input.tenantId}
          AND active = true
        FOR UPDATE
      `;

      if (staff.length === 0) {
        return { ok: false, error: "not_found" as const };
      }

      const service = await tx<{ id: string }[]>`
        SELECT id FROM services
        WHERE id = ${input.serviceId}
          AND tenant_id = ${input.tenantId}
          AND active = true
        LIMIT 1
      `;

      if (service.length === 0) {
        return { ok: false, error: "not_found" as const };
      }

      const rows = await tx<{ id: string }[]>`
        INSERT INTO appointments
          (tenant_id, staff_id, service_id, starts_at, ends_at, status,
           customer_name, customer_phone, customer_email, notes)
        VALUES
          (${input.tenantId}, ${input.staffId}, ${input.serviceId},
           ${input.startsAt}, ${input.endsAt}, 'confirmed',
           ${input.customerName}, ${input.customerPhone},
           ${input.customerEmail || null}, ${input.notes || null})
        RETURNING id
      `;

      await tx`
        INSERT INTO outbox (tenant_id, kind, payload)
        VALUES (
          ${input.tenantId},
          'booking.confirmed',
          ${sql.json({
            appointmentId: rows[0].id,
            customerName: input.customerName,
            customerEmail: input.customerEmail,
            startsAt: input.startsAt.toISOString(),
          })}
        )
      `;

      return { ok: true as const, appointmentId: rows[0].id };
    });
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === "23505") {
      return { ok: false, error: "slot_taken" };
    }
    throw error;
  }
}

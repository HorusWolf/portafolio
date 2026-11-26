"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { sql } from "@/lib/db";
import { priceToCents, serviceSchema, settingsSchema, toMinutes } from "@/lib/validation";

export type ActionState = { ok: boolean; error?: string };

async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

const statusSchema = z.enum(["pending", "confirmed", "cancelled", "completed"]);

export async function setAppointmentStatus(formData: FormData): Promise<void> {
  const session = await requireSession();
  const id = z.uuid().safeParse(formData.get("id"));
  const status = statusSchema.safeParse(formData.get("status"));

  if (!id.success || !status.success) return;

  await sql`
    UPDATE appointments
    SET status = ${status.data}
    WHERE id = ${id.data}
      AND tenant_id = ${session.tenantId}
  `;

  revalidatePath("/app");
  revalidatePath("/app/bookings");
}

export async function createService(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await requireSession();

  if (session.role !== "owner") {
    return { ok: false, error: "Solo el dueño puede editar el catálogo." };
  }

  const parsed = serviceSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    duration: formData.get("duration"),
    price: formData.get("price"),
  });

  if (!parsed.success) {
    return { ok: false, error: "Nombre, duración (10–240 min) y precio válidos." };
  }

  try {
    await sql`
      INSERT INTO services (tenant_id, name, description, duration, price_cents)
      VALUES (
        ${session.tenantId},
        ${parsed.data.name},
        ${parsed.data.description || null},
        ${parsed.data.duration},
        ${priceToCents(parsed.data.price)}
      )
    `;
  } catch (error) {
    if ((error as { code?: string }).code === "23505") {
      return { ok: false, error: "Ya existe un servicio con ese nombre." };
    }
    throw error;
  }

  revalidatePath("/app/services");
  revalidatePath("/app");
  return { ok: true };
}

export async function toggleService(formData: FormData): Promise<void> {
  const session = await requireSession();
  if (session.role !== "owner") return;

  const id = z.uuid().safeParse(formData.get("id"));
  if (!id.success) return;

  await sql`
    UPDATE services
    SET active = NOT active
    WHERE id = ${id.data} AND tenant_id = ${session.tenantId}
  `;

  revalidatePath("/app/services");
}

export async function updateSettings(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await requireSession();

  if (session.role !== "owner") {
    return { ok: false, error: "Solo el dueño puede cambiar la configuración." };
  }

  const parsed = settingsSchema.safeParse({
    name: formData.get("name"),
    timezone: formData.get("timezone"),
    open: formData.get("open"),
    close: formData.get("close"),
    buffer: formData.get("buffer"),
  });

  if (!parsed.success) {
    return { ok: false, error: "Revisa el nombre, los horarios y el buffer." };
  }

  if (toMinutes(parsed.data.close) <= toMinutes(parsed.data.open)) {
    return { ok: false, error: "La hora de cierre debe ser mayor que la de apertura." };
  }

  await sql`
    UPDATE tenants
    SET name = ${parsed.data.name},
        timezone = ${parsed.data.timezone},
        open_minute = ${toMinutes(parsed.data.open)},
        close_minute = ${toMinutes(parsed.data.close)},
        slot_buffer = ${parsed.data.buffer}
    WHERE id = ${session.tenantId}
  `;

  revalidatePath("/app");
  revalidatePath("/app/settings");
  return { ok: true };
}

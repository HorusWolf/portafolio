import { sql } from "./db";
import type { Appointment, Service, Staff, Tenant } from "./types";

/**
 * Tenant scoping rule: every query below takes tenantId and filters by it.
 * There is no "global" read helper that can leak another business's rows.
 */

export async function getTenantBySlug(slug: string): Promise<Tenant | null> {
  const rows = await sql<Tenant[]>`
    SELECT id, slug, name, timezone, open_minute, close_minute, slot_buffer
    FROM tenants
    WHERE slug = ${slug}
    LIMIT 1
  `;
  return rows[0] ?? null;
}

export async function getTenantById(tenantId: string): Promise<Tenant | null> {
  const rows = await sql<Tenant[]>`
    SELECT id, slug, name, timezone, open_minute, close_minute, slot_buffer
    FROM tenants
    WHERE id = ${tenantId}
    LIMIT 1
  `;
  return rows[0] ?? null;
}

export async function getServices(tenantId: string, activeOnly = false): Promise<Service[]> {
  if (activeOnly) {
    return sql<Service[]>`
      SELECT id, tenant_id, name, description, duration, price_cents, active
      FROM services
      WHERE tenant_id = ${tenantId} AND active = true
      ORDER BY name
    `;
  }

  return sql<Service[]>`
    SELECT id, tenant_id, name, description, duration, price_cents, active
    FROM services
    WHERE tenant_id = ${tenantId}
    ORDER BY active DESC, name
  `;
}

export async function getStaff(tenantId: string, activeOnly = false): Promise<Staff[]> {
  if (activeOnly) {
    return sql<Staff[]>`
      SELECT id, tenant_id, name, title, active
      FROM staff
      WHERE tenant_id = ${tenantId} AND active = true
      ORDER BY name
    `;
  }

  return sql<Staff[]>`
    SELECT id, tenant_id, name, title, active
    FROM staff
    WHERE tenant_id = ${tenantId}
    ORDER BY active DESC, name
  `;
}

export async function getAppointments(
  tenantId: string,
  from: Date,
  to: Date,
): Promise<Appointment[]> {
  return sql<Appointment[]>`
    SELECT a.id, a.tenant_id, a.staff_id, a.service_id, a.starts_at, a.ends_at,
           a.status, a.customer_name, a.customer_phone, a.customer_email, a.notes,
           s.name AS service_name, s.price_cents AS service_price, st.name AS staff_name
    FROM appointments a
    JOIN services s ON s.id = a.service_id AND s.tenant_id = a.tenant_id
    JOIN staff st ON st.id = a.staff_id AND st.tenant_id = a.tenant_id
    WHERE a.tenant_id = ${tenantId}
      AND a.starts_at >= ${from}
      AND a.starts_at < ${to}
    ORDER BY a.starts_at
  `;
}

export async function getBusyIntervals(
  tenantId: string,
  staffId: string,
  from: Date,
  to: Date,
): Promise<{ start: Date; end: Date }[]> {
  const rows = await sql<{ starts_at: Date; ends_at: Date }[]>`
    SELECT starts_at, ends_at
    FROM appointments
    WHERE tenant_id = ${tenantId}
      AND staff_id = ${staffId}
      AND starts_at >= ${from}
      AND starts_at < ${to}
      AND status IN ('pending', 'confirmed')
    ORDER BY starts_at
  `;

  return rows.map((row) => ({ start: row.starts_at, end: row.ends_at }));
}

export async function getDashboardStats(tenantId: string, timezone: string) {
  const rows = await sql<
    {
      today_count: number;
      week_count: number;
      pending_count: number;
      month_revenue: number;
    }[]
  >`
    WITH local AS (
      SELECT (now() AT TIME ZONE ${timezone})::date AS today
    )
    SELECT
      (SELECT count(*)::int FROM appointments a, local
        WHERE a.tenant_id = ${tenantId}
          AND a.status IN ('pending','confirmed')
          AND (a.starts_at AT TIME ZONE ${timezone})::date = local.today) AS today_count,
      (SELECT count(*)::int FROM appointments a, local
        WHERE a.tenant_id = ${tenantId}
          AND a.status IN ('pending','confirmed')
          AND (a.starts_at AT TIME ZONE ${timezone})::date
              BETWEEN local.today AND local.today + 7) AS week_count,
      (SELECT count(*)::int FROM appointments
        WHERE tenant_id = ${tenantId} AND status = 'pending') AS pending_count,
      (SELECT coalesce(sum(s.price_cents), 0)::int FROM appointments a
        JOIN services s ON s.id = a.service_id
        WHERE a.tenant_id = ${tenantId}
          AND a.status IN ('confirmed','completed')
          AND date_trunc('month', a.starts_at AT TIME ZONE ${timezone})
              = date_trunc('month', now() AT TIME ZONE ${timezone})) AS month_revenue
  `;

  return rows[0];
}

export async function getUpcoming(tenantId: string, limit = 5): Promise<Appointment[]> {
  return sql<Appointment[]>`
    SELECT a.id, a.tenant_id, a.staff_id, a.service_id, a.starts_at, a.ends_at,
           a.status, a.customer_name, a.customer_phone, a.customer_email, a.notes,
           s.name AS service_name, s.price_cents AS service_price, st.name AS staff_name
    FROM appointments a
    JOIN services s ON s.id = a.service_id AND s.tenant_id = a.tenant_id
    JOIN staff st ON st.id = a.staff_id AND st.tenant_id = a.tenant_id
    WHERE a.tenant_id = ${tenantId}
      AND a.starts_at >= now()
      AND a.status IN ('pending','confirmed')
    ORDER BY a.starts_at
    LIMIT ${limit}
  `;
}

export async function findUserByEmail(email: string) {
  const rows = await sql<
    {
      id: string;
      tenant_id: string;
      tenant_slug: string;
      email: string;
      name: string;
      role: "owner" | "staff";
      password_hash: string;
    }[]
  >`
    SELECT u.id, u.tenant_id, u.email, u.name, u.role, u.password_hash, t.slug AS tenant_slug
    FROM users u
    JOIN tenants t ON t.id = u.tenant_id
    WHERE u.email = ${email}
    ORDER BY u.created_at
    LIMIT 1
  `;

  return rows[0] ?? null;
}

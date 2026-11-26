import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import postgres from "postgres";
import bcrypt from "bcryptjs";

const here = dirname(fileURLToPath(import.meta.url));
const reset = process.argv.includes("--reset");

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is missing. Copy .env.example to .env.local first.");
  process.exit(1);
}

const sql = postgres(url, { max: 1, onnotice: () => {} });

async function main() {
  if (reset) {
    console.log("Dropping existing tables…");
    await sql.unsafe(`
      DROP TABLE IF EXISTS outbox CASCADE;
      DROP TABLE IF EXISTS appointments CASCADE;
      DROP TABLE IF EXISTS services CASCADE;
      DROP TABLE IF EXISTS staff CASCADE;
      DROP TABLE IF EXISTS users CASCADE;
      DROP TABLE IF EXISTS tenants CASCADE;
    `);
  }

  const schema = await readFile(join(here, "schema.sql"), "utf8");
  await sql.unsafe(schema);
  console.log("Schema ready.");

  const existing = await sql`SELECT count(*)::int AS count FROM tenants`;
  if (existing[0].count > 0) {
    console.log("Tenants already exist — skipping seed. Use `npm run db:reset` to rebuild.");
    return;
  }

  const passwordHash = await bcrypt.hash("demo1234", 10);

  const [barber] = await sql`
    INSERT INTO tenants (slug, name, timezone, open_minute, close_minute, slot_buffer)
    VALUES ('barberia-el-centro', 'Barbería El Centro', 'America/Managua', 540, 1080, 10)
    RETURNING id
  `;

  const [studio] = await sql`
    INSERT INTO tenants (slug, name, timezone, open_minute, close_minute, slot_buffer)
    VALUES ('studio-nica', 'Studio Nica', 'America/Managua', 600, 1140, 15)
    RETURNING id
  `;

  await sql`
    INSERT INTO users (tenant_id, email, password_hash, name, role) VALUES
      (${barber.id}, 'demo@cupo.app', ${passwordHash}, 'Carlos Mendoza', 'owner'),
      (${barber.id}, 'staff@cupo.app', ${passwordHash}, 'María López', 'staff'),
      (${studio.id}, 'studio@cupo.app', ${passwordHash}, 'Ana Ruiz', 'owner')
  `;

  const [carlos] = await sql`
    INSERT INTO staff (tenant_id, name, title)
    VALUES (${barber.id}, 'Carlos Mendoza', 'Barbero principal')
    RETURNING id
  `;
  const [maria] = await sql`
    INSERT INTO staff (tenant_id, name, title)
    VALUES (${barber.id}, 'María López', 'Barbera')
    RETURNING id
  `;
  const [ana] = await sql`
    INSERT INTO staff (tenant_id, name, title)
    VALUES (${studio.id}, 'Ana Ruiz', 'Estilista')
    RETURNING id
  `;

  const services = await sql`
    INSERT INTO services (tenant_id, name, description, duration, price_cents) VALUES
      (${barber.id}, 'Corte clásico', 'Corte con máquina y tijera, lavado incluido.', 30, 800),
      (${barber.id}, 'Arreglo de barba', 'Perfilado y aceites.', 20, 500),
      (${barber.id}, 'Corte + barba', 'El paquete completo.', 45, 1100),
      (${studio.id}, 'Manicure', 'Esmaltado semipermanente.', 45, 1200),
      (${studio.id}, 'Pedicure', 'Con exfoliación.', 60, 1500)
    RETURNING id, name, tenant_id, duration
  `;

  const barberServices = services.filter((service) => service.tenant_id === barber.id);
  const studioServices = services.filter((service) => service.tenant_id === studio.id);

  const at = (offsetDays, hour, minute = 0) => sql`
    (date_trunc('day', now() AT TIME ZONE 'America/Managua')
      + (${offsetDays} || ' days')::interval
      + (${hour} || ' hours')::interval
      + (${minute} || ' minutes')::interval) AT TIME ZONE 'America/Managua'
  `;

  const rows = [
    ["Barbería", carlos.id, barber.id, barberServices[0], 0, 10, 0, "confirmed", "Luis Ramírez", "+505 8888 1111"],
    ["Barbería", carlos.id, barber.id, barberServices[2], 0, 11, 30, "pending", "Jorge Castillo", "+505 8888 2222"],
    ["Barbería", maria.id, barber.id, barberServices[1], 0, 14, 0, "confirmed", "Ana Solís", "+505 8888 3333"],
    ["Barbería", carlos.id, barber.id, barberServices[0], 1, 9, 0, "confirmed", "Pedro Vega", "+505 8888 4444"],
    ["Barbería", maria.id, barber.id, barberServices[1], 2, 15, 30, "cancelled", "Marta Ríos", "+505 8888 5555"],
    ["Studio", ana.id, studio.id, studioServices[0], 0, 10, 0, "confirmed", "Sofía Mena", "+505 7777 1111"],
    ["Studio", ana.id, studio.id, studioServices[1], 1, 13, 0, "pending", "Karla Pérez", "+505 7777 2222"],
  ];

  for (const [label, staffId, tenantId, service, day, hour, minute, status, name, phone] of rows) {
    const start = await sql`SELECT ${at(day, hour, minute)} AS value`;
    const startsAt = start[0].value;
    const endsAt = new Date(startsAt.getTime() + service.duration * 60000);

    await sql`
      INSERT INTO appointments
        (tenant_id, staff_id, service_id, starts_at, ends_at, status, customer_name, customer_phone)
      VALUES
        (${tenantId}, ${staffId}, ${service.id}, ${startsAt}, ${endsAt}, ${status}, ${name}, ${phone})
      ON CONFLICT DO NOTHING
    `;
    console.log(`  ${label}: ${status} ${name} (${service.name})`);
  }

  console.log("\nDemo data ready.");
  console.log("  Owner: demo@cupo.app / demo1234");
  console.log("  Staff: staff@cupo.app / demo1234");
  console.log("  Public booking: /b/barberia-el-centro");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => sql.end());

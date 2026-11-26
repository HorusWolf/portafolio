import Link from "next/link";
import { getSession } from "@/lib/auth";
import { getAppointments, getDashboardStats, getTenantById } from "@/lib/queries";
import { addDays, isValidDateString, todayInTimeZone, zonedTimeToUtc } from "@/lib/slot";
import { dateLong, money } from "@/lib/format";
import { AppointmentCard } from "@/components/appointment-card";

export const metadata = { title: "Agenda" };

type PageProps = { searchParams: Promise<{ date?: string }> };

export default async function AgendaPage({ searchParams }: PageProps) {
  const session = await getSession();
  if (!session) return null;

  const tenant = await getTenantById(session.tenantId);
  if (!tenant) return null;

  const params = await searchParams;
  const today = todayInTimeZone(tenant.timezone);
  const date = params.date && isValidDateString(params.date) ? params.date : today;

  const start = zonedTimeToUtc(date, 0, tenant.timezone);
  const end = zonedTimeToUtc(addDays(date, 1), 0, tenant.timezone);

  const [appointments, stats] = await Promise.all([
    getAppointments(tenant.id, start, end),
    getDashboardStats(tenant.id, tenant.timezone),
  ]);

  const active = appointments.filter((item) => item.status !== "cancelled");

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Agenda</p>
          <h1 className="mt-1.5 text-[1.7rem] tracking-[-0.03em] md:text-[2rem]">
            {date === today ? "Hoy" : "Día seleccionado"}
          </h1>
          <p className="mt-1 text-[13px] first-letter:uppercase text-muted">
            {dateLong(`${date}T12:00:00Z`, tenant.timezone)}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <Link
            href={`/app?date=${addDays(date, -1)}`}
            className="btn btn-ghost !px-2.5 !py-1.5"
            aria-label="Día anterior"
          >
            ←
          </Link>
          <Link href="/app" className="btn btn-ghost !px-3 !py-1.5 !text-[12px]">
            Hoy
          </Link>
          <Link
            href={`/app?date=${addDays(date, 1)}`}
            className="btn btn-ghost !px-2.5 !py-1.5"
            aria-label="Día siguiente"
          >
            →
          </Link>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          { label: "Citas hoy", value: String(stats.today_count) },
          { label: "Próximos 7 días", value: String(stats.week_count) },
          { label: "Por confirmar", value: String(stats.pending_count) },
          { label: "Ingresos del mes", value: money(stats.month_revenue) },
        ].map((stat) => (
          <div key={stat.label} className="card px-4 py-3.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
              {stat.label}
            </p>
            <p className="mt-1 text-[1.45rem] tracking-tight">{stat.value}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <p className="label">
            {active.length} {active.length === 1 ? "cita" : "citas"}
          </p>
          <Link
            href={`/b/${tenant.slug}`}
            target="_blank"
            className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent hover:underline"
          >
            Abrir reserva pública ↗
          </Link>
        </div>

        {active.length === 0 ? (
          <div className="card grid place-items-center px-6 py-14 text-center">
            <p className="text-[15px] font-medium">No hay citas para este día.</p>
            <p className="mt-1 max-w-[40ch] text-[13px] text-muted">
              Comparte el enlace de reserva pública o mueve la agenda a otro día.
            </p>
            <Link href={`/b/${tenant.slug}`} className="btn btn-accent mt-4 !text-[12.5px]">
              Abrir reserva pública
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {active.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                timezone={tenant.timezone}
              />
            ))}
          </div>
        )}
      </section>

      <section className="card flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
        <div>
          <p className="text-[13px] font-medium">Horario del negocio</p>
          <p className="mt-0.5 font-mono text-[11px] text-muted">
            {String(Math.floor(tenant.open_minute / 60)).padStart(2, "0")}:
            {String(tenant.open_minute % 60).padStart(2, "0")} –{" "}
            {String(Math.floor(tenant.close_minute / 60)).padStart(2, "0")}:
            {String(tenant.close_minute % 60).padStart(2, "0")} · buffer{" "}
            {tenant.slot_buffer} min
          </p>
        </div>
        <Link href="/app/settings" className="btn btn-ghost !px-3 !py-1.5 !text-[12px]">
          Editar
        </Link>
      </section>
    </div>
  );
}

import { getSession } from "@/lib/auth";
import { getAppointments, getTenantById } from "@/lib/queries";
import { dateLong, timeShort } from "@/lib/format";
import { AppointmentCard } from "@/components/appointment-card";
import { addDays, todayInTimeZone, zonedTimeToUtc } from "@/lib/slot";

export const metadata = { title: "Citas" };

export default async function BookingsPage() {
  const session = await getSession();
  if (!session) return null;

  const tenant = await getTenantById(session.tenantId);
  if (!tenant) return null;

  const start = new Date();
  const end = zonedTimeToUtc(addDays(todayInTimeZone(tenant.timezone), 60), 0, tenant.timezone);
  const appointments = await getAppointments(tenant.id, start, end);

  const groups = new Map<string, typeof appointments>();
  for (const appointment of appointments) {
    const key = new Intl.DateTimeFormat("en-CA", {
      timeZone: tenant.timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(appointment.starts_at));

    groups.set(key, [...(groups.get(key) ?? []), appointment]);
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="label">Citas</p>
        <h1 className="mt-1.5 text-[1.7rem] tracking-[-0.03em] md:text-[2rem]">
          Próximos 60 días
        </h1>
        <p className="mt-1 text-[13px] text-muted">
          {appointments.length} citas en total, ordenadas por fecha.
        </p>
      </header>

      {appointments.length === 0 ? (
        <div className="card px-6 py-14 text-center">
          <p className="text-[15px] font-medium">Todavía no hay citas próximas.</p>
          <p className="mt-1 text-[13px] text-muted">
            Crea una desde la reserva pública para verla aquí.
          </p>
        </div>
      ) : (
        <div className="space-y-7">
          {[...groups.entries()].map(([date, items]) => (
            <section key={date}>
              <div className="mb-2 flex items-baseline justify-between border-b border-line pb-1.5">
                <h2 className="text-[13px] font-medium first-letter:uppercase">
                  {dateLong(`${date}T12:00:00Z`, tenant.timezone)}
                </h2>
                <span className="font-mono text-[10px] text-faint">
                  {items.length} {items.length === 1 ? "cita" : "citas"}
                </span>
              </div>
              <div className="space-y-2">
                {items.map((appointment) => (
                  <div key={appointment.id} className="flex items-center gap-2">
                    <div className="w-12 shrink-0 text-right">
                      <p className="font-mono text-[11px] tabular-nums text-muted">
                        {timeShort(appointment.starts_at, tenant.timezone)}
                      </p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <AppointmentCard
                        appointment={appointment}
                        timezone={tenant.timezone}
                        compact
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

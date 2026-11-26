import type { Appointment } from "@/lib/types";
import { money, timeShort } from "@/lib/format";
import { setAppointmentStatus } from "@/app/app/actions";

const labels: Record<Appointment["status"], string> = {
  pending: "Pendiente",
  confirmed: "Confirmada",
  cancelled: "Cancelada",
  completed: "Completada",
};

const tones: Record<Appointment["status"], string> = {
  pending: "pill pill-warn",
  confirmed: "pill pill-ok",
  cancelled: "pill pill-danger",
  completed: "pill pill-neutral",
};

export function StatusPill({ status }: { status: Appointment["status"] }) {
  return <span className={tones[status]}>{labels[status]}</span>;
}

export function AppointmentCard({
  appointment,
  timezone,
  compact = false,
}: {
  appointment: Appointment;
  timezone: string;
  compact?: boolean;
}) {
  return (
    <article className={`card ${compact ? "px-4 py-3" : "p-4"}`}>
      <div className="flex gap-4">
        <div className="w-12 shrink-0">
          <p className="font-mono text-[14px] tabular-nums">
            {timeShort(appointment.starts_at, timezone)}
          </p>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.06em] text-faint">
            {Math.round(
              (new Date(appointment.ends_at).getTime() -
                new Date(appointment.starts_at).getTime()) /
                60000,
            )}{" "}
            min
          </p>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="truncate text-[14px] font-medium">{appointment.customer_name}</p>
            <StatusPill status={appointment.status} />
          </div>

          <p className="mt-0.5 truncate text-[12.5px] text-muted">
            {appointment.service_name} · {appointment.staff_name}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-mono text-[10.5px] text-faint">{appointment.customer_phone}</span>
            <span className="font-mono text-[10.5px] text-muted">
              {money(appointment.service_price)}
            </span>
          </div>

          {!compact && appointment.notes && (
            <p className="mt-2 rounded border border-line bg-[#faf8f3] px-2.5 py-1.5 text-[12px] text-muted">
              {appointment.notes}
            </p>
          )}

          {!compact && appointment.status !== "cancelled" && appointment.status !== "completed" && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {appointment.status === "pending" && (
                <form action={setAppointmentStatus}>
                  <input type="hidden" name="id" value={appointment.id} />
                  <input type="hidden" name="status" value="confirmed" />
                  <button className="btn btn-ghost !px-2.5 !py-1 !text-[11.5px]" type="submit">
                    Confirmar
                  </button>
                </form>
              )}
              {appointment.status === "confirmed" && (
                <form action={setAppointmentStatus}>
                  <input type="hidden" name="id" value={appointment.id} />
                  <input type="hidden" name="status" value="completed" />
                  <button className="btn btn-ghost !px-2.5 !py-1 !text-[11.5px]" type="submit">
                    Marcar completada
                  </button>
                </form>
              )}
              <form action={setAppointmentStatus}>
                <input type="hidden" name="id" value={appointment.id} />
                <input type="hidden" name="status" value="cancelled" />
                <button
                  className="btn !border-transparent !bg-transparent !px-2.5 !py-1 !text-[11.5px] !text-[#b42318] hover:!bg-[#fdecea]"
                  type="submit"
                >
                  Cancelar
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

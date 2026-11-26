"use client";

import { useActionState, useEffect, useMemo, useRef, useState, useTransition } from "react";
import type { Service, Tenant } from "@/lib/types";
import { addDays, todayInTimeZone } from "@/lib/slot";
import { money } from "@/lib/format";
import {
  createBookingAction,
  getSlotsAction,
  type BookingState,
  type SlotOption,
} from "./actions";

const initialBooking: BookingState = { ok: false };

export function BookingWizard({
  tenant,
  services,
  staffCount,
}: {
  tenant: Tenant;
  services: Service[];
  staffCount: number;
}) {
  const today = useMemo(() => todayInTimeZone(tenant.timezone), [tenant.timezone]);
  const days = useMemo(() => Array.from({ length: 14 }, (_, index) => addDays(today, index)), [today]);

  const [serviceId, setServiceId] = useState<string | null>(null);
  const [date, setDate] = useState(today);
  const [slots, setSlots] = useState<SlotOption[] | null>(null);
  const [selected, setSelected] = useState<SlotOption | null>(null);
  const [loadingSlots, startTransition] = useTransition();
  const [bookingState, bookAction, bookingPending] = useActionState(
    createBookingAction,
    initialBooking,
  );
  const requestId = useRef(0);

  const service = services.find((item) => item.id === serviceId) ?? null;

  useEffect(() => {
    if (!serviceId) return;
    const current = ++requestId.current;
    setSlots(null);
    setSelected(null);

    startTransition(async () => {
      const result = await getSlotsAction({ slug: tenant.slug, serviceId, date });
      if (current !== requestId.current) return;
      setSlots(result.slots);
    });
  }, [serviceId, date, tenant.slug]);

  if (bookingState.ok && bookingState.booking) {
    const confirmed = bookingState.booking;
    return (
      <div className="card mx-auto max-w-xl p-6 text-center sm:p-10">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#e4f5ec] text-[#16794a]">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="mt-4 text-[1.5rem] tracking-[-0.02em]">Reserva confirmada</h2>
        <p className="mt-1 text-[13.5px] text-muted">
          {confirmed.customerName}, tu cita quedó agendada.
        </p>

        <dl className="mt-6 divide-y divide-line rounded-lg border border-line bg-[#faf8f3] px-4 text-left">
          {[
            ["Qué", confirmed.serviceName],
            ["Cuándo", confirmed.label],
            ["Con", confirmed.staffName],
            ["Código", confirmed.id.slice(0, 8).toUpperCase()],
          ].map(([label, value]) => (
            <div key={label} className="flex items-start justify-between gap-4 py-2.5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
                {label}
              </dt>
              <dd className="text-right text-[13px] first-letter:uppercase">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 font-mono text-[10px] leading-relaxed text-faint">
          Guarda tu código. La cita ya está en la agenda del negocio.
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn btn-ghost mt-6"
        >
          Hacer otra reserva
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_18rem] lg:items-start">
      <div className="space-y-3">
        <section className="card p-4 sm:p-5">
          <div className="flex items-baseline justify-between">
            <h2 className="text-[15px] font-medium">Elige un servicio</h2>
            <span className="font-mono text-[10px] text-faint">01</span>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {services.map((item) => {
              const active = item.id === serviceId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setServiceId(item.id);
                    setDate(today);
                  }}
                  aria-pressed={active}
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    active
                      ? "border-accent bg-accent-soft/40"
                      : "border-line bg-white hover:border-line-strong"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[13.5px] font-medium">{item.name}</span>
                    <span className="font-mono text-[11px] text-muted">
                      {money(item.price_cents)}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-faint">
                    {item.duration} min
                  </p>
                  {item.description && (
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <section className={`card p-4 transition-opacity sm:p-5 ${service ? "" : "opacity-45"}`}>
          <div className="flex items-baseline justify-between">
            <h2 className="text-[15px] font-medium">Elige el día</h2>
            <span className="font-mono text-[10px] text-faint">02</span>
          </div>
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {days.map((day) => {
              const active = day === date;
              const parsed = new Date(`${day}T12:00:00Z`);
              const weekday = new Intl.DateTimeFormat("es-NI", {
                timeZone: "UTC",
                weekday: "short",
              }).format(parsed);
              const dayNumber = new Intl.DateTimeFormat("es-NI", {
                timeZone: "UTC",
                day: "2-digit",
              }).format(parsed);
              const month = new Intl.DateTimeFormat("es-NI", {
                timeZone: "UTC",
                month: "short",
              }).format(parsed);

              return (
                <button
                  key={day}
                  type="button"
                  disabled={!service}
                  onClick={() => setDate(day)}
                  aria-pressed={active}
                  className={`w-14 shrink-0 rounded-lg border px-1 py-2 text-center transition-colors ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-white hover:border-line-strong"
                  }`}
                >
                  <span className="block font-mono text-[9px] uppercase tracking-[0.06em] opacity-70">
                    {weekday.replace(".", "")}
                  </span>
                  <span className="block text-[16px] leading-tight">{dayNumber}</span>
                  <span className="block font-mono text-[9px] uppercase opacity-60">{month}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className={`card p-4 transition-opacity sm:p-5 ${service ? "" : "opacity-45"}`}>
          <div className="flex items-baseline justify-between">
            <h2 className="text-[15px] font-medium">Elige la hora</h2>
            <span className="font-mono text-[10px] text-faint">03</span>
          </div>

          <div className="mt-3 min-h-16" aria-live="polite">
            {!service ? (
              <p className="py-4 text-[12.5px] text-faint">Primero elige un servicio.</p>
            ) : loadingSlots || slots === null ? (
              <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6">
                {Array.from({ length: 12 }).map((_, index) => (
                  <div key={index} className="h-9 animate-pulse rounded-md bg-[#efede6]" />
                ))}
              </div>
            ) : slots.length === 0 ? (
              <p className="py-3 text-[12.5px] text-muted">
                No quedan horarios ese día. Prueba con otra fecha.
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6">
                {slots.map((slot) => {
                  const active = selected?.start === slot.start;
                  return (
                    <button
                      key={slot.start}
                      type="button"
                      onClick={() => setSelected(slot)}
                      aria-pressed={active}
                      className={`rounded-md border py-2 font-mono text-[12px] tabular-nums transition-colors ${
                        active
                          ? "border-accent bg-accent text-white"
                          : "border-line bg-white hover:border-accent/50 hover:bg-accent-soft/30"
                      }`}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {selected && (
            <p className="mt-2 font-mono text-[10px] text-muted">
              {selected.label} con {selected.staffName}
            </p>
          )}
        </section>

        <section className={`card p-4 transition-opacity sm:p-5 ${selected ? "" : "opacity-45"}`}>
          <div className="flex items-baseline justify-between">
            <h2 className="text-[15px] font-medium">Tus datos</h2>
            <span className="font-mono text-[10px] text-faint">04</span>
          </div>

          <form action={bookAction} className="mt-3 grid gap-3">
            <input type="hidden" name="slug" value={tenant.slug} />
            <input type="hidden" name="serviceId" value={serviceId ?? ""} />
            <input type="hidden" name="staffId" value={selected?.staffId ?? ""} />
            <input type="hidden" name="date" value={date} />
            <input type="hidden" name="start" value={selected?.start ?? ""} />

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="customer-name" className="mb-1 block text-[11px] text-muted">
                  Nombre completo
                </label>
                <input
                  id="customer-name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={100}
                  disabled={!selected}
                  className="field"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="customer-phone" className="mb-1 block text-[11px] text-muted">
                  Teléfono
                </label>
                <input
                  id="customer-phone"
                  name="phone"
                  required
                  minLength={6}
                  maxLength={30}
                  disabled={!selected}
                  className="field"
                  placeholder="+505 8888 0000"
                  inputMode="tel"
                />
              </div>
            </div>

            <div>
              <label htmlFor="customer-email" className="mb-1 block text-[11px] text-muted">
                Correo (opcional)
              </label>
              <input
                id="customer-email"
                name="email"
                type="email"
                maxLength={200}
                disabled={!selected}
                className="field"
                placeholder="tu@correo.com"
              />
            </div>

            <div>
              <label htmlFor="customer-notes" className="mb-1 block text-[11px] text-muted">
                Nota para el negocio (opcional)
              </label>
              <textarea
                id="customer-notes"
                name="notes"
                rows={2}
                maxLength={500}
                disabled={!selected}
                className="field resize-none"
                placeholder="Algo que deban saber"
              />
            </div>

            {bookingState.error && (
              <p role="alert" className="rounded-md border border-[#f6d3cf] bg-[#fdecea] px-3 py-2 text-[12.5px] text-[#b42318]">
                {bookingState.error}
              </p>
            )}

            <button
              type="submit"
              disabled={!selected || bookingPending}
              className="btn btn-accent mt-1 w-full"
            >
              {bookingPending ? "Confirmando…" : "Confirmar reserva"}
            </button>
            <p className="text-center font-mono text-[9.5px] leading-relaxed text-faint">
              Sin pagos en línea. La cita se guarda en la agenda del negocio.
            </p>
          </form>
        </section>
      </div>

      <aside className="card p-4 lg:sticky lg:top-4">
        <p className="label">Tu reserva</p>
        <dl className="mt-3 space-y-2.5 text-[12.5px]">
          <div className="flex justify-between gap-3">
            <dt className="text-faint">Servicio</dt>
            <dd className="text-right font-medium">{service?.name ?? "—"}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-faint">Día</dt>
            <dd className="text-right">
              {new Intl.DateTimeFormat("es-NI", {
                timeZone: "UTC",
                weekday: "short",
                day: "numeric",
                month: "short",
              }).format(new Date(`${date}T12:00:00Z`))}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-faint">Hora</dt>
            <dd className="text-right font-mono">{selected?.label ?? "—"}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-faint">Duración</dt>
            <dd className="text-right">{service ? `${service.duration} min` : "—"}</dd>
          </div>
        </dl>

        <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
          <span className="text-[12px] text-muted">Total</span>
          <span className="text-[18px] tracking-tight">
            {service ? money(service.price_cents) : "—"}
          </span>
        </div>

        <p className="mt-4 font-mono text-[9.5px] leading-relaxed text-faint">
          {staffCount} {staffCount === 1 ? "profesional" : "profesionales"} · hora local{" "}
          {tenant.timezone.split("/")[1]?.replace("_", " ")}
        </p>
      </aside>
    </div>
  );
}

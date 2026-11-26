"use client";

import { useActionState } from "react";
import type { Tenant } from "@/lib/types";
import { updateSettings, type ActionState } from "../actions";

const initial: ActionState = { ok: false };

function minutesToTime(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

const zones = [
  "America/Managua",
  "America/Costa_Rica",
  "America/Guatemala",
  "America/Mexico_City",
  "America/Bogota",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/Madrid",
];

export function SettingsForm({ tenant }: { tenant: Tenant }) {
  const [state, action, pending] = useActionState(updateSettings, initial);

  return (
    <form action={action} className="card p-5">
      <p className="label">Configuración del negocio</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="mb-1 block text-[11px] text-muted">
            Nombre del negocio
          </label>
          <input
            id="name"
            name="name"
            required
            minLength={2}
            maxLength={80}
            defaultValue={tenant.name}
            className="field"
          />
        </div>

        <div>
          <label htmlFor="timezone" className="mb-1 block text-[11px] text-muted">
            Zona horaria
          </label>
          <select id="timezone" name="timezone" defaultValue={tenant.timezone} className="field">
            {zones.map((zone) => (
              <option key={zone} value={zone}>
                {zone}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="buffer" className="mb-1 block text-[11px] text-muted">
            Buffer entre citas (min)
          </label>
          <input
            id="buffer"
            name="buffer"
            type="number"
            min={0}
            max={120}
            step={5}
            defaultValue={tenant.slot_buffer}
            className="field"
          />
        </div>

        <div>
          <label htmlFor="open" className="mb-1 block text-[11px] text-muted">
            Apertura
          </label>
          <input
            id="open"
            name="open"
            type="time"
            required
            defaultValue={minutesToTime(tenant.open_minute)}
            className="field"
          />
        </div>

        <div>
          <label htmlFor="close" className="mb-1 block text-[11px] text-muted">
            Cierre
          </label>
          <input
            id="close"
            name="close"
            type="time"
            required
            defaultValue={minutesToTime(tenant.close_minute)}
            className="field"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12px]" role="status">
          {state.error ? (
            <span className="text-[#b42318]">{state.error}</span>
          ) : state.ok ? (
            <span className="text-[#16794a]">Cambios guardados.</span>
          ) : (
            <span className="text-muted">Los cambios afectan la disponibilidad pública.</span>
          )}
        </p>
        <button type="submit" disabled={pending} className="btn btn-primary shrink-0">
          {pending ? "Guardando…" : "Guardar cambios"}
        </button>
      </div>
    </form>
  );
}

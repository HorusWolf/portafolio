"use client";

import { useActionState, useEffect, useRef } from "react";
import { createService, type ActionState } from "../actions";

const initial: ActionState = { ok: false };

export function ServiceForm() {
  const [state, action, pending] = useActionState(createService, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state.ok]);

  return (
    <form ref={formRef} action={action} className="card p-4">
      <p className="label">Nuevo servicio</p>

      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_7rem_7rem]">
        <div>
          <label htmlFor="name" className="mb-1 block text-[11px] text-muted">
            Nombre
          </label>
          <input id="name" name="name" required minLength={2} maxLength={80} className="field" placeholder="Corte clásico" />
        </div>
        <div>
          <label htmlFor="duration" className="mb-1 block text-[11px] text-muted">
            Minutos
          </label>
          <input
            id="duration"
            name="duration"
            type="number"
            min={10}
            max={240}
            step={5}
            required
            defaultValue={30}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="price" className="mb-1 block text-[11px] text-muted">
            Precio (USD)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min={0}
            step="0.01"
            required
            defaultValue={10}
            className="field"
          />
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="description" className="mb-1 block text-[11px] text-muted">
          Descripción (opcional)
        </label>
        <input
          id="description"
          name="description"
          maxLength={240}
          className="field"
          placeholder="Qué incluye el servicio"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-[12px] text-muted" role="status">
          {state.error ? (
            <span className="text-[#b42318]">{state.error}</span>
          ) : state.ok ? (
            <span className="text-[#16794a]">Servicio creado.</span>
          ) : (
            "Se guarda en el catálogo del negocio."
          )}
        </p>
        <button type="submit" disabled={pending} className="btn btn-primary shrink-0">
          {pending ? "Guardando…" : "Agregar servicio"}
        </button>
      </div>
    </form>
  );
}

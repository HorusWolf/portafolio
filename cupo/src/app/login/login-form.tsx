"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";

const initial: LoginState = { error: "" };

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initial);

  return (
    <form action={action} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="email" className="label block">
          Correo
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue="demo@cupo.app"
          className="field"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="label block">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="current-password"
          defaultValue="demo1234"
          className="field"
        />
      </div>

      {state.error && (
        <p role="alert" className="rounded-md border border-[#f6d3cf] bg-[#fdecea] px-3 py-2 text-[13px] text-[#b42318]">
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? "Entrando…" : "Entrar al panel"}
      </button>
    </form>
  );
}

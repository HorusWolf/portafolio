import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata = { title: "Ingresar" };

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/app");

  return (
    <main className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <section className="flex flex-col justify-between border-b border-line bg-card p-6 lg:border-b-0 lg:border-r lg:p-10">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-[11px] font-semibold text-white">
            C
          </span>
          <span className="text-[15px] font-medium tracking-tight">Cupo</span>
        </Link>

        <div className="mx-auto w-full max-w-sm py-12">
          <p className="label">Panel del negocio</p>
          <h1 className="mt-2 text-[1.8rem] leading-tight tracking-[-0.03em]">
            Entra a tu agenda.
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            Demo lista para usar: los datos ya están cargados.
          </p>

          <div className="mt-6">
            <LoginForm />
          </div>

          <div className="mt-6 rounded-lg border border-line bg-[#faf8f3] px-3.5 py-3 font-mono text-[11px] leading-relaxed text-muted">
            <p className="text-ink">demo@cupo.app · demo1234</p>
            <p>staff@cupo.app · demo1234 (rol limitado)</p>
          </div>
        </div>

        <p className="text-[11px] text-faint">
          <Link href="/" className="underline underline-offset-4 hover:text-ink">
            ← Volver al inicio
          </Link>
        </p>
      </section>

      <section className="relative hidden overflow-hidden bg-ink lg:block">
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="relative flex h-full flex-col justify-center p-14 text-white">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8f9cff]">
            Multi-tenant · PostgreSQL
          </p>
          <p className="mt-4 max-w-[24ch] text-[2.4rem] font-medium leading-[1.05] tracking-[-0.03em]">
            Una base de datos. Muchos negocios. Cero dobles reservas.
          </p>
          <div className="mt-10 grid max-w-md gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15">
            {[
              ["Aislamiento", "tenant_id en cada consulta"],
              ["Concurrencia", "índice único parcial"],
              ["Notificaciones", "patrón outbox"],
            ].map(([title, detail]) => (
              <div key={title} className="bg-[#15171c] px-4 py-3">
                <p className="text-[12px] text-white">{title}</p>
                <p className="mt-0.5 font-mono text-[10px] text-white/50">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

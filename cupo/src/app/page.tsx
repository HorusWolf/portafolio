import Link from "next/link";

const demoSlug = process.env.NEXT_PUBLIC_DEMO_SLUG ?? "barberia-el-centro";

const mockAgenda = [
  { time: "09:00", name: "Luis Ramírez", service: "Corte clásico", status: "Confirmada", tone: "ok" },
  { time: "10:20", name: "Jorge Castillo", service: "Corte + barba", status: "Pendiente", tone: "warn" },
  { time: "11:40", name: "Ana Solís", service: "Arreglo de barba", status: "Confirmada", tone: "ok" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-bg/80 backdrop-blur">
        <div className="shell flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-[11px] font-semibold text-white">
              C
            </span>
            <span className="text-[15px] font-medium tracking-tight">Cupo</span>
            <span className="ml-1 rounded border border-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
              demo
            </span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link href={`/b/${demoSlug}`} className="btn btn-ghost hidden sm:inline-flex">
              Reservar
            </Link>
            <Link href="/login" className="btn btn-primary">
              Abrir panel
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="shell grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24">
          <div>
            <span className="pill pill-neutral">
              <span className="h-1.5 w-1.5 rounded-full bg-ok" />
              Demo funcional con datos reales
            </span>
            <h1 className="mt-5 max-w-[15ch] text-[clamp(2.4rem,5.6vw,4rem)] font-medium leading-[0.98] tracking-[-0.045em]">
              Tu agenda, sin dobles reservas.
            </h1>
            <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-muted">
              Cupo es un SaaS multi-tenant de reservas para negocios de servicios. Agenda,
              personal, servicios y disponibilidad calculada, con PostgreSQL como única
              fuente de verdad.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <Link href={`/b/${demoSlug}`} className="btn btn-accent">
                Probar la reserva pública <span aria-hidden="true">→</span>
              </Link>
              <Link href="/login" className="btn btn-ghost">
                Entrar al panel
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
              {[
                ["0", "dobles reservas"],
                ["2", "roles"],
                ["1", "índice único"],
                ["$0", "infra demo"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-[1.35rem] tracking-tight">{value}</dd>
                  <dd className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.09em] text-faint">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[24px] bg-[radial-gradient(circle_at_30%_10%,#dfe5ff_0%,transparent_60%)]" />
            <div className="card overflow-hidden shadow-[0_24px_60px_-30px_rgba(16,18,22,0.35)]">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <div>
                  <p className="text-[13px] font-medium">Barbería El Centro</p>
                  <p className="font-mono text-[10px] text-faint">Hoy · 3 citas</p>
                </div>
                <span className="pill pill-neutral">Vista de ejemplo</span>
              </div>

              <div className="divide-y divide-line">
                {mockAgenda.map((item) => (
                  <div key={item.time} className="flex items-center gap-4 px-4 py-3.5">
                    <span className="w-11 font-mono text-[12px] tabular-nums text-muted">
                      {item.time}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] font-medium">{item.name}</p>
                      <p className="truncate text-[12px] text-muted">{item.service}</p>
                    </div>
                    <span className={item.tone === "ok" ? "pill pill-ok" : "pill pill-warn"}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-line bg-[#faf8f3] px-4 py-3">
                <p className="font-mono text-[10px] text-muted">Disponibles hoy: 9</p>
                <span className="btn btn-accent !px-3 !py-1.5 !text-[12px]">
                  09:40 · Reservar
                </span>
              </div>
            </div>
            <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
              Agenda demo · el panel real está detrás del login
            </p>
          </div>
        </section>

        <section className="border-y border-line bg-card">
          <div className="shell grid gap-px py-12 sm:grid-cols-3">
            {[
              {
                title: "Aislamiento por tenant",
                body: "Cada tabla de negocio lleva tenant_id y cada consulta exige el tenant de la sesión. Los identificadores públicos son slugs, nunca IDs secuenciales.",
                tag: "multi-tenant",
              },
              {
                title: "Concurrencia resuelta en la base",
                body: "Un índice único parcial sobre (staff_id, starts_at) y una transacción con bloqueo de fila. Dos peticiones simultáneas no pueden ganar la misma hora.",
                tag: "postgresql",
              },
              {
                title: "Fallos de correo no pierden citas",
                body: "La cita se guarda y el correo entra a una tabla outbox en la misma transacción. Un worker reintenta sin bloquear la reserva.",
                tag: "outbox",
              },
            ].map((feature) => (
              <article key={feature.title} className="p-5 sm:p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
                  {feature.tag}
                </p>
                <h2 className="mt-2 text-[15px] font-medium tracking-tight">{feature.title}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="shell grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="label">Cómo probarlo</p>
            <h2 className="mt-3 text-[1.9rem] leading-tight tracking-[-0.03em]">
              Tres caminos, ningún registro.
            </h2>
            <p className="mt-3 max-w-[40ch] text-[14px] leading-relaxed text-muted">
              La demo incluye dos negocios, servicios, personal y citas repartidas entre hoy y
              los próximos días.
            </p>
          </div>

          <ol className="space-y-4">
            {[
              {
                step: "01",
                title: "Reserva como cliente",
                body: `Abre /b/${demoSlug}, elige servicio, día y hora. La disponibilidad se calcula con los horarios del negocio y las citas existentes.`,
                href: `/b/${demoSlug}`,
                cta: "Ir a la reserva",
              },
              {
                step: "02",
                title: "Administra como dueño",
                body: "demo@cupo.app / demo1234. Agenda del día, confirmación de citas, servicios y horarios del negocio.",
                href: "/login",
                cta: "Entrar al panel",
              },
              {
                step: "03",
                title: "Intenta duplicar una hora",
                body: "Dos pestañas, el mismo horario. Una reserva gana; la otra recibe un mensaje claro y ningún dato inconsistente.",
                href: "/login",
                cta: "Probar concurrencia",
              },
            ].map((item) => (
              <li key={item.step} className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-4">
                  <span className="font-mono text-[10px] text-accent">{item.step}</span>
                  <div>
                    <h3 className="text-[14px] font-medium">{item.title}</h3>
                    <p className="mt-1 max-w-[42ch] text-[12.5px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </div>
                <Link href={item.href} className="btn btn-ghost shrink-0 !px-3 !py-1.5 !text-[12px]">
                  {item.cta}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-muted">
            Cupo — proyecto de{" "}
            <a
              href="https://francisco-mejia.dev"
              className="underline underline-offset-4 hover:text-ink"
            >
              Francisco Mejía
            </a>
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
            Next.js · PostgreSQL · TypeScript
          </p>
        </div>
      </footer>
    </div>
  );
}

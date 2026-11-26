import { getSession } from "@/lib/auth";
import { getServices } from "@/lib/queries";
import { money } from "@/lib/format";
import { toggleService } from "../actions";
import { ServiceForm } from "./service-form";

export const metadata = { title: "Servicios" };

export default async function ServicesPage() {
  const session = await getSession();
  if (!session) return null;

  const services = await getServices(session.tenantId);

  return (
    <div className="space-y-6">
      <header>
        <p className="label">Catálogo</p>
        <h1 className="mt-1.5 text-[1.7rem] tracking-[-0.03em] md:text-[2rem]">Servicios</h1>
        <p className="mt-1 text-[13px] text-muted">
          Duración y precio alimentan la disponibilidad y los ingresos del panel.
        </p>
      </header>

      <ServiceForm />

      <section className="space-y-2">
        {services.map((service) => (
          <article key={service.id} className="card flex flex-wrap items-center gap-4 p-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[14px] font-medium">{service.name}</h2>
                <span className={service.active ? "pill pill-ok" : "pill pill-neutral"}>
                  {service.active ? "Activo" : "Inactivo"}
                </span>
              </div>
              {service.description && (
                <p className="mt-0.5 truncate text-[12px] text-muted">{service.description}</p>
              )}
            </div>

            <div className="flex items-center gap-5 font-mono text-[11px] text-muted">
              <span>{service.duration} min</span>
              <span className="text-ink">{money(service.price_cents)}</span>
            </div>

            <form action={toggleService}>
              <input type="hidden" name="id" value={service.id} />
              <button type="submit" className="btn btn-ghost !px-3 !py-1.5 !text-[12px]">
                {service.active ? "Desactivar" : "Activar"}
              </button>
            </form>
          </article>
        ))}
      </section>

      {session.role !== "owner" && (
        <p className="rounded-lg border border-line bg-[#faf8f3] px-3.5 py-2.5 font-mono text-[10.5px] text-muted">
          Estás en modo staff: puedes ver el catálogo, pero no modificarlo.
        </p>
      )}
    </div>
  );
}

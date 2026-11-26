import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getServices, getStaff, getTenantBySlug } from "@/lib/queries";
import { BookingWizard } from "./booking-wizard";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tenant = await getTenantBySlug(slug);

  if (!tenant) return { title: "Negocio no encontrado" };

  return {
    title: `Reservar en ${tenant.name}`,
    description: `Agenda tu cita en ${tenant.name}. Horarios reales, sin llamadas ni dobles reservas.`,
    robots: { index: false, follow: false },
  };
}

export default async function PublicBookingPage({ params }: PageProps) {
  const { slug } = await params;
  const tenant = await getTenantBySlug(slug);

  if (!tenant) notFound();

  const [services, staff] = await Promise.all([
    getServices(tenant.id, true),
    getStaff(tenant.id, true),
  ]);

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-card">
        <div className="shell flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-ink text-[12px] font-semibold text-white">
              {tenant.name.slice(0, 1)}
            </span>
            <div>
              <p className="text-[14.5px] font-medium leading-tight tracking-tight">
                {tenant.name}
              </p>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-faint">
                Reserva en línea
              </p>
            </div>
          </div>
          <Link
            href="/login"
            className="font-mono text-[10px] uppercase tracking-[0.09em] text-muted hover:text-ink"
          >
            Soy el negocio ↗
          </Link>
        </div>
      </header>

      <main className="shell py-8 sm:py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[1.65rem] tracking-[-0.03em] sm:text-[2.1rem]">
              Reserva tu cita
            </h1>
            <p className="mt-1 max-w-[52ch] text-[13.5px] leading-relaxed text-muted">
              Elige servicio, día y hora. Los horarios que ves ya descuentan las citas
              ocupadas y el descanso entre clientes.
            </p>
          </div>
          <p className="pill pill-neutral">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            {staff.length} disponibles
          </p>
        </div>

        {services.length === 0 || staff.length === 0 ? (
          <div className="card px-6 py-16 text-center">
            <p className="text-[15px] font-medium">Este negocio aún no publica su agenda.</p>
            <p className="mt-1 text-[13px] text-muted">
              Vuelve más tarde o escríbenos directamente.
            </p>
          </div>
        ) : (
          <BookingWizard tenant={tenant} services={services} staffCount={staff.length} />
        )}
      </main>

      <footer className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-6 text-[11.5px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            Reservas gestionadas con{" "}
            <Link href="/" className="text-muted underline underline-offset-4 hover:text-ink">
              Cupo
            </Link>
            .
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.09em]">
            {tenant.timezone} · {String(Math.floor(tenant.open_minute / 60)).padStart(2, "0")}:
            {String(tenant.open_minute % 60).padStart(2, "0")}–
            {String(Math.floor(tenant.close_minute / 60)).padStart(2, "0")}:
            {String(tenant.close_minute % 60).padStart(2, "0")}
          </p>
        </div>
      </footer>
    </div>
  );
}

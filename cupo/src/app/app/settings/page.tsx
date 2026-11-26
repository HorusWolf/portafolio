import { getSession } from "@/lib/auth";
import { getStaff, getTenantById } from "@/lib/queries";
import { SettingsForm } from "./settings-form";

export const metadata = { title: "Ajustes" };

export default async function SettingsPage() {
  const session = await getSession();
  if (!session) return null;

  const [tenant, staff] = await Promise.all([
    getTenantById(session.tenantId),
    getStaff(session.tenantId),
  ]);

  if (!tenant) return null;

  return (
    <div className="space-y-6">
      <header>
        <p className="label">Ajustes</p>
        <h1 className="mt-1.5 text-[1.7rem] tracking-[-0.03em] md:text-[2rem]">Negocio y equipo</h1>
        <p className="mt-1 text-[13px] text-muted">
          Horario, zona horaria y buffer entre citas. Todo se guarda en PostgreSQL.
        </p>
      </header>

      {session.role === "owner" ? (
        <SettingsForm tenant={tenant} />
      ) : (
        <div className="card p-5">
          <p className="text-[13px] text-muted">
            Tu rol es <span className="font-mono text-ink">staff</span>. Solo el dueño puede
            cambiar la configuración del negocio.
          </p>
        </div>
      )}

      <section className="card p-5">
        <p className="label">Equipo</p>
        <ul className="mt-3 divide-y divide-line">
          {staff.map((member) => (
            <li key={member.id} className="flex items-center justify-between gap-3 py-2.5">
              <div>
                <p className="text-[13.5px] font-medium">{member.name}</p>
                <p className="text-[11.5px] text-muted">{member.title ?? "Sin cargo"}</p>
              </div>
              <span className={member.active ? "pill pill-ok" : "pill pill-neutral"}>
                {member.active ? "Activo" : "Inactivo"}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-[10px] leading-relaxed text-faint">
          El personal define la agenda: dos profesionales pueden tener la misma hora.
        </p>
      </section>

      <section className="card p-5">
        <p className="label">Cómo está construido</p>
        <ul className="mt-3 space-y-2 text-[12.5px] leading-relaxed text-muted">
          <li className="flex gap-2">
            <span className="font-mono text-accent">01</span>
            Sesión firmada con HS256 en cookie httpOnly; contraseñas con bcrypt y límite de
            intentos por IP.
          </li>
          <li className="flex gap-2">
            <span className="font-mono text-accent">02</span>
            Cada consulta incluye el tenant de la sesión; no hay lecturas globales.
          </li>
          <li className="flex gap-2">
            <span className="font-mono text-accent">03</span>
            La reserva corre en una transacción con bloqueo de fila y un índice único parcial.
          </li>
          <li className="flex gap-2">
            <span className="font-mono text-accent">04</span>
            El correo de confirmación se encola en <code className="font-mono">outbox</code> dentro
            de la misma transacción.
          </li>
        </ul>
      </section>
    </div>
  );
}

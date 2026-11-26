import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getTenantById } from "@/lib/queries";
import { logoutAction } from "@/app/login/actions";
import { SidebarNav } from "@/components/sidebar-nav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  const tenant = await getTenantById(session.tenantId);
  if (!tenant) redirect("/login");

  return (
    <div className="min-h-screen bg-bg lg:grid lg:grid-cols-[15.5rem_1fr]">
      <aside className="hidden bg-ink p-4 text-white lg:flex lg:sticky lg:top-0 lg:h-screen lg:flex-col">
        <Link href="/app" className="flex items-center gap-2.5 px-1 py-1">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-white text-[11px] font-semibold text-ink">
            C
          </span>
          <span className="text-[15px] font-medium tracking-tight">Cupo</span>
        </Link>

        <div className="mt-6 border-y border-white/10 py-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/35">Negocio</p>
          <p className="mt-1 truncate text-[13.5px] text-white">{tenant.name}</p>
          <p className="mt-0.5 font-mono text-[10px] text-white/40">/{tenant.slug}</p>
        </div>

        <div className="mt-4 flex-1">
          <SidebarNav slug={tenant.slug} />
        </div>

        <div className="border-t border-white/10 pt-3">
          <p className="truncate px-3 text-[12px] text-white/70">{session.name}</p>
          <p className="truncate px-3 font-mono text-[10px] text-white/35">
            {session.email} · {session.role}
          </p>
          <form action={logoutAction} className="mt-2">
            <button
              type="submit"
              className="w-full rounded-md px-3 py-1.5 text-left font-mono text-[10px] uppercase tracking-[0.1em] text-white/40 transition-colors hover:bg-white/5 hover:text-white"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <Link href="/app" className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded bg-ink text-[10px] font-semibold text-white">
                C
              </span>
              <span className="text-[14px] font-medium">Cupo</span>
            </Link>
            <span className="truncate text-[12px] text-muted">{tenant.name}</span>
          </div>
          <div className="border-t border-line bg-ink px-2 py-2">
            <SidebarNav slug={tenant.slug} />
          </div>
        </header>

        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

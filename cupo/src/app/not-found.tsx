import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="max-w-md text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">404</p>
        <h1 className="mt-3 text-[1.8rem] tracking-[-0.03em]">Esta página no existe.</h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
          Puede que el negocio haya cambiado su enlace de reservas o que la página se haya
          movido.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/" className="btn btn-primary">
            Volver al inicio
          </Link>
          <Link href="/b/barberia-el-centro" className="btn btn-ghost">
            Ver la reserva de ejemplo
          </Link>
        </div>
      </div>
    </main>
  );
}

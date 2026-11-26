import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-32">
      <div className="shell">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">404</p>
        <h1 className="display mt-5 max-w-[16ch] text-[clamp(2.4rem,6vw,4.5rem)]">
          Esta página <span className="display-serif text-accent">no existe</span>.
        </h1>
        <p className="body-lg mt-6 max-w-[42ch]">
          Puede que el enlace haya cambiado o que el proyecto todavía no esté publicado.
        </p>
        <p className="mt-2 max-w-[42ch] font-mono text-[11px] leading-relaxed text-faint">
          This page doesn&apos;t exist — the link may have changed, or the project hasn&apos;t been published yet.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/es" className="btn btn-ghost">
            Volver al inicio <span aria-hidden="true">←</span>
          </Link>
          <Link href="/en" className="btn btn-ghost">
            Back home <span aria-hidden="true">←</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

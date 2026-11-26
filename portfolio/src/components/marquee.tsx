export function Marquee({ items }: { items: readonly string[] }) {
  const row = [...items, ...items];

  return (
    <div className="marquee overflow-hidden border-y border-line py-3.5" aria-hidden="true">
      <div className="marquee-track items-center gap-0">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center">
            <span className="whitespace-nowrap px-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {item}
            </span>
            <span className="text-[9px] text-accent">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

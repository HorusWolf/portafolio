"use client";

import { useEffect, useState } from "react";

export function LocalClock({ label }: { label: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("es-NI", {
        timeZone: "America/Managua",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

    setTime(format());
    const timer = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center justify-between gap-3">
      <span className="kicker">{label}</span>
      <span className="font-mono text-[11px] tabular-nums text-muted">
        {time ?? "--:--"} <span className="text-faint">UTC−6</span>
      </span>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/app", label: "Agenda", icon: "◷" },
  { href: "/app/bookings", label: "Citas", icon: "☰" },
  { href: "/app/services", label: "Servicios", icon: "✂" },
  { href: "/app/settings", label: "Ajustes", icon: "⚙" },
];

export function SidebarNav({ slug }: { slug: string }) {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-0.5">
      {links.map((link) => {
        const active =
          link.href === "/app" ? pathname === "/app" : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2 text-[13px] transition-colors ${
              active
                ? "bg-white/10 text-white"
                : "text-white/55 hover:bg-white/5 hover:text-white/85"
            }`}
          >
            <span aria-hidden="true" className="font-mono text-[11px] opacity-70">
              {link.icon}
            </span>
            {link.label}
          </Link>
        );
      })}
      <Link
        href={`/b/${slug}`}
        target="_blank"
        className="flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2 text-[13px] text-white/55 transition-colors hover:bg-white/5 hover:text-white/85"
      >
        <span aria-hidden="true" className="font-mono text-[11px] opacity-70">↗</span>
        Reserva pública
      </Link>
    </nav>
  );
}

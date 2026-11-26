import type { Dictionary } from "@/content/dictionary";
import type { ProjectStatus } from "@/content/types";

const styles: Record<ProjectStatus, { text: string; dot: string; border: string }> = {
  live: { text: "text-accent", dot: "bg-accent", border: "border-accent/30" },
  building: { text: "text-[#ffcf8b]", dot: "bg-[#ffcf8b]", border: "border-[#ffcf8b]/30" },
  "case-study": { text: "text-muted", dot: "bg-muted", border: "border-line" },
  "open-source": { text: "text-[#8ab4ff]", dot: "bg-[#8ab4ff]", border: "border-[#8ab4ff]/30" },
};

export function StatusBadge({
  status,
  dict,
  className = "",
}: {
  status: ProjectStatus;
  dict: Dictionary;
  className?: string;
}) {
  const style = styles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${style.border} ${style.text} ${className}`}
    >
      <span className={`h-1 w-1 rounded-full ${style.dot}`} aria-hidden="true" />
      {dict.status[status]}
    </span>
  );
}

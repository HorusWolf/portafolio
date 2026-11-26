"use client";

import { useState } from "react";

type CopyEmailProps = {
  email: string;
  label: string;
  copiedLabel: string;
};

export function CopyEmail({ email, label, copiedLabel }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-line-strong hover:text-paper"
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full transition-colors ${copied ? "bg-accent" : "bg-faint group-hover:bg-accent"}`}
      />
      {copied ? copiedLabel : label}
    </button>
  );
}

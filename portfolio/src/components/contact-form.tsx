"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/dictionary";

type Status = "idle" | "sending" | "success" | "error" | "invalid";

export function ContactForm({ copy, email }: { copy: Dictionary["contact"]; email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      company: String(data.get("company") ?? ""),
    };

    if (payload.name.length < 2 || payload.message.length < 10 || !payload.email.includes("@")) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="name" className="kicker text-faint">
            {copy.name}
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            placeholder={copy.namePlaceholder}
            className="border-b border-line bg-transparent pb-2 text-[15px] text-paper outline-none transition-colors placeholder:text-faint focus:border-accent"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className="kicker text-faint">
            {copy.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            placeholder={copy.emailPlaceholder}
            className="border-b border-line bg-transparent pb-2 text-[15px] text-paper outline-none transition-colors placeholder:text-faint focus:border-accent"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="kicker text-faint">
          {copy.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={4}
          placeholder={copy.messagePlaceholder}
          className="resize-none border-b border-line bg-transparent pb-2 text-[15px] leading-relaxed text-paper outline-none transition-colors placeholder:text-faint focus:border-accent"
        />
      </div>

      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-primary justify-center disabled:opacity-60"
        >
          {status === "sending" ? copy.sending : copy.send}
          <span aria-hidden="true">→</span>
        </button>
        <p className="max-w-[24ch] font-mono text-[10px] leading-relaxed tracking-[0.04em] text-faint sm:text-right">
          {copy.privacy}
        </p>
      </div>

      <div aria-live="polite" className="min-h-5 font-mono text-[11px] tracking-[0.03em]">
        {status === "success" && <p className="text-accent">{copy.success}</p>}
        {status === "invalid" && <p className="text-[#ff9d7a]">{copy.invalid}</p>}
        {status === "error" && (
          <p className="text-[#ff9d7a]">
            {copy.error}{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-4">
              {email}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}

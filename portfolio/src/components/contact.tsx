import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/types";
import { site, socials } from "@/content/site";
import { Reveal } from "./reveal";
import { CopyEmail } from "./copy-email";
import { ContactForm } from "./contact-form";

export function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-line py-20 md:py-28">
      <div
        className="pointer-events-none absolute -bottom-52 left-1/4 h-[30rem] w-[30rem] rounded-full opacity-[0.08] blur-[110px]"
        style={{ background: "radial-gradient(circle, #c8ff4d 0%, transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="kicker">{dict.contact.kicker}</p>
              <h2 className="display-serif mt-5 text-[clamp(2.8rem,7vw,5.2rem)] leading-[0.95] text-paper">
                {dict.contact.title}
              </h2>
              <p className="body-lg mt-6 max-w-[40ch]">{dict.contact.lede}</p>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-10">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex max-w-full items-center gap-3 break-all text-[clamp(1.05rem,2.1vw,1.5rem)] tracking-tight text-paper transition-colors hover:text-accent"
                >
                  <span className="border-b border-line-strong pb-1 transition-colors group-hover:border-accent">
                    {site.email}
                  </span>
                  <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
                <div className="mt-4">
                  <CopyEmail email={site.email} label={dict.contact.copy} copiedLabel={dict.contact.copied} />
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <ul className="mt-12 border-t border-line">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 border-b border-line py-4"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="w-16 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                          {social.label}
                        </span>
                        <span className="text-[13.5px] text-muted transition-colors group-hover:text-paper">
                          {social.handle}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[11px] text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-accent"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="border border-line bg-ink-2 p-6 md:p-8">
              <p className="kicker text-accent">{dict.contact.formTitle}</p>
              <div className="mt-7">
                <ContactForm copy={dict.contact} email={site.email} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

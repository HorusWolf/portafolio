import type { Block } from "@/content/types";
import type { Locale } from "@/content/types";
import { headingId } from "@/lib/slug";
import { Reveal } from "./reveal";

export function BlockRenderer({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return (
    <div className="space-y-10">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        if (block.type === "h2") {
          return (
            <Reveal key={key}>
              <h2
                id={headingId(block.text[locale])}
                className="flex scroll-mt-28 items-baseline gap-3 pt-4 text-[1.55rem] tracking-[-0.025em] text-paper md:text-[1.8rem]"
              >
                <span className="h-px w-6 shrink-0 translate-y-[-0.35em] bg-accent" aria-hidden="true" />
                {block.text[locale]}
              </h2>
            </Reveal>
          );
        }

        if (block.type === "p") {
          return (
            <Reveal key={key}>
              <p className="text-[16px] leading-[1.8] text-[#bdbab2]">{block.text[locale]}</p>
            </Reveal>
          );
        }

        if (block.type === "ul") {
          return (
            <Reveal key={key}>
              <ul className="space-y-3.5">
                {block.items[locale].map((item) => (
                  <li key={item.slice(0, 32)} className="flex gap-3.5 text-[15px] leading-[1.7] text-[#bdbab2]">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        }

        if (block.type === "callout") {
          return (
            <Reveal key={key}>
              <aside className="border-l-2 border-accent bg-accent/[0.045] px-5 py-5 md:px-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {block.title[locale]}
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.75] text-[#c9c6bd]">{block.text[locale]}</p>
              </aside>
            </Reveal>
          );
        }

        if (block.type === "code") {
          return (
            <Reveal key={key}>
              <figure className="overflow-hidden border border-line bg-[#0a0b0d]">
                <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                    {block.lang}
                  </span>
                  <span className="flex gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2c2d32]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2c2d32]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 text-[12px] leading-[1.7] text-[#cfd3c8] md:p-5 md:text-[12.5px]">
                  <code>{block.code}</code>
                </pre>
                {block.caption && (
                  <figcaption className="border-t border-line px-4 py-2.5 font-mono text-[10px] leading-relaxed text-faint">
                    {block.caption[locale]}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          );
        }

        if (block.type === "diagram") {
          return (
            <Reveal key={key}>
              <figure className="border border-line bg-ink-2 p-4 md:p-6">
                <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
                  {block.nodes.map((node, nodeIndex) => (
                    <li key={nodeIndex} className="relative bg-ink-2 p-4">
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                        {String(nodeIndex + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-2 text-[13.5px] leading-snug text-paper">{node.label[locale]}</p>
                      <p className="mt-1 font-mono text-[10px] leading-relaxed text-faint">
                        {node.detail[locale]}
                      </p>
                      {nodeIndex < block.nodes.length - 1 && (
                        <span
                          className="absolute -right-1.5 top-1/2 z-10 hidden -translate-y-1/2 bg-ink-2 px-1 font-mono text-[10px] text-faint lg:block"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
                <figcaption className="mt-4 border-t border-line pt-3 font-mono text-[10px] leading-relaxed text-faint">
                  {block.caption[locale]}
                </figcaption>
              </figure>
            </Reveal>
          );
        }

        if (block.type === "metrics") {
          return (
            <Reveal key={key}>
              <dl className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                {block.items.map((item) => (
                  <div key={item.label[locale]} className="bg-ink-2 p-4">
                    <dt className="sr-only">{item.label[locale]}</dt>
                    <dd>
                      <span className="block text-[1.7rem] tracking-tight text-accent">{item.value}</span>
                      <span className="mt-1 block font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-faint">
                        {item.label[locale]}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          );
        }

        return (
          <Reveal key={key}>
            <blockquote className="border-y border-line py-6">
              <p className="display-serif text-[1.6rem] leading-snug text-paper md:text-[2rem]">
                “{block.text[locale]}”
              </p>
            </blockquote>
          </Reveal>
        );
      })}
    </div>
  );
}

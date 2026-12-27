import { articles, scripts, type Article } from "@/data/writing";
import { Reveal } from "./Reveal";
import { RevealText } from "./RevealText";

const FEATURED = 4;

/** The written archive: the best few as full rows, everything else folded. */
export function Writing() {
  const more = articles.slice(FEATURED);

  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <span className="meta">The archive</span>
        <span className="annotation ml-auto">
          {articles.length + scripts.length} pieces · opens in Drive
        </span>
      </div>

      <RevealText as="h3" className="display mt-5 text-[clamp(2rem,7vw,4.5rem)] uppercase">
        Things I&rsquo;ve written.
      </RevealText>

      <Reveal>
        <ul className="mt-12 md:mt-16">
          {articles.slice(0, FEATURED).map((a) => (
            <li key={a.href} className="border-b border-line first:border-t">
              <a
                href={a.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="open"
                className="group flex items-baseline gap-6 py-5"
              >
                <span className="flex-1 text-[clamp(1rem,2.2vw,1.25rem)] leading-snug transition-colors group-hover:text-accent-ink">
                  {a.title}
                </span>
                <span className="annotation hidden shrink-0 sm:block">{a.topic}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-ink-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent-ink"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-8 space-y-3">
          <Fold title={`${more.length} more articles`} note="Money, AI, health and awareness" items={more} />
          <Fold
            title={`How-to series, ${scripts.length} scripts`}
            note="Teaching digital tasks to an older audience, one step at a time"
            items={scripts}
          />
        </div>
      </Reveal>
    </div>
  );
}

function Fold({ title, note, items }: { title: string; note: string; items: Article[] }) {
  return (
    <details>
      <summary className="cursor-pointer py-3">
        <span className="meta text-ink">{title}</span>
        <span className="annotation mt-1 block">{note}</span>
      </summary>

      <ul className="mt-3 grid gap-x-10 gap-y-1 border-t border-line pt-5 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="open"
              className="group flex items-baseline gap-2 py-2 text-[0.95rem] leading-snug text-ink-muted transition-colors hover:text-ink"
            >
              <span className="flex-1">{s.title}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-xs opacity-0 transition-opacity group-hover:opacity-100"
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

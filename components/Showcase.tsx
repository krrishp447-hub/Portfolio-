"use client";

import Image from "next/image";
import { useState } from "react";
import type { Asset } from "@/data/projects";
import {
  coverOf,
  kindOf,
  showcase,
  youtubeId,
  type Kind,
  type ShowcaseGroup,
  type ShowcaseItem,
} from "@/data/showcase";
import { ImageLightbox } from "./ImageLightbox";

const ACTION: Record<Kind, string> = { Videos: "Play", Reels: "Watch ↗", Sites: "Visit ↗", Stills: "View" };

/**
 * Selected work, one client at a time: names on the left, that client's pieces
 * on the right in a single shape. Content lives in data/showcase.ts.
 */
export function Showcase() {
  const [group, setGroup] = useState(showcase[0]);
  const [still, setStill] = useState<Asset | null>(null);

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-14 lg:pr-24">
      <div
        role="group"
        aria-label="Choose a client"
        className="self-start border-t border-ink lg:sticky lg:top-24"
      >
        {showcase.map((g) => {
          const on = g === group;
          return (
            <button
              key={g.name}
              type="button"
              aria-pressed={on}
              onClick={() => setGroup(g)}
              className={`flex w-full items-baseline justify-between gap-4 border-b border-ink px-3 py-3 text-left transition-colors lg:py-4 ${
                on ? "bg-ink text-paper" : "text-ink hover:bg-paper-sunk"
              }`}
            >
              <span>
                <span className="block text-lg font-medium leading-tight">{g.name}</span>
                {on && <span className="mt-1 block text-sm opacity-75">{g.about}</span>}
              </span>
              <span className="text-sm tabular-nums opacity-75">{g.items.length}</span>
            </button>
          );
        })}
      </div>

      <div>
      <ul className={`grid content-start gap-x-4 gap-y-7 ${columns(group)}`}>
        {group.items.map((item) => (
          <li key={item.url ?? item.image}>
            <Tile item={item} shape={group.shape} onStill={setStill} />
          </li>
        ))}
      </ul>
      {group.link && (
        <a
          href={group.link.href}
          target="_blank"
          rel="noreferrer"
          data-cursor="open"
          className="mt-8 inline-block border-b border-accent-ink pb-0.5 text-[0.95rem] text-accent-ink"
        >
          {group.link.label} ↗
        </a>
      )}
      </div>

      <ImageLightbox asset={still} onClose={() => setStill(null)} />
    </div>
  );
}

function columns({ shape, items }: ShowcaseGroup) {
  if (shape === "tall") return items.length === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 sm:grid-cols-4";
  return items.length > 4 ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2";
}

// Module-level so its identity is stable: inline, every re-render would re-run
// it and pull focus back into the player.
const focusOnMount = (el: HTMLElement | null) => el?.focus();

function Tile({
  item,
  shape,
  onStill,
}: {
  item: ShowcaseItem;
  shape: ShowcaseGroup["shape"];
  onStill: (a: Asset) => void;
}) {
  const [playing, setPlaying] = useState(false);
  const cover = coverOf(item);
  const video = item.url ? youtubeId(item.url) : null;
  const frame = `relative block w-full overflow-hidden rounded-md bg-paper-sunk ring-1 ring-ink/15 ${
    shape === "tall" ? "aspect-[9/16]" : "aspect-video"
  }`;

  const caption = (
    <span className="mt-2.5 block">
      <span className="block text-[0.95rem] font-medium leading-snug text-ink">{item.title}</span>
      <span className="mt-0.5 block text-sm text-ink-muted group-hover:text-accent-ink">
        {ACTION[kindOf(item)]}
      </span>
    </span>
  );

  // The player only loads once asked for, so each piece costs one image.
  if (video && playing) {
    return (
      <div>
        <iframe
          ref={focusOnMount}
          src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0`}
          title={item.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className={frame}
        />
        {caption}
      </div>
    );
  }

  const face = (
    <>
      <span className={frame}>
        {cover ? (
          <Image
            src={cover}
            alt=""
            fill
            sizes={shape === "tall" ? "(max-width: 640px) 50vw, 300px" : "(max-width: 640px) 100vw, 480px"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          // No cover to fetch, so the title becomes the picture.
          <span aria-hidden="true" className="display flex h-full items-start p-4 text-lg uppercase text-ink">
            <span className="line-clamp-4">{item.title}</span>
          </span>
        )}
      </span>
      {caption}
    </>
  );

  if (item.url && !video) {
    return (
      <a href={item.url} target="_blank" rel="noreferrer" data-cursor="open" className="group block">
        {face}
      </a>
    );
  }

  return (
    <button
      type="button"
      data-cursor="view"
      className="group block w-full text-left"
      onClick={() => {
        if (video) setPlaying(true);
        else if (item.image) onStill({ src: item.image, video: item.video, alt: item.title, caption: item.title });
      }}
    >
      {face}
    </button>
  );
}

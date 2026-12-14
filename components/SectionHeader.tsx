"use client";

import { useState } from "react";
import { RevealText } from "./RevealText";

/**
 * Section chapter marker + headline.
 *
 * The chapter rule sticks to the top of the viewport while its section scrolls
 * underneath, so you always know which chapter you are in, and the page reads
 * as a set of rooms rather than one long scroll. The headline sets itself word
 * by word as it arrives.
 *
 * It only genuinely sticks since the poster pass: the manga design put
 * `overflow: hidden` on every section, which makes a section its own scroll
 * container and stops `position: sticky` dead inside it. The rule used to
 * scroll away with the section it was meant to pin above.
 *
 * `.poster-rule` is the hairline-with-accent-dots from the title card; the
 * padding on the labels is what keeps them clear of the two dots.
 *
 * Easter egg: clicking the section number three times admits it noticed.
 * A real button, so it is keyboard reachable rather than a mouse-only secret.
 */
export function SectionHeader({
  num,
  label,
  heading,
  aside,
}: {
  num: string;
  label: string;
  heading: string;
  aside?: string;
}) {
  const [clicks, setClicks] = useState(0);
  const found = clicks >= 3;

  // A fragment, not a <header>, and that is load-bearing. A sticky element can
  // only travel inside its containing block, so while this bar sat in a header
  // wrapping just the title, it came unstuck the moment that short block left
  // the viewport. As a direct child of the <section> its containing block is
  // the whole chapter, which is the behaviour described above. The <h2> still
  // labels the section, so nothing is lost semantically.
  return (
    <>
      <div className="poster-rule sticky top-0 z-20 flex items-baseline gap-4 bg-[var(--section-bg,var(--paper))] pb-3 pt-4 backdrop-blur-[2px]">
        <button
          type="button"
          onClick={() => setClicks((c) => c + 1)}
          className="meta poster-label pl-4 transition-opacity hover:opacity-70"
          aria-label={`Section ${num}, ${label}`}
        >
          {num} / {label}
        </button>
        {found && (
          <span className="annotation text-accent-ink" role="status">
            You found this. Why?
          </span>
        )}
        {/* The right padding clears the two accent dots; the wider one on md
            clears the fixed chapter nav, which this rule scrolls past before
            it pins. */}
        {aside && !found && (
          <span className="annotation ml-auto hidden pr-4 sm:block md:pr-28">{aside}</span>
        )}
      </div>

      <RevealText className="display mb-12 mt-8 text-[clamp(2rem,7vw,4.5rem)] uppercase sm:mb-16 md:mb-28">
        {heading}
      </RevealText>
    </>
  );
}

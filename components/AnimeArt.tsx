"use client";

/**
 * Panel art, drawn as inline SVG in the poster idiom.
 *
 * Geometry rather than illustration: stadium forms, hairlines, flat accent
 * blocks and crop marks, built from the same vocabulary as the title card, with
 * an accent copy offset beneath the ink the way `.display` carries its shadow.
 * Each mark means the line it sits beside instead of decorating it, so the
 * sequence reads as a printed strip rather than a manga spread.
 *
 * Two constraints hold the file together:
 *
 *  - The class names are the GSAP timeline's selectors, not descriptions, so
 *    they survive any redraw. `.fx-slash` must stay a <path>, because the
 *    timeline measures it with getTotalLength() to draw it on; `.fx-lines` must
 *    contain real <line> children, because that is what the stagger targets.
 *    Rename either and the animation runs against nothing, silently.
 *  - Every coordinate is rounded. These render on the server too, and Math.sin
 *    and Math.cos disagree with themselves across engines in the last bits,
 *    which is enough for React to report a hydration mismatch on the attribute.
 */

/** Radial spokes around a centre, rounded so server and client agree exactly. */
function spokes(cx: number, cy: number, count: number, from: number, to: (i: number) => number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const r = to(i);
    return {
      key: i,
      x1: Math.round(cx + c * from),
      y1: Math.round(cy + s * from),
      x2: Math.round(cx + c * r),
      y2: Math.round(cy + s * r),
    };
  });
}

/**
 * 01, "The first cut is the thumbnail."
 * A frame, crop marks closing on it, and the cut that decides it.
 */
export function CutFrame() {
  const frame = "M 160 95 H 440 V 305 H 160 Z";
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      <path d={frame} transform="translate(10 10)" fill="none" stroke="var(--accent)" strokeWidth="11" />
      <path d={frame} fill="none" stroke="currentColor" strokeWidth="11" />

      {/* Crop marks: the judgement closing in before anyone sees the work. */}
      <g className="fx-katana" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="square">
        <path d="M112 58 H158 M112 58 V104" />
        <path d="M488 342 H442 M488 342 V296" />
      </g>

      {/* The cut itself. Paths, because the timeline draws them on by length. */}
      <path
        className="fx-slash"
        d="M78 336 L522 72"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="15"
        strokeLinecap="square"
      />
      <path
        className="fx-slash"
        d="M104 368 L548 104"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="square"
        opacity="0.45"
      />
    </svg>
  );
}

/**
 * 02, "Zero subscribers. Zero excuses."
 * The zero set as a stadium, the same construction the title card's round
 * letters use, standing on its own rule.
 */
export function ZeroStanding() {
  const r = 85;
  const zero = `M 215 128 A ${r} ${r} 0 0 1 385 128 L 385 232 A ${r} ${r} 0 0 1 215 232 Z`;
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      <circle className="fx-disc" cx="300" cy="180" r="138" fill="var(--accent)" opacity="0.22" />

      <g className="fx-figure">
        <path d={zero} transform="translate(9 9)" fill="none" stroke="var(--accent)" strokeWidth="26" />
        <path d={zero} fill="none" stroke="currentColor" strokeWidth="26" />
      </g>

      {/* One group, not three elements sharing the hook: the timeline reaches
          `.fx-ground` with querySelector, so only the first of three would ever
          animate and the dots would pop in while the rule was still drawing.
          Scaled as a group, the rule grows out from its centre and takes its
          terminals with it. */}
      <g className="fx-ground">
        <path d="M118 332 H482" stroke="currentColor" strokeWidth="5" strokeLinecap="square" />
        <circle cx="118" cy="332" r="7" fill="var(--accent)" />
        <circle cx="482" cy="332" r="7" fill="var(--accent)" />
      </g>
    </svg>
  );
}

/**
 * 03, "Retention is a duel."
 * A retention curve that is flat for a moment and then falls off a cliff, with
 * the impact marked where it goes.
 */
export function RetentionDrop() {
  const burst = spokes(186, 196, 20, 52, (i) => 132 + (i % 3) * 30);
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      {/* baseline */}
      <path d="M70 344 H530" stroke="currentColor" strokeWidth="3" opacity="0.3" />

      {/* the curve: ten good seconds, then the fall */}
      <path
        d="M70 104 L146 104 C 188 104, 198 298, 300 312 C 400 326, 462 320, 530 318"
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="square"
      />

      <g className="fx-lines" stroke="var(--accent)" strokeWidth="5" strokeLinecap="square">
        {burst.map((l) => (
          <line key={l.key} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
        ))}
      </g>
      <circle className="fx-burst" cx="186" cy="196" r="34" fill="var(--accent)" />
    </svg>
  );
}

/**
 * 04, "Ship. Read the data. Sharpen. Again."
 * A loop closing on itself over a block of data rules.
 */
export function ShipLoop() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" aria-hidden="true">
      <circle className="fx-burst" cx="300" cy="200" r="112" fill="var(--accent)" />

      {/* the data, read straight through the middle */}
      <g className="fx-lines" stroke="var(--paper)" strokeWidth="9" strokeLinecap="square">
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={i} x1="208" y1={152 + i * 16} x2="392" y2={152 + i * 16} opacity={0.3 + i * 0.1} />
        ))}
      </g>

      {/* the cycle: an open ring with a head, so it reads as "again" */}
      <g className="fx-katana" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="square">
        <path d="M 300 44 A 156 156 0 1 1 144 200" />
        <path d="M 300 44 L 258 14 M 300 44 L 258 74" />
      </g>
    </svg>
  );
}

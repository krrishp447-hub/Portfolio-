"use client";

/**
 * The poster panel: a slot-reel headline and a mascot who waves.
 *
 * Every letter is drawn here as a stroked centre-line path, so the headline is
 * real geometry rather than a font that has to load. Each one rolls into place
 * like a slot reel, the shared giant letter lands last, and a hand-inked figure
 * rises from behind the baseline to wave.
 *
 * Styling is this site's, not a generic poster's: pink accent on warm paper,
 * purple ink, Mochiy for the labels, and the accent offset under every glyph
 * the way `h1.display` carries `text-shadow: 2px 2px 0 var(--accent)`. The
 * panel border and hard accent shadow come free from `main > section`, so
 * nothing here draws its own frame.
 *
 * The figure is a MASCOT, deliberately not a likeness. The real portrait lives
 * in Hero, where the hover swap earns it. Drawing a recognisable Krish from a
 * cartoon rig would be a fabricated likeness, which the content rule forbids.
 *
 * Interaction: hover a letter to re-roll it, hover or click the mascot to make
 * him wave (his eyes track the pointer), click a corner to roll the dice, click
 * the paper to throw letters, click the badge to replay the intro.
 */

import * as React from "react";
import { profile, tags } from "@/data/profile";

/* ---------------------------------------------------------------------------
   Glyphs. Monoline condensed capitals drawn as centre-line paths and stroked
   with square caps, so a letter fills its [0,w] x [0,h] box exactly at any
   weight. Round letters are stadiums, which is what gives the face its poster
   character.
--------------------------------------------------------------------------- */
const WIDE: Record<string, number> = { A: 1.04, M: 1.3, N: 1.04, Q: 1.02, V: 1.04, W: 1.44, X: 1.02 };

function glyphWidth(ch: string, w: number, s: number): number {
  if (ch === "I") return s;
  if (ch === " ") return w * 0.5;
  return w * (WIDE[ch] ?? 1);
}

function glyphPath(ch: string, w: number, h: number, s: number): string {
  const i = s / 2;
  const x0 = i;
  const x1 = w - i;
  const y0 = i;
  const y1 = h - i;
  const xm = w / 2;
  const ym = h / 2;
  const bw = x1 - x0;
  const bh = y1 - y0;
  const r = bw / 2;
  const c = Math.min(bw * 0.62, bh / 4);
  const q = (...parts: (string | number)[]) =>
    parts.map((p) => (typeof p === "number" ? String(Math.round(p * 10) / 10) : p)).join(" ");
  const arc = (rad: number, sweep: 0 | 1, x: number, y: number) => q("A", rad, rad, 0, 0, sweep, x, y);
  const stadium = q("M", x0, y0 + r) + arc(r, 1, x1, y0 + r) + q("L", x1, y1 - r) + arc(r, 1, x0, y1 - r) + "Z";
  const open = q("M", x1, y0 + r) + arc(r, 0, x0, y0 + r) + q("L", x0, y1 - r) + arc(r, 0, x1, y1 - r);
  const bowl = (yb: number) => {
    const k = Math.min(c, (yb - y0) / 2);
    return (
      q("M", x0, y1, "L", x0, y0, "L", x1 - k, y0) +
      arc(k, 1, x1, y0 + k) +
      q("L", x1, yb - k) +
      arc(k, 1, x1 - k, yb) +
      q("L", x0, yb)
    );
  };
  switch (ch) {
    case "A": {
      const ay = y0 + bh * 0.64;
      const t = (y1 - ay) / bh;
      return q("M", x0, y1, "L", xm, y0, "L", x1, y1, "M", x0 + (xm - x0) * t, ay, "L", x1 - (x1 - xm) * t, ay);
    }
    case "B": {
      const yb = y0 + bh * 0.47;
      const xt = x1 - s * 0.4;
      const ct = Math.min(c, (yb - y0) / 2, xt - x0);
      const cb = Math.min(c, (y1 - yb) / 2, bw);
      return (
        q("M", x0, yb, "L", xt - ct, yb) +
        arc(ct, 0, xt, yb - ct) +
        q("L", xt, y0 + ct) +
        arc(ct, 0, xt - ct, y0) +
        q("L", x0, y0, "L", x0, y1, "L", x1 - cb, y1) +
        arc(cb, 0, x1, y1 - cb) +
        q("L", x1, yb + cb) +
        arc(cb, 0, x1 - cb, yb) +
        q("L", x0, yb)
      );
    }
    case "C":
      return open;
    case "D": {
      const k = Math.min(bw * 0.75, bh / 2);
      return q("M", x0, y0, "L", x1 - k, y0) + arc(k, 1, x1, y0 + k) + q("L", x1, y1 - k) + arc(k, 1, x1 - k, y1) + q("L", x0, y1) + "Z";
    }
    case "E":
      return q("M", x1, y0, "L", x0, y0, "L", x0, y1, "L", x1, y1, "M", x0, ym, "L", x1 - bw * 0.12, ym);
    case "F":
      return q("M", x1, y0, "L", x0, y0, "L", x0, y1, "M", x0, ym - bh * 0.02, "L", x1 - bw * 0.12, ym - bh * 0.02);
    case "G":
      return open + q("L", x1, ym + bh * 0.04, "L", xm, ym + bh * 0.04);
    case "H":
      return q("M", x0, y0, "L", x0, y1, "M", x1, y0, "L", x1, y1, "M", x0, ym, "L", x1, ym);
    case "I":
      return q("M", xm, y0, "L", xm, y1);
    case "J":
      return q("M", x1, y0, "L", x1, y1 - r) + arc(r, 1, x0, y1 - r) + q("L", x0, y1 - r - bh * 0.06);
    case "K":
      return q("M", x0, y0, "L", x0, y1, "M", x1, y0, "L", x0, y0 + bh * 0.62, "M", x0 + bw * 0.28, y0 + bh * 0.47, "L", x1, y1);
    case "L":
      return q("M", x0, y0, "L", x0, y1, "L", x1, y1);
    case "M":
      return q("M", x0, y1, "L", x0, y0, "L", xm, y0 + bh * 0.55, "L", x1, y0, "L", x1, y1);
    case "N":
      return q("M", x0, y1, "L", x0, y0, "L", x1, y1, "L", x1, y0);
    case "O":
      return stadium;
    case "P":
      return bowl(y0 + bh * 0.52);
    case "Q":
      return stadium + q("M", xm + bw * 0.1, y1 - bh * 0.16, "L", x1 + s * 0.2, y1 + s * 0.3);
    case "R":
      return bowl(y0 + bh * 0.5) + q("M", x0 + bw * 0.42, y0 + bh * 0.5, "L", x1, y1);
    case "S":
      return q("M", x1, y0 + r) + arc(r, 0, x0, y0 + r) + q("C", x0, ym - bh * 0.02, x1, ym + bh * 0.02, x1, y1 - r) + arc(r, 1, x0, y1 - r);
    case "T":
      return q("M", x0, y0, "L", x1, y0, "M", xm, y0, "L", xm, y1);
    case "U":
      return q("M", x0, y0, "L", x0, y1 - r) + arc(r, 0, x1, y1 - r) + q("L", x1, y0);
    case "V":
      return q("M", x0, y0, "L", xm, y1, "L", x1, y0);
    case "W": {
      const k = bw * 0.24;
      return q("M", x0, y0, "L", x0 + k, y1, "L", xm, y0 + bh * 0.3, "L", x1 - k, y1, "L", x1, y0);
    }
    case "X":
      return q("M", x0, y0, "L", x1, y1, "M", x1, y0, "L", x0, y1);
    case "Y":
      return q("M", x0, y0, "L", xm, ym - bh * 0.04, "L", x1, y0, "M", xm, ym - bh * 0.04, "L", xm, y1);
    case "Z":
      return q("M", x0, y0, "L", x1, y0, "L", x0, y1, "L", x1, y1);
    default:
      return "";
  }
}

/* ---------------------------------------------------------------------------
   Layout. The poster reads as two rows sharing one giant letter: P[O]RT /
   F[O]LIO. Left rows hug the giant letter, right rows start after the gap the
   mascot stands in.
--------------------------------------------------------------------------- */
type Cell = { ch: string; x: number; y: number; w: number; h: number; s: number; row: number; giant: boolean };

const LH = 230; // letter height
const LW = 115; // base letter width
const LS = 22; // stroke
const LGAP = 30; // letter spacing
const ROWGAP = 20;
const GW = 220; // giant letter base width
const GS = 42; // giant stroke
const MARGIN = 100;
const CHAR_GAP = 520; // room between the giant letter and the right rows
const TOP = 100;

/** Accent offset under each glyph: the SVG form of the display text-shadow. */
const SHADOW = 5;
const GIANT_SHADOW = 8;

const cleanRow = (s: string) => s.toUpperCase().replace(/[^A-Z ]/g, "").trim();

function rowWidth(str: string): number {
  let t = 0;
  [...str].forEach((ch, i) => {
    t += glyphWidth(ch, LW, LS) + (i ? LGAP : 0);
  });
  return t;
}

function layoutPoster(left: readonly string[], giant: string, right: readonly string[], compact: boolean) {
  // A tall container gets a tighter gap and a smaller mascot, so the poster can
  // fill a phone's width instead of floating in the middle of it.
  const margin = compact ? 30 : MARGIN;
  const charGap = compact ? 390 : CHAR_GAP;
  const charScale = compact ? 0.84 : 1;
  // Labels are sized in poster units, so at phone width 30 units renders under
  // 9px, below .annotation. Compact mode scales them up rather than shrinking.
  const label = compact ? 50 : 30;
  const l = [cleanRow(left[0] ?? ""), cleanRow(left[1] ?? "")];
  const r = [cleanRow(right[0] ?? ""), cleanRow(right[1] ?? "")];
  const g = cleanRow(giant).replace(/ /g, "").slice(0, 1) || "O";
  const lw = Math.max(rowWidth(l[0]), rowWidth(l[1]));
  const rw = Math.max(rowWidth(r[0]), rowWidth(r[1]));
  const cells: Cell[] = [];
  const place = (str: string, x0: number, row: number) => {
    let x = x0;
    for (const ch of str) {
      const w = glyphWidth(ch, LW, LS);
      if (ch !== " ") cells.push({ ch, x, y: TOP + row * (LH + ROWGAP), w, h: LH, s: LS, row, giant: false });
      x += w + LGAP;
    }
  };
  l.forEach((row, i) => place(row, margin + lw - rowWidth(row), i));
  const gx = margin + lw + (lw ? LGAP : 0);
  const gw = g === "I" ? GS : GW * (WIDE[g] ?? 1);
  const gapStart = gx + gw;
  const rx = gapStart + charGap;
  r.forEach((row, i) => place(row, rx, i));
  cells.push({ ch: g, x: gx, y: TOP, w: gw, h: LH * 2 + ROWGAP, s: GS, row: 0, giant: true });
  const width = rx + rw + margin;
  return { cells, width, height: 700, margin, charScale, label, charX: gapStart + charGap * 0.36 };
}

const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Deterministic pseudo-random in [0, 1).
 *
 * Integer mixing rather than the usual `Math.sin` trick, because this runs on
 * the server too. Transcendentals are implementation-defined down in the last
 * bits, so Node's sin and the browser's sin disagree around the twelfth
 * decimal; that was enough to render the mascot's specks at cx 163.57145838279
 * on the server and 163.57145838210 on the client, and React reported a
 * hydration mismatch on every load. Every operation below is exactly specified
 * by the spec, so both sides produce identical bits.
 */
const hash = (n: number) => {
  // Scaled before truncating so fractional inputs stay distinct.
  let t = (Math.trunc(n * 1000) + 0x9e3779b9) | 0;
  t = Math.imul(t ^ (t >>> 15), 0x85ebca6b) | 0;
  t = Math.imul(t ^ (t >>> 13), 0xc2b2ae35) | 0;
  return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
};

// Intro timeline, ms. The CSS below carries the same beats.
const SCRAMBLE_AT = 2650;
const WAVE_AT = 4950;
const READY_AT = 7000;
const WAVE_MS = 1500;

const MOTION = "(prefers-reduced-motion: reduce)";

function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** Decodes a label character by character, like a departure board settling. */
function useScramble(text: string, startAt: number, token: number, active: boolean) {
  const [out, setOut] = React.useState("");
  React.useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = now - t0 - startAt;
      if (t >= (text.length - 1) * 30 + 320) {
        setOut(text);
        return;
      }
      if (t < 0) {
        // Before this label's turn. Blanking here rather than in the effect
        // body is what clears the previous run's text on a replay; React bails
        // out of the identical value, so this does not re-render every frame.
        setOut("");
      } else if (now - last > 45) {
        last = now;
        let s = "";
        for (let i = 0; i < text.length && t >= i * 30; i++) {
          const ch = text[i];
          s += ch === " " || t > i * 30 + 320 ? ch : AZ[(Math.random() * 26) | 0];
        }
        setOut(s);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, startAt, token, active]);
  // Derived rather than synced: with the intro off, the text is simply final.
  return active ? out : text;
}

// Module-level so their identity is stable across renders: as inline defaults
// these arrays would be new objects every render and defeat every useMemo below.
const LEFT: [string, string] = ["P", "F"];
const RIGHT: [string, string] = ["RT", "LIO"];
const ROLES: [string, string] = [tags[0], tags[5]];

export type PosterProps = {
  /** Top-left label. */
  name?: string;
  /** Top-right label. */
  place?: string;
  /** Bottom labels, left and right. */
  roles?: readonly [string, string];
  /** Letters left of the giant letter, top row and bottom row. */
  lettersLeft?: readonly [string, string];
  /** The one tall letter both rows share. */
  giantLetter?: string;
  /** Letters right of the mascot, top row and bottom row. */
  lettersRight?: readonly [string, string];
  /** What the drawn headline says, for screen readers. */
  title?: string;
  /** Badge text; a "/" breaks the line. */
  signature?: string;
  /** Speech bubble shown while he waves. */
  greeting?: string;
  /** Play the intro on mount. */
  intro?: boolean;
  height?: string;
  className?: string;
};

type Burst = { id: number; x: number; y: number; bits: { ch: string; dx: number; dy: number; rot: number }[] };

export function Poster({
  name = profile.name,
  place = profile.location,
  roles = ROLES,
  lettersLeft = LEFT,
  giantLetter = "O",
  lettersRight = RIGHT,
  title = "Portfolio",
  signature,
  greeting = "Hello!",
  intro = true,
  height = "clamp(520px, 86svh, 900px)",
  className = "",
}: PosterProps) {
  const uid = React.useId().replace(/:/g, "");
  const rootRef = React.useRef<HTMLDivElement>(null);
  const headRef = React.useRef<SVGGElement>(null);
  const frame = React.useRef(0);
  const timers = React.useRef<number[]>([]);
  const lastRoll = React.useRef<number[]>([]);
  const burstId = React.useRef(0);
  const wavingRef = React.useRef(false);

  // Server snapshot is false, not true: rendering the finished poster on the
  // server and then starting the intro on the client flashes the end state.
  const reduced = React.useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(MOTION).matches,
    () => false,
  );

  const [run, setRun] = React.useState(0);
  // Which run has finished its intro. Comparing against `run` derives `ready`
  // instead of resetting a flag inside the effect, so a replay reads as
  // not-ready the moment `run` increments.
  const [doneRun, setDoneRun] = React.useState(-1);
  const [waving, setWaving] = React.useState(false);
  const [rolls, setRolls] = React.useState<number[]>([]);
  const [dice, setDice] = React.useState<[number, number]>([2, 1]);
  const [diceSpin, setDiceSpin] = React.useState<[number, number]>([0, 0]);
  const [bursts, setBursts] = React.useState<Burst[]>([]);
  const [compact, setCompact] = React.useState(false);

  // Every timeout is tracked so unmount cancels the lot.
  const later = React.useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  }, []);

  React.useEffect(() => {
    const pending = timers.current;
    const raf = frame;
    return () => {
      pending.forEach(clearTimeout);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height: h } = e.contentRect;
      if (width && h) setCompact(width / h < 0.9);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const wave = React.useCallback(() => {
    if (wavingRef.current) return;
    wavingRef.current = true;
    setWaving(true);
    later(() => {
      wavingRef.current = false;
      setWaving(false);
    }, WAVE_MS);
  }, [later]);

  const playing = intro && !reduced;
  // With no intro to play there is nothing to wait for, so the poster is ready.
  const ready = !playing || doneRun === run;
  React.useEffect(() => {
    if (!playing) return;
    const a = later(wave, WAVE_AT);
    const b = later(() => setDoneRun(run), READY_AT);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [run, playing, wave, later]);

  const L = React.useMemo(
    () => layoutPoster(lettersLeft, giantLetter, lettersRight, compact),
    [lettersLeft, giantLetter, lettersRight, compact],
  );
  const letters = L.cells.map((c) => c.ch).join("") || "ABC";

  const nameU = name.toUpperCase();
  const placeU = place.toUpperCase();
  const roleL = (roles[0] ?? "").toUpperCase();
  const roleR = (roles[1] ?? "").toUpperCase();
  const nameT = useScramble(nameU, SCRAMBLE_AT, run, playing);
  const placeT = useScramble(placeU, SCRAMBLE_AT + 250, run, playing);
  const roleLT = useScramble(roleL, SCRAMBLE_AT + 150, run, playing);
  const roleRT = useScramble(roleR, SCRAMBLE_AT + 400, run, playing);

  const sig = React.useMemo(() => {
    if (signature) return signature.toUpperCase().split("/").slice(0, 2);
    const first = (name.trim().split(/\s+/)[0] ?? "").toUpperCase().replace(/[^A-Z]/g, "");
    const cut = Math.ceil(first.length / 2);
    return first.length > 3 ? [first.slice(0, cut), first.slice(cut)] : [first];
  }, [signature, name]);

  // The storm thins out on a phone, the way the petals and speed lines already
  // do: ~950 stroked paths is not a cost a small screen should pay.
  const stormRows = compact ? 4 : 7;
  const stormCols = compact ? 20 : 34;
  const storm = React.useMemo(() => {
    const pool = letters + letters + AZ;
    return Array.from({ length: stormRows }, (_, row) => {
      let x = 0;
      const half: { ch: string; x: number; w: number }[] = [];
      for (let k = 0; k < stormCols; k++) {
        const ch = pool[Math.floor(hash(row * 97 + k * 13) * pool.length)];
        const w = glyphWidth(ch, 62, 12);
        half.push({ ch, x, w });
        x += w + 26;
      }
      return { row, half, span: x };
    });
  }, [letters, stormRows, stormCols]);

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType === "touch") return;
    const px = e.clientX;
    const py = e.clientY;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const root = rootRef.current;
      if (!root) return;
      const r = root.getBoundingClientRect();
      const k = (v: number, d: number) => Math.max(-1, Math.min(1, v / d));
      root.style.setProperty("--pst-mx", (((px - r.left) / r.width) * 2 - 1).toFixed(3));
      root.style.setProperty("--pst-my", (((py - r.top) / r.height) * 2 - 1).toFixed(3));
      const h = headRef.current?.getBoundingClientRect();
      if (!h) return;
      const dx = px - (h.left + h.width / 2);
      const dy = py - (h.top + h.height / 2);
      root.style.setProperty("--pst-ex", (k(dx, 260) * 4.5).toFixed(2));
      root.style.setProperty("--pst-ey", (k(dy, 260) * 3.5).toFixed(2));
      root.style.setProperty("--pst-hr", (k(dx, 700) * 7).toFixed(2));
    });
  };

  const onLeave = () => {
    const root = rootRef.current;
    if (!root) return;
    for (const v of ["--pst-mx", "--pst-my", "--pst-ex", "--pst-ey", "--pst-hr"]) root.style.setProperty(v, "0");
  };

  const onDown = (e: React.PointerEvent) => {
    if (reduced) return;
    if ((e.target as Element).closest("button,.pst-char,.pst-cell")) return;
    const r = rootRef.current?.getBoundingClientRect();
    if (!r) return;
    const bits = Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2 + Math.random() * 0.5;
      const d = 50 + Math.random() * 90;
      return {
        ch: letters[(Math.random() * letters.length) | 0],
        dx: Math.cos(a) * d,
        dy: Math.sin(a) * d - 24,
        rot: (Math.random() - 0.5) * 260,
      };
    });
    const id = ++burstId.current;
    setBursts((b) => [...b.slice(-5), { id, x: e.clientX - r.left, y: e.clientY - r.top, bits }]);
    later(() => setBursts((b) => b.filter((q) => q.id !== id)), 1100);
  };

  // A callback, not a plain body function: it reads the clock, which the purity
  // rule forbids anywhere it might run during render.
  const reroll = React.useCallback(
    (i: number) => {
      if (!ready || reduced) return;
      // One re-roll per letter per 750ms, or sweeping the pointer across the
      // headline restarts every reel on every pointerenter.
      const now = performance.now();
      if (now - (lastRoll.current[i] ?? 0) < 750) return;
      lastRoll.current[i] = now;
      setRolls((r) => {
        const n = [...r];
        n[i] = (n[i] ?? 0) + 1;
        return n;
      });
    },
    [ready, reduced],
  );

  const rollDie = (k: 0 | 1) => {
    setDice((d) => {
      const n: [number, number] = [d[0], d[1]];
      let v = n[k];
      while (v === n[k]) v = 1 + ((Math.random() * 6) | 0);
      n[k] = v;
      return n;
    });
    setDiceSpin((s) => (k === 0 ? [s[0] + 1, s[1]] : [s[0], s[1] + 1]));
  };

  const replay = () => {
    setRolls([]);
    setBursts([]);
    wavingRef.current = false;
    setWaving(false);
    if (playing) setRun((r) => r + 1);
    else wave();
  };

  const onCharKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      wave();
    }
  };

  const stage = !intro ? "off" : ready ? "done" : "on";
  const LAB = L.label;
  /**
   * Where a label ends, so the rule beside it can start clear of the text.
   *
   * An upper bound, not a fit. Mochiy is a wide face and its per-character
   * ratio swings with the string: "MUMBAI, INDIA" measures 0.69 of the font
   * size per character, "RESEARCHER" 0.90. Over-estimating only shortens the
   * rule, which nobody can see; under-estimating runs it straight through the
   * last few letters, which is what 0.72 (a Futura number) did.
   */
  const labelWidth = (s: string) => s.length * LAB * 0.95;
  const nameEnd = L.margin + labelWidth(nameU) + 26;
  const placeStart = L.width - L.margin - labelWidth(placeU) - 26;
  const roleLEnd = L.margin + labelWidth(roleL) + 26;
  const roleRStart = L.width - L.margin - labelWidth(roleR) - 26;
  const bubbleW = greeting.length * 19 + 48;
  const k = L.charScale;
  const charLeft = L.charX - 205 * k;

  return (
    <section
      id="poster"
      aria-label={`${title} title card`}
      className={"pst-root " + className}
      data-intro={stage}
      ref={rootRef}
      style={{ height } as React.CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerDown={onDown}
    >
      <style>{POSTER_CSS}</style>
      {/* Not an <h1>: Hero owns the page's only one. */}
      <p className="sr-only">
        {title}. {name}, {roles.filter(Boolean).join(" and ")}, {place}.
      </p>

      <div className="pst-stage" key={run}>
        <svg className="pst-poster" viewBox={"0 0 " + L.width + " " + L.height} preserveAspectRatio="xMidYMid meet">
          <g className="pst-par-lines" aria-hidden="true">
            <text className="pst-label" style={{ fontSize: LAB }} x={L.margin} y={73}>{nameT}</text>
            <text className="pst-label" style={{ fontSize: LAB }} x={L.width - L.margin} y={73} textAnchor="end">{placeT}</text>
            <Rule a={nameEnd} b={placeStart} y={62} mid delay={2.55} />
            <text className="pst-label" style={{ fontSize: LAB }} x={L.margin} y={663}>{roleLT}</text>
            <text className="pst-label" style={{ fontSize: LAB }} x={L.width - L.margin} y={663} textAnchor="end">{roleRT}</text>
            <Rule a={roleLEnd} b={roleRStart} y={652} delay={2.75} />
          </g>

          <g className="pst-par-letters" aria-hidden="true">
            {L.cells.map((c, i) => (
              <LetterCell
                key={i}
                c={c}
                i={i}
                roll={rolls[i] ?? 0}
                intro={playing}
                delay={c.giant ? 1.75 : 1 + (c.x / L.width) * 0.55 + c.row * 0.1}
                onEnter={() => reroll(i)}
              />
            ))}
          </g>

          <g className="pst-par-char">
            <svg x={charLeft} y={605 - 600 * k} width={460 * k} height={600 * k} viewBox="0 0 460 600" overflow="hidden">
              <g
                className={"pst-char" + (waving ? " is-waving" : "")}
                role="button"
                tabIndex={0}
                aria-label="Wave hello"
                onPointerEnter={(e) => {
                  if (ready && e.pointerType !== "touch") wave();
                }}
                onClick={wave}
                onKeyDown={onCharKey}
              >
                <Mascot shirtId={"pst-" + uid + "-shirt"} headRef={headRef} />
              </g>
            </svg>
          </g>

          {waving && (
            <g className="pst-bubble" aria-hidden="true">
              <path
                d={
                  "M " + (charLeft + 372 * k) + " 20 h " + bubbleW + " v 56 h " + -(bubbleW - 34) +
                  " l -30 22 l 6 -22 h -10 Z"
                }
                fill="var(--paper-raised)"
                stroke="var(--ink)"
                strokeWidth={4}
                strokeLinejoin="round"
              />
              <text
                className="pst-label pst-bubble-text"
                x={charLeft + 372 * k + bubbleW / 2}
                y={58}
                textAnchor="middle"
              >
                {greeting.toUpperCase()}
              </text>
            </g>
          )}
        </svg>

        {playing && !ready && (
          <div className="pst-storm" aria-hidden="true">
            {storm.map(({ row, half, span }) => (
              <div
                key={row}
                className="pst-srow"
                data-dir={row % 2 ? "r" : "l"}
                style={{ animationDelay: row * 0.04 + "s, " + (1.25 + row * 0.06) + "s" }}
              >
                <svg
                  className="pst-strip"
                  data-dir={row % 2 ? "r" : "l"}
                  viewBox={"0 -6 " + span * 2 + " 152"}
                  style={{ animationDuration: 4.6 + (row % 3) * 1.5 + "s" }}
                  fill="none"
                  strokeLinecap="square"
                  strokeMiterlimit={4}
                >
                  {[0, span].map((off) =>
                    half.map((g, n) => {
                      const d = glyphPath(g.ch, g.w, 140, 12);
                      const hollow = row % 3 !== 0;
                      return (
                        <g key={off + "-" + n} transform={"translate(" + (off + g.x) + " 0)"}>
                          <path d={d} stroke={row % 3 === 2 ? "var(--ink)" : "var(--accent)"} strokeWidth={12} />
                          {hollow && <path d={d} stroke="var(--paper)" strokeWidth={5} />}
                        </g>
                      );
                    }),
                  )}
                </svg>
              </div>
            ))}
          </div>
        )}

        {([0, 1] as const).map((n) => (
          <button
            key={n}
            type="button"
            className={"pst-corner " + (n ? "pst-corner-r" : "pst-corner-l")}
            aria-label={"Roll the dice, showing " + dice[n]}
            onClick={() => rollDie(n)}
          >
            <svg viewBox="0 0 170 170" aria-hidden="true">
              {[108, 124, 140].map((v) => (
                <path key={v} d={"M 0 " + v + " L " + v + " " + v + " L " + v + " 0"} fill="none" stroke="var(--line)" strokeWidth={3} />
              ))}
              <rect x={0} y={0} width={92} height={92} fill="var(--ink)" />
              <rect x={6} y={6} width={92} height={92} fill="var(--accent)" />
              <g key={diceSpin[n]} className={"pst-pips" + (diceSpin[n] ? " is-rolled" : "")}>
                <rect x={16} y={14} width={76} height={76} fill="none" />
                {pips(dice[n]).map(([px, py], m) => (
                  <circle key={m} cx={54 + px * 20} cy={52 + py * 20} r={7.5} fill="var(--ink)" />
                ))}
              </g>
            </svg>
          </button>
        ))}

        <button type="button" className="pst-sign" aria-label={playing ? "Replay the intro" : "Wave again"} onClick={replay}>
          <Signature lines={sig} />
        </button>
      </div>

      {bursts.map((b) => (
        <div key={b.id} className="pst-burst" style={{ left: b.x, top: b.y }} aria-hidden="true">
          {b.bits.map((bit, n) => (
            <svg
              key={n}
              className="pst-bit"
              viewBox="-3 -3 26 38"
              style={{ "--dx": bit.dx + "px", "--dy": bit.dy + "px", "--rot": bit.rot + "deg" } as React.CSSProperties}
            >
              <path
                d={glyphPath(bit.ch, glyphWidth(bit.ch, 14, 3.4), 32, 3.4)}
                fill="none"
                stroke={n % 3 ? "var(--accent)" : "var(--ink)"}
                strokeWidth={3.4}
                strokeLinecap="square"
              />
            </svg>
          ))}
        </div>
      ))}
    </section>
  );
}

function pips(n: number): [number, number][] {
  const m: Record<number, [number, number][]> = {
    1: [[0, 0]],
    2: [[-1, -1], [1, 1]],
    3: [[-1, -1], [0, 0], [1, 1]],
    4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
    6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
  };
  return m[n] ?? m[1];
}

function Rule({ a, b, y, mid, delay }: { a: number; b: number; y: number; mid?: boolean; delay: number }) {
  if (b - a < 40) return null;
  const dots = mid ? [a, (a + b) / 2, b] : [a, b];
  return (
    <g>
      <path
        className="pst-draw"
        pathLength={1}
        d={"M " + a + " " + y + " L " + b + " " + y}
        stroke="var(--line)"
        strokeWidth={3}
        style={{ animationDelay: delay + "s" }}
      />
      {dots.map((x, n) => (
        <circle
          key={n}
          className="pst-dot"
          cx={x}
          cy={y}
          r={6.5}
          fill="var(--accent)"
          style={{ animationDelay: delay + n * 0.35 + "s" }}
        />
      ))}
    </g>
  );
}

/**
 * One letter slot. The reel holds the final glyph plus the ones that flick past
 * above it, clipped to the cell so only one is ever visible.
 *
 * Each glyph is stroked twice: the accent copy sits offset beneath the ink one,
 * which is how `h1.display`'s hard accent shadow reads in SVG.
 */
function LetterCell({
  c,
  i,
  roll,
  intro,
  delay,
  onEnter,
}: {
  c: Cell;
  i: number;
  roll: number;
  intro: boolean;
  delay: number;
  onEnter: () => void;
}) {
  const off = c.giant ? GIANT_SHADOW : SHADOW;
  const pad = c.s + off;
  const pitch = c.h + c.s * 2 + 24;
  const n = roll > 0 ? 6 : c.giant ? 14 : 10;
  const base = c.giant ? GW : LW;
  const rolling = intro || roll > 0;
  const reel: { ch: string; w: number }[] = [];
  if (rolling) {
    for (let m = 1; m < n; m++) {
      const ch = AZ[Math.floor(hash(i * 131 + roll * 977 + m * 53) * 26)];
      reel.push({ ch, w: Math.min(glyphWidth(ch, base, c.s), c.w * 1.25) });
    }
  }
  const glyphs = (
    <>
      <path d={glyphPath(c.ch, c.w, c.h, c.s)} />
      {reel.map((g, m) => (
        <path
          key={m}
          transform={"translate(" + (c.w - g.w) / 2 + " " + -(m + 1) * pitch + ")"}
          d={glyphPath(g.ch, g.w, c.h, c.s)}
        />
      ))}
    </>
  );
  const strokes = { fill: "none", strokeWidth: c.s, strokeLinecap: "square" as const, strokeMiterlimit: 4 };
  const style = {
    "--dist": (n - 1) * pitch + "px",
    "--delay": (roll > 0 ? 0 : delay) + "s",
    "--dur": roll > 0 ? "0.7s" : c.giant ? "0.85s" : "1s",
  } as React.CSSProperties;
  return (
    <g className={"pst-cell" + (c.giant ? " pst-giant" : "")} onPointerEnter={onEnter}>
      <rect x={c.x} y={c.y} width={c.w} height={c.h} fill="transparent" />
      <svg
        x={c.x - pad}
        y={c.y - pad}
        width={c.w + pad * 2}
        height={c.h + pad * 2}
        viewBox={-pad + " " + -pad + " " + (c.w + pad * 2) + " " + (c.h + pad * 2)}
        overflow="hidden"
      >
        <g key={roll} className={"pst-reel" + (rolling ? " is-rolling" : "")} style={style}>
          <g transform={"translate(" + off + " " + off + ")"} stroke="var(--accent)" {...strokes}>
            {glyphs}
          </g>
          <g stroke="var(--ink)" {...strokes}>
            {glyphs}
          </g>
        </g>
      </svg>
    </g>
  );
}

/** The replay badge: a scrawled ring with the first name inked inside it. */
function Signature({ lines }: { lines: string[] }) {
  const H = 26;
  const S = 3.6;
  const G = 4;
  const rows = lines.map((line) => {
    const chars = [...line.replace(/[^A-Z ]/g, "")];
    let x = 0;
    const items = chars.map((ch) => {
      const w = glyphWidth(ch, 15, S);
      const it = { ch, x, w };
      x += w + G;
      return it;
    });
    return { items, width: Math.max(0, x - G) };
  });
  const widest = Math.max(1, ...rows.map((r) => r.width));
  const k = Math.min(1, 80 / widest);
  const ys = rows.length > 1 ? [30, 66] : [48];
  let n = 0;
  return (
    <svg viewBox="-10 -18 140 140" aria-hidden="true">
      <path
        className="pst-draw"
        pathLength={1}
        d="M 60 8 C 96 6 116 30 114 62 C 112 96 88 114 58 112 C 26 110 6 88 8 58 C 10 28 30 10 66 12"
        fill="none"
        stroke="var(--accent)"
        strokeWidth={5}
        strokeLinecap="round"
        style={{ animationDelay: "3s" }}
      />
      {rows.map((row, ri) => (
        <g key={ri} transform={"translate(" + (60 - (row.width * k) / 2) + " " + (ys[ri] - (H * k) / 2) + ") scale(" + k + ")"}>
          {row.items.map((it, ii) => {
            const j = n++;
            const rot = (hash(j * 7 + 3) - 0.5) * 16;
            const dy = (hash(j * 11 + 5) - 0.5) * 5;
            return (
              <path
                key={ii}
                className="pst-draw"
                pathLength={1}
                transform={"translate(" + it.x + " " + dy + ") rotate(" + rot + " " + it.w / 2 + " " + H / 2 + ")"}
                d={glyphPath(it.ch, it.w, H, S)}
                fill="none"
                stroke="var(--ink)"
                strokeWidth={S}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animationDelay: 3.2 + j * 0.07 + "s" }}
              />
            );
          })}
        </g>
      ))}
      {["M 110 2 L 118 -8", "M 118 16 L 130 11", "M 100 -2 L 101 -14"].map((d, i) => (
        <path
          key={d}
          className="pst-draw pst-spark"
          pathLength={1}
          d={d}
          stroke="var(--accent)"
          strokeWidth={4}
          strokeLinecap="round"
          style={{ animationDelay: 3.8 + i * 0.08 + "s" }}
        />
      ))}
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   The mascot. Local frame 0 0 460 600; the bottom edge is the baseline he
   rises from. Rig pivots (mirrored in the CSS transform-origins): tilt and
   breathe at the feet (205, 600), shoulder (288, 248), elbow (348, 346),
   wrist (392, 216), neck (203, 200).

   A mascot, not a portrait. See the file header.
--------------------------------------------------------------------------- */
function Mascot({ shirtId, headRef }: { shirtId: string; headRef: React.Ref<SVGGElement> }) {
  const ink = "var(--ink)";
  const paper = "var(--paper-raised)";
  const torso =
    "M 120 240 C 134 222 166 213 202 213 C 240 213 272 221 290 238 C 300 285 298 345 292 392 C 288 440 288 478 290 520 L 120 520 C 120 478 118 440 114 392 C 108 345 108 285 120 240 Z";
  const limb = (d: string, w: number) => (
    <>
      <path d={d} fill="none" stroke={ink} strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={paper} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  const fingers = ["M 388 170 L 380 116", "M 399 166 L 399 106", "M 410 168 L 418 112", "M 419 178 L 434 136", "M 382 192 L 352 170"];
  const specks = Array.from({ length: 64 }, (_, k) => [110 + hash(k * 3.1) * 190, 215 + hash(k * 5.7 + 1) * 305, 1 + hash(k * 9.3 + 2) * 1.8]);
  return (
    <g className="pst-rise">
      <g className="pst-tilt">
        <g className="pst-breathe">
          <path d="M 128 505 L 286 505 L 294 640 L 120 640 Z" fill={ink} />
          <path d="M 206 548 L 208 640" stroke={paper} strokeWidth={3} />

          <path d="M 184 158 L 184 226 L 222 226 L 222 158 Z" fill={paper} stroke={ink} strokeWidth={4} />
          <clipPath id={shirtId}>
            <path d={torso} />
          </clipPath>
          <path d={torso} fill={ink} />
          <g clipPath={"url(#" + shirtId + ")"} fill={paper} opacity={0.8}>
            {specks.map(([x, y, r], k) => (
              <circle key={k} cx={x} cy={y} r={r} />
            ))}
          </g>
          <path d="M 178 216 L 203 262 L 228 216 Z" fill={paper} />
          <path d="M 168 218 L 180 252 L 200 267 M 238 218 L 226 252 L 206 267" fill="none" stroke={paper} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 203 280 L 203 505" stroke={paper} strokeWidth={6} strokeLinecap="round" strokeDasharray="0 36" />
          <path d="M 122 512 C 160 518 250 518 288 512" fill="none" stroke={paper} strokeWidth={3} />

          {/* his right arm, folded across the waist */}
          {limb("M 118 384 C 140 410 168 428 194 438", 30)}
          <circle cx={204} cy={440} r={24} fill={ink} />
          <circle cx={204} cy={440} r={20} fill={paper} />
          <path d="M 206 426 C 214 430 218 438 216 448 M 196 446 C 202 452 210 454 216 450" fill="none" stroke={ink} strokeWidth={3} strokeLinecap="round" />
          <path d="M 124 250 C 110 300 106 345 112 382" fill="none" stroke={ink} strokeWidth={50} strokeLinecap="round" />
          <path d="M 144 282 C 136 320 134 350 138 376" fill="none" stroke={paper} strokeWidth={2.5} strokeLinecap="round" />
          <path d="M 90 380 C 102 394 126 396 140 386" fill="none" stroke={paper} strokeWidth={2.5} strokeLinecap="round" />

          {/* the waving arm */}
          <g className="pst-uarm">
            <g className="pst-farm">
              {limb("M 350 350 L 392 214", 30)}
              <path d="M 381 252 L 387 233" stroke={ink} strokeWidth={40} />
              <circle cx={384} cy={243} r={8} fill={paper} stroke={ink} strokeWidth={3} />
              <g className="pst-hand">
                <ellipse cx={400} cy={180} rx={31} ry={35} fill={ink} transform="rotate(12 400 180)" />
                {fingers.map((d) => (
                  <path key={"o" + d} d={d} stroke={ink} strokeWidth={24} strokeLinecap="round" />
                ))}
                <ellipse cx={400} cy={180} rx={27} ry={31} fill={paper} transform="rotate(12 400 180)" />
                {fingers.map((d) => (
                  <path key={"f" + d} d={d} stroke={paper} strokeWidth={16} strokeLinecap="round" />
                ))}
                <path d="M 392 196 C 400 202 410 200 416 192 M 394 150 L 394 164 M 405 148 L 405 162" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" />
              </g>
            </g>
            <path d="M 288 250 C 312 280 330 310 344 340" fill="none" stroke={ink} strokeWidth={50} strokeLinecap="round" />
            <path d="M 282 294 C 296 316 306 334 314 350" fill="none" stroke={paper} strokeWidth={2.5} strokeLinecap="round" />
            <path d="M 318 344 Q 342 356 364 324" fill="none" stroke={paper} strokeWidth={2.5} strokeLinecap="round" />
          </g>

          <g className="pst-head" ref={headRef}>
            <g className="pst-look">
              <ellipse cx={158} cy={118} rx={12} ry={18} fill={paper} stroke={ink} strokeWidth={4} />
              <path d="M 156 110 C 162 112 162 124 156 126" fill="none" stroke={ink} strokeWidth={2.5} />
              <path
                d="M 160 92 C 158 142 172 180 206 184 C 240 182 258 150 258 100 C 258 64 236 46 208 46 C 180 46 162 64 160 92 Z"
                fill={paper}
                stroke={ink}
                strokeWidth={4}
              />
              <path
                d="M 154 108 C 146 70 156 30 196 18 C 232 8 276 16 284 44 C 288 60 278 72 264 72 C 250 62 226 60 206 66 C 186 72 172 86 168 110 Z"
                fill={ink}
              />
              <path d="M 160 94 L 166 126 L 173 104 Z" fill={ink} />
              <path d="M 196 30 C 220 22 250 24 266 38 M 190 44 C 210 36 236 38 250 46" fill="none" stroke={paper} strokeWidth={2.5} strokeLinecap="round" />
              <g className="pst-brows">
                <path d="M 176 88 C 184 84 194 84 202 87 M 218 87 C 226 84 238 84 246 88" fill="none" stroke={ink} strokeWidth={4.5} strokeLinecap="round" />
              </g>
              <g className="pst-eyes">
                <g className="pst-pupils">
                  <circle cx={189} cy={110} r={4.4} fill={ink} />
                  <circle cx={232} cy={110} r={4.4} fill={ink} />
                </g>
              </g>
              <path className="pst-happy" d="M 182 113 Q 189 104 196 113 M 225 113 Q 232 104 239 113" fill="none" stroke={ink} strokeWidth={3.5} strokeLinecap="round" />
              <path d="M 172 102 L 160 100 M 206 105 C 209 101 211 101 214 105" fill="none" stroke={ink} strokeWidth={4} strokeLinecap="round" />
              <rect x={172} y={96} width={34} height={26} rx={5} fill="none" stroke={ink} strokeWidth={4.5} />
              <rect x={214} y={96} width={36} height={26} rx={5} fill="none" stroke={ink} strokeWidth={4.5} />
              <path d="M 214 118 C 211 132 206 142 214 146 C 219 148 224 146 226 143" fill="none" stroke={ink} strokeWidth={3.5} strokeLinecap="round" />
              <path className="pst-smile" d="M 196 158 C 206 166 222 166 234 156" fill="none" stroke={ink} strokeWidth={3.5} strokeLinecap="round" />
              <path className="pst-grin" d="M 195 156 C 206 174 226 172 236 154 Z" fill={ink} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
              <path d="M 238 150 C 241 153 241 157 239 160" fill="none" stroke={ink} strokeWidth={2.5} strokeLinecap="round" />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------------
   Scoped CSS. Kept in the component rather than globals.css because none of it
   is reusable: every rule here exists to drive this one rig. The reduced-motion
   block in globals.css already flattens all of it, and the component gates the
   intro at runtime on top of that.
--------------------------------------------------------------------------- */
const POSTER_CSS = `
.pst-root{position:relative;width:100%;overflow:hidden;background:var(--paper);color:var(--ink);container-type:size;isolation:isolate;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.pst-stage{position:absolute;inset:0}
.pst-poster{position:absolute;left:3%;top:10%;width:94%;height:70%;max-width:none;overflow:visible;z-index:2}
.pst-label{font-family:var(--font-mochiy),var(--font-display);font-weight:400;letter-spacing:.04em;fill:var(--accent-ink)}
.pst-bubble-text{fill:var(--ink);font-size:26px}
.pst-par-letters{transform:translate(calc(var(--pst-mx,0) * -14px),calc(var(--pst-my,0) * -8px));transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.pst-par-lines{transform:translate(calc(var(--pst-mx,0) * -5px),calc(var(--pst-my,0) * -3px));transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.pst-par-char{transform:translate(calc(var(--pst-mx,0) * 9px),0px);transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.pst-draw{stroke-dasharray:1;stroke-dashoffset:0}
.pst-dot{transform-box:fill-box;transform-origin:center}
.pst-reel.is-rolling{animation:pst-roll var(--dur,1s) var(--delay,0s) both}
.pst-cell{cursor:crosshair}
.pst-char{cursor:pointer;outline:none}
.pst-char:focus-visible .pst-head{filter:drop-shadow(0 0 7px var(--accent-ink))}
.pst-tilt{transform-box:view-box;transform-origin:205px 600px;transform:rotate(-7deg)}
.pst-breathe{transform-box:view-box;transform-origin:205px 600px;animation:pst-breathe 3.8s ease-in-out infinite}
.pst-uarm{transform-box:view-box;transform-origin:288px 248px}
.pst-farm{transform-box:view-box;transform-origin:348px 346px}
.pst-hand{transform-box:view-box;transform-origin:392px 216px}
.pst-head{transform-box:view-box;transform-origin:203px 200px;transform:rotate(-4deg)}
.pst-look{transform-box:view-box;transform-origin:203px 200px;transform:rotate(calc(var(--pst-hr,0) * 1deg));transition:transform .4s ease-out}
.pst-pupils{transform:translate(calc(var(--pst-ex,0) * 1px),calc(var(--pst-ey,0) * 1px));transition:transform .2s ease-out}
.pst-eyes{transform-box:fill-box;transform-origin:center;animation:pst-blink 5.2s 7.5s infinite}
.pst-brows{transition:transform .25s cubic-bezier(.3,1.6,.5,1)}
.pst-happy,.pst-grin{opacity:0}
.pst-bubble{transform-box:fill-box;transform-origin:0% 100%;animation:pst-pop .45s cubic-bezier(.3,1.6,.5,1) both}
.pst-root[data-intro="done"] .pst-hand{animation:pst-wiggle 6.5s 1.5s infinite}

.pst-root[data-intro="on"] .pst-poster{animation:pst-thump .5s 2.5s both}
.pst-root[data-intro="on"] .pst-draw{animation:pst-draw .9s cubic-bezier(.6,0,.2,1) both}
.pst-root[data-intro="on"] .pst-dot{animation:pst-dot .45s cubic-bezier(.3,1.8,.5,1) both}
.pst-root[data-intro="on"] .pst-rise{animation:pst-rise .95s 3.4s cubic-bezier(.2,1.2,.35,1) both}
.pst-root[data-intro="on"] .pst-tilt{animation:pst-tilt .8s 6s cubic-bezier(.3,1.5,.5,1) both}
.pst-root[data-intro="on"] .pst-uarm{animation:pst-uarm .6s 4.3s cubic-bezier(.3,1.3,.5,1) both}
.pst-root[data-intro="on"] .pst-farm{animation:pst-farm .62s 4.3s cubic-bezier(.3,1.3,.5,1) both}
.pst-root[data-intro="on"] .pst-head{animation:pst-headin 1.3s 3.5s ease-out both}
.pst-root[data-intro="on"] .pst-corner-l{animation:pst-corner-l .9s 2.7s cubic-bezier(.2,.9,.2,1) both}
.pst-root[data-intro="on"] .pst-corner-r{animation:pst-corner-r .9s 2.8s cubic-bezier(.2,.9,.2,1) both}
.pst-root[data-intro="on"] .pst-sign svg{animation:pst-sign .7s 3s cubic-bezier(.3,1.6,.5,1) both}

.pst-char.is-waving .pst-farm{animation:pst-wave 1.5s ease-in-out}
.pst-char.is-waving .pst-hand{animation:pst-hand 1.5s ease-in-out}
.pst-char.is-waving .pst-head{animation:pst-nod 1.5s ease-in-out}
.pst-char.is-waving .pst-brows{transform:translateY(-6px)}
.pst-char.is-waving .pst-eyes,.pst-char.is-waving .pst-smile{opacity:0}
.pst-char.is-waving .pst-happy,.pst-char.is-waving .pst-grin{opacity:1}

.pst-storm{position:absolute;inset:-25% -15%;display:flex;flex-direction:column;justify-content:center;gap:2.2cqh;transform:rotate(-7deg);pointer-events:none;z-index:3}
.pst-srow{height:15cqh;flex:none;overflow:visible;animation:pst-row-in .6s cubic-bezier(.2,.9,.2,1) both,pst-shutter .45s cubic-bezier(.7,0,.3,1) forwards}
.pst-srow[data-dir="r"]{animation-name:pst-row-in-r,pst-shutter}
.pst-strip{display:block;height:100%;width:auto;max-width:none;animation:pst-marq 5s linear infinite;will-change:transform}
.pst-strip[data-dir="r"]{animation-name:pst-marq-r}

.pst-corner{position:absolute;top:0;width:clamp(64px,15cqmin,168px);height:clamp(64px,15cqmin,168px);margin:0;padding:0;border:0;background:none;cursor:pointer;z-index:4}
.pst-corner-l{left:0}
.pst-corner-r{right:0}
.pst-corner svg{display:block;width:100%;height:100%;max-width:none;overflow:visible}
.pst-corner-r svg{transform:scaleX(-1)}
.pst-corner:hover .pst-pips{transform:rotate(-8deg)}
.pst-pips{transform-box:fill-box;transform-origin:center;transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.pst-pips.is-rolled{animation:pst-dice .6s cubic-bezier(.3,1.4,.5,1)}

.pst-sign{position:absolute;left:50%;bottom:clamp(12px,4cqh,44px);width:clamp(60px,11cqmin,120px);height:clamp(60px,11cqmin,120px);margin:0;padding:0;border:0;background:none;cursor:pointer;z-index:4;transform:translateX(-50%);transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.pst-sign:hover{transform:translateX(-50%) rotate(-8deg) scale(1.07)}
.pst-sign svg{display:block;width:100%;height:100%;max-width:none;overflow:visible}

.pst-burst{position:absolute;width:0;height:0;pointer-events:none;z-index:6}
.pst-bit{position:absolute;left:-9px;top:-18px;width:18px;height:36px;max-width:none;overflow:visible;animation:pst-bit .95s cubic-bezier(.15,.7,.3,1) forwards}

@container (max-aspect-ratio: 9/10){
.pst-poster{left:2%;width:96%;top:12%;height:66%}
/* The mobile nav pill is fixed to the same corner and sits above this, so the
   right die would only ever be half-visible under it. The left one still
   rolls; this follows the petals and speed lines in dropping decoration
   rather than crowding a small screen. display:none also takes it out of the
   tab order, so no one lands on a control they cannot see. */
.pst-corner-r{display:none}
}

@keyframes pst-roll{
0%{transform:translateY(var(--dist));opacity:0;animation-timing-function:cubic-bezier(.5,0,.25,1)}
6%{opacity:1}
82%{transform:translateY(-16px);opacity:1;animation-timing-function:ease-in-out}
100%{transform:translateY(0px);opacity:1}
}
@keyframes pst-thump{0%{transform:none}30%{transform:translateY(7px) scale(1.012)}60%{transform:translateY(-3px)}100%{transform:none}}
@keyframes pst-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes pst-dot{from{transform:scale(0)}to{transform:scale(1)}}
@keyframes pst-rise{from{transform:translateY(640px)}to{transform:translateY(0px)}}
@keyframes pst-tilt{from{transform:rotate(0deg)}to{transform:rotate(-7deg)}}
@keyframes pst-uarm{from{transform:rotate(26deg)}to{transform:rotate(0deg)}}
@keyframes pst-farm{from{transform:rotate(150deg)}to{transform:rotate(0deg)}}
@keyframes pst-headin{0%{transform:rotate(9deg)}55%{transform:rotate(-8deg)}100%{transform:rotate(-4deg)}}
@keyframes pst-wave{0%{transform:rotate(0deg)}15%{transform:rotate(-17deg)}32%{transform:rotate(12deg)}50%{transform:rotate(-17deg)}68%{transform:rotate(12deg)}84%{transform:rotate(-7deg)}100%{transform:rotate(0deg)}}
@keyframes pst-hand{0%{transform:rotate(0deg)}15%{transform:rotate(-10deg)}32%{transform:rotate(10deg)}50%{transform:rotate(-10deg)}68%{transform:rotate(10deg)}84%{transform:rotate(-5deg)}100%{transform:rotate(0deg)}}
@keyframes pst-nod{0%{transform:rotate(-4deg)}25%{transform:rotate(-9deg)}55%{transform:rotate(-1deg)}80%{transform:rotate(-6deg)}100%{transform:rotate(-4deg)}}
@keyframes pst-wiggle{0%,86%,100%{transform:rotate(0deg)}90%{transform:rotate(-9deg)}94%{transform:rotate(7deg)}97%{transform:rotate(-3deg)}}
@keyframes pst-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.008,1.012)}}
@keyframes pst-blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes pst-pop{from{transform:scale(0) rotate(-8deg);opacity:0}to{transform:scale(1) rotate(0deg);opacity:1}}
@keyframes pst-corner-l{from{transform:translate(-70%,-70%)}to{transform:translate(0,0)}}
@keyframes pst-corner-r{from{transform:translate(70%,-70%)}to{transform:translate(0,0)}}
@keyframes pst-sign{from{transform:scale(0) rotate(-40deg)}to{transform:scale(1) rotate(0deg)}}
@keyframes pst-dice{from{transform:rotate(-360deg) scale(.4)}to{transform:rotate(0deg) scale(1)}}
@keyframes pst-row-in{from{transform:translateX(35%);opacity:0}to{transform:translateX(0);opacity:1}}
@keyframes pst-row-in-r{from{transform:translateX(-35%);opacity:0}to{transform:translateX(0);opacity:1}}
@keyframes pst-shutter{from{transform:scaleY(1);opacity:1}to{transform:scaleY(0);opacity:0}}
@keyframes pst-marq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes pst-marq-r{from{transform:translateX(-50%)}to{transform:translateX(0)}}
@keyframes pst-bit{from{transform:translate(0,0) rotate(0deg) scale(.4);opacity:1}to{transform:translate(var(--dx),var(--dy)) rotate(var(--rot)) scale(1);opacity:0}}
`;

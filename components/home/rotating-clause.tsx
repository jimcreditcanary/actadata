"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The rotating second line of the home hero, brought back in the Dec 2026
 * rebuild (the first cut had a static "Built, handed over, done.").
 *
 * The clauses are passed in from hero.tsx (a server component cannot import a
 * plain array from a "use client" module - it would get a client reference). The
 * hero also puts clauses[0] inside the <h1> for screen readers and search, and
 * this rotating copy is aria-hidden, so the heading reads once, cleanly.
 *
 * Mechanics carried over from the original rotating hero, which had been tuned
 * the hard way:
 *  - ONE live node whose text is swapped while fully transparent, so two
 *    clauses can never paint at once (stacked-opacity versions double-exposed
 *    on hover-pause, tab-away and timer drift).
 *  - The swap is driven by `transitionend`; a timer is only a safety net for a
 *    background tab where the event never fires.
 *  - `will-change: opacity` keeps the glyphs on their own layer, so the
 *    antialiasing does not snap weight part-way through a fade.
 *  - Linear fade out (gone when it says it's gone), decelerating fade in.
 *  - Height reserved by invisible clones of every clause in one grid cell, so
 *    nothing below the hero ever moves.
 *  - Pauses while hovered or while anything in the hero has focus (the hero
 *    passes `paused`), and holds still under prefers-reduced-motion.
 */
const HOLD_MS = 2600;
const FADE_OUT_MS = 120;
const FADE_IN_MS = 280;
/** Only used if `transitionend` never fires. */
const SAFETY_MS = FADE_OUT_MS + 120;

export function RotatingClause({ clauses, className = "" }: { clauses: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const advancing = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const sync = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  /* Pause while keyboard focus is anywhere in the hero (e.g. tabbing to a CTA),
     so the line does not change under someone reading with a screen magnifier. */
  useEffect(() => {
    const hero = ref.current?.closest("section");
    if (!hero) return;
    const on = () => setFocused(true);
    const off = () => setFocused(false);
    hero.addEventListener("focusin", on);
    hero.addEventListener("focusout", off);
    return () => {
      hero.removeEventListener("focusin", on);
      hero.removeEventListener("focusout", off);
    };
  }, []);

  const paused = hovered || focused || tabHidden;

  /* Hold, then fade out. Pausing only ever happens from a visible clause. */
  useEffect(() => {
    if (!shown || reduced || paused) return;
    const id = window.setTimeout(() => setShown(false), HOLD_MS);
    return () => window.clearTimeout(id);
  }, [shown, index, reduced, paused]);

  const advance = useCallback(() => {
    if (advancing.current) return;
    advancing.current = true;
    setIndex(i => (i + 1) % clauses.length);
    setShown(true);
  }, [clauses.length]);

  /* Safety net only. The real trigger is onTransitionEnd below. */
  useEffect(() => {
    if (shown) return;
    const id = window.setTimeout(advance, SAFETY_MS);
    return () => window.clearTimeout(id);
  }, [shown, advance]);

  useEffect(() => {
    if (shown) advancing.current = false;
  }, [shown, index]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`grid ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Height reservation - never painted (visibility, not opacity). */}
      {clauses.map(c => (
        <span key={c} className="col-start-1 row-start-1 invisible">
          {c}
        </span>
      ))}
      <span
        className="col-start-1 row-start-1"
        style={{
          opacity: reduced || shown ? 1 : 0,
          transitionProperty: reduced ? "none" : "opacity",
          transitionDuration: `${shown ? FADE_IN_MS : FADE_OUT_MS}ms`,
          transitionTimingFunction: shown ? "cubic-bezier(0.16, 1, 0.3, 1)" : "linear",
          willChange: "opacity",
        }}
        onTransitionEnd={e => {
          if (e.propertyName === "opacity" && !shown) advance();
        }}
      >
        {clauses[index]}
      </span>
    </div>
  );
}

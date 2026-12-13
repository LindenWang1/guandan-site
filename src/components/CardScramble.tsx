"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const FACES = ["A", "K", "Q", "J", "10", "9", "8", "7", "♠", "♥", "♣", "♦"];
const RED_FACES = new Set(["♥", "♦"]);
const TICK_MS = 55;
const FIRST_SETTLE_MS = 260;
const SETTLE_STEP_MS = 24;

type Phase = "static" | "waiting" | "running" | "done";

const settleTime = (position: number) => FIRST_SETTLE_MS + position * SETTLE_STEP_MS;
const faceFor = (position: number, tick: number) => FACES[(position * 7 + tick * 5 + position * tick) % FACES.length];

function useScramble(length: number) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduceMotion = useReducedMotion();
  const [armed, setArmed] = useState(false);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const total = settleTime(length) + TICK_MS;

  useEffect(() => {
    if (reduceMotion) return;
    const frame = requestAnimationFrame(() => setArmed(true));
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion]);

  useEffect(() => {
    if (!armed || !inView) return;
    const started = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now() - started;
      setElapsed(Math.min(now, total));
      if (now >= total) window.clearInterval(timer);
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [armed, inView, total]);

  return { ref, phase: phaseOf(armed, elapsed, total), elapsed: elapsed ?? 0 };
}

function phaseOf(armed: boolean, elapsed: number | null, total: number): Phase {
  if (!armed) return "static";
  if (elapsed === null) return "waiting";
  return elapsed >= total ? "done" : "running";
}

type Glyph = { char: string; position: number };

function splitWords(text: string): Glyph[][] {
  let position = 0;
  return text.split(" ").map((word) =>
    [...word].map((char) => {
      const glyph = { char, position };
      position += 1;
      return glyph;
    }),
  );
}

function Letter({ glyph, phase, elapsed }: { glyph: Glyph; phase: Phase; elapsed: number }) {
  const showCard = phase === "running" && elapsed < settleTime(glyph.position);
  const face = faceFor(glyph.position, Math.floor(elapsed / TICK_MS));
  return (
    <span className="inline-grid">
      <span className={`[grid-area:1/1] ${showCard ? "opacity-0" : "opacity-100"}`}>{glyph.char}</span>
      {showCard && (
        <span
          className={`[grid-area:1/1] mx-[0.04em] flex h-[0.82em] items-center justify-center self-center rounded-[0.1em] bg-card-face shadow-card ${
            RED_FACES.has(face) ? "text-card-red" : "text-card-ink"
          }`}
        >
          <span className="font-sans text-[0.42em] leading-none font-semibold">{face}</span>
        </span>
      )}
    </span>
  );
}

/** Heading text that deals itself in: each letter flashes through card faces before it settles. */
export function CardScramble({ text }: { text: string }) {
  const words = splitWords(text);
  const { ref, phase, elapsed } = useScramble(words.flat().length);
  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={index}>
            <span className="inline-block whitespace-nowrap">
              {word.map((glyph) => (
                <Letter key={glyph.position} glyph={glyph} phase={phase} elapsed={elapsed} />
              ))}
            </span>
            {index < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </span>
  );
}

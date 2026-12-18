"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSettledReducedMotion } from "./useSettledReducedMotion";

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
  const reduceMotion = useSettledReducedMotion();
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

const HAN = /[\u3400-\u9fff\uf900-\ufaff]/;
/** Punctuation that never starts a line, and punctuation that never ends one, in Chinese typesetting. */
const NO_BREAK_BEFORE = /[，。、：；！？）」』”’》]/;
const NO_BREAK_AFTER = /[“‘（《「『]$/;

const CJK_PUNCTUATION = /[，。、：；！？）」』”’》“‘（《「『]/;
const standsAlone = (char: string) => /\s/.test(char) || HAN.test(char) || CJK_PUNCTUATION.test(char);

function joinsPrevious(previous: string, char: string) {
  if (NO_BREAK_BEFORE.test(char) || NO_BREAK_AFTER.test(previous)) return true;
  return !standsAlone(char) && !standsAlone(previous.at(-1) ?? " ");
}

/** Splits text into characters, keeping Latin words whole and punctuation attached to its neighbor. */
function characterUnits(text: string): string[] {
  const result: string[] = [];
  for (const char of text) {
    const previous = result.at(-1);
    if (previous !== undefined && joinsPrevious(previous, char)) result[result.length - 1] = previous + char;
    else result.push(char);
  }
  return result;
}

/** A Chinese clause this short stays on one line; a longer one may break between words. */
const LONGEST_UNBROKEN_CLAUSE = 8;
const CLAUSE_END = /[，。、：；！？]$/;
const isHanUnit = (unit: string) => HAN.test(unit);
const hanLength = (text: string) => [...text].filter((char) => HAN.test(char)).length;

function wordsOf(clause: string): string[] {
  const segmenter = new Intl.Segmenter("zh", { granularity: "word" });
  return [...segmenter.segment(clause)].reduce<string[]>((words, { segment }) => {
    const previous = words.at(-1);
    if (previous !== undefined && (NO_BREAK_BEFORE.test(segment) || NO_BREAK_AFTER.test(previous))) words[words.length - 1] += segment;
    else words.push(segment);
    return words;
  }, []);
}

function breakClause(clause: string): string[] {
  return hanLength(clause) <= LONGEST_UNBROKEN_CLAUSE ? [clause] : wordsOf(clause);
}

/**
 * Splits text into units that never break inside. Latin words stay whole. Chinese text, which has no
 * spaces, is grouped into clauses that end at punctuation, so a line never breaks mid-phrase.
 */
function units(text: string): string[] {
  const groups: string[] = [];
  let clause = "";
  for (const unit of characterUnits(text)) {
    if (isHanUnit(unit)) clause += unit;
    else {
      if (clause) groups.push(...breakClause(clause));
      clause = "";
      groups.push(unit);
    }
    if (clause && CLAUSE_END.test(clause)) {
      groups.push(...breakClause(clause));
      clause = "";
    }
  }
  if (clause) groups.push(...breakClause(clause));
  return groups;
}

type Unit = { glyphs: Glyph[]; isSpace: boolean };

function splitUnits(text: string): Unit[] {
  let position = 0;
  return units(text).map((unit) => {
    if (/^\s+$/.test(unit)) return { glyphs: [], isSpace: true };
    const glyphs = [...unit].map((char) => ({ char, position: position++ }));
    return { glyphs, isSpace: false };
  });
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
  const parts = splitUnits(text);
  const { ref, phase, elapsed } = useScramble(parts.reduce((count, part) => count + part.glyphs.length, 0));
  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {parts.map((part, index) =>
          part.isSpace ? (
            " "
          ) : (
            <span key={index} className="inline-block whitespace-nowrap">
              {part.glyphs.map((glyph) => (
                <Letter key={glyph.position} glyph={glyph} phase={phase} elapsed={elapsed} />
              ))}
            </span>
          ),
        )}
      </span>
    </span>
  );
}

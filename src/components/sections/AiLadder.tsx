"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { AI_LEVELS, type AiLevel, type Matchup, MATCHUPS, levelName } from "@/lib/ladder";
import { Section } from "../ui/Section";
import { RollingNumber } from "../RollingNumber";

const ROWS = AI_LEVELS.slice(0, 4).map((level) => level.id);
const COLUMNS = AI_LEVELS.slice(1).map((level) => level.id);

const HEAT_STEPS = [
  { below: 60, className: "bg-heat-1 text-text" },
  { below: 70, className: "bg-heat-2 text-text" },
  { below: 80, className: "bg-heat-3 text-text" },
  { below: 90, className: "bg-heat-4 text-on-accent" },
  { below: 101, className: "bg-heat-5 text-on-accent" },
];

const heatClass = (winRate: number) => HEAT_STEPS.find((step) => winRate < step.below)?.className ?? "";
const findMatchup = (row: AiLevel, column: AiLevel) => MATCHUPS.find((m) => m.stronger === row && m.weaker === column);
const sameMatchup = (a: Matchup, b: Matchup) => a.stronger === b.stronger && a.weaker === b.weaker;

function HeatCell({ matchup, selected, onSelect }: { matchup: Matchup; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${levelName(matchup.stronger)} against ${levelName(matchup.weaker)}: wins ${matchup.winRate}% of hands`}
      onClick={onSelect}
      onPointerEnter={onSelect}
      onFocus={onSelect}
      className={`numeric relative flex aspect-[4/3] w-full items-center justify-center rounded-cell text-small font-medium transition-[box-shadow] duration-150 sm:text-body ${heatClass(
        matchup.winRate,
      )} ${selected ? "shadow-[0_0_0_2px_var(--color-page),0_0_0_4px_var(--color-text)]" : ""}`}
    >
      {matchup.winRate}%
    </button>
  );
}

function Heatmap({ selected, onSelect }: { selected: Matchup; onSelect: (matchup: Matchup) => void }) {
  return (
    <figure>
      <div className="grid grid-cols-[4.5rem_repeat(4,minmax(0,1fr))] gap-1 sm:grid-cols-[6rem_repeat(4,minmax(0,1fr))]">
        <span />
        {COLUMNS.map((column) => (
          <span key={column} className="pb-2 text-center text-caption text-text-faint">
            vs {levelName(column)}
          </span>
        ))}
        {ROWS.map((row) => (
          <div key={row} className="contents">
            <span className="flex items-center text-small font-medium text-text-muted">{levelName(row)}</span>
            {COLUMNS.map((column) => {
              const matchup = findMatchup(row, column);
              if (!matchup) return <span key={column} aria-hidden="true" />;
              return (
                <HeatCell key={column} matchup={matchup} selected={sameMatchup(matchup, selected)} onSelect={() => onSelect(matchup)} />
              );
            })}
          </div>
        ))}
      </div>
      <figcaption className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-caption text-text-faint">
        <span>Share of hands the row wins against the column</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          <span className="numeric">50%</span>
          {HEAT_STEPS.map((step) => (
            <span key={step.below} className={`h-3 w-5 rounded-chip ${step.className}`} />
          ))}
          <span className="numeric">100%</span>
        </span>
      </figcaption>
    </figure>
  );
}

function HandDots({ winRate }: { winRate: number }) {
  const wins = Math.round(winRate);
  return (
    <div>
      <div className="grid grid-cols-20 gap-1" role="img" aria-label={`${wins} of 100 dots filled, each dot is 10 hands`}>
        {Array.from({ length: 100 }, (_, index) => (
          <motion.span
            key={index}
            className="aspect-square rounded-full"
            animate={{ backgroundColor: index < wins ? "var(--color-heat-5)" : "var(--color-line)" }}
            transition={{ duration: 0.2, ease: "easeOut", delay: index * 0.004 }}
          />
        ))}
      </div>
      <p className="mt-3 text-caption text-text-faint">Each dot is 10 hands. Filled dots are hands the stronger side won.</p>
    </div>
  );
}

function MatchupDetail({ matchup }: { matchup: Matchup }) {
  return (
    <div className="panel flex flex-col gap-6 p-6 sm:p-8" aria-live="polite">
      <div>
        <p className="text-body text-text-muted">
          {levelName(matchup.stronger)} against {levelName(matchup.weaker)}
        </p>
        <p className="mt-1 font-display text-title font-semibold">
          <RollingNumber value={matchup.winRate} suffix="%" />
        </p>
        <p className="mt-2 text-body text-text-muted">
          of 1,000 hands won by {levelName(matchup.stronger)}, climbing{" "}
          <span className="numeric text-text">
            <RollingNumber value={matchup.levelsPerHand} decimals={2} />
          </span> more levels per hand on average.
        </p>
      </div>
      <HandDots winRate={matchup.winRate} />
    </div>
  );
}

function Opponents() {
  return (
    <div className="mt-20">
      <h3 className="text-heading font-semibold">Pick who sits across from you</h3>
      <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
        {AI_LEVELS.slice()
          .reverse()
          .map((level, index) => (
            <li key={level.id} className="flex flex-col gap-2">
              <span className="flex items-center gap-2">
                <span className="numeric flex size-7 items-center justify-center rounded-full bg-surface-raised text-caption text-text-muted">
                  {index + 1}
                </span>
                <span className="font-display text-lead font-semibold">{level.name}</span>
              </span>
              <p className="text-small text-text-muted">{level.summary}</p>
            </li>
          ))}
      </ul>
    </div>
  );
}

export function AiLadder() {
  const [selected, setSelected] = useState<Matchup>(MATCHUPS[0]);
  return (
    <Section
      id="ai"
      title="Five AI players, and every one beats the one below it"
      intro="We put each level against every other for 1,000 hands, replaying every deal with the teams swapped so nobody gets luckier cards. Hover or tap a square to see a matchup."
    >
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Heatmap selected={selected} onSelect={setSelected} />
        <MatchupDetail matchup={selected} />
      </div>
      <Opponents />
    </Section>
  );
}

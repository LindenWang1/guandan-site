"use client";

import { LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { type Card, byLevelOrder, bySuit, hand, levelPower } from "@/lib/cards";
import { PlayingCard } from "../PlayingCard";

const LEVEL = 2;
const DEALT = hand("Kd 6s 3h 6h Qc 2h 9s 6c Kh 5d 3d 6d 9h 3c As Ks", "sort");

type SortMode = "dealt" | "rank" | "suit" | "bombs" | "stack";

const MODES: { id: SortMode; label: string }[] = [
  { id: "dealt", label: "As dealt" },
  { id: "rank", label: "By rank" },
  { id: "suit", label: "By suit" },
  { id: "bombs", label: "Bombs first" },
  { id: "stack", label: "Stack by rank" },
];

function rankCounts(cards: Card[]) {
  const counts = new Map<number, number>();
  cards.forEach((card) => counts.set(card.rank, (counts.get(card.rank) ?? 0) + 1));
  return counts;
}

function bombsFirst(cards: Card[]) {
  const counts = rankCounts(cards);
  const inBomb = (card: Card) => ((counts.get(card.rank) ?? 0) >= 4 ? 0 : 1);
  return [...cards].sort((a, b) => inBomb(a) - inBomb(b) || byLevelOrder(LEVEL)(a, b));
}

const SORTERS: Record<Exclude<SortMode, "stack">, (cards: Card[]) => Card[]> = {
  dealt: (cards) => cards,
  rank: (cards) => [...cards].sort(byLevelOrder(LEVEL)),
  suit: (cards) => [...cards].sort(bySuit(LEVEL)),
  bombs: bombsFirst,
};

function stacks(cards: Card[]) {
  const sorted = [...cards].sort(byLevelOrder(LEVEL));
  const columns = new Map<number, Card[]>();
  sorted.forEach((card) => columns.set(card.rank, [...(columns.get(card.rank) ?? []), card]));
  return [...columns.entries()].sort(([a], [b]) => levelPower(a, LEVEL) - levelPower(b, LEVEL)).map(([, column]) => column);
}

const MOVE = { type: "spring", duration: 0.5, bounce: 0 } as const;

function Row({ cards }: { cards: Card[] }) {
  return (
    <div className="flex justify-center pt-6">
      {cards.map((card) => (
        <motion.div key={card.id} layout layoutId={card.id} transition={MOVE} className="-ml-12 first:ml-0 sm:-ml-7">
          <PlayingCard card={card} level={LEVEL} />
        </motion.div>
      ))}
    </div>
  );
}

function Stacks({ cards }: { cards: Card[] }) {
  return (
    <div className="flex items-end justify-center gap-1 pt-6 sm:gap-2">
      {stacks(cards).map((column) => (
        <div key={column[0].rank} className="flex flex-col">
          {column.map((card) => (
            <motion.div key={card.id} layout layoutId={card.id} transition={MOVE} className="-mt-8 first:mt-0 sm:-mt-16">
              <PlayingCard card={card} level={LEVEL} size="stack" />
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function HandSorter() {
  const [mode, setMode] = useState<SortMode>("dealt");
  return (
    <div className="panel overflow-hidden p-2">
      <div className="felt relative flex min-h-72 items-end justify-center overflow-hidden rounded-panel-inner px-2 pb-8 sm:px-4">
        <div className="felt-weave absolute inset-0" aria-hidden="true" />
        <div className="relative w-full" role="img" aria-label={`A hand of 16 cards, sorted ${MODES.find((m) => m.id === mode)?.label.toLowerCase()}`}>
          <LayoutGroup id="sorter">{mode === "stack" ? <Stacks cards={DEALT} /> : <Row cards={SORTERS[mode](DEALT)} />}</LayoutGroup>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 p-3" role="group" aria-label="Sort your hand">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
            className={`min-h-10 rounded-control px-4 text-small transition-colors duration-150 ${
              mode === item.id ? "bg-text text-page" : "text-text-muted hover:bg-surface-raised hover:text-text"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

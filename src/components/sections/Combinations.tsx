"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { hand } from "@/lib/cards";
import { PlayingCard } from "../PlayingCard";
import { TiltCard } from "../TiltCard";
import { Section } from "../ui/Section";

const LEVEL = 2;

type Shape = { id: string; name: string; cards: string; description: string };

const SHAPES: Shape[] = [
  { id: "single", name: "Single", cards: "Ks", description: "One card. The level rank outranks the Ace, and only the jokers sit above it." },
  { id: "pair", name: "Pair", cards: "9h 9c", description: "Two of the same rank. Jokers pair only with their twin, so a Small and a Big Joker never make a pair." },
  { id: "triple", name: "Triple", cards: "6s 6d 6c", description: "Three of the same rank. Handy for getting rid of mid-sized cards quickly." },
  { id: "full-house", name: "Full house", cards: "Js Jh Jd 4c 4s", description: "A triple plus a pair. It's ranked by the triple, so the pair can be anything." },
  { id: "straight", name: "Straight", cards: "8d 9s Th Jc Qd", description: "Five ranks in a row. Aces play low or high, but runs never wrap around from King to 2." },
  { id: "tube", name: "Tube", cards: "5s 5d 6h 6c 7s 7d", description: "Three pairs in a row. The lowest possible tube is A A 2 2 3 3." },
  { id: "plate", name: "Plate", cards: "Ts Td Tc Js Jh Jc", description: "Two triples in a row, sometimes called a steel plate. Rare, and a great way to shed six cards at once." },
  { id: "bomb", name: "Bomb", cards: "8s 8h 8c 8d 8s", description: "Four or more of a kind beats anything ordinary. Among bombs, more cards wins before rank does." },
  { id: "straight-flush", name: "Straight flush", cards: "9c Tc Jc Qc Kc", description: "Five in a row of one suit. It beats every five-card bomb and loses to six of a kind." },
  { id: "jokers", name: "Four jokers", cards: "SJ SJ BJ BJ", description: "All four jokers together. Nothing in the game beats it, which is why everyone watches the jokers." },
];

const BOMB_LADDER = [
  { label: "4 of a kind", cards: 4 },
  { label: "5 of a kind", cards: 5 },
  { label: "Straight flush", cards: 5 },
  { label: "6 of a kind", cards: 6 },
  { label: "7 of a kind", cards: 7 },
  { label: "8 of a kind", cards: 8 },
  { label: "9 of a kind", cards: 9 },
  { label: "10 of a kind", cards: 10 },
  { label: "Four jokers", cards: 4 },
];

const KEY_STEPS: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowDown: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  ArrowUp: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

function useTabs(count: number) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (event: KeyboardEvent) => {
    const step = KEY_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = step(active, count);
    setActive(next);
    tabRefs.current[next]?.focus();
  };
  return { active, setActive, tabRefs, onKeyDown };
}

function BombLadder() {
  return (
    <figure className="mt-16">
      <figcaption className="mb-6 max-w-2xl">
        <h3 className="text-heading font-semibold">The bomb ladder</h3>
        <p className="mt-2 text-body text-text-muted">
          When bombs collide, climb the steps. Each one beats everything to its left.
        </p>
      </figcaption>
      <ol className="grid grid-cols-3 items-end gap-2 sm:grid-cols-9">
        {BOMB_LADDER.map((step, index) => (
          <motion.li
            key={step.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.3, ease: "easeOut", delay: index * 0.06 }}
            className="flex flex-col justify-end"
          >
            <div
              className={`flex flex-col justify-end rounded-t-control p-3 ${index === BOMB_LADDER.length - 1 ? "bg-accent text-on-accent" : "bg-surface-raised text-text"}`}
              style={{ minHeight: `${4.5 + index * 1.1}rem` }}
            >
              <span className="numeric text-caption opacity-80">{step.cards} cards</span>
              <span className="text-small font-medium">{step.label}</span>
            </div>
          </motion.li>
        ))}
      </ol>
    </figure>
  );
}

export function Combinations() {
  const { active, setActive, tabRefs, onKeyDown } = useTabs(SHAPES.length);
  const shape = SHAPES[active];
  const cards = hand(shape.cards, shape.id);

  return (
    <Section
      id="combinations"
      title="Ten shapes to learn, and only one rule"
      intro="Whoever leads picks the shape. Everyone after has to play the same shape, only higher, or drop a bomb. Pick a shape to see it."
    >
      <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div role="tablist" aria-label="Combinations" aria-orientation="vertical" onKeyDown={onKeyDown} className="flex flex-wrap gap-1.5 lg:flex-col">
          {SHAPES.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={selected}
                aria-controls="shape-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={`relative min-h-10 rounded-control px-4 text-start text-small transition-colors duration-150 ${
                  selected ? "text-text" : "text-text-muted hover:text-text"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="shape-indicator"
                    className="absolute inset-0 rounded-control bg-surface-raised shadow-ring"
                    transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                  />
                )}
                <span className="relative">{item.name}</span>
              </button>
            );
          })}
        </div>

        <div
          id="shape-panel"
          role="tabpanel"
          aria-labelledby={`tab-${shape.id}`}
          className="felt relative flex min-h-80 flex-col justify-between overflow-hidden rounded-panel p-6 shadow-panel sm:p-10"
        >
          <div className="felt-weave absolute inset-0" aria-hidden="true" />
          <div className="relative flex min-h-44 items-center justify-center">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={shape.id} className="flex" exit={{ opacity: 0, transition: { duration: 0.12 } }}>
                {cards.map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 16, rotate: -4 }}
                    animate={{ opacity: 1, y: 0, rotate: (index - (cards.length - 1) / 2) * 3 }}
                    transition={{ type: "spring", duration: 0.35, bounce: 0, delay: index * 0.035 }}
                    className="-ml-6 first:ml-0 sm:-ml-4"
                  >
                    <TiltCard>
                      <PlayingCard card={card} level={LEVEL} size="lg" />
                    </TiltCard>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative mt-8 max-w-xl">
            <h3 className="text-heading font-semibold">{shape.name}</h3>
            <p className="mt-2 text-body text-text-muted">{shape.description}</p>
          </div>
        </div>
      </div>
      <BombLadder />
    </Section>
  );
}

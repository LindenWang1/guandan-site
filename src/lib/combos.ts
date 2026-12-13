import { type Card, isJoker, isWild, levelPower, rankLabel } from "./cards";

export type ComboKind =
  | "single"
  | "pair"
  | "triple"
  | "fullHouse"
  | "straight"
  | "tube"
  | "plate"
  | "bomb"
  | "straightFlush"
  | "jokerBomb";

export type Combo = {
  kind: ComboKind;
  size: number;
  /** Compared only against combos of the same kind and size. */
  strength: number;
  label: string;
};

const BOMB_KINDS: ComboKind[] = ["bomb", "straightFlush", "jokerBomb"];
export const isBomb = (combo: Combo) => BOMB_KINDS.includes(combo.kind);

type Split = { naturals: Card[]; wildCount: number; level: number };

function split(cards: Card[], level: number): Split {
  const naturals = cards.filter((card) => !isWild(card, level));
  return { naturals, wildCount: cards.length - naturals.length, level };
}

function countByRank(cards: Card[]) {
  const counts = new Map<number, number>();
  cards.forEach((card) => counts.set(card.rank, (counts.get(card.rank) ?? 0) + 1));
  return counts;
}

const plural = (rank: number) => `${rankLabel(rank)}s`;

const SAME_RANK_KINDS: Record<number, ComboKind> = { 1: "single", 2: "pair", 3: "triple" };

function sameRankLabel(kind: ComboKind, rank: number, size: number) {
  const name = rank >= 16 ? (rank === 17 ? "Big Joker" : "Small Joker") : rankLabel(rank);
  const labels: Partial<Record<ComboKind, string>> = {
    single: `Single ${name}`,
    pair: `Pair of ${rank >= 16 ? `${name}s` : plural(rank)}`,
    triple: `Three ${plural(rank)}`,
    bomb: `${size}-card bomb of ${plural(rank)}`,
  };
  return labels[kind] ?? name;
}

function sharedRank({ naturals, wildCount, level }: Split): number | null {
  if (naturals.length === 0) return wildCount > 0 ? level : null;
  const rank = naturals[0].rank;
  return naturals.every((card) => card.rank === rank) ? rank : null;
}

function jokerAllowed(rank: number, size: number) {
  return rank < 16 || size <= 2;
}

function classifySameRank(cards: Card[], parts: Split): Combo | null {
  const rank = sharedRank(parts);
  if (rank === null || !jokerAllowed(rank, cards.length)) return null;
  const kind = SAME_RANK_KINDS[cards.length] ?? "bomb";
  if (kind === "bomb" && rank >= 16) return null;
  return {
    kind,
    size: cards.length,
    strength: levelPower(rank, parts.level),
    label: sameRankLabel(kind, rank, cards.length),
  };
}

const naturalValue = (position: number) => (position === 1 ? 14 : position);

function windowFits(counts: Map<number, number>, start: number, length: number, perRank: number) {
  const ranks = Array.from({ length }, (_, offset) => naturalValue(start + offset));
  const inWindow = [...counts.keys()].every((rank) => ranks.includes(rank));
  const withinLimit = ranks.every((rank) => (counts.get(rank) ?? 0) <= perRank);
  return inWindow && withinLimit;
}

/** Returns the top position of the highest run the cards can form, or null. Aces play low or high. */
function highestRun(parts: Split, length: number, perRank: number): number | null {
  if (parts.naturals.some(isJoker)) return null;
  if (parts.naturals.length + parts.wildCount !== length * perRank) return null;
  const counts = countByRank(parts.naturals);
  for (let start = 15 - length; start >= 1; start -= 1) {
    if (windowFits(counts, start, length, perRank)) return start + length - 1;
  }
  return null;
}

const topLabel = (top: number) => rankLabel(naturalValue(top));
const bottomLabel = (top: number, length: number) => rankLabel(naturalValue(top - length + 1));

type RunShape = { kind: ComboKind; size: number; length: number; perRank: number; name: string };

const RUN_SHAPES: RunShape[] = [
  { kind: "straight", size: 5, length: 5, perRank: 1, name: "Straight" },
  { kind: "tube", size: 6, length: 3, perRank: 2, name: "Tube" },
  { kind: "plate", size: 6, length: 2, perRank: 3, name: "Plate" },
];

function classifyRun(cards: Card[], parts: Split): Combo | null {
  for (const shape of RUN_SHAPES.filter((candidate) => candidate.size === cards.length)) {
    const top = highestRun(parts, shape.length, shape.perRank);
    if (top !== null) {
      const label = `${shape.name} ${bottomLabel(top, shape.length)} to ${topLabel(top)}`;
      return { kind: shape.kind, size: cards.length, strength: top, label };
    }
  }
  return null;
}

function classifyStraightFlush(cards: Card[], parts: Split): Combo | null {
  if (cards.length !== 5 || parts.naturals.length === 0) return null;
  const suit = parts.naturals[0].suit;
  if (!parts.naturals.every((card) => card.suit === suit)) return null;
  const top = highestRun(parts, 5, 1);
  if (top === null) return null;
  return { kind: "straightFlush", size: 5, strength: top, label: `Straight flush to ${topLabel(top)}` };
}

type FullHouseTry = { counts: Map<number, number>; triple: number; pair: number; wildCount: number };

function fullHouseFits({ counts, triple, pair, wildCount }: FullHouseTry) {
  const tripleCount = counts.get(triple) ?? 0;
  const pairCount = counts.get(pair) ?? 0;
  if (triple === pair || tripleCount > 3 || pairCount > 2) return false;
  return 3 - tripleCount + (2 - pairCount) === wildCount;
}

function fullHouseTriple(parts: Split): number | null {
  const counts = countByRank(parts.naturals);
  const ranks = [...counts.keys()].sort((a, b) => levelPower(b, parts.level) - levelPower(a, parts.level));
  if (ranks.length > 2 || ranks.some((rank) => rank >= 16)) return null;
  const candidates = ranks.length === 1 ? [ranks[0], parts.level] : ranks;
  const pairFor = (triple: number) => ranks.find((rank) => rank !== triple) ?? parts.level;
  const triple = candidates.find((candidate) =>
    fullHouseFits({ counts, triple: candidate, pair: pairFor(candidate), wildCount: parts.wildCount }),
  );
  return triple ?? null;
}

function classifyFullHouse(cards: Card[], parts: Split): Combo | null {
  if (cards.length !== 5) return null;
  const triple = fullHouseTriple(parts);
  if (triple === null) return null;
  return {
    kind: "fullHouse",
    size: 5,
    strength: levelPower(triple, parts.level),
    label: `Full house, three ${plural(triple)}`,
  };
}

function classifyJokerBomb(cards: Card[]): Combo | null {
  const allJokers = cards.length === 4 && cards.every(isJoker);
  return allJokers ? { kind: "jokerBomb", size: 4, strength: 99, label: "Four-joker bomb" } : null;
}

const CLASSIFIERS = [classifyJokerBomb, classifyStraightFlush, classifySameRank, classifyFullHouse, classifyRun];

export function classify(cards: Card[], level: number): Combo | null {
  if (cards.length === 0) return null;
  const parts = split(cards, level);
  for (const classifier of CLASSIFIERS) {
    const combo = classifier(cards, parts);
    if (combo) return combo;
  }
  return null;
}

/** Bomb order: 4 → 5 of a kind → straight flush → 6, 7, 8… of a kind → four jokers. */
function bombTier(combo: Combo) {
  if (combo.kind === "jokerBomb") return 100;
  if (combo.kind === "straightFlush") return 5.5;
  return combo.size;
}

function compareBombs(play: Combo, table: Combo) {
  const tierGap = bombTier(play) - bombTier(table);
  return tierGap !== 0 ? tierGap > 0 : play.strength > table.strength;
}

export function beats(play: Combo, table: Combo) {
  if (isBomb(play) && isBomb(table)) return compareBombs(play, table);
  if (isBomb(play)) return true;
  if (isBomb(table)) return false;
  return play.kind === table.kind && play.size === table.size && play.strength > table.strength;
}

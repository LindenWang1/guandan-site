import { type Card, hand } from "./cards";

export type Puzzle = {
  opponent: string;
  table: Card[];
  hand: Card[];
  solution: string[];
  prompt: string;
  lesson: string;
};

function puzzle(index: number, spec: Omit<Puzzle, "table" | "hand" | "solution"> & { table: string; hand: string; solution: number[] }): Puzzle {
  const cards = hand(spec.hand, `p${index}`);
  return {
    ...spec,
    table: hand(spec.table, `t${index}`),
    hand: cards,
    solution: spec.solution.map((position) => cards[position].id),
  };
}

/** Every puzzle is played at level 2, so the two of hearts is wild. */
export const PUZZLE_LEVEL = 2;

export const PUZZLES: Puzzle[] = [
  puzzle(0, {
    opponent: "River",
    table: "8s 8d",
    hand: "3c 5d 9s Jc Jd Qh As 2h",
    solution: [3, 4],
    prompt: "River led a pair of 8s. Beat it with a higher pair.",
    lesson:
      "You have to answer with the same shape, only higher. Your 9 plus the wild two would also have worked, but wild cards are worth saving for harder spots.",
  }),
  puzzle(1, {
    opponent: "Lotus",
    table: "5s 6d 7h 8c 9s",
    hand: "4d 6c 7s 9d Ts Kc Kh 2h",
    solution: [1, 2, 7, 3, 4],
    prompt: "Lotus played a straight from 5 to 9. You're missing an 8, though.",
    lesson:
      "The two of hearts is wild at level 2, so it stood in for the missing 8. Wild cards can be anything except a joker.",
  }),
  puzzle(2, {
    opponent: "River",
    table: "Qs Qd Qc 6h 6s",
    hand: "3s 4c 5s 5h 5c 5d 9h Jd",
    solution: [2, 3, 4, 5],
    prompt: "A full house of queens. You can't build a bigger one, so look for something stronger.",
    lesson:
      "Four of a kind is a bomb, and a bomb beats any ordinary combination. Bombs are precious, so most players hold them until the hand turns.",
  }),
  puzzle(3, {
    opponent: "Lotus",
    table: "Ks Kd Kc Kh",
    hand: "3d 3h 3c 3s 7d 8c 2h Ad",
    solution: [0, 1, 2, 3, 6],
    prompt: "Lotus answered with four kings. Your threes look small, but count them again.",
    lesson:
      "Between bombs, more cards beats a higher rank, so five threes (with the wild) beat four kings. That's the whole puzzle of Guandan: when to spend your power and when to wait.",
  }),
];

export type AiLevel = "expert" | "neural" | "hard" | "medium" | "beginner";

export type AiProfile = { id: AiLevel; name: string; summary: string };

/** Strongest first, as measured in the arena. */
export const AI_LEVELS: AiProfile[] = [
  { id: "expert", name: "Expert", summary: "Plans its whole hand, tracks every card played and saves bombs for the moment that counts." },
  { id: "neural", name: "Neural", summary: "A neural network that learned by playing itself about 1.2 million hands. Expect a bomb-happy style." },
  { id: "hard", name: "Hard", summary: "Balances its cards, protects its partner's lead and avoids breaking up useful combinations." },
  { id: "medium", name: "Medium", summary: "Balances its cards and protects its partner's lead." },
  { id: "beginner", name: "Beginner", summary: "Often plays a random legal move. A gentle place to start." },
];

export type Matchup = { stronger: AiLevel; weaker: AiLevel; winRate: number; levelsPerHand: number };

/** From ai/arena.mjs: 1,000 hands per pairing, each deal replayed with the teams swapped. */
export const MATCHUPS: Matchup[] = [
  { stronger: "expert", weaker: "neural", winRate: 68.5, levelsPerHand: 0.96 },
  { stronger: "expert", weaker: "hard", winRate: 70.9, levelsPerHand: 1.12 },
  { stronger: "expert", weaker: "medium", winRate: 88.1, levelsPerHand: 2.19 },
  { stronger: "expert", weaker: "beginner", winRate: 96.3, levelsPerHand: 2.68 },
  { stronger: "neural", weaker: "hard", winRate: 56.9, levelsPerHand: 0.44 },
  { stronger: "neural", weaker: "medium", winRate: 79.3, levelsPerHand: 1.57 },
  { stronger: "neural", weaker: "beginner", winRate: 90.5, levelsPerHand: 2.28 },
  { stronger: "hard", weaker: "medium", winRate: 73.8, levelsPerHand: 1.33 },
  { stronger: "hard", weaker: "beginner", winRate: 85.2, levelsPerHand: 2.02 },
  { stronger: "medium", weaker: "beginner", winRate: 70.4, levelsPerHand: 1.23 },
];

export type Cell = { row: AiLevel; column: AiLevel; winRate: number; levelsPerHand: number };

/** Win rate of `row` against `column`, from either side of the measured pairing. */
export function cellFor(row: AiLevel, column: AiLevel): Cell | null {
  const direct = MATCHUPS.find((m) => m.stronger === row && m.weaker === column);
  if (direct) return { row, column, winRate: direct.winRate, levelsPerHand: direct.levelsPerHand };
  const reverse = MATCHUPS.find((m) => m.stronger === column && m.weaker === row);
  if (!reverse) return null;
  return { row, column, winRate: 100 - reverse.winRate, levelsPerHand: -reverse.levelsPerHand };
}

export const levelName = (id: AiLevel) => AI_LEVELS.find((level) => level.id === id)?.name ?? id;

export const PLAY_URL = "https://lindenwang1.github.io/guandan/";
export const REPO_URL = "https://github.com/LindenWang1/guandan";
export const MODEL_REPO_URL = "https://github.com/LindenWang1/guandan-model";

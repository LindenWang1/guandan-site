import { BIG_JOKER, type Card, isWild, rankLabel, SMALL_JOKER, type Suit } from "@/lib/cards";
import type { Combo } from "@/lib/combos";
import type { SeatId } from "@/lib/finish";

const SUIT_NAMES: Record<Suit, string> = { spades: "spades", hearts: "hearts", clubs: "clubs", diamonds: "diamonds", joker: "joker" };

const JOKER_NAMES: Record<number, string> = { [SMALL_JOKER]: "Small Joker", [BIG_JOKER]: "Big Joker" };

const rankName = (rank: number) => JOKER_NAMES[rank] ?? rankLabel(rank);
const SPOKEN_RANKS: Record<number, string> = { 11: "Jack", 12: "Queen", 13: "King", 14: "Ace" };
const spokenRank = (rank: number) => SPOKEN_RANKS[rank] ?? rankLabel(rank);
const plural = (rank: number) => `${rankName(rank)}s`;

function cardName(card: Card, level?: number) {
  if (card.suit === "joker") return rankName(card.rank);
  const name = `${spokenRank(card.rank)} of ${SUIT_NAMES[card.suit]}`;
  return level !== undefined && isWild(card, level) ? `${name}, wild` : name;
}

const COMBO_NAMES: Record<Combo["kind"], (combo: Combo) => string> = {
  single: (combo) => `Single ${rankName(combo.rank ?? 0)}`,
  pair: (combo) => `Pair of ${plural(combo.rank ?? 0)}`,
  triple: (combo) => `Three ${plural(combo.rank ?? 0)}`,
  fullHouse: (combo) => `Full house, three ${plural(combo.rank ?? 0)}`,
  straight: (combo) => `Straight ${rankLabel(combo.low ?? 0)} to ${rankLabel(combo.high ?? 0)}`,
  tube: (combo) => `Tube ${rankLabel(combo.low ?? 0)} to ${rankLabel(combo.high ?? 0)}`,
  plate: (combo) => `Plate ${rankLabel(combo.low ?? 0)} to ${rankLabel(combo.high ?? 0)}`,
  bomb: (combo) => `${combo.size}-card bomb of ${plural(combo.rank ?? 0)}`,
  straightFlush: (combo) => `Straight flush to ${rankLabel(combo.high ?? 0)}`,
  jokerBomb: () => "Four-joker bomb",
};

/** A combination as it reads mid-sentence: "a pair of 8s", "three Ks", "an 8-card bomb of 5s". */
function comboPhrase(combo: Combo) {
  const name = COMBO_NAMES[combo.kind](combo);
  const phrase = name[0].toLowerCase() + name.slice(1);
  if (combo.kind === "triple") return phrase;
  return `${phrase.startsWith("8") ? "an" : "a"} ${phrase}`;
}

const PLAYER_NAMES: Record<SeatId, string> = { you: "You", right: "River", partner: "Jade", left: "Lotus" };
const signedLevels = (levels: number) => `${levels < 0 ? "−" : "+"}${Math.abs(levels).toFixed(2)}`;

const SEAT_NAMES: Record<SeatId, string> = { you: "You", right: "Right", partner: "Partner", left: "Left" };
const SEAT_OBJECTS: Record<SeatId, string> = { you: "you", right: "Right", partner: "your partner", left: "Left" };
const SEAT_POSSESSIVES: Record<SeatId, string> = { you: "your", right: "Right’s", partner: "your partner’s", left: "Left’s" };
const LEVEL_WORDS: Record<number, string> = { 1: "one level", 2: "two levels", 3: "three levels" };

export const en = {
  locale: "en",
  meta: {
    title: "Guandan: the partnership card game, free in your browser",
    description:
      "Play Guandan (掼蛋) in your browser against five levels of AI, including a neural network that taught itself the game, or host private rooms for your friends.",
  },
  switchLanguage: { label: "中文", lang: "zh-Hans", href: "/zh" },
  header: {
    skip: "Skip to content",
    brand: "Guandan",
    sectionsLabel: "Sections",
    nav: [
      { href: "#try", label: "Puzzles" },
      { href: "#combinations", label: "Combinations" },
      { href: "#ai", label: "The AI" },
      { href: "#hand", label: "Play a hand" },
      { href: "#together", label: "Play together" },
    ],
    source: "Source code on GitHub",
    openMenu: "Open sections menu",
    closeMenu: "Close sections menu",
  },
  playMenu: {
    trigger: "Play now",
    label: "Ways to play",
    practice: { label: "Practice against the AI", detail: "Five levels, from Beginner to Expert" },
    room: { label: "Host private rooms", detail: "Run your own free server, then share a code" },
    source: { label: "Read the source", detail: "Rules, AI and server on GitHub" },
  },
  rules: {
    trigger: "How to play",
    title: "How to play",
    close: "Close how to play",
    intro: "Here’s the whole game on one page, and you’ll pick up the rest by playing.",
    shortcutBefore: "Press",
    shortcutAfter: "anywhere to open this again.",
    items: [
      {
        title: "The table",
        body: "Four players in two teams, with partners sitting opposite. Play runs counterclockwise, and each player gets 27 cards from two shuffled decks.",
      },
      {
        title: "Your turn",
        body: "Beat the cards on the table with the same shape, only higher, play a bomb, or pass. After three passes in a row the table clears and the last player to play leads again.",
      },
      {
        title: "Levels and wild cards",
        body: "Each team climbs from 2 to Ace. The current level’s rank sits above the Ace, and both of its hearts are wild: they can stand in for any card except a joker.",
      },
      {
        title: "Climbing",
        body: "When a hand ends, the winning team moves up: three levels if partners finish first and second, two for first and third, one for first and fourth. Win at Ace with a first-and-second or first-and-third finish to take the match.",
      },
      {
        title: "Tribute",
        body: "The losers of a hand give their highest card that isn’t wild to the winners, who hand back a card of 10 or lower. Holding both Big Jokers lets the losing side skip tribute.",
      },
    ],
    practice: "Play a practice game",
    tryHere: "Try a hand here",
  },
  cards: {
    name: cardName,
    wild: "Wild",
    wildShort: "W",
    joker: "Joker",
    combo: (combo: Combo) => COMBO_NAMES[combo.kind](combo),
  },
  story: {
    heading: "Guandan, the partnership card game",
    headline: "Guandan",
    captions: [
      {
        title: "The partnership card game, dealt in your browser",
        body: "Practice against five levels of AI whenever you have ten minutes. Tap the deck to shuffle it, or scroll to deal.",
      },
      {
        title: "掼蛋 reads, literally, as “throw eggs”",
        body: "It started in Jiangsu and has spread across much of China, where you’ll find people playing it in parks and on their phones.",
      },
      {
        title: "Two decks, 108 cards, 27 in your hand",
        body: "That’s a big hand, and half the game is learning to see the shapes hiding in it.",
      },
      {
        title: "Two teams, and your partner sits across from you",
        body: "Play runs counterclockwise. You win or lose together, so feeding your partner the lead matters as much as playing your own cards.",
      },
      {
        title: "Your seat is ready",
        body: "Practice runs entirely in your browser and picks up where you left off.",
      },
    ],
    seats: { you: "You", partner: "Partner", opponent: "Opponent" },
    keepScrolling: "Keep scrolling",
    skipIntro: "Skip to the first hand",
    tryFirst: "Or try a hand right here first",
    cta: "Play against the AI",
  },
  hero: {
    fanLabel: "A fanned hand of nine cards with the two of hearts glowing as the wild card",
    body: "Guandan is the four-player partnership card game from Jiangsu, and now it’s in your browser. Practice against five levels of AI whenever you have a spare ten minutes.",
    tryHere: "Try a hand right here",
    footnote: "It’s free and open source, and plays in English or 简体中文.",
  },
  puzzle: {
    title: "Try a hand before you deal one",
    intro:
      "Four quick spots from a real game. Each one teaches a rule you’ll lean on every hand. We’re playing at level 2, so the two of hearts is wild.",
    progress: (hand: number, total: number) => `Hand ${hand} of ${total}`,
    played: (name: string) => `${name} played`,
    youPlayed: "You played",
    yourHand: "Your hand",
    idle: "Tap cards in your hand to choose a play.",
    notCombo: "That isn’t a combination yet. Keep picking.",
    beats: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}. That beats the table.`,
    loses: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}, but it doesn’t beat the table.`,
    playedLesson: (lesson: string) => `Played. ${lesson}`,
    clear: "Clear",
    hint: "Hint",
    play: "Play cards",
    next: "Next hand",
    again: "Play these again",
    hands: [
      {
        prompt: "River led a pair of 8s. Beat it with a higher pair.",
        lesson:
          "You have to answer with the same shape, only higher. Your 9 plus the wild two would also have worked, but wild cards are worth saving for harder spots.",
      },
      {
        prompt: "Lotus played a straight from 5 to 9. You’re missing an 8, though.",
        lesson:
          "The two of hearts is wild at level 2, so it stood in for the missing 8. Wild cards can be anything except a joker.",
      },
      {
        prompt: "A full house of queens. You can’t build a bigger one, so look for something stronger.",
        lesson:
          "Four of a kind is a bomb, and a bomb beats any ordinary combination. Bombs are precious, so most players hold them until the hand turns.",
      },
      {
        prompt: "Lotus answered with four kings. Your threes look small, but count them again.",
        lesson:
          "Between bombs, more cards beats a higher rank, so five threes (with the wild) beat four kings. That’s the whole puzzle of Guandan: when to spend your power and when to wait.",
      },
    ],
  },
  shapes: {
    title: "Ten shapes to learn, and only one rule",
    intro:
      "Whoever leads picks the shape. Everyone after has to play the same shape, only higher, or drop a bomb. Pick a shape to see it.",
    tablist: "Combinations",
    items: {
      single: { name: "Single", description: "One card. The level rank outranks the Ace, and only the jokers sit above it." },
      pair: {
        name: "Pair",
        description: "Two of the same rank. Jokers pair only with their twin, so a Small and a Big Joker never make a pair.",
      },
      triple: { name: "Triple", description: "Three of the same rank. Handy for getting rid of mid-sized cards quickly." },
      "full-house": { name: "Full house", description: "A triple plus a pair. It’s ranked by the triple, so the pair can be anything." },
      straight: {
        name: "Straight",
        description: "Five ranks in a row. Aces play low or high, but runs never wrap around from King to 2.",
      },
      tube: { name: "Tube", description: "Three pairs in a row. The lowest possible tube is A A 2 2 3 3." },
      plate: {
        name: "Plate",
        description: "Two triples in a row, sometimes called a steel plate. Rare, and a great way to shed six cards at once.",
      },
      bomb: { name: "Bomb", description: "Four or more of a kind beats anything ordinary. Among bombs, more cards wins before rank does." },
      "straight-flush": {
        name: "Straight flush",
        description: "Five in a row of one suit. It beats every five-card bomb and loses to six of a kind.",
      },
      jokers: {
        name: "Four jokers",
        description: "All four jokers together. Nothing in the game beats it, which is why everyone watches the jokers.",
      },
    },
    ladderTitle: "The bomb ladder",
    ladderIntro: "When bombs collide, climb the steps. Each one beats everything to its left.",
    ladder: [
      "4 of a kind",
      "5 of a kind",
      "Straight flush",
      "6 of a kind",
      "7 of a kind",
      "8 of a kind",
      "9 of a kind",
      "10 of a kind",
      "Four jokers",
    ],
    cardCount: (count: number) => `${count} cards`,
  },
  climb: {
    title: "Go out first, and bring your partner with you",
    intro:
      "A hand ends once both players on one team are out of cards. The team that went out first climbs, and how far depends on where the partner finishes. Tap the players in the order they go out.",
    seatName: (seat: SeatId) => SEAT_NAMES[seat],
    places: ["1st", "2nd", "3rd", "4th"],
    stillIn: "still holding cards",
    seatLabel: (seat: SeatId, place: string | null) => `${SEAT_NAMES[seat]}, ${place ?? "still holding cards"}`,
    prompts: ["Tap whoever goes out first.", "Who goes out second?", "And who’s third?"],
    yourTeam: "Your team",
    theirTeam: "Their team",
    result: (yours: boolean, levels: number) =>
      yours ? `Your team climbs ${LEVEL_WORDS[levels]}` : `They climb ${LEVEL_WORDS[levels]}`,
    reasons: {
      3: "Partners went out first and second, the best finish there is.",
      2: "The winner’s partner went out third.",
      1: "The winner’s partner went out last, so the win is worth a single level.",
    } as Record<number, string>,
    guide: { 3: "The winner’s partner is second", 2: "The winner’s partner is third", 1: "The winner’s partner is last" } as Record<number, string>,
    move: (fromRank: string, toRank: string) => `From ${fromRank} to ${toRank}`,
    tribute: (bothPay: boolean, first: SeatId, last: SeatId) =>
      bothPay
        ? "Tribute next hand: both losers hand over their highest card that isn’t wild, and each gets back a card of 10 or lower."
        : `Tribute next hand: ${SEAT_POSSESSIVES[last]} highest card that isn’t wild goes to ${SEAT_OBJECTS[first]}, and a card of 10 or lower comes back.`,
    skipTribute: "Holding both Big Jokers lets the losing side skip tribute.",
    reset: "Start over",
    tableLabel: "The four seats, in finishing order",
    waiting: "The result shows up here once one team is out.",
    handOver: "Hand over",
    track: "Levels run from 2 up to Ace",
  },
  ai: {
    title: "Five AI players, and every one beats the one below it",
    intro:
      "We put each level against every other for 1,000 hands, replaying every deal with the teams swapped so nobody gets luckier cards. Hover or tap a square to see a matchup.",
    levels: {
      expert: { name: "Expert", summary: "Plans its whole hand, tracks every card played and saves bombs for the moment that counts." },
      neural: {
        name: "Neural",
        summary: "A neural network that learned by playing itself about 1.2 million hands. Expect a bomb-happy style.",
      },
      hard: { name: "Hard", summary: "Balances its cards, protects its partner’s lead and avoids breaking up useful combinations." },
      medium: { name: "Medium", summary: "Balances its cards and protects its partner’s lead." },
      beginner: { name: "Beginner", summary: "Often plays a random legal move. A gentle place to start." },
    },
    versus: (name: string) => `vs ${name}`,
    cellLabel: (row: string, column: string, winRate: number) => `${row} against ${column}: wins ${winRate}% of hands`,
    legend: "Share of hands the row wins against the column",
    dotsLabel: (wins: number) => `${wins} of 100 dots filled, each dot is 10 hands`,
    dotsNote: "Each dot is 10 hands. Filled dots are hands the stronger side won.",
    against: (row: string, column: string) => `${row} against ${column}`,
    detailBefore: (name: string) => `of 1,000 hands won by ${name}, climbing `,
    detailAfter: " more levels per hand on average.",
    opponentsTitle: "Pick a level and sit down",
    playAgainst: (name: string) => `Play ${name} below`,
  },
  hand: {
    title: "Take over a real hand",
    intro:
      "Four Expert players dealt these cards and played the opening. You step into the front seat with about ten cards left, and the game’s own AI plays the other three.",
    levelLabel: "AI level",
    players: PLAYER_NAMES,
    partner: "Your partner",
    opponent: "Opponent",
    cardsLeft: (count: number) => `${count} ${count === 1 ? "card" : "cards"}`,
    seatLabel: (seat: SeatId, count: number) => `${PLAYER_NAMES[seat]}, ${count} ${count === 1 ? "card" : "cards"} left`,
    pass: "Pass",
    hint: "Hint",
    play: "Play cards",
    yourHand: "Your hand",
    yourLead: "The table is clear, so lead any shape you like.",
    answer: (seat: SeatId, combo: Combo) => `${PLAYER_NAMES[seat]} played ${comboPhrase(combo)}. Beat it, or pass.`,
    partnerLeads: "Jade is on your team and winning this trick, so passing is often the right call.",
    cannotBeat: "Nothing in your hand beats that, so pass this one.",
    notAPlay: "Those cards don’t work here yet.",
    ready: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}, ready to play.`,
    expertPasses: "Expert would pass here.",
    thinking: (seat: SeatId) => `${PLAYER_NAMES[seat]} is choosing.`,
    youAreOut: "You’re out of cards. Jade plays on for the team.",
    networkAgrees: "The neural network would have made the same move.",
    networkDiffers: (favorite: Combo | null) =>
      favorite ? `The neural network would have played ${comboPhrase(favorite)}.` : "The neural network would have passed.",
    agreement: (matched: number, asked: number) =>
      `You and the neural network chose the same move ${matched} out of ${asked} ${asked === 1 ? "time" : "times"}.`,
    next: "Deal another hand",
    fullGame: "Play the full game",
  },
  neural: {
    title: "A network that taught itself Guandan",
    intro:
      "Neural started out knowing only the rules. It scores every legal move, passing included, and learned which scores to trust by playing itself over and over. It’s running on this page right now, reading the hand you just played.",
    diagramLabel: (move: string, levels: number) =>
      `The network’s 966 units lighting up as it scores ${move}, ending at ${signedLevels(levels)} levels`,
    movesTitle: "What it makes of your cards",
    movesNote:
      "This is your latest turn at the table above. Each score is how many levels the network expects your team to gain on the hand, so a minus means it expects to lose.",
    yourHand: "Your hand",
    toBeat: "To beat",
    pass: "Pass",
    pick: "Its pick",
    score: signedLevels,
    levels: "levels",
    onlyPass: "Your partner is winning this trick, and the network always lets a partner keep the lead.",
    nothingBeats: "Nothing in your hand beats this trick, so passing is the only move to score.",
    onlyFinish: "This play empties your hand, so the network takes it without weighing anything else.",
    moreMoves: (count: number) => `Show all ${count} moves`,
    legend: "Brighter dots are more active. Gold lines add to the next dot and red lines take away from it.",
    loading: "Waking up the network",
    failed: "The network didn’t load.",
    reload: "Reload the page",
    trainingTitle: "Training time",
    runs: [
      { name: "This network", detail: "about 8 hours on a few CPU cores" },
      { name: "DanZero (Lu et al., 2022)", detail: "30 days on 160 CPUs and a GPU" },
    ],
    facts: [
      { value: "1.2 million", label: "hands of self-play" },
      { value: "174,000", label: "weights, small enough to run in your browser" },
      { value: "56.9%", label: "of hands won against Hard" },
      { value: "3,560", label: "decisions cross-checked against the training code" },
    ],
    body: "It uses Deep Monte Carlo, the same method as the DanZero research project, on a tiny fraction of the compute. It still loses to Expert by about a level per hand, and the next step is training it longer.",
    link: "Read the training write-up on GitHub",
  },
  together: {
    title: "Get your regular table back together",
    intro:
      "Host your own copy of the game on a free Cloudflare account, and you can open a private room, send the code to three friends and play from wherever everyone is. Short a player or two? The host can drop a Beginner, Medium, Hard or Expert AI into any open seat.",
    seats: { partner: "partner", left: "left", right: "right" } as Record<string, string>,
    addAi: (seat: string) => `Add AI to ${seat} seat`,
    changeLevel: (level: string, seat: string) => `${level} AI in the ${seat} seat. Change level`,
    removeAi: (seat: string) => `Remove AI from the ${seat} seat`,
    yourPartner: "Your partner",
    opponent: "Opponent",
    roomCode: "Room code",
    roomCodeLabel: (code: string) => `Room code ${code.split("").join(" ")}`,
    host: "You, the host",
    partnersOpposite: "Partners sit opposite",
    full: "Table’s full. In a real room, you’d deal the first hand from here.",
    open: (count: number) =>
      `${count} open ${count === 1 ? "seat" : "seats"}. Friends with the invite link can take them, or add an AI.`,
    tryIt: "Try it: add, change or remove the AI players.",
    features: [
      "Share an 8-character code or an invite link, no accounts needed.",
      "The server checks every move, and each player only ever receives their own hand.",
      "Lost your connection? Reloading drops you right back in your seat.",
      "Spectator links, emotes, a turn timer and a running scoreboard come along too.",
    ],
    lobbyAlt:
      "The real online lobby: the host in one seat and three Expert AI players filling the rest, split into two teams",
  },
  table: {
    title: "Twenty-seven cards, arranged the way you like them",
    intro:
      "Two decks means a big hand. Sort it by rank or suit, pull your bombs to the front, or stack it by rank the way most players do at a real table. Give it a try.",
    sortModes: { dealt: "As dealt", rank: "By rank", suit: "By suit", bombs: "Bombs first", stack: "Stack by rank" },
    sortLabel: "Sort your hand",
    sorterLabel: (mode: string) => `A hand of 16 cards, sorted ${mode.toLowerCase()}`,
    languageTitle: "Every player picks their own language",
    languageGroup: "Table language",
    languageNote: "One of you can play in Chinese while your partner plays in English, at the same table.",
    detailsTitle: "Small things that make it feel like your table",
    details:
      "There are hints for when you’re stuck and keyboard shortcuts if you like to play fast, along with table themes, sound cues and a dealing animation. In practice you can set the AI’s pace and, if you like, take back your last move. It all respects your reduced-motion setting.",
    shotAlt:
      "A hand in progress: a four-card bomb with a wild two of hearts on the table, tribute tags beside each seat and a full hand of 21 cards in one row",
    shotCaption: "The real table, mid-hand. Everything fits on one laptop screen, and it works on phones too.",
  },
  faq: {
    title: "Questions people ask before their first hand",
    items: [
      {
        question: "Is it really free?",
        answer: "Yes. Guandan is free to play and open source under the MIT license, so you can read every line of it on GitHub.",
      },
      {
        question: "Do I need an account?",
        answer: "No. Practice saves to your browser, and on a hosted server a private room only needs the 8-character code your host shares.",
      },
      {
        question: "Does it work on my phone?",
        answer:
          "Yes. The table is built for phones as well as laptops, down to narrow 320-pixel screens, and you can sweep across cards to pick several at once.",
      },
      {
        question: "I’ve never played. Where should I start?",
        answer:
          "Try the four hands near the top of this page, then take over the hand further down against the Beginner AI. The nine-lesson tutorial inside the game will make the rest click.",
      },
      {
        question: "Can I play in Chinese?",
        answer:
          "Yes. The game switches between English and Simplified Chinese, and each player at a table picks their own. This page has a Chinese version too.",
      },
      {
        question: "Can I host it myself?",
        answer:
          "Yes. The repository includes a step-by-step guide for running your own copy on Cloudflare’s free tier, database for online rooms included.",
      },
    ],
  },
  final: {
    title: "Deal yourself in. The AI is always up for another hand.",
    body: "There’s a nine-lesson tutorial inside if you’d like to learn properly first, and your progress and stats stay in your browser.",
    play: "Play against the AI",
    server: "Run your own server",
    credit: "Project Guandan by Linden Wang, 2026. MIT licensed.",
    research: "AI research builds on DanZero (Lu et al., 2022) and DanZero+ (Zhao et al., 2023).",
  },
  eggs: {
    fourJokers: "Four jokers. Nothing in the game beats that.",
    allWild: "Every card on the page is wild now. Enter the code again to put them back.",
    allNormal: "The cards are back to normal.",
    consoleHint: "Psst. Tap the seal in the top corner four times.",
  },
  toast: { dismiss: "Dismiss" },
  suggestion: {
    lang: "zh-Hans",
    message: "这个页面有简体中文版。",
    accept: "切换到中文",
  },
};

export type Copy = typeof en;

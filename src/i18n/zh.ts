import { BIG_JOKER, type Card, isWild, rankLabel, SMALL_JOKER, type Suit } from "@/lib/cards";
import type { Combo } from "@/lib/combos";
import type { SeatId } from "@/lib/finish";
import type { Copy } from "./en";

const SUIT_NAMES: Record<Suit, string> = { spades: "黑桃", hearts: "红桃", clubs: "梅花", diamonds: "方块", joker: "" };

const JOKER_NAMES: Record<number, string> = { [SMALL_JOKER]: "小王", [BIG_JOKER]: "大王" };

const rankName = (rank: number) => JOKER_NAMES[rank] ?? rankLabel(rank);

function cardName(card: Card, level?: number) {
  if (card.suit === "joker") return rankName(card.rank);
  const name = `${SUIT_NAMES[card.suit]} ${rankLabel(card.rank)}`;
  return level !== undefined && isWild(card, level) ? `${name}，逢人配` : name;
}

const run = (combo: Combo) => `${rankLabel(combo.low ?? 0)} 到 ${rankLabel(combo.high ?? 0)}`;

const COMBO_NAMES: Record<Combo["kind"], (combo: Combo) => string> = {
  single: (combo) => `单张 ${rankName(combo.rank ?? 0)}`,
  pair: (combo) => `一对 ${rankName(combo.rank ?? 0)}`,
  triple: (combo) => `三张 ${rankName(combo.rank ?? 0)}`,
  fullHouse: (combo) => `三带二，三张 ${rankName(combo.rank ?? 0)}`,
  straight: (combo) => `顺子，${run(combo)}`,
  tube: (combo) => `连对，${run(combo)}`,
  plate: (combo) => `钢板，${run(combo)}`,
  bomb: (combo) => `${combo.size} 张 ${rankName(combo.rank ?? 0)} 的炸弹`,
  straightFlush: (combo) => `同花顺，到 ${rankLabel(combo.high ?? 0)}`,
  jokerBomb: () => "天王炸",
};

const PLAYER_NAMES: Record<SeatId, string> = { you: "你", right: "River", partner: "Jade", left: "Lotus" };
const signedLevels = (levels: number) => `${levels < 0 ? "−" : "+"}${Math.abs(levels).toFixed(2)}`;

const SEAT_NAMES: Record<SeatId, string> = { you: "你", right: "下家", partner: "搭档", left: "上家" };

export const zh: Copy = {
  locale: "zh",
  meta: {
    title: "掼蛋：在浏览器里免费开打的搭档纸牌游戏",
    description: "在浏览器里和五个难度的 AI 打掼蛋，其中有一个靠自我对弈学会这门游戏的神经网络。也可以自己搭建服务器，和朋友开私人房间。",
  },
  switchLanguage: { label: "English", lang: "en", href: "/" },
  header: {
    skip: "跳到正文",
    brand: "掼蛋",
    sectionsLabel: "栏目",
    nav: [
      { href: "#try", label: "残局题" },
      { href: "#combinations", label: "牌型" },
      { href: "#ai", label: "AI 对手" },
      { href: "#hand", label: "打一局" },
      { href: "#together", label: "约人开局" },
    ],
    source: "GitHub 上的源代码",
    openMenu: "打开栏目菜单",
    closeMenu: "关闭栏目菜单",
  },
  playMenu: {
    trigger: "开始游戏",
    label: "游戏方式",
    practice: { label: "和 AI 练习", detail: "五个难度，从入门到专家" },
    room: { label: "搭建私人房间", detail: "部署一个免费服务器，再分享房间码" },
    source: { label: "查看源代码", detail: "规则、AI 和服务器都在 GitHub 上" },
  },
  rules: {
    trigger: "玩法说明",
    title: "玩法说明",
    close: "关闭玩法说明",
    intro: "整套规则都在这一页里，剩下的边打边学就好。",
    shortcutBefore: "随时按",
    shortcutAfter: "可以再次打开。",
    items: [
      {
        title: "牌桌",
        body: "四人分两队，搭档相对而坐。按逆时针顺序出牌，两副牌洗在一起，每人发 27 张。",
      },
      {
        title: "轮到你",
        body: "出同样牌型但更大的牌，或者出炸弹，也可以选择不出。连续三家不出后清桌，最后出牌的人重新领出。",
      },
      {
        title: "级牌与逢人配",
        body: "两队都从 2 打到 A。当前级数的牌比 A 还大，其中两张红桃是逢人配，可以当作除大小王以外的任何牌。",
      },
      {
        title: "升级",
        body: "一局结束后，赢的一队升级：搭档拿到头游和二游升三级，头游加三游升两级，头游加末游升一级。打 A 时以头游加二游或头游加三游取胜，就赢下整场比赛。",
      },
      {
        title: "进贡",
        body: "输的一方把除逢人配外最大的牌进贡给赢家，赢家再还一张 10 或以下的牌。如果输的一方握有两张大王，就可以抗贡。",
      },
    ],
    practice: "开一局练习",
    tryHere: "先在这里试一手",
  },
  cards: {
    name: cardName,
    wild: "配",
    wildShort: "配",
    joker: "王",
    combo: (combo: Combo) => COMBO_NAMES[combo.kind](combo),
  },
  story: {
    heading: "掼蛋，两人搭档的纸牌游戏",
    headline: "掼蛋",
    captions: [
      {
        title: "两人搭档的纸牌游戏，在浏览器里开打",
        body: "有空的时候，和五个难度的 AI 练几局。点一下牌堆可以洗牌，往下滚动就开始发牌。",
      },
      {
        title: "“掼蛋”，字面意思是“扔鸡蛋”",
        body: "它起源于江苏，如今已经传到全国很多地方，公园里、手机上都能看到有人在打。",
      },
      {
        title: "两副牌，108 张，你手里有 27 张",
        body: "这手牌可不小，一半的功夫在于看出藏在里面的牌型。",
      },
      {
        title: "两队对抗，搭档就坐在你对面",
        body: "按逆时针顺序出牌。输赢都是两个人一起，所以把牌权送给搭档，和出好自己的牌同样重要。",
      },
      {
        title: "你的座位已经备好",
        body: "练习完全在浏览器里运行，下次打开还能接着打。",
      },
    ],
    seats: { you: "你", partner: "搭档", opponent: "对手" },
    keepScrolling: "继续往下滚动",
    skipIntro: "跳过开场，直接试一手",
    tryFirst: "或者先在这里试一手",
    cta: "和 AI 打一局",
  },
  hero: {
    fanLabel: "九张展开的手牌，红桃 2 作为逢人配闪着光",
    body: "掼蛋是来自江苏的四人搭档纸牌游戏，现在可以直接在浏览器里玩。抽出十分钟，就能和五个难度的 AI 练几局。",
    tryHere: "先在这里试一手",
    footnote: "免费开源，支持英文和简体中文。",
  },
  puzzle: {
    title: "发牌之前，先试一手",
    intro: "四个来自真实对局的小场景，每个都对应一条你每局都会用到的规则。我们现在打 2，所以红桃 2 是逢人配。",
    progress: (hand: number, total: number) => `第 ${hand} 手，共 ${total} 手`,
    played: (name: string) => `${name} 出的牌`,
    youPlayed: "你出的牌",
    yourHand: "你的手牌",
    idle: "点选手里的牌，组成一手牌。",
    notCombo: "这还不是一手牌型，继续选。",
    beats: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}，压得过桌上的牌。`,
    loses: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}，但压不过桌上的牌。`,
    playedLesson: (lesson: string) => `已出牌。${lesson}`,
    clear: "清除",
    hint: "提示",
    play: "出牌",
    next: "下一手",
    again: "再玩一遍",
    hands: [
      {
        prompt: "River 出了一对 8，用更大的对子压过它。",
        lesson: "你必须出同样的牌型，而且要更大。用 9 加逢人配 2 也可以，不过逢人配最好留到更难的时候再用。",
      },
      {
        prompt: "Lotus 出了 5 到 9 的顺子，可惜你缺一张 8。",
        lesson: "打 2 的时候红桃 2 是逢人配，正好顶替缺的那张 8。逢人配可以当作除大小王以外的任何牌。",
      },
      {
        prompt: "对面出了三张 Q 带一对。你凑不出更大的三带二，找找更强的出法。",
        lesson: "四张同点数的牌就是炸弹，炸弹能压过任何普通牌型。炸弹很珍贵，大多数玩家会留到局势转折时再用。",
      },
      {
        prompt: "Lotus 用四个 K 炸了回来。你的 3 看起来很小，再数一遍。",
        lesson: "炸弹之间先比张数再比点数，所以五张 3（含逢人配）能压过四个 K。掼蛋的精髓就在这里：什么时候出手，什么时候忍住。",
      },
    ],
  },
  shapes: {
    title: "十种牌型，只有一条规则",
    intro: "领出的人决定牌型。之后的人要出同样牌型且更大的牌，或者直接出炸弹。点一个牌型看看。",
    tablist: "牌型",
    items: {
      single: { name: "单张", description: "一张牌。级牌比 A 大，只有大小王比它更大。" },
      pair: { name: "对子", description: "两张同点数的牌。王只能和同样的王配对，所以一张小王加一张大王不算对子。" },
      triple: { name: "三张", description: "三张同点数的牌。用来快速出掉中等大小的牌很方便。" },
      "full-house": { name: "三带二", description: "三张加一对。按三张的大小比较，对子是什么都可以。" },
      straight: { name: "顺子", description: "五张点数相连的牌。A 可以当最小也可以当最大，但不能从 K 接回 2。" },
      tube: { name: "连对", description: "三个相连的对子。最小的连对是 A A 2 2 3 3。" },
      plate: { name: "钢板", description: "两个相连的三张。不常见，但一次就能出掉六张牌。" },
      bomb: { name: "炸弹", description: "四张或更多同点数的牌，能压过任何普通牌型。炸弹之间先比张数，再比点数。" },
      "straight-flush": { name: "同花顺", description: "同一花色的五张顺子。它比所有五张的炸弹都大，但输给六张的炸弹。" },
      jokers: { name: "天王炸", description: "四张王一起出。全场没有牌能压过它，所以大家都盯着大小王。" },
    },
    ladderTitle: "炸弹的大小顺序",
    ladderIntro: "炸弹相碰时，顺着台阶往上数。每一级都比它左边的所有炸弹大。",
    ladder: ["四张炸弹", "五张炸弹", "同花顺", "六张炸弹", "七张炸弹", "八张炸弹", "九张炸弹", "十张炸弹", "天王炸"],
    cardCount: (count: number) => `${count} 张`,
  },
  climb: {
    title: "抢到头游，再把搭档带上",
    intro: "一队两人都出完牌，这一局就结束。最先出完的一队升级，升几级要看搭档排第几。按出完牌的顺序，依次点选玩家。",
    seatName: (seat: SeatId) => SEAT_NAMES[seat],
    places: ["头游", "二游", "三游", "末游"],
    stillIn: "还有手牌",
    seatLabel: (seat: SeatId, place: string | null) => `${SEAT_NAMES[seat]}，${place ?? "还有手牌"}`,
    prompts: ["点一下最先出完牌的人。", "第二个出完的是谁？", "第三个呢？"],
    yourTeam: "你们队",
    theirTeam: "对方",
    result: (yours: boolean, levels: number) => (yours ? `你们队升 ${levels} 级` : `对方升 ${levels} 级`),
    reasons: {
      3: "搭档拿下头游和二游，这是最好的结果。",
      2: "头游的搭档是三游。",
      1: "头游的搭档是末游，所以只升一级。",
    } as Record<number, string>,
    guide: { 3: "头游的搭档是二游", 2: "头游的搭档是三游", 1: "头游的搭档是末游" } as Record<number, string>,
    move: (fromRank: string, toRank: string) => `从 ${fromRank} 升到 ${toRank}`,
    tribute: (bothPay: boolean, first: SeatId, last: SeatId) =>
      bothPay
        ? "下一局进贡：输的两家各交出除逢人配外最大的牌，赢家各还一张 10 或以下的牌。"
        : `下一局进贡：${SEAT_NAMES[last]}把除逢人配外最大的牌进贡给${SEAT_NAMES[first]}，${SEAT_NAMES[first]}再还一张 10 或以下的牌。`,
    skipTribute: "输的一方如果握有两张大王，就可以抗贡。",
    reset: "重新来",
    tableLabel: "四个座位，按出完牌的顺序点选",
    waiting: "有一队两人都出完牌后，这里会显示结果。",
    handOver: "本局结束",
    track: "级数从 2 一直打到 A",
  },
  ai: {
    title: "五个难度的 AI，每一档都赢得过下一档",
    intro: "我们让每个难度和其他难度各打 1,000 局，每副牌都交换座位再打一遍，谁也拿不到更好的牌。把鼠标移到格子上或点一下，查看对局结果。",
    levels: {
      expert: { name: "专家", summary: "规划整手牌，记住打出的每一张牌，把炸弹留到最关键的时候。" },
      neural: { name: "神经网络", summary: "一个靠自我对弈约 120 万局学会打牌的神经网络，出牌风格偏爱炸弹。" },
      hard: { name: "困难", summary: "兼顾手里的牌，保护搭档的牌权，避免拆散有用的牌型。" },
      medium: { name: "中等", summary: "兼顾手里的牌，保护搭档的牌权。" },
      beginner: { name: "入门", summary: "经常随便出一手合法的牌，适合刚上手的时候。" },
    },
    versus: (name: string) => `对${name}`,
    cellLabel: (row: string, column: string, winRate: number) => `${row}对${column}：赢下 ${winRate}% 的局`,
    legend: "左侧 AI 对上方 AI 的胜率",
    dotsLabel: (wins: number) => `100 个点中有 ${wins} 个被填满，每个点代表 10 局`,
    dotsNote: "每个点代表 10 局，实心的点是较强一方赢下的局。",
    against: (row: string, column: string) => `${row}对${column}`,
    detailBefore: (name: string) => `是${name}在 1,000 局中的胜率，平均每局多升 `,
    detailAfter: " 级。",
    opponentsTitle: "选个难度，坐下来打",
    playAgainst: (name: string) => `和${name}级打一局`,
  },
  hand: {
    title: "接手一局真牌",
    intro: "这副牌由四个专家级 AI 发牌并打完开局。你从中途坐下，手里大约还剩十张牌，另外三家由游戏里的 AI 来打。",
    levelLabel: "AI 难度",
    players: PLAYER_NAMES,
    partner: "你的搭档",
    opponent: "对手",
    cardsLeft: (count: number) => `${count} 张`,
    seatLabel: (seat: SeatId, count: number) => `${PLAYER_NAMES[seat]}，还剩 ${count} 张牌`,
    pass: "不出",
    hint: "提示",
    play: "出牌",
    yourHand: "你的手牌",
    yourLead: "桌面空了，由你领出，什么牌型都可以。",
    answer: (seat: SeatId, combo: Combo) => `${PLAYER_NAMES[seat]} 出了“${COMBO_NAMES[combo.kind](combo)}”。压过它，或者不出。`,
    partnerLeads: "这一轮是搭档 Jade 最大，通常可以不出，让搭档继续领牌。",
    cannotBeat: "你手里没有能压过它的牌，这一轮不出吧。",
    notAPlay: "这几张牌暂时还不能出。",
    ready: (combo: Combo) => `${COMBO_NAMES[combo.kind](combo)}，可以出牌。`,
    expertPasses: "换作专家级，这里会选择不出。",
    thinking: (seat: SeatId) => `${PLAYER_NAMES[seat]} 正在考虑。`,
    youAreOut: "你的牌出完了，接下来看搭档 Jade 的。",
    networkAgrees: "神经网络也会这样打。",
    networkDiffers: (favorite: Combo | null) =>
      favorite ? `换作神经网络，会出“${COMBO_NAMES[favorite.kind](favorite)}”。` : "换作神经网络，会选择不出。",
    agreement: (matched: number, asked: number) => `${asked} 次出牌里，你和神经网络有 ${matched} 次想到了一起。`,
    next: "再来一局",
    fullGame: "去打完整的牌局",
  },
  neural: {
    title: "一个自学掼蛋的神经网络",
    intro:
      "神经网络一开始只知道规则。它给每一手合法出牌打分（包括不出），通过一遍又一遍和自己对打，学会该相信哪些分数。它现在就在这个页面上运行，看的正是你刚才打的那一局。",
    diagramLabel: (move: string, levels: number) => `网络的 966 个单元在为“${move}”打分时逐层亮起，最后得到 ${signedLevels(levels)} 级`,
    movesTitle: "它怎么看你的牌",
    movesNote: "这是你在上面那桌最近一次轮到出牌时的局面。分数是网络预计你们队这一局能升多少级，负数表示它预计会输。",
    yourHand: "你的手牌",
    toBeat: "要压过",
    pass: "不出",
    pick: "它的选择",
    score: signedLevels,
    levels: "级",
    onlyPass: "这一轮是你的搭档最大，网络总会让搭档继续领牌。",
    nothingBeats: "你手里没有能压过这一轮的牌，所以只有“不出”可以打分。",
    onlyFinish: "这一手能把牌出完，网络会直接打出，不再比较别的选择。",
    moreMoves: (count: number) => `显示全部 ${count} 种出法`,
    legend: "点越亮，说明越活跃。金线会增强下一个点，红线会减弱它。",
    loading: "正在唤醒网络",
    failed: "网络没有加载成功。",
    reload: "刷新页面",
    trainingTitle: "训练时间",
    runs: [
      { name: "这个网络", detail: "在几个 CPU 核心上训练约 8 小时" },
      { name: "DanZero（Lu 等，2022）", detail: "160 个 CPU 加一块 GPU，训练 30 天" },
    ],
    facts: [
      { value: "120 万", label: "局自我对弈" },
      { value: "17.4 万", label: "个权重，小到可以直接在浏览器里运行" },
      { value: "56.9%", label: "对困难级的胜率" },
      { value: "3,560", label: "个决策与训练代码逐一核对" },
    ],
    body: "它用的是深度蒙特卡洛方法，和 DanZero 研究项目一样，但算力只用了一小部分。它目前仍以每局约一级的差距输给专家级，下一步是延长训练。",
    link: "在 GitHub 上阅读训练记录",
  },
  together: {
    title: "把老牌友重新凑齐一桌",
    intro: "用免费的 Cloudflare 账号部署一份自己的游戏，就能开私人房间，把房间码发给三位朋友，大家在哪里都能一起打。少一两个人？房主可以在任何空位放一个入门到专家级的 AI。",
    seats: { partner: "搭档", left: "上家", right: "下家" } as Record<string, string>,
    addAi: (seat: string) => `在${seat}的座位添加 AI`,
    changeLevel: (level: string, seat: string) => `${seat}座位上的${level} AI，点击更换难度`,
    removeAi: (seat: string) => `移除${seat}座位上的 AI`,
    yourPartner: "你的搭档",
    opponent: "对手",
    roomCode: "房间码",
    roomCodeLabel: (code: string) => `房间码 ${code.split("").join(" ")}`,
    host: "你，房主",
    partnersOpposite: "搭档相对而坐",
    full: "这桌满了。在真正的房间里，你可以从这里发第一手牌。",
    open: (count: number) => `还有 ${count} 个空位。拿到邀请链接的朋友可以入座，你也可以添加 AI。`,
    tryIt: "试试看：添加、更换或移除 AI 玩家。",
    features: [
      "分享 8 位房间码或邀请链接就能开局，不需要注册账号。",
      "服务器会检查每一步出牌，每位玩家只会收到自己的手牌。",
      "掉线了？刷新页面就能回到原来的座位。",
      "还有观战链接、表情、出牌计时和实时战绩榜。",
    ],
    lobbyAlt: "真实的在线大厅：房主坐在一个座位上，三位专家级 AI 坐满其余座位，分成两队",
  },
  table: {
    title: "27 张手牌，想怎么理就怎么理",
    intro: "两副牌意味着一大手牌。按点数或花色排序，把炸弹放到最前面，或者像大多数牌友在牌桌上那样竖排理牌。动手试试。",
    sortModes: { dealt: "原始顺序", rank: "按点数", suit: "按花色", bombs: "炸弹优先", stack: "竖排理牌" },
    sortLabel: "整理手牌",
    sorterLabel: (mode: string) => `一手 16 张牌，${mode}`,
    languageTitle: "每位玩家都可以选自己的语言",
    languageGroup: "牌桌语言",
    languageNote: "你可以用中文打，搭档用英文打，坐在同一张牌桌上。",
    detailsTitle: "让它像你自己牌桌的小细节",
    details:
      "卡住的时候有提示，喜欢打得快可以用键盘快捷键，另外还有牌桌主题、音效和发牌动画。练习时可以调整 AI 的出牌速度，也可以开启悔牌，撤回上一步。所有动画都会遵循你的“减少动态效果”设置。",
    shotAlt: "一局进行中：桌上是一个含逢人配红桃 2 的四张炸弹，每个座位旁有进贡标记，21 张手牌排成一行",
    shotCaption: "真实牌桌，对局进行中。一块笔记本屏幕就能装下全部内容，手机上也能玩。",
  },
  faq: {
    title: "第一次上桌前，大家常问的问题",
    items: [
      {
        question: "真的免费吗？",
        answer: "是的。掼蛋可以免费游玩，并以 MIT 许可证开源，每一行代码都能在 GitHub 上看到。",
      },
      {
        question: "需要注册账号吗？",
        answer: "不需要。练习进度保存在你的浏览器里；在部署好的服务器上，私人房间只需要房主分享的 8 位房间码。",
      },
      {
        question: "手机上能玩吗？",
        answer: "能。牌桌同时为手机和电脑设计，最窄 320 像素的屏幕也能完整显示，还可以用手指划过多张牌一次选中。",
      },
      {
        question: "我从没玩过，该从哪里开始？",
        answer: "先试试本页上方的四手牌，再往下和入门级 AI 打一局。之后打开游戏里的九节课教程，剩下的自然就明白了。",
      },
      {
        question: "可以用中文玩吗？",
        answer: "可以。游戏支持英文和简体中文切换，同一桌的每位玩家可以各选各的。这个网站也有中文版。",
      },
      {
        question: "可以自己部署吗？",
        answer: "可以。代码仓库里有一份分步指南，教你用 Cloudflare 免费套餐搭建自己的版本，在线房间需要的数据库也包括在内。",
      },
    ],
  },
  final: {
    title: "给自己发一手牌吧，AI 随时奉陪。",
    body: "想先好好学一遍的话，游戏里有九节课的教程，你的进度和战绩都保存在浏览器里。",
    play: "和 AI 打一局",
    server: "搭建自己的服务器",
    credit: "掼蛋项目，作者 Linden Wang，2026 年。MIT 许可证。",
    research: "AI 研究基于 DanZero（Lu 等，2022）和 DanZero+（Zhao 等，2023）。",
  },
  eggs: {
    fourJokers: "天王炸！全场没有牌能压过它。",
    allWild: "现在页面上的每张牌都是逢人配。再输入一次密码就能恢复。",
    allNormal: "牌都恢复原样了。",
    consoleHint: "悄悄告诉你：连点左上角的印章四次。",
  },
  toast: { dismiss: "关闭" },
  suggestion: {
    lang: "zh-Hans",
    message: "",
    accept: "",
  },
};

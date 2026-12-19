"use client";

import { motion, type MotionValue, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useRef } from "react";
import { hand } from "@/lib/cards";
import { PlayingCard } from "./PlayingCard";
import { useSettledReducedMotion } from "./useSettledReducedMotion";

const TOP_ROW = hand("As Kh Qc Jd Ts 9h 8c 7d 6s 5h 4c 3d 2h BJ Ah Ks Qd Jc", "river-top");
const BOTTOM_ROW = hand("2s 3h 4d 5c 6h 7s 8d 9c Th Js Qh Kd Ac SJ 2c 3s 4h 5d", "river-bottom");
const LEVEL = 2;
const LEANS = ["", "-rotate-3", "rotate-2"];

type RowMotion = { x: MotionValue<string> | string; skewX: MotionValue<number> | number };

function Row({ cards, motionStyle }: { cards: typeof TOP_ROW; motionStyle: RowMotion }) {
  return (
    <motion.div className="flex w-max gap-3" style={motionStyle}>
      {cards.map((card, index) => (
        <PlayingCard key={card.id} card={card} level={LEVEL} size="md" className={LEANS[index % LEANS.length]} />
      ))}
    </motion.div>
  );
}

/** Two rows of cards that slide against each other as the page scrolls, leaning with its speed. With reduced motion they stay put. */
export function CardRiver() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress, scrollY } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 200, damping: 40 });
  const skew = useTransform(velocity, [-2500, 0, 2500], [8, 0, -8], { clamp: true });
  const topShift = useTransform(scrollYProgress, [0, 1], ["-4%", "-36%"]);
  const bottomShift = useTransform(scrollYProgress, [0, 1], ["-34%", "-2%"]);
  const still = useSettledReducedMotion();
  const top: RowMotion = still ? { x: "-20%", skewX: 0 } : { x: topShift, skewX: skew };
  const bottom: RowMotion = still ? { x: "-18%", skewX: 0 } : { x: bottomShift, skewX: skew };

  return (
    <div ref={ref} aria-hidden="true" className="flex -rotate-3 flex-col gap-3 py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <Row cards={TOP_ROW} motionStyle={top} />
      <Row cards={BOTTOM_ROW} motionStyle={bottom} />
    </div>
  );
}

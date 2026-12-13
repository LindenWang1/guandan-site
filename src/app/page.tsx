"use client";

import { MotionConfig, useReducedMotion } from "motion/react";
import { CursorTrail } from "@/components/CursorTrail";
import { LevelRail } from "@/components/LevelRail";
import { PaperSheet } from "@/components/PaperSheet";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AiLadder } from "@/components/sections/AiLadder";
import { BuiltForTheTable } from "@/components/sections/BuiltForTheTable";
import { Combinations } from "@/components/sections/Combinations";
import { FinalCall, SiteFooter } from "@/components/sections/FinalCall";
import { DeckStory } from "@/components/sections/DeckStory";
import { Hero } from "@/components/sections/Hero";
import { NeuralNet } from "@/components/sections/NeuralNet";
import { PlayTogether } from "@/components/sections/PlayTogether";
import { TrickPuzzle } from "@/components/sections/TrickPuzzle";

export default function Home() {
  const reduceMotion = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll enabled={!reduceMotion}>
      <SiteHeader />
      <LevelRail />
      <main id="main">
        {reduceMotion ? <Hero /> : <DeckStory />}
        <TrickPuzzle />
        <PaperSheet>
          <Combinations />
        </PaperSheet>
        <AiLadder />
        <NeuralNet />
        <PaperSheet>
          <PlayTogether />
        </PaperSheet>
        <BuiltForTheTable />
        <FinalCall />
      </main>
      <SiteFooter />
      <CursorTrail />
      </SmoothScroll>
    </MotionConfig>
  );
}

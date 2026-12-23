"use client";

import { MotionConfig } from "motion/react";
import { type Locale, LocaleProvider } from "@/i18n/LocaleProvider";
import { CursorTrail } from "./CursorTrail";
import { EasterEggs } from "./EasterEggs";
import { LanguageSuggestion } from "./LanguageSuggestion";
import { LevelRail } from "./LevelRail";
import { PaperSheet } from "./PaperSheet";
import { SiteHeader } from "./SiteHeader";
import { SmoothScroll } from "./SmoothScroll";
import { ToastProvider } from "./Toast";
import { AiLadder } from "./sections/AiLadder";
import { BuiltForTheTable } from "./sections/BuiltForTheTable";
import { Climb } from "./sections/Climb";
import { Combinations } from "./sections/Combinations";
import { DeckStory } from "./sections/DeckStory";
import { Faq } from "./sections/Faq";
import { FinalCall, SiteFooter } from "./sections/FinalCall";
import { Hero } from "./sections/Hero";
import { NeuralNet } from "./sections/NeuralNet";
import { PlayHand } from "./sections/PlayHand";
import { PlayTogether } from "./sections/PlayTogether";
import { TrickPuzzle } from "./sections/TrickPuzzle";
import { TableProvider } from "./table/TableProvider";
import { useHashLanding } from "./useHashLanding";
import { useSettledReducedMotion } from "./useSettledReducedMotion";

export function HomePage({ locale }: { locale: Locale }) {
  const reduceMotion = useSettledReducedMotion();
  useHashLanding();
  return (
    <LocaleProvider locale={locale}>
      <ToastProvider>
        <EasterEggs>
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
                <Climb />
                <TableProvider>
                  <AiLadder />
                  <PlayHand />
                  <NeuralNet />
                </TableProvider>
                <PaperSheet>
                  <PlayTogether />
                </PaperSheet>
                <BuiltForTheTable />
                <PaperSheet>
                  <Faq />
                </PaperSheet>
                <FinalCall />
              </main>
              <SiteFooter />
              <CursorTrail />
              <LanguageSuggestion />
            </SmoothScroll>
          </MotionConfig>
        </EasterEggs>
      </ToastProvider>
    </LocaleProvider>
  );
}

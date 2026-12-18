"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { useCopy } from "@/i18n/LocaleProvider";
import { Section } from "../ui/Section";
import { HandSorter } from "./HandSorter";

type Language = "en" | "zh";

/** Labels copied from the game's own translation table (dist/i18n.js). */
const ACTION_LABELS: Record<Language, { hand: string; hint: string; pass: string; play: string; turn: string }> = {
  en: { hand: "Your Hand", hint: "Hint", pass: "Pass", play: "Play Cards", turn: "Your Turn" },
  zh: { hand: "你的手牌", hint: "提示", pass: "不出", play: "出牌", turn: "轮到你了" },
};

const LANGUAGE_OPTIONS: { id: Language; label: string; lang: string }[] = [
  { id: "en", label: "English", lang: "en" },
  { id: "zh", label: "中文", lang: "zh-Hans" },
];

function Swap({ text, language }: { text: string; language: Language }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={`${language}-${text}`}
        lang={language === "zh" ? "zh-Hans" : "en"}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4, transition: { duration: 0.1 } }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </AnimatePresence>
  );
}

function LanguageDemo() {
  const { table, locale } = useCopy();
  const [language, setLanguage] = useState<Language>(locale === "zh" ? "en" : "zh");
  const labels = ACTION_LABELS[language];
  return (
    <div className="panel flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lead font-semibold">{table.languageTitle}</h3>
        <div className="flex rounded-control bg-page p-1" role="group" aria-label={table.languageGroup}>
          {LANGUAGE_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              lang={option.lang}
              aria-pressed={language === option.id}
              onClick={() => setLanguage(option.id)}
              className={`min-h-9 rounded-cell px-3 text-small transition-colors duration-150 ${
                language === option.id ? "bg-surface-raised text-text shadow-ring" : "text-text-muted hover:text-text"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-control bg-page/60 p-4" aria-live="polite">
        <div className="flex flex-col">
          <span className="text-small font-medium text-text">
            <Swap text={labels.hand} language={language} />
          </span>
          <span className="text-caption text-accent-text">
            <Swap text={labels.turn} language={language} />
          </span>
        </div>
        <div className="flex gap-2" aria-hidden="true">
          <span className="rounded-control bg-surface-raised px-3 py-2 text-small shadow-ring">
            <Swap text={labels.hint} language={language} />
          </span>
          <span className="rounded-control bg-surface-raised px-3 py-2 text-small shadow-ring">
            <Swap text={labels.pass} language={language} />
          </span>
          <span className="rounded-control bg-accent px-3 py-2 text-small font-medium text-on-accent">
            <Swap text={labels.play} language={language} />
          </span>
        </div>
      </div>
      <p className="text-small text-text-muted">{table.languageNote}</p>
    </div>
  );
}

export function BuiltForTheTable() {
  const { table } = useCopy();
  return (
    <Section
      id="table"
      title={table.title}
      intro={table.intro}
    >
      <HandSorter />
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <LanguageDemo />
        <div className="panel flex flex-col gap-3 p-5 sm:p-6">
          <h3 className="text-lead font-semibold">{table.detailsTitle}</h3>
          <p className="text-body text-text-muted">{table.details}</p>
        </div>
      </div>
      <figure className="mt-16">
        <Image
          src="/shots/v3.5-table.png"
          alt={table.shotAlt}
          width={1440}
          height={900}
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="h-auto w-full rounded-panel outline outline-1 -outline-offset-1 outline-white/10"
        />
        <figcaption className="mt-4 text-caption text-text-faint">{table.shotCaption}</figcaption>
      </figure>
    </Section>
  );
}

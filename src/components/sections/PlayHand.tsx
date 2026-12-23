"use client";

import { ArrowRightIcon, CardsIcon, LightbulbIcon } from "@phosphor-icons/react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useRef, useState } from "react";
import { useCopy } from "@/i18n/LocaleProvider";
import { fanPose } from "@/lib/fan";
import { outcomeOf, type SeatId } from "@/lib/finish";
import { AI_LEVELS, PLAY_URL } from "@/lib/ladder";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { TableSession, TableView } from "@/lib/tableSession";
import { HandCard } from "../HandCard";
import { OverlappingCards } from "../OverlappingCards";
import { Seal } from "../Seal";
import { type Choice, tableAnnouncement, tableMessage } from "../table/tableMessage";
import { useTable } from "../table/TableProvider";
import { OtherSeat, SeatPlay } from "../table/TableSeat";
import { Button, LinkButton } from "../ui/Button";
import { FeltSurface } from "../ui/FeltSurface";
import { Section } from "../ui/Section";
import { ToggleButton } from "../ui/ToggleButton";

const TABLE_LEVEL = 2;
/** A hand this small has room to fan out. */
const FANS_AT = 6;
/** The most cards a phone can show in one row and still leave each one easy to tap. */
const PHONE_ROW = 8;
const EASIEST_FIRST = [...AI_LEVELS].reverse();
const FLAT = { rotate: 0, y: 0 };

function LevelPicker({ session, view }: { session: TableSession; view: TableView }) {
  const { ai, hand } = useCopy();
  return (
    <div className="flex flex-col gap-2 p-2 sm:p-3 lg:flex-row lg:items-center lg:gap-6">
      <div className="flex shrink-0 flex-wrap gap-1" role="group" aria-label={hand.levelLabel}>
        {EASIEST_FIRST.map((level) => (
          <ToggleButton key={level} selected={view.opponent === level} onClick={() => session.sitWith(level)}>
            {ai.levels[level].name}
          </ToggleButton>
        ))}
      </div>
      <p className="min-h-10 content-center px-4 text-small text-text-muted lg:px-0">{ai.levels[view.opponent].summary}</p>
    </div>
  );
}

function OtherPlayer({ seat, view, className = "" }: { seat: SeatId; view: TableView; className?: string }) {
  const { climb } = useCopy();
  const place = view.finished.indexOf(seat);
  return (
    <div className={`flex min-w-0 flex-col items-center gap-2 ${className}`}>
      <OtherSeat seat={seat} count={view.cardCounts[seat]} place={place === -1 ? null : climb.places[place]} active={view.turn === seat} />
      <SeatPlay seat={seat} action={view.actions[seat]} leading={view.leader === seat || view.leader === null} />
    </div>
  );
}

function WinningSeal({ shown }: { shown: boolean }) {
  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          initial={{ opacity: 0, scale: 1.6, rotate: -14 }}
          animate={{ opacity: 1, scale: 1, rotate: -6 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ type: "spring", duration: 0.4, bounce: 0, delay: 0.5 }}
          className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center sm:bottom-10"
        >
          <Seal characters="胜" size={132} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function handRows<Item>(cards: Item[], wide: boolean) {
  if (wide || cards.length <= PHONE_ROW) return [cards];
  const half = Math.floor(cards.length / 2);
  return [cards.slice(0, half), cards.slice(half)];
}

function YourCards({ view, selectedIds, onToggle }: FeltProps) {
  const { hand } = useCopy();
  const wide = useMediaQuery("(min-width: 640px)");
  const count = view.hand.length;
  return (
    <div role="group" aria-label={hand.yourHand} className="relative mt-2 flex min-h-54 flex-col justify-end gap-2 px-1 pt-6 sm:min-h-34">
      {handRows(view.hand, wide).map((row, position) => (
        <OverlappingCards key={position} step="[--card-step:2.75rem] sm:[--card-step:3.5rem]">
          {row.map((card, index) => (
            <HandCard
              key={card.id}
              card={card}
              level={TABLE_LEVEL}
              pose={count <= FANS_AT ? fanPose(index, count) : FLAT}
              selected={selectedIds.includes(card.id)}
              onToggle={() => onToggle(card.id)}
            />
          ))}
        </OverlappingCards>
      ))}
    </div>
  );
}

type FeltProps = { view: TableView; selectedIds: string[]; onToggle: (id: string) => void };

function TableFelt({ view, selectedIds, onToggle }: FeltProps) {
  const won = view.over && outcomeOf(view.finished).winners === "yours";
  return (
    <div className="table-rim rounded-panel p-2 sm:p-3">
      <FeltSurface className="rounded-panel-inner px-1.5 py-4 sm:px-6 sm:py-6">
        <LayoutGroup id={`hand-${view.deal}`}>
          <div className="relative grid grid-cols-3 gap-x-2 sm:gap-x-6">
            <OtherPlayer seat="left" view={view} className="sm:pt-16" />
            <div className="flex min-w-0 flex-col items-center gap-1">
              <OtherPlayer seat="partner" view={view} className="w-full" />
              <SeatPlay seat="you" action={view.actions.you} leading={view.leader === "you" || view.leader === null} />
            </div>
            <OtherPlayer seat="right" view={view} className="sm:pt-16" />
          </div>
          <YourCards view={view} selectedIds={selectedIds} onToggle={onToggle} />
        </LayoutGroup>
        <WinningSeal shown={won} />
      </FeltSurface>
    </div>
  );
}

function NetworkOpinion({ view }: { view: TableView }) {
  const { hand, neural } = useCopy();
  if (view.networkFailed) return neural.failed;
  if (!view.opinion) return null;
  return view.opinion.agreed ? hand.networkAgrees : hand.networkDiffers(view.opinion.favorite);
}

function HandResult({ view, onNext }: { view: TableView; onNext: () => void }) {
  const { hand, climb } = useCopy();
  const outcome = outcomeOf(view.finished);
  const { matched, asked } = view.agreements;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut", delay: 0.2 }}
      className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
    >
      <div>
        <p className="font-display text-heading font-semibold text-text">{climb.result(outcome.winners === "yours", outcome.levels)}</p>
        <p className="mt-1 text-body text-text-muted">{climb.reasons[outcome.levels]}</p>
        {asked > 0 && <p className="mt-1 text-small text-text-muted">{hand.agreement(matched, asked)}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        <LinkButton variant="secondary" href={PLAY_URL}>
          {hand.fullGame}
          <ArrowRightIcon size={16} aria-hidden="true" />
        </LinkButton>
        <Button variant="primary" onClick={onNext}>
          <CardsIcon size={16} aria-hidden="true" />
          {hand.next}
        </Button>
      </div>
    </motion.div>
  );
}

type ControlsProps = { view: TableView; ready: boolean; onHint: () => void; onPass: () => void; onPlay: () => void };

function HandControls({ view, ready, onHint, onPass, onPlay }: ControlsProps) {
  const { hand } = useCopy();
  const yourTurn = view.turn === "you";
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="ghost" onClick={onHint} disabled={!yourTurn}>
        <LightbulbIcon size={16} aria-hidden="true" />
        {hand.hint}
      </Button>
      <Button variant="secondary" onClick={onPass} disabled={!yourTurn || !view.leader}>
        {hand.pass}
      </Button>
      <Button variant="primary" onClick={onPlay} disabled={!yourTurn || !ready}>
        {hand.play}
      </Button>
    </div>
  );
}

function useChosenCards(session: TableSession, view: TableView) {
  const [ids, setIds] = useState<string[]>([]);
  const [expertPasses, setExpertPasses] = useState(false);
  const held = ids.filter((id) => view.hand.some((card) => card.id === id));
  const combo = held.length > 0 && view.turn === "you" ? session.readPlay(held) : null;

  const choose = (next: string[], passes = false) => {
    setIds(next);
    setExpertPasses(passes);
    void session.loadNetwork();
  };
  const toggle = (id: string) => choose(held.includes(id) ? held.filter((value) => value !== id) : [...held, id]);
  const hint = () => {
    const suggestion = session.suggest();
    choose(suggestion, suggestion.length === 0);
  };
  const choice: Choice = { count: held.length, combo, expertPasses };
  return { ids: held, choice, toggle, hint, clear: () => choose([]) };
}

export function PlayHand() {
  const copy = useCopy();
  const { hand } = copy;
  const { session, view } = useTable();
  const chosen = useChosenCards(session, view);
  const messageRef = useRef<HTMLDivElement>(null);

  // The buttons switch off while the others play, so focus waits on the message instead of getting lost.
  const act = (action: () => void) => {
    messageRef.current?.focus({ preventScroll: true });
    action();
    chosen.clear();
  };
  const message = view.over ? "" : tableMessage(view, chosen.choice, hand);

  return (
    <Section id="hand" title={hand.title} intro={hand.intro}>
      <div className="rounded-panel-outer bg-surface p-2 shadow-panel">
        <LevelPicker session={session} view={view} />
        <TableFelt view={view} selectedIds={chosen.ids} onToggle={chosen.toggle} />
        <div className="min-h-44 px-3 py-5 sm:min-h-32 sm:px-6">
          <div ref={messageRef} tabIndex={-1} className="focus:outline-none">
            <p role="status" className="sr-only">
              {tableAnnouncement(view, chosen.choice, copy)}
            </p>
            {view.over ? (
              <HandResult view={view} onNext={() => act(session.dealNext)} />
            ) : (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-h-22 flex-col gap-1 sm:min-h-14">
                  <p aria-hidden="true" className={`text-body ${chosen.choice.combo ? "font-medium text-text" : "text-text-muted"}`}>
                    {message}
                  </p>
                  <p aria-live="polite" className="text-small text-text-faint">
                    <NetworkOpinion view={view} />
                  </p>
                </div>
                <HandControls
                  view={view}
                  ready={chosen.choice.combo !== null}
                  onHint={chosen.hint}
                  onPass={() => act(session.pass)}
                  onPlay={() => act(() => session.play(chosen.ids))}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

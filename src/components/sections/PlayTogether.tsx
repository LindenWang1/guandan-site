"use client";

import { PlusIcon, RobotIcon, UserIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { type AiLevel, levelName } from "@/lib/ladder";
import { Section } from "../ui/Section";

const SEAT_LEVELS: AiLevel[] = ["beginner", "medium", "hard", "expert"];
const ROOM_CODE = "K7QM2XRP";

type Seat = { id: string; name: string; team: "yours" | "theirs"; position: string };

const SEATS: Seat[] = [
  { id: "partner", name: "Partner", team: "yours", position: "col-start-2 row-start-1" },
  { id: "left", name: "Left", team: "theirs", position: "col-start-1 row-start-2" },
  { id: "right", name: "Right", team: "theirs", position: "col-start-3 row-start-2" },
];

type Occupants = Record<string, AiLevel | null>;

function nextLevel(current: AiLevel | null): AiLevel {
  if (current === null) return SEAT_LEVELS[0];
  return SEAT_LEVELS[(SEAT_LEVELS.indexOf(current) + 1) % SEAT_LEVELS.length];
}

const SWAP = { type: "spring", duration: 0.3, bounce: 0 } as const;

function OpenSeat({ seat, onAdd }: { seat: Seat; onAdd: () => void }) {
  return (
    <button
      type="button"
      onClick={onAdd}
      className="flex size-full flex-col items-center justify-center gap-1 rounded-control bg-page/35 text-small text-text-muted shadow-ring transition-colors duration-150 hover:bg-page/55 hover:text-text"
    >
      <PlusIcon size={18} aria-hidden="true" />
      Add AI to {seat.name.toLowerCase()} seat
    </button>
  );
}

function FilledSeat({ seat, level, onChange, onRemove }: { seat: Seat; level: AiLevel; onChange: () => void; onRemove: () => void }) {
  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-1 rounded-control bg-surface-raised shadow-ring">
      <RobotIcon size={22} className="text-heat-5" aria-hidden="true" />
      <button
        type="button"
        onClick={onChange}
        className="rounded-control px-2 py-1 text-small font-medium text-text underline decoration-line underline-offset-4 hover:decoration-text"
        aria-label={`${levelName(level)} AI in the ${seat.name.toLowerCase()} seat. Change level`}
      >
        {levelName(level)}
      </button>
      <span className="text-caption text-text-faint">{seat.team === "yours" ? "Your partner" : "Opponent"}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove AI from the ${seat.name.toLowerCase()} seat`}
        className="absolute top-1 right-1 flex size-8 items-center justify-center rounded-full text-text-faint hover:bg-surface-hover hover:text-text"
      >
        <XIcon size={14} aria-hidden="true" />
      </button>
    </div>
  );
}

function RoomTable() {
  const [occupants, setOccupants] = useState<Occupants>({ partner: null, left: "hard", right: null });
  const set = (id: string, value: AiLevel | null) => setOccupants((current) => ({ ...current, [id]: value }));
  const filled = Object.values(occupants).filter(Boolean).length;

  return (
    <div className="panel p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-small text-text-muted">Room code</p>
        <p className="numeric text-heading text-text" aria-label={`Room code ${ROOM_CODE.split("").join(" ")}`}>
          {ROOM_CODE.slice(0, 4)}
          <span className="text-text-faint"> </span>
          {ROOM_CODE.slice(4)}
        </p>
      </div>
      <div className="felt mt-5 grid aspect-[4/3] grid-cols-3 grid-rows-3 gap-2 rounded-panel p-3 sm:gap-3 sm:p-4">
        {SEATS.map((seat) => {
          const level = occupants[seat.id];
          return (
            <div key={seat.id} className={`${seat.position} min-h-24`}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={level ?? "open"}
                  className="size-full"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12 } }}
                  transition={SWAP}
                >
                  {level ? (
                    <FilledSeat seat={seat} level={level} onChange={() => set(seat.id, nextLevel(level))} onRemove={() => set(seat.id, null)} />
                  ) : (
                    <OpenSeat seat={seat} onAdd={() => set(seat.id, nextLevel(null))} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          );
        })}
        <div className="col-start-2 row-start-3 flex flex-col items-center justify-center gap-1 rounded-control bg-text text-page">
          <UserIcon size={22} weight="bold" aria-hidden="true" />
          <span className="text-small font-semibold">You, the host</span>
        </div>
        <div className="col-start-2 row-start-2 flex items-center justify-center text-center text-caption text-text-faint">
          Partners sit opposite
        </div>
      </div>
      <p role="status" className="mt-4 min-h-6 text-small text-text-muted">
        {filled === 3 ? "Table's full. In a real room, you'd deal the first hand from here." : `${3 - filled} open ${3 - filled === 1 ? "seat" : "seats"}. Friends with the invite link can take them, or add an AI.`}
      </p>
    </div>
  );
}

const ROOM_FEATURES = [
  "Share an 8-character code or an invite link, no accounts needed.",
  "The server checks every move, and each player only ever receives their own hand.",
  "Lost your connection? Reloading drops you right back in your seat.",
  "Spectator links, emotes, a turn timer and a running scoreboard come along too.",
];

export function PlayTogether() {
  return (
    <Section
      id="together"
      title="Get your regular table back together"
      intro="Open a private room, send the code to three friends, and play from wherever everyone is. Short a player or two? The host can drop an AI into any open seat, at any level."
    >
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <RoomTable />
          <p className="mt-3 text-caption text-text-faint">Try it: add, change or remove the AI players.</p>
        </div>
        <div className="flex flex-col gap-10">
          <ul className="flex flex-col gap-5">
            {ROOM_FEATURES.map((feature) => (
              <li key={feature} className="flex gap-3 text-body text-text-muted">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <Image
            src="/shots/v3-online-lobby-ai.png"
            alt="The real online lobby: the host in one seat and three Expert AI players filling the rest, split into two teams"
            width={1280}
            height={860}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full rounded-panel outline outline-1 -outline-offset-1 outline-white/10"
          />
        </div>
      </div>
    </Section>
  );
}

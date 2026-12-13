"use client";

import { BookOpenTextIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PLAY_URL } from "@/lib/ladder";
import { LinkButton } from "./ui/Button";

const MORPH = { type: "spring", duration: 0.45, bounce: 0 } as const;

const RULES = [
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
    body: "Each team climbs from 2 to Ace. The current level's rank sits above the Ace, and both of its hearts are wild: they can stand in for any card except a joker.",
  },
  {
    title: "Climbing",
    body: "When a hand ends, the winning team moves up: three levels if partners finish first and second, two for first and third, one for first and fourth. Win at Ace with a first-and-second or first-and-third finish to take the match.",
  },
  {
    title: "Tribute",
    body: "The losers of a hand give their highest card to the winners, who hand back a card of 10 or lower. Holding both Big Jokers lets the losing side skip tribute.",
  },
];

function useDialogFocus(open: boolean, panelRef: React.RefObject<HTMLDivElement | null>, triggerRef: React.RefObject<HTMLButtonElement | null>) {
  const wasOpen = useRef(false);
  useEffect(() => {
    const main = document.getElementById("main");
    if (open) {
      wasOpen.current = true;
      main?.setAttribute("inert", "");
      document.documentElement.style.overflow = "hidden";
      panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
      return;
    }
    main?.removeAttribute("inert");
    document.documentElement.style.overflow = "";
    if (wasOpen.current) triggerRef.current?.focus();
  }, [open, panelRef, triggerRef]);
}

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

/** Opens the rules from anywhere with the ? key, the convention for help. */
function useHelpShortcut(openRules: () => void) {
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "?" || event.metaKey || event.ctrlKey || isTyping(event.target)) return;
      event.preventDefault();
      openRules();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openRules]);
}

function trapTab(event: KeyboardEvent<HTMLDivElement>) {
  const focusable = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

export function RulesDrawer() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useDialogFocus(open, panelRef, triggerRef);
  useHelpShortcut(() => setOpen(true));

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") setOpen(false);
    if (event.key === "Tab") trapTab(event);
  };

  return (
    <>
      <span className="relative block size-10 sm:h-10 sm:w-[8.25rem]">
        {!open && (
          <motion.button
            ref={triggerRef}
            layoutId="rules-surface"
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-keyshortcuts="Shift+Slash"
            aria-label="How to play"
            transition={MORPH}
            style={{ borderRadius: 10 }}
            className="absolute inset-0 flex items-center justify-center gap-2 bg-surface-raised text-small font-medium text-text shadow-ring hover:bg-surface-hover"
          >
            <BookOpenTextIcon size={18} aria-hidden="true" />
            <span className="hidden sm:inline">How to play</span>
          </motion.button>
        )}
      </span>
      <BodyPortal>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="rules-backdrop"
              aria-hidden="true"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="fixed inset-0 z-[70] bg-page/70 backdrop-blur-sm"
            />
            <motion.div
              key="rules-panel"
              ref={panelRef}
              layoutId="rules-surface"
              role="dialog"
              aria-modal="true"
              aria-labelledby="rules-title"
              onKeyDown={onKeyDown}
              transition={MORPH}
              style={{ borderRadius: 20 }}
              className="fixed top-3 right-3 bottom-3 z-[80] flex w-[min(28rem,calc(100vw-1.5rem))] flex-col overflow-hidden bg-surface shadow-panel"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.18, duration: 0.2 } }}
                exit={{ opacity: 0, transition: { duration: 0.08 } }}
                className="flex min-h-0 flex-1 flex-col"
              >
                <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-3">
                  <h2 id="rules-title" className="text-heading font-semibold">
                    How to play
                  </h2>
                  <button
                    type="button"
                    data-autofocus
                    onClick={() => setOpen(false)}
                    aria-label="Close how to play"
                    className="flex size-10 items-center justify-center rounded-full text-text-muted hover:bg-surface-raised hover:text-text"
                  >
                    <XIcon size={18} aria-hidden="true" />
                  </button>
                </div>
                <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6">
                  <p className="text-body text-text-muted">The whole game on one page. You&rsquo;ll pick up the rest by playing.</p>
                  <p className="mt-2 text-caption text-text-faint">
                    Press <kbd className="rounded-chip bg-surface-raised px-1.5 py-0.5 font-mono shadow-ring">?</kbd> anywhere to open this again.
                  </p>
                  <ol className="mt-6 flex flex-col gap-6">
                    {RULES.map((rule, index) => (
                      <li key={rule.title} className="flex gap-4">
                        <span className="numeric flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-raised text-caption text-text-muted">
                          {index + 1}
                        </span>
                        <div>
                          <h3 className="text-lead font-semibold">{rule.title}</h3>
                          <p className="mt-1 text-small text-text-muted">{rule.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="flex flex-wrap gap-2 px-6 py-4 shadow-[0_-1px_0_oklch(1_0_0/0.06)]">
                  <LinkButton href={PLAY_URL} variant="primary">
                    Play a practice game
                  </LinkButton>
                  <LinkButton href="#try" variant="secondary" onClick={() => setOpen(false)}>
                    Try a hand here
                  </LinkButton>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </BodyPortal>
    </>
  );
}

/** The header blurs its backdrop, which would trap a fixed panel inside it, so the drawer renders at the body. */
function BodyPortal({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setTarget(document.body));
    return () => cancelAnimationFrame(frame);
  }, []);
  return target ? createPortal(children, target) : null;
}

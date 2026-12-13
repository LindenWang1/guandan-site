"use client";

import { CaretDownIcon, GithubLogoIcon, type Icon, RobotIcon, UsersThreeIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, useCallback, useRef, useState } from "react";
import { PLAY_URL, REPO_URL } from "@/lib/ladder";
import { useDismiss } from "@/lib/useDismiss";
import { buttonClasses } from "./ui/Button";

type PlayOption = { href: string; label: string; detail: string; icon: Icon };

const OPTIONS: PlayOption[] = [
  { href: PLAY_URL, label: "Practice against the AI", detail: "Five levels, from Beginner to Expert", icon: RobotIcon },
  { href: PLAY_URL, label: "Start a private room", detail: "Share a code, and AI fills any empty seat", icon: UsersThreeIcon },
  { href: REPO_URL, label: "Read the source", detail: "Rules, AI and server on GitHub", icon: GithubLogoIcon },
];

const ENTER = { opacity: 1, scale: 1, y: 0, transition: { duration: 0.25, ease: [0.2, 0, 0, 1] } } as const;
const EXIT = { opacity: 0, scale: 0.97, y: -6, transition: { duration: 0.15, ease: "easeOut" } } as const;

function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>("[role='menuitem']")];
  const current = items.indexOf(document.activeElement as HTMLElement);
  const steps: Record<string, number> = { ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: items.length - 1 };
  if (!(event.key in steps)) return;
  event.preventDefault();
  items[(steps[event.key] + items.length) % items.length]?.focus();
}

export function PlayMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, close, rootRef, triggerRef);

  const openWithKeys = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    setOpen(true);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="play-menu"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={openWithKeys}
        className={buttonClasses({ variant: "primary", className: "pr-3" })}
      >
        Play now
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ type: "spring", duration: 0.3, bounce: 0 }}>
          <CaretDownIcon size={14} weight="bold" aria-hidden="true" />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="play-menu"
            role="menu"
            aria-label="Ways to play"
            onKeyDown={moveFocus}
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={ENTER}
            exit={EXIT}
            onAnimationStart={() => requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>("[role='menuitem']")?.focus())}
            className="absolute top-[calc(100%+0.5rem)] right-0 z-10 w-80 origin-top-right rounded-panel bg-surface-raised p-1.5 shadow-panel"
          >
            {OPTIONS.map((option) => (
              <a
                key={option.label}
                role="menuitem"
                href={option.href}
                onClick={close}
                className="flex items-start gap-3 rounded-[0.875rem] px-3 py-2.5 text-left outline-offset-0 hover:bg-surface-hover focus-visible:bg-surface-hover"
              >
                <option.icon size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  <span className="block text-small font-medium text-text">{option.label}</span>
                  <span className="block text-caption text-text-faint">{option.detail}</span>
                </span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

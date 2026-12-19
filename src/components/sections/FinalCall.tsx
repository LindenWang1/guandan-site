"use client";

import { useCopy } from "@/i18n/LocaleProvider";
import { DEPLOY_URL, PLAY_URL } from "@/lib/ladder";
import { CardRiver } from "../CardRiver";
import { Magnetic } from "../Magnetic";
import { Seal } from "../Seal";
import { LinkButton } from "../ui/Button";

export function FinalCall() {
  const { final } = useCopy();
  return (
    <section aria-labelledby="final-heading" className="lacquer relative overflow-hidden px-5 py-28 sm:px-8 md:py-40">
      <div className="lacquer-sheen absolute inset-0" aria-hidden="true" />
      <div className="relative -mx-5 mb-16 sm:-mx-8">
        <CardRiver />
      </div>
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <Seal size={88} className="-rotate-6" />
        <h2 id="final-heading" className="mt-10 text-title font-semibold">
          {final.title}
        </h2>
        <p className="prose-measure mt-5 text-lead text-text-muted">{final.body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <LinkButton href={PLAY_URL} variant="primary" size="lg">
              {final.play}
            </LinkButton>
          </Magnetic>
          <LinkButton href={DEPLOY_URL} variant="secondary" size="lg">
            {final.server}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { final } = useCopy();
  return (
    <footer className="px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-small text-text-faint">
        <p>{final.credit}</p>
        <p>{final.research}</p>
      </div>
    </footer>
  );
}

import type { ReactNode } from "react";
import { CardScramble } from "../CardScramble";
import { Reveal } from "../Reveal";

type SectionProps = {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, intro, children, className = "" }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`relative px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 grid gap-x-16 md:mb-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end">
          <h2 id={headingId} className="text-title font-semibold text-text">
            {typeof title === "string" ? <CardScramble text={title} /> : title}
          </h2>
          {intro && (
            <Reveal delay={0.25} soft>
              <p className="prose-measure mt-5 text-lead text-text-muted lg:mt-0 lg:pb-2">{intro}</p>
            </Reveal>
          )}
        </header>
        <Reveal delay={0.1}>{children}</Reveal>
      </div>
    </section>
  );
}

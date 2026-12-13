import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { REPO_URL } from "@/lib/ladder";
import { MobileNav } from "./MobileNav";
import { PlayMenu } from "./PlayMenu";
import { RulesDrawer } from "./RulesDrawer";
import { Seal } from "./Seal";
import { LinkButton } from "./ui/Button";

const NAV = [
  { href: "#try", label: "Try a hand" },
  { href: "#combinations", label: "Combinations" },
  { href: "#ai", label: "The AI" },
  { href: "#together", label: "Play together" },
];

export function SiteHeader() {
  return (
    <header className="theme-dark fixed inset-x-0 top-0 z-50 bg-page/80 backdrop-blur-md">
      <a
        href="#main"
        className="absolute top-2 left-2 -translate-y-20 rounded-control bg-card-face px-4 py-2 text-small font-medium text-card-ink focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 rounded-control font-display text-lead font-semibold">
          <Seal characters="掼" size={30} />
          Guandan
        </a>
        <nav aria-label="Sections" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-control px-3 py-2 text-small text-text-muted transition-colors duration-150 hover:text-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <RulesDrawer />
          <LinkButton href={REPO_URL} variant="ghost" size="icon" aria-label="Source code on GitHub" className="max-md:hidden">
            <GithubLogoIcon size={20} weight="regular" className="shrink-0" aria-hidden="true" />
          </LinkButton>
          <MobileNav items={NAV} />
          <PlayMenu />
        </div>
      </div>
    </header>
  );
}

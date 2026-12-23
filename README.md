# Guandan Site

The website for [Guandan](https://github.com/LindenWang1/guandan), the four-player partnership card game from Jiangsu, playable free in your browser at [lindenwang1.github.io/guandan](https://lindenwang1.github.io/guandan/). The site explains the game in English at `/` and Simplified Chinese at `/zh`, with four trick puzzles, a hand you can play against the real AI, a combinations explorer, a level-climbing demo, the AI ladder results, a live view of the neural network, screenshots of the full game and a short FAQ.

## Running it

You need Node 20 or newer and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint       # ESLint, including a cyclomatic complexity limit of 10
pnpm test       # rules, puzzles, copy, fonts, openings, network and table tests
pnpm build      # production build, which also type-checks
```

## Deploying

The site is a standard Next.js app and deploys to Vercel with no extra settings. Set `NEXT_PUBLIC_SITE_URL` to the public address (for example `https://guandan.example.com`) so share links, the sitemap and language alternates use it. On Vercel the production domain is picked up automatically when the variable is unset.

The share images are drawn at build time and fetch only the glyphs they need from Google Fonts, so builds need network access.

## Where things live

- `src/i18n/en.ts` and `src/i18n/zh.ts` hold every word of copy. Change text there, not in components.
- `src/app/fonts` holds Chinese fonts cut down to the characters the site uses. Run `node scripts/subset-fonts.mjs` after changing any Chinese text; a test fails if a character is missing.
- `public/shots` holds screenshots of the game in each language.
- `src/app/globals.css` defines the color, type, radius and shadow tokens.
- `src/components/ui` holds the shared building blocks: `Button`, `Section`, `TextLink`, `ToggleButton` and `FeltSurface`.
- `src/components/sections` has one file per section of the page.
- `src/engine` is a copy of the game's rules, AI players and trained network, with type definitions beside it. Refresh it with `node scripts/sync-engine.mjs ../guandan-repo` and leave the JavaScript files unedited. When the game repo sits beside this one, a test checks that the two still match.
- `src/lib/openings.json` holds the mid-hand positions you can take over, found by `scripts/find-openings.mjs`.
- `src/lib` has the card rules used by the puzzle and explorer, the AI ladder figures and Chinese phrase splitting.

## License

MIT, like the game.

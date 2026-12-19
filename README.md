# Guandan Site

The website for [Guandan](https://github.com/LindenWang1/guandan), the four-player partnership card game from Jiangsu, playable free in your browser at [lindenwang1.github.io/guandan](https://lindenwang1.github.io/guandan/). The site explains the game in English at `/` and Simplified Chinese at `/zh`, with a trick puzzle you can play, a combinations explorer, a level-climbing demo, the AI ladder results and a short FAQ.

## Running it

You need Node 20 or newer and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint       # ESLint, including a cyclomatic complexity limit of 10
pnpm build      # production build, which also type-checks
```

## Deploying

The site is a standard Next.js app and deploys to Vercel with no extra settings. Set `NEXT_PUBLIC_SITE_URL` to the public address (for example `https://guandan.example.com`) so share links, the sitemap and language alternates use it. On Vercel the production domain is picked up automatically when the variable is unset.

The share images are drawn at build time and fetch only the glyphs they need from Google Fonts, so builds need network access.

## Where things live

- `src/i18n/en.ts` and `src/i18n/zh.ts` hold every word of copy. Change text there, not in components.
- `src/app/globals.css` defines the color, type, radius and shadow tokens.
- `src/components/ui` holds the shared building blocks: `Button`, `Section`, `TextLink`, `ToggleButton` and `FeltSurface`.
- `src/components/sections` has one file per section of the page.
- `src/lib` has the card rules used by the puzzle and explorer, the AI ladder figures and Chinese phrase splitting.

## License

MIT, like the game.

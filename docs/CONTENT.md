# Changing content

Where each piece of content lives. Run `bun run check` after any change.

| What                                                                               | Where                                                                                                         |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Version and its date, stars, release count, first year, download links, Docker run | `src/data/project.ts`; version and its date, stars and releases from GitHub at build. Last year: the build's. |
| Download files (page, llms.txt)                                                    | `src/data/downloads.ts` picks them from the App's latest release, read from GitHub at build.                  |
| Copy                                                                               | `messages/{en,zh-CN,zh-TW,ja}.json`                                                                           |
| Feature and FAQ lists (page, JSON-LD, llms.txt)                                    | `src/data/facts.ts` picks the messages; the text itself is in `messages/`.                                    |
| Works in the demos (titles, artists, bookmarks, pictures)                          | `src/data/works.ts`; pictures in `src/assets/art/<key>.jpg`, one a work (see below).                          |
| Theme colours                                                                      | `src/theme/seeds.ts`, kept the same as the App's `SEED_COLORS`.                                               |
| Domain                                                                             | `SITE` in `astro.config.ts`. Canonical links, hreflang, the sitemap, JSON-LD and robots.txt follow it.        |
| Share cards (og:image)                                                             | `src/pages/og/`, then `bun run og` (see below).                                                               |

## Copy and translations

- All four message files have the same keys and the same `{inputs}`. `bun run check` reports any difference.
- The copy in the opening screenshot, the appearance settings and the colour names reuses the App's keys and translations; those keys have the same names as in the App. Change that copy in both repositories.
- `<title>` names what the app is (`meta_title`); share cards and `og:title` use the tagline (`hero_tagline`).

## Share cards

Each language has a 1200×630 card, drawn by `src/pages/og/[...locale].astro` from the page's own parts and photographed into `src/assets/og/<lang>.jpg`. The same command makes `public/apple-touch-icon.png` from the App icon.

```sh
bunx playwright install chromium-headless-shell   # once
bun run og
```

Run it again, and commit the pictures, after changing the tagline or the opening screenshot. The card's URL carries a content hash, so sites that cache cards fetch the new one. The App's READMEs show `en.jpg`, `zh-cn.jpg` and `ja.jpg` by their raw GitHub URLs on `main`: keep these paths.

## Pictures

Every work has a generated picture of its own, drawn from its slot in `art/brief.json` (its key, its artist's style or a style of its own, and its subject). The cards cut them square from the middle, as the App does. Don't add real Pixiv works: their artists hold the copyright.

```sh
bun run art:gen                     # draw the missing pictures into art/gpt/ (Codex CLI, GPT 6.3 Astra)
bun run art:gen --only sora --force # draw one again
bun run art                         # art/gpt/ → src/assets/art/<key>.jpg, naming gaps
```

`art/gpt/` holds the pictures as drawn and is not committed; commit `src/assets/art/`.

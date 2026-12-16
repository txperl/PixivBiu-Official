# Changing content

Where each piece of content lives. Run `bun run check` after any change.

| What                                                                  | Where                                                                                                  |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Version, stars, release count, first year, download links, Docker run | `src/data/project.ts`. The last year shown is the year of the build.                                   |
| Copy                                                                  | `messages/{en,zh-CN,zh-TW,ja}.json`                                                                    |
| Feature and FAQ lists (page, JSON-LD, llms.txt)                       | `src/data/facts.ts` picks the messages; the text itself is in `messages/`.                             |
| Works in the demos (titles, artists, bookmarks, pictures)             | `src/data/works.ts`; pictures in `src/assets/art/`, cropped where `focus` says.                        |
| Theme colours                                                         | `src/theme/seeds.ts`, kept the same as the App's `SEED_COLORS`.                                        |
| Domain                                                                | `SITE` in `astro.config.ts`. Canonical links, hreflang, the sitemap, JSON-LD and robots.txt follow it. |
| Share cards (og:image)                                                | `src/pages/og/`, then `bun run og` (see below).                                                        |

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

Run it again, and commit the pictures, after changing the tagline or the opening screenshot. The card's URL carries a content hash, so sites that cache cards fetch the new one.

## Pictures

Every illustration is a generated landscape. Don't add real Pixiv works: their artists hold the copyright.

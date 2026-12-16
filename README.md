**English** · [中文](README_ZH.md)

# PixivBiu Official Website

[![CI](https://img.shields.io/github/actions/workflow/status/txperl/PixivBiu-Official/ci.yml?branch=main&label=CI)](https://github.com/txperl/PixivBiu-Official/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/txperl/PixivBiu-Official)](LICENSE)

The source of [biu.tls.moe](https://biu.tls.moe/), the website of [PixivBiu](https://github.com/txperl/PixivBiu). Issues about the App itself go to [its repository](https://github.com/txperl/PixivBiu/issues).

![PixivBiu — A nicer way to browse Pixiv](src/assets/og/en.jpg)

A static site built with [Astro](https://astro.build), in four languages:

| Path      | Language |
| --------- | -------- |
| `/`       | English  |
| `/zh-cn/` | 简体中文 |
| `/zh-tw/` | 繁體中文 |
| `/ja/`    | 日本語   |

Nothing redirects by browser language. The language menus in the top bar and the footer switch languages and keep the current `#anchor`.

## Develop

Requires [Bun](https://bun.sh) (the version is in `package.json`'s `packageManager`).

```sh
bun install
bun run dev       # local development
bun run build     # type-check, then build to dist/
bun run preview   # preview dist/ with Wrangler, by Cloudflare Pages' rules
bun run check     # format and lint with Biome, and check that every language has every message
bun run og        # take the four share cards and the apple-touch-icon from the page (needs Playwright's Chromium)
```

## Changing content

| What                                                                  | Where                                                                                                                                                                |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Version, stars, release count, first year, download links, Docker run | `src/data/project.ts`. Each is written there only; the last year is the year of the build.                                                                           |
| Copy                                                                  | `messages/{en,zh-CN,zh-TW,ja}.json`. All four files need the same keys and `{inputs}`; `bun run check` checks this.                                                  |
| Works in the demos (titles, artists, bookmarks, pictures)             | `src/data/works.ts`; the pictures are in `src/assets/art/`, and `focus` sets where they are cropped.                                                                 |
| Theme colours                                                         | `src/theme/seeds.ts`, kept the same as the App's `SEED_COLORS`.                                                                                                      |
| Domain                                                                | `SITE` in `astro.config.ts` (`https://biu.tls.moe`). Canonical links, hreflang, the sitemap, share card URLs, JSON-LD, robots.txt and llms.txt are all made from it. |
| Share cards (og:image)                                                | Drawn by `src/pages/og/`, taken by `bun run og` into `src/assets/og/*.jpg`. Run it again and commit after changing the tagline or the opening screenshot.            |

The copy in the opening screenshot, the appearance settings and the colour names reuses the App's keys and translations (the keys have the same names as in the App). When you change that copy, change it in the App too.

## Structure

```
src/
  pages/              [...locale].astro makes the four home pages; 404.astro answers every address that doesn't exist;
                      robots.txt.ts and llms.txt.ts are made at build time; og/ draws the share cards, under the dev server only
  seo/                JSON-LD (WebSite, SoftwareApplication, author, FAQ)
  data/               project.ts holds the project's facts; facts.ts lists the features and questions for the page, JSON-LD and llms.txt
  layouts/Base.astro  <head>: SEO tags, fonts, theme CSS, and the theme script that runs before first paint
  components/         the sections; features/ holds the feature demos, shot/ the opening App screenshot
  theme/              the seven seed colours; schemes.ts makes every palette at build time with the App's algorithm
  scripts/            browser scripts: theme engine, motion, sliders
  i18n/               the languages and formatting helpers
  styles/             global styles: tokens, base, controls, motion
```

Paths such as `../PixivBiu/frontend` or `internal/config/config.go` in comments are in the App's repository, [txperl/PixivBiu](https://github.com/txperl/PixivBiu).

Conventions:

- **HTML is made at build time; scripts only change state.** Every state of the demos is already in the HTML; scripts switch attributes, text and order. So the page is complete without JavaScript.
- **Every colour comes from a CSS variable.** Switching themes only changes `data-seed` and `.dark` on `<html>`. The opening screenshot reads the same variables, so it follows the theme colour.
- **The theme rules are the App's.** Palettes come from `SchemeTonalSpot` in `@material/material-color-utilities`. Light/dark mode and the theme colour are stored under the App's `localStorage` keys (`pixivbiu.theme`, `pixivbiu.seed-color`). The transition follows the App's `theme-transition.ts`.
- **The opening screenshot** is the App redrawn in HTML on a 1280×800 grid, where `--u` is one unit of the grid. Sizes come from the App's source, not by eye.
    - `Window.astro` is the App's shell (sidebar, activity bar). Each file in `parts/` is one App component (`Card` ← `illust-card.tsx`, `FilterPanel` ← `filter-panel.tsx`, `SelectionBar` ← `selection-action-bar.tsx`, `Viewer` ← `illust-viewer`, `TemplateDialog` ← `template-edit-dialog.tsx`, and so on). `scenes/` holds the four scenes: Search, Rankings, Authors, Settings. A scene can have two pages (two `Page`s in a `Scene`, the one left marked `away`); Search, for example, starts from Home. The sidebar's highlight follows `data-nav` on `.screen`.
    - As each scene comes in, a virtual pointer acts out a flow: type a keyword on Home and search, open the filter panel, pick most bookmarked from the sort menu, exclude AI works, then open a work and download it; switch Rankings to weekly and monthly, tick works, select all, download; go from a user tag in Search to the author's page, give a work two tags and bookmark it; insert the author into the file name template as a folder. What the pointer taps is what matters; it hides while the mouse is over the screenshot. The HTML holds each scene's finished state; `reset()` returns to the start and `play()` acts it again.
    - Each scene shows for its own time (`DWELL` in `Shot.astro`), and the tabs only move on while the screenshot is in view. Hovering or a page in the background pauses them; a click or a key stops them; with reduced motion they neither move on nor act.
    - Controls follow the App's colour rule (`control-styles.ts`): segmented controls, chips and inputs rest on the recessed `--control`; the choice made and an input changed from its default are filled with the primary colour; navigation that marks "where you are" stays secondary. The site's own segmented control (`styles/controls.css`) follows the same rule.
    - The template defaults in the Settings scene come from the App's `internal/config/config.go`. When the App's defaults change, change `scenes/settings.ts` too.
    - The light/dark button at the right of the tab row and the switch in the appearance section change the same setting. The button has its own `view-transition-name` (`theme-toggle`), so the two don't collide.
    - Rankings doesn't draw the R-18 categories.
    - The icons are the App's Hugeicons (free set, MIT). `app-icons.ts` was generated from the App's `node_modules/@hugeicons/core-free-icons`; to add an icon, add its SVG content in the same format.
- **The colour wall's hover** is worked out from the pointer's position, not `:hover`, because the overlay takes the pointer while it fades. Read the comments in `Colors.astro` before changing it.

## Deploy (Cloudflare Pages)

Connect this repository with Cloudflare Pages' Git integration: pushes to `main` deploy, and pull requests get preview addresses.

| Setting              | Value                                           |
| -------------------- | ----------------------------------------------- |
| Build command        | `bun run build`                                 |
| Output directory     | `dist`                                          |
| Environment variable | `BUN_VERSION` = the version in `packageManager` |

`public/_headers` caches the hashed `/_astro/*` files for good and keeps the `*.pages.dev` addresses out of search indexes. An address that doesn't exist gets `404.html` with status 404. `public/_redirects` sends the old docsify site's file addresses to the home page; old `#/lib/dl` links are sent on to `#download` by `Base.astro`.

### SEO / GEO

- Each home page has canonical and hreflang links, Open Graph (one share card per language) and JSON-LD. `<title>` names what the app is; `og:title` uses the tagline.
- `robots.txt` welcomes every crawler, AI crawlers included. `/llms.txt` is an English summary for language models, made from the page's copy.
- The JSON-LD has no rating: GitHub stars are not ratings.

At launch, by hand:

1. Cloudflare (for the whole `tls.moe` zone): in AI Crawl Control, turn off "Block AI bots" and "Managed robots.txt", or AI crawlers are blocked and robots.txt is rewritten. Make sure Bot Fight Mode doesn't block Googlebot or Bingbot. Turn on Crawler Hints (IndexNow).
2. Google Search Console: verify `biu.tls.moe` and submit `https://biu.tls.moe/sitemap-index.xml`.
3. Bing Webmaster Tools: import from Search Console. ChatGPT search and Copilot use Bing's index.
4. After launch, check the four home pages with the Rich Results Test and the Facebook Sharing Debugger.

## Contributing

- Translation fixes are welcome, especially from native speakers of English, Traditional Chinese and Japanese. Edit `messages/*.json` and run `bun run check`.
- Copy shared with the App (see [Changing content](#changing-content)) changes in both repositories.
- Bugs and feature requests for PixivBiu itself go to [txperl/PixivBiu](https://github.com/txperl/PixivBiu/issues).

## License

The code, copy and illustrations are under the [MIT License](LICENSE).

The PixivBiu name and icon (`src/assets/logo.png`, `src/assets/icon.png`, `public/favicon.png`, `public/apple-touch-icon.png`) are not covered by it. You may deploy a fork, but please don't present it as the official PixivBiu website.

## Credits

- Icons: [Hugeicons](https://hugeicons.com) free set (MIT)
- Fonts: [Google Sans](https://github.com/googlefonts/googlesans) and [Outfit](https://github.com/Outfitio/Outfit-Fonts) (SIL Open Font License 1.1), via [Fontsource](https://fontsource.org)
- Colour: [material-color-utilities](https://github.com/material-foundation/material-color-utilities) (Apache-2.0)
- Every illustration is a generated landscape; none is a real Pixiv work.

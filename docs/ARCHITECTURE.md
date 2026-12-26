# Architecture

How the site is put together, and the rules that keep it simple. Paths such as `../PixivBiu/frontend` or `internal/config/config.go` in comments are in the App's repository, [txperl/PixivBiu](https://github.com/txperl/PixivBiu).

## Pages and languages

| Path      | Language |
| --------- | -------- |
| `/`       | English  |
| `/zh-cn/` | 简体中文 |
| `/zh-tw/` | 繁體中文 |
| `/ja/`    | 日本語   |

- `src/pages/[...locale].astro` makes the four home pages from `LOCALES` in `src/i18n/locales.ts`.
- `/` picks the visitor's language before the first paint (`components/LocaleRedirect.astro`). A language picked in a language menu or the 404 is saved under the App's key `PARAGLIDE_LOCALE` and wins. Otherwise the first of `navigator.languages` decides, by the App's rule (`NAVIGATOR_MATCH` in `src/i18n/locales.ts`), with English as the fallback. The redirect keeps `?query` and `#anchor` and replaces the history entry. Without JavaScript `/` stays English.
- `/zh-cn/`, `/zh-tw/`, `/ja/` and the 404 never redirect: they are what links and search results point at, and crawlers see every page as linked.
- The language menus in the top bar and the footer switch pages and keep the current `#anchor`.
- `src/pages/404.astro` is one page for every missing address. It can't know the visitor's language, so it offers all four home pages.

## Source layout

```
src/
  pages/              the home pages, 404, robots.txt and llms.txt; og/ draws the share cards (dev server only)
  layouts/Base.astro  <head>: SEO tags, JSON-LD, fonts, theme CSS, and the scripts that run before first paint
  components/         the page's sections; features/ holds the feature demos, shot/ the opening App screenshot
  data/               project.ts: version, links, years; downloads.ts: each platform's files; facts.ts: features and FAQ; works.ts: demo works
  seo/                JSON-LD (WebSite, SoftwareApplication, author, FAQ)
  theme/              the seven seed colours; schemes.ts builds every palette at build time
  scripts/            browser scripts: theme engine, motion, sliders
  i18n/               the languages and formatting helpers
  styles/             global styles: tokens, base, controls, motion
messages/             the copy, one JSON file per language
scripts/              check-messages.ts (copy check), og.ts (share cards), art-gen.ts and art.ts (demo pictures)
art/                  brief.json: what each demo picture shows
```

## Principles

- **HTML is made at build time; scripts only change state.** Every state a demo shows is already in the HTML. Scripts switch attributes, text and order, so the page is complete without JavaScript.
- **Each fact is written once.** Project facts live in `src/data/project.ts`, the feature and FAQ lists in `src/data/facts.ts`, and the domain in `SITE` (`astro.config.ts`). The page, JSON-LD, llms.txt and sitemap read them from there.
- **Every colour comes from a CSS variable.** Switching themes only changes `data-seed` and `.dark` on `<html>`. The opening screenshot reads the same variables.
- **The theme rules are the App's.** Palettes come from `SchemeTonalSpot` in `@material/material-color-utilities`. Light/dark mode and the theme colour use the App's `localStorage` keys (`pixivbiu.theme`, `pixivbiu.seed-color`), as the language does (`PARAGLIDE_LOCALE`). The transition follows the App's `theme-transition.ts`.

## The opening screenshot (`src/components/shot/`)

The App redrawn in HTML on a 1280×800 grid; `--u` is one unit of the grid. Sizes come from the App's source, not by eye.

- **Parts.** `Window.astro` is the App's shell (sidebar, activity bar). Each file in `parts/` is one App component: `Card` ← `illust-card.tsx`, `FilterPanel` ← `filter-panel.tsx`, `SelectionBar` ← `selection-action-bar.tsx`, `Viewer` ← `illust-viewer`, `TemplateDialog` ← `template-edit-dialog.tsx`, `SchedulePanel` and `SourceMark` ← `features/schedules/components/`, and so on. The Bento's schedule demo reuses `SourceMark` and `Switch`, setting `--u` to its own size.
- **Scenes.** `scenes/` holds Search, Rankings, Authors, Schedules and Settings. A scene can have two pages (two `Page`s in a `Scene`, the one left marked `away`); Search starts from Home. The sidebar's highlight follows `data-nav` on `.screen`.
- **The pointer.** As each scene comes in, a virtual pointer acts out a flow. What it taps is what matters, and it hides while the mouse is over the screenshot.
    - Search: type a keyword and search, open the filter panel, sort by most bookmarked, exclude AI works, open a work and download it.
    - Rankings: switch to weekly and monthly, tick works, select all, download.
    - Authors: go from a user tag to the author's page, give a work two tags and bookmark it.
    - Schedules: create a task for the weekly ranking, which runs at once and downloads its works.
    - Settings: insert the author into the file name template as a folder.
- **State.** The HTML holds each scene's finished state. `reset()` returns to the start and `play()` acts it again.
- **Timing.** Each scene shows for its own time (`DWELL` in `Shot.astro`), and the tabs move on only while the screenshot is in view. Hover or a background tab pauses them; a click or key stops them; reduced motion turns both the tour and the acting off.
- **Controls** follow the App's colour rule (`control-styles.ts`). Segmented controls, chips and inputs rest on the recessed `--control`. The choice made, and an input changed from its default, are filled with the primary colour. Navigation that marks "where you are" stays secondary. The site's own segmented control (`styles/controls.css`) follows the same rule.
- **Settings defaults** come from the App's `internal/config/config.go`. When they change there, change `scenes/settings.ts` too.
- **Light/dark.** The button at the right of the tab row and the switch in the appearance section change the same setting. The button has its own `view-transition-name` (`theme-toggle`), so the two don't collide.
- **Rankings** doesn't draw the R-18 categories.
- **Icons** are the App's Hugeicons (free set, MIT). `app-icons.ts` was generated from the App's `node_modules/@hugeicons/core-free-icons`. To add one, add its SVG content in the same format.

## The colour wall (`src/components/Colors.astro`)

Its hover is worked out from the pointer's position, not `:hover`, because the overlay takes the pointer while it fades. Read the comments in the file before changing it.

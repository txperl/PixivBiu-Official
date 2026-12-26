# AGENTS.md

## Project and scope

PixivBiu-Official is the source of <https://biu.tls.moe/>, the website of [PixivBiu](https://github.com/txperl/PixivBiu). It is a static Astro site in four languages (en at `/`, zh-CN, zh-TW, ja under their own prefix), deployed to Cloudflare Pages. The page shows the App through an HTML redraw of its window that follows the App's source closely.

Keep this file short. Detailed explanations belong in `docs/`. Write each prose paragraph on one source line.

## Sources of truth

| Subject                               | Authority                                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Project facts (version, links, years) | [src/data/project.ts](src/data/project.ts); version, stars and releases live from GitHub at build time               |
| Download links                        | [src/data/downloads.ts](src/data/downloads.ts), from the App's latest release                                        |
| Copy, every language                  | [messages/](messages), checked by [scripts/check-messages.ts](scripts/check-messages.ts)                             |
| Feature and FAQ lists                 | [src/data/facts.ts](src/data/facts.ts)                                                                               |
| Languages and their URLs              | [src/i18n/locales.ts](src/i18n/locales.ts)                                                                           |
| Domain                                | `SITE` in [astro.config.ts](astro.config.ts)                                                                         |
| Commands and dependencies             | [package.json](package.json), [bun.lock](bun.lock)                                                                   |
| The App's look, copy and defaults     | the App's source in [txperl/PixivBiu](https://github.com/txperl/PixivBiu) (`frontend/`, `internal/config/config.go`) |

## Read and verify by task

| Task                                   | Read first                                                                                                                     | Verify                                                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Copy, translations, facts, share cards | [docs/CONTENT.md](docs/CONTENT.md)                                                                                             | `bun run check`; `bun run og` when the tagline or screenshot changes                                      |
| Sections, styles, scripts              | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)                                                                                   | `bun run check`, `bun run build`, then look at the page in `bun run dev`, light and dark, wide and narrow |
| The opening App screenshot             | [docs/ARCHITECTURE.md#the-opening-screenshot-srccomponentsshot](docs/ARCHITECTURE.md#the-opening-screenshot-srccomponentsshot) | As above, and watch every scene play through                                                              |
| SEO, headers, redirects, deploy        | [docs/DEPLOY.md](docs/DEPLOY.md)                                                                                               | `bun run build`, inspect `dist/`; `bun run preview` for headers and redirects                             |

`bun run ci` is what CI runs: Biome without writing, the copy check, `astro check` and the build. `bun run check` writes fixes; apply formatting deliberately, without unrelated churn.

## Rules

- **Design.** Keep it simple and consistent. Don't add sublabels or descriptions the layout already makes clear. Where the App defines a behaviour, colour rule, wording or translation, reuse it instead of inventing a site-only variant.
- **One place per fact.** Read facts, copy and the domain from their sources above; never repeat them in components, JSON-LD or docs.
- **Copy.** Add every message to all four files with the same `{inputs}`. Keys shared with the App keep the App's names and translations; change them in both repositories.
- **HTML first.** Render every state at build time; browser scripts only change attributes, text and order. The page must stay complete without JavaScript.
- **Colours** come from CSS variables only. Theme storage keys and palette generation match the App.
- **The screenshot** takes geometry and copy from the App's source, not by eye. Don't draw R-18 categories, and don't use real Pixiv works anywhere: the illustrations are generated.
- **Generated files.** Never edit `src/paraglide/` or `dist/`. Commit the share cards (`src/assets/og/`) and `public/apple-touch-icon.png` that `bun run og` writes.
- **Language on `/`.** `/` is the English page, but it sends visitors on to the language they picked in a language menu or, on a first visit, to their browser's (the App's rule). The prefixed pages never redirect.
- **Comments** explain why, in plain English, at the place they apply.
- **Docs.** When behaviour changes, update its document in `docs/` in the same change.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org), as the App does: `type(scope): summary`.

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `build`, `ci`, `chore`.
- Scopes name the area: `shot`, `seo`, `i18n`, `theme`, `deploy`, `deps`, or a section such as `faq`.
- The summary is imperative, lowercase, without a final period, and under about 72 characters, for example `feat(shot): add the bookmarks scene`.
- The body, when needed, says what changed and why.

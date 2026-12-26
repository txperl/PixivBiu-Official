# Deploy

The site is static and deploys to Cloudflare Pages at <https://biu.tls.moe/>.

## Cloudflare Pages

Connect this repository with Cloudflare Pages' Git integration: pushes to `main` deploy, and pull requests get preview addresses.

| Setting              | Value                                           |
| -------------------- | ----------------------------------------------- |
| Build command        | `bun run build`                                 |
| Output directory     | `dist`                                          |
| Environment variable | `BUN_VERSION` = the version in `packageManager` |
| Environment variable | `GITHUB_TOKEN` (optional, see below)            |
| Node                 | read from `.node-version`                       |

`bun run preview` serves `dist/` with Wrangler by the same rules.

## Live from GitHub

The build reads the App's latest version, its date and files, stars and release count from GitHub's API (`src/data/github.ts`). When GitHub can't be reached it warns and uses the fallback values in `src/data/project.ts`, so a deploy never fails over them. Two triggers rebuild the site so they stay current:

- **A release.** The `site` job in the App's `release.yml` calls the deploy hook once a stable release is published, so the new version is up within minutes. It needs the hook as the `SITE_DEPLOY_HOOK` secret in txperl/PixivBiu.
- **Every day.** `.github/workflows/refresh.yml` calls the hook at 03:17 UTC for the stars. It needs the hook as the `CF_PAGES_DEPLOY_HOOK` secret here. GitHub pauses scheduled workflows after 60 days without commits and emails a warning; turn it back on under Actions.

The download section links straight to the release's files (`src/data/downloads.ts` finds each by the end of its name). The addresses name the version, so they keep working between a release and the rebuild it triggers. A file that isn't found, or a build without GitHub, links to the release's page instead; the build log says so.

Both secrets are the same URL: Cloudflare Pages → the project → Settings → Builds → Deploy hooks, for branch `main`. Without a token, GitHub allows 60 API requests an hour per address, which shared build machines can use up; a fine-grained token with no permissions, set as `GITHUB_TOKEN` in Cloudflare Pages, lifts that. CI passes its own token.

- `public/_headers` caches the hashed `/_astro/*` files for good, sets the charset of `/llms.txt`, and keeps the `*.pages.dev` addresses out of search indexes.
- An address that doesn't exist gets `404.html` with status 404.
- `public/_redirects` sends the old docsify site's file addresses (2020–2026) to the home page. Old `#/lib/dl` links are sent on to `#download` by a script in `Base.astro`.

## SEO and GEO

What each home page carries, all made at build time:

- canonical and hreflang links (`x-default` is English), and the sitemap at `/sitemap-index.xml`;
- Open Graph and a Twitter card, with one share card per language;
- JSON-LD for the site, the app (its interface languages, and the latest version with its date and release notes), its author and the FAQ (`src/seo/schema.ts`). It has no rating: GitHub stars are not ratings.

`/robots.txt` welcomes every crawler, AI crawlers included. `/llms.txt` is an English summary for language models, made from the page's copy.

## Launch checklist

Done by hand, once:

1. **Cloudflare** (for the whole `tls.moe` zone):
    - In AI Crawl Control, turn off "Block AI bots" and "Managed robots.txt". Otherwise AI crawlers are blocked and robots.txt is rewritten.
    - Make sure Bot Fight Mode doesn't block Googlebot or Bingbot.
    - Turn on Crawler Hints, which sends IndexNow notices.
2. **Google Search Console:** verify `biu.tls.moe` and submit `https://biu.tls.moe/sitemap-index.xml`.
3. **Bing Webmaster Tools:** import from Search Console. ChatGPT search and Copilot use Bing's index.
4. **Check** the four home pages with the Rich Results Test and the Facebook Sharing Debugger.

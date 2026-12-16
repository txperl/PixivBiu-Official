# Deploy

The site is static and deploys to Cloudflare Pages at <https://biu.tls.moe/>.

## Cloudflare Pages

Connect this repository with Cloudflare Pages' Git integration: pushes to `main` deploy, and pull requests get preview addresses.

| Setting              | Value                                           |
| -------------------- | ----------------------------------------------- |
| Build command        | `bun run build`                                 |
| Output directory     | `dist`                                          |
| Environment variable | `BUN_VERSION` = the version in `packageManager` |
| Node                 | read from `.node-version`                       |

`bun run preview` serves `dist/` with Wrangler by the same rules.

- `public/_headers` caches the hashed `/_astro/*` files for good, sets the charset of `/llms.txt`, and keeps the `*.pages.dev` addresses out of search indexes.
- An address that doesn't exist gets `404.html` with status 404.
- `public/_redirects` sends the old docsify site's file addresses (2020–2026) to the home page. Old `#/lib/dl` links are sent on to `#download` by a script in `Base.astro`.

## SEO and GEO

What each home page carries, all made at build time:

- canonical and hreflang links (`x-default` is English), and the sitemap at `/sitemap-index.xml`;
- Open Graph and a Twitter card, with one share card per language;
- JSON-LD for the site, the app, its author and the FAQ (`src/seo/schema.ts`). It has no rating: GitHub stars are not ratings.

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

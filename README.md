**English** · [中文](README_ZH.md)

# PixivBiu Website

[![CI](https://img.shields.io/github/actions/workflow/status/txperl/PixivBiu-Official/ci.yml?branch=main&label=CI)](https://github.com/txperl/PixivBiu-Official/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/txperl/PixivBiu-Official)](LICENSE)

The source of [biu.tls.moe](https://biu.tls.moe/), the website of [PixivBiu](https://github.com/txperl/PixivBiu). A static [Astro](https://astro.build) site in English, 简体中文, 繁體中文 and 日本語.

![PixivBiu — A nicer way to browse Pixiv](src/assets/og/en.jpg)

## Develop

With [Bun](https://bun.sh) installed:

```sh
bun install
bun run dev     # local development
bun run check   # format, lint, and check the copy in every language
bun run build   # type-check and build to dist/
```

## Docs

- [Changing content](docs/CONTENT.md): copy, translations, facts, share cards
- [Architecture](docs/ARCHITECTURE.md): how the site and its App screenshot are built
- [Deploy](docs/DEPLOY.md): Cloudflare Pages, SEO, launch checklist

## Contributing

Translation fixes are welcome, especially from native speakers: edit `messages/*.json` and run `bun run check`. Bugs and ideas for PixivBiu itself go to [the App's issues](https://github.com/txperl/PixivBiu/issues).

## License

[MIT](LICENSE), except the PixivBiu name and icon. You may deploy a fork, but please don't present it as the official website.

Icons from [Hugeicons](https://hugeicons.com) (MIT); fonts [Google Sans](https://github.com/googlefonts/googlesans) and [Outfit](https://github.com/Outfitio/Outfit-Fonts) (OFL 1.1); palettes by [material-color-utilities](https://github.com/material-foundation/material-color-utilities) (Apache-2.0). The illustrations are generated; none is a real Pixiv work.

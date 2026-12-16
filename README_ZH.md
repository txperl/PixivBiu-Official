[English](README.md) · **中文**

# PixivBiu 官网

[![CI](https://img.shields.io/github/actions/workflow/status/txperl/PixivBiu-Official/ci.yml?branch=main&label=CI)](https://github.com/txperl/PixivBiu-Official/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/txperl/PixivBiu-Official)](LICENSE)

[biu.tls.moe](https://biu.tls.moe/) 的源码，也就是 [PixivBiu](https://github.com/txperl/PixivBiu) 的官网。用 [Astro](https://astro.build) 构建的静态站点，支持 English、简体中文、繁體中文和日本語。

![PixivBiu — 更舒服地逛 Pixiv](src/assets/og/zh-cn.jpg)

## 开发

先安装 [Bun](https://bun.sh)：

```sh
bun install
bun run dev     # 本地开发
bun run check   # 格式化、检查代码，并核对各语言文案
bun run build   # 类型检查后构建到 dist/
```

## 文档（英文）

- [Changing content](docs/CONTENT.md)：文案、翻译、项目信息、分享图
- [Architecture](docs/ARCHITECTURE.md)：站点和 App 截图的实现
- [Deploy](docs/DEPLOY.md)：Cloudflare Pages、SEO、上线清单

## 参与贡献

欢迎改进翻译，尤其欢迎母语者：修改 `messages/*.json` 后运行 `bun run check`。PixivBiu 本身的问题和建议请到 [App 的 Issues](https://github.com/txperl/PixivBiu/issues)。

## 许可

[MIT](LICENSE)，PixivBiu 的名字和图标除外。可以部署 fork，但请不要把它当作官网来展示。

图标来自 [Hugeicons](https://hugeicons.com)（MIT）；字体为 [Google Sans](https://github.com/googlefonts/googlesans) 与 [Outfit](https://github.com/Outfitio/Outfit-Fonts)（OFL 1.1）；配色由 [material-color-utilities](https://github.com/material-foundation/material-color-utilities) 生成（Apache-2.0）。插画均为生成图，不含任何真实的 Pixiv 作品。

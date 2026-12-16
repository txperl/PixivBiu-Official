[English](README.md) · **中文**

# PixivBiu 官网

[![CI](https://img.shields.io/github/actions/workflow/status/txperl/PixivBiu-Official/ci.yml?branch=main&label=CI)](https://github.com/txperl/PixivBiu-Official/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/txperl/PixivBiu-Official)](LICENSE)

[biu.tls.moe](https://biu.tls.moe/) 的源码，也就是 [PixivBiu](https://github.com/txperl/PixivBiu) 的官网。App 本身的问题请到[它的仓库](https://github.com/txperl/PixivBiu/issues)反馈。

![PixivBiu — 更舒服地逛 Pixiv](src/assets/og/zh-cn.jpg)

用 [Astro](https://astro.build) 构建的静态站点，有四种语言：

| 路径      | 语言     |
| --------- | -------- |
| `/`       | English  |
| `/zh-cn/` | 简体中文 |
| `/zh-tw/` | 繁體中文 |
| `/ja/`    | 日本語   |

页面不会按浏览器语言自动跳转。顶栏和页脚都可以切换语言，切换后保留当前的 `#锚点`。

## 开发

需要 [Bun](https://bun.sh)（版本见 `package.json` 的 `packageManager`）。

```sh
bun install
bun run dev       # 本地开发
bun run build     # 类型检查后构建到 dist/
bun run preview   # 用 Wrangler 按 Cloudflare Pages 的规则预览 dist/
bun run check     # Biome 格式化与检查，并核对四种语言的文案是否齐全
bun run og        # 从页面拍下四张分享图和 apple-touch-icon（需要 Playwright 的 Chromium）
```

## 改内容时

| 要改的                                                   | 位置                                                                                                                                             |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 版本号、Stars、发布次数、起始年份、下载链接、Docker 命令 | `src/data/project.ts`。每项只写在这里一处；结束年份在构建时取当前年份。                                                                          |
| 文案                                                     | `messages/{en,zh-CN,zh-TW,ja}.json`。四个文件的 key 和 `{参数}` 必须一致，`bun run check` 会检查。                                               |
| 演示用的作品（标题、作者、收藏数、图片）                 | `src/data/works.ts`，图片在 `src/assets/art/`，`focus` 决定裁切位置。                                                                            |
| 主题色                                                   | `src/theme/seeds.ts`，与 App 的 `SEED_COLORS` 保持一致。                                                                                         |
| 正式域名                                                 | `astro.config.ts` 里的 `SITE`（`https://biu.tls.moe`），canonical、hreflang、sitemap、分享图地址、JSON-LD、robots.txt 和 llms.txt 都从这里生成。 |
| 分享图（og:image）                                       | `src/pages/og/` 画面，`bun run og` 拍成 `src/assets/og/*.jpg`。改了标语或首屏截图后重新运行并提交。                                              |

首屏截图、外观设置、主题色名称等处的文案沿用了 App 的 key 和译文（key 与 App 同名）。修改这些文案时，请同时修改 App。

## 结构

```
src/
  pages/            [...locale].astro 生成四个语言的首页，404.astro 对应所有不存在的地址；
                    robots.txt.ts、llms.txt.ts 在构建时生成；og/ 是分享图的画面，只在开发服务器上存在
  seo/              JSON-LD（WebSite、SoftwareApplication、作者、FAQ）
  data/             project.ts 是项目事实；facts.ts 是功能和问答列表，页面、JSON-LD、llms.txt 共用
  layouts/Base.astro  <head>：SEO 标签、字体、主题 CSS，以及首帧前执行的主题脚本
  components/       各区块；features/ 是功能演示，shot/ 是首屏的 App 截图
  theme/            七个 seed 色；schemes.ts 在构建时用 App 同款算法生成全部配色
  scripts/          浏览器端脚本：主题引擎、动效、滑块
  i18n/             语言列表、格式化工具
  styles/           全局样式：设计变量、基础、控件、动效
```

注释里的 `../PixivBiu/frontend`、`internal/config/config.go` 等路径都在 App 的仓库 [txperl/PixivBiu](https://github.com/txperl/PixivBiu) 中。

几条约定：

- **HTML 在构建时生成，脚本只改状态。** 演示的各种状态都已经写在 HTML 里，脚本只负责切换属性、文字和顺序。所以禁用 JavaScript 时页面内容也是完整的。
- **颜色全部来自 CSS 变量。** 切换主题只改 `<html>` 上的 `data-seed` 和 `.dark`。首屏截图也读取这些变量，所以会跟着主题色变化。
- **主题规则与 App 一致。** 调色板用 `@material/material-color-utilities` 的 `SchemeTonalSpot` 生成，深浅模式和主题色存放在 App 使用的同名 `localStorage` 键里（`pixivbiu.theme`、`pixivbiu.seed-color`）。转场的写法也来自 App 的 `theme-transition.ts`。
- **首屏截图**照着 App 用 HTML 重画，按 1280×800 的网格绘制，`--u` 表示网格中的一个单位；尺寸取自 App 源码，不靠目测。
    - `Window.astro` 是 App 的外壳（侧栏、活动栏），`parts/` 每个文件对应 App 的一个组件（`Card` ← `illust-card.tsx`，`FilterPanel` ← `filter-panel.tsx`，`SelectionBar` ← `selection-action-bar.tsx`，`Viewer` ← `illust-viewer`，`TemplateDialog` ← `template-edit-dialog.tsx`，依此类推），`scenes/` 是四个场景：搜索、排行榜、作者、设置。一个场景可以有两页（`Scene` 里放两个 `Page`，离开的那页标 `away`），比如搜索从首页开始；侧栏高亮跟着 `.screen` 上的 `data-nav` 走。
    - 每个场景进入时由一个虚拟指针演一段操作：在首页输入关键词并搜索，打开筛选面板，从排序菜单选收藏数降序、排除 AI 作品，再打开一张作品下载；排行榜切到周榜、月榜，勾选、全选、下载；从搜索的用户标签进入作者页，给一张作品选两个标签后收藏；把作者插进文件名模板，作为一层文件夹。指针点到哪里，哪里就是重点；鼠标移进截图时指针隐藏。HTML 里写的是演完后的状态，每个场景的 `reset()` 回到起点，`play()` 再演一遍。
    - 每个场景的停留时间不同（`Shot.astro` 里的 `DWELL`），只在截图可见时轮换；悬停或页面在后台时暂停，点击或键盘操作后停止，减少动态效果时不轮换也不演动作。
    - 控件沿用 App 的配色规则（`control-styles.ts`）：分段、Chip、输入框平时是凹下去的浅底 `--control`，选中项和偏离默认值的输入框填主色；表示「当前位置」的导航仍用 secondary。网站自己的分段控件（`styles/controls.css`）也按这条规则画。
    - 设置场景用的模板默认值取自 App 的 `internal/config/config.go`，改 App 的默认值时请一并修改 `scenes/settings.ts`。
    - 标签栏右侧的深浅模式按钮和外观区的深浅模式切换改的是同一个设置；它有自己的 `view-transition-name`（`theme-toggle`），和外观区的切换不会撞名。
    - 排行榜不画 R-18 的分类。
    - 图标来自 App 用的 Hugeicons（免费版，MIT），`app-icons.ts` 是从 App 的 `node_modules/@hugeicons/core-free-icons` 生成的；要加图标，照同样的格式添加 SVG 内容即可。
- **颜色墙的悬停**是根据指针坐标计算的，不依赖 `:hover`，因为淡入淡出的过程中覆盖层会接管指针。修改前请先读 `Colors.astro` 中的注释。

## 部署（Cloudflare Pages）

用 Cloudflare Pages 的 Git 集成连接本仓库：推送到 `main` 即部署，Pull Request 会有预览地址。

| 设置     | 值                                        |
| -------- | ----------------------------------------- |
| 构建命令 | `bun run build`                           |
| 输出目录 | `dist`                                    |
| 环境变量 | `BUN_VERSION` = `packageManager` 里的版本 |

`public/_headers` 为带哈希的 `/_astro/*` 资源设置了长期缓存，并让 `*.pages.dev` 的地址不被收录。不存在的地址会返回 `404.html`，状态码为 404。`public/_redirects` 把旧 docsify 站的文件地址转到首页；旧的 `#/lib/dl` 链接由 `Base.astro` 转到 `#download`。

### SEO / GEO

- 每个语言的首页有 canonical、hreflang、Open Graph（每种语言一张分享图）和 JSON-LD；`<title>` 写品类词，`og:title` 用标语。
- `robots.txt` 放行所有爬虫，包括 AI 爬虫；`/llms.txt` 是给语言模型读的英文简介，内容取自页面文案。
- JSON-LD 不写评分：GitHub Stars 不是评分。

上线时在后台手动完成：

1. Cloudflare（作用于 `tls.moe` 整个 zone）：在 AI Crawl Control 里关掉「Block AI bots」和「Managed robots.txt」，否则 AI 爬虫会被拦下，robots.txt 也会被改写；确认 Bot Fight Mode 不拦 Googlebot、Bingbot；打开 Crawler Hints（自动发 IndexNow）。
2. Google Search Console：验证 `biu.tls.moe`，提交 `https://biu.tls.moe/sitemap-index.xml`。
3. Bing Webmaster Tools：从 Search Console 导入。ChatGPT 搜索和 Copilot 都用 Bing 的索引。
4. 上线后用 Rich Results Test、Facebook Sharing Debugger 检查四个首页。

## 参与贡献

- 欢迎改进翻译，尤其欢迎英语、繁体中文和日语的母语者。修改 `messages/*.json` 后运行 `bun run check`。
- 与 App 共用的文案（见[改内容时](#改内容时)）需要在两个仓库里一起改。
- PixivBiu 本身的 Bug 和功能建议请到 [txperl/PixivBiu](https://github.com/txperl/PixivBiu/issues)。

## 许可

代码、文案和插画使用 [MIT 许可](LICENSE)。

PixivBiu 的名字和图标（`src/assets/logo.png`、`src/assets/icon.png`、`public/favicon.png`、`public/apple-touch-icon.png`）不在许可范围内。可以部署 fork，但请不要把它当作 PixivBiu 官网来展示。

## 致谢

- 图标：[Hugeicons](https://hugeicons.com) 免费版（MIT）
- 字体：[Google Sans](https://github.com/googlefonts/googlesans) 与 [Outfit](https://github.com/Outfitio/Outfit-Fonts)（SIL Open Font License 1.1），经由 [Fontsource](https://fontsource.org)
- 配色：[material-color-utilities](https://github.com/material-foundation/material-color-utilities)（Apache-2.0）
- 所有插画都是生成的风景图，不包含任何真实的 Pixiv 作品。

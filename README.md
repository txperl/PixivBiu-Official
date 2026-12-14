# PixivBiu 官网

用 [Astro](https://astro.build) 构建的静态站点，有四种语言：

| 路径      | 语言     |
| --------- | -------- |
| `/`       | English  |
| `/zh-cn/` | 简体中文 |
| `/zh-tw/` | 繁體中文 |
| `/ja/`    | 日本語   |

页面不会按浏览器语言自动跳转。顶栏和页脚都可以切换语言，切换后保留当前的 `#锚点`。

```sh
bun install
bun run dev       # 本地开发
bun run build     # 类型检查后构建到 dist/
bun run preview   # 用 Wrangler 按 Cloudflare Pages 的规则预览 dist/
bun run check     # Biome 格式化与检查，并核对四种语言的文案是否齐全
```

## 改内容时

| 要改的                                                   | 位置                                                                                               |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 版本号、Stars、发布次数、起始年份、下载链接、Docker 命令 | `src/data/project.ts`。每项只写在这里一处；结束年份在构建时取当前年份。                            |
| 文案                                                     | `messages/{en,zh-CN,zh-TW,ja}.json`。四个文件的 key 和 `{参数}` 必须一致，`bun run check` 会检查。 |
| 演示用的作品（标题、作者、收藏数、图片）                 | `src/data/works.ts`                                                                                |
| 主题色                                                   | `src/theme/seeds.ts`，与 App 的 `SEED_COLORS` 保持一致。                                           |
| 正式域名                                                 | `astro.config.ts` 里的 `SITE`，canonical、hreflang 和 sitemap 都从这里生成。                       |

截图里的侧栏和筛选项、外观设置、主题色名称等文案沿用了 App 的 key 和译文（key 与 App 同名）。修改这些文案时，请同时修改 App。

## 结构

```
src/
  pages/            [...locale].astro 生成四个语言的首页，404.astro 对应所有不存在的地址
  layouts/Base.astro  <head>：SEO 标签、字体、主题 CSS，以及首帧前执行的主题脚本
  components/       各区块；features/ 是功能演示，shot/ 是首屏的 App 截图
  theme/            七个 seed 色；schemes.ts 在构建时用 App 同款算法生成全部配色
  scripts/          浏览器端脚本：主题引擎、动效、滑块
  i18n/             语言列表、格式化工具
  styles/           全局样式：设计变量、基础、控件、动效
```

几条约定：

- **HTML 在构建时生成，脚本只改状态。** 演示的各种状态都已经写在 HTML 里，脚本只负责切换属性、文字和顺序。所以禁用 JavaScript 时页面内容也是完整的。
- **颜色全部来自 CSS 变量。** 切换主题只改 `<html>` 上的 `data-seed` 和 `.dark`。首屏截图也读取这些变量，所以会跟着主题色变化。
- **主题规则与 App 一致。** 调色板用 `@material/material-color-utilities` 的 `SchemeTonalSpot` 生成，深浅模式和主题色存放在 App 使用的同名 `localStorage` 键里（`pixivbiu.theme`、`pixivbiu.seed-color`）。转场的写法也来自 App 的 `theme-transition.ts`。
- **首屏截图**按 1280×800 的网格绘制，`--u` 表示网格中的一个单位。
- **颜色墙的悬停**是根据指针坐标计算的，不依赖 `:hover`，因为淡入淡出的过程中覆盖层会接管指针。修改前请先读 `Colors.astro` 中的注释。

所有插画都是生成的风景图，不包含任何真实的 Pixiv 作品。

## 部署（Cloudflare Pages）

| 设置     | 值              |
| -------- | --------------- |
| 构建命令 | `bun run build` |
| 输出目录 | `dist`          |

`public/_headers` 为带哈希的 `/_astro/*` 资源设置了长期缓存。不存在的地址会返回 `404.html`，状态码为 404。

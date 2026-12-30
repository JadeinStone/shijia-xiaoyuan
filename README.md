# Shijia Courtyard · 石家小院

A narrative cultivation game set in a courtyard outside Qingcheng Mountain, Chengdu. You arrive on the eve of the winter solstice, dream three questions, and spend one year of practice through the four seasons.

一款以成都青城山外石家小院为背景的文字叙事养成游戏。玩家在冬至前夜入梦三问，随后拜师入门，在四季轮转中度过一年修行。

**Play online / 在线试玩:** [https://jadeinstone.github.io/shijia-xiaoyuan/](https://jadeinstone.github.io/shijia-xiaoyuan/)

**Repository / 仓库:** [https://github.com/JadeinStone/shijia-xiaoyuan](https://github.com/JadeinStone/shijia-xiaoyuan)

## Screenshots / 截图

| Title / 标题 | Dream choices / 梦中三问 | Courtyard / 小院拜师 |
| --- | --- | --- |
| ![Title screen](docs/screenshots/01-title.jpg) | ![Dream choices](docs/screenshots/02-dream-choice.jpg) | ![Courtyard](docs/screenshots/03-courtyard.jpg) |

## Features / 玩法特色

- Opening dream: three questions that shape 心性, 定力, and 智慧.
- A year inside the courtyard: seasons, daily activities, fellow disciples, and branching choices.
- Attributes, achievements, and an ending cultivation card that can be saved as an image.
- Seasonal backgrounds, character portraits, and background music.
- Progress is stored locally in the browser (`localStorage`). No account and no server.

- 开场梦境三问，影响心性、定力与智慧。
- 小院一年：四季、日常活动、同门与分支选择。
- 属性、成就，以及可导出的修行结局图卡。
- 四季场景、人物立绘与背景音乐。
- 进度保存在浏览器本地，无需账号，也没有后端。

## Tech stack / 技术栈

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Static export (`output: 'export'`) for GitHub Pages
- Client-side save via `localStorage`

## Run locally / 本地运行

```bash
git clone https://github.com/JadeinStone/shijia-xiaoyuan.git
cd shijia-xiaoyuan
npm install
npm run dev
```

Open [http://localhost:3000/shijia-xiaoyuan/](http://localhost:3000/shijia-xiaoyuan/). The `/shijia-xiaoyuan` prefix matches the GitHub Pages project path.

打开 [http://localhost:3000/shijia-xiaoyuan/](http://localhost:3000/shijia-xiaoyuan/)。路径前缀与 GitHub Pages 项目站点一致。

Production static export / 静态导出：

```bash
npm run build
```

The site is written to `out/`. Type-check with `npm run typecheck`.

## Project layout / 目录结构

```text
src/app/                 App entry, layout, styles
src/components/game/     Screens and narrative UI
src/data/                Chapters, choices, endings, config
src/hooks/               Game state and audio
src/lib/                 Local save helpers
public/scenes/           Season and story backgrounds
public/portraits/        Character portraits
public/bgm/              Background music
docs/screenshots/        README screenshots
.github/workflows/       GitHub Pages deployment
```

## Deploy / 部署

The included workflow builds the static export and publishes it to GitHub Pages.

1. Push this repository to `https://github.com/JadeinStone/shijia-xiaoyuan`.
2. In the repository, open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. The workflow runs on pushes to `main`. When it finishes, the game is at [https://jadeinstone.github.io/shijia-xiaoyuan/](https://jadeinstone.github.io/shijia-xiaoyuan/).

仓库推送后，在 **Settings → Pages** 把来源设为 **GitHub Actions**。`main` 分支的推送会自动构建并发布到上述试玩地址。

## License / 许可

[MIT](LICENSE)

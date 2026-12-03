# DEUS // 1955 — CCST9077 Interactive Story (v2)

> 模块化 React + TypeScript 版本，基于 GitHub `main` 分支的现有游戏。

## 章节过场、发现展示与背景音乐

- 序章及四个章节各有独立的原创 SVG 像素插画，与现有像素素材保持一致。章节画面不会自动消失，按任意普通按键或点击继续按钮后进入剧情。
- 四个结局各有独立像素插画和结语，解锁后也可在结局画廊中查看。首次开始游戏会进入分步互动教程（可跳过）；标题页的 `Open Tutorial` 和游戏内的 `Guide` 随时可以重新查看操作、道具、挑战与存档说明。
- 四件道具获得时居中放大，并展示金色光晕、名称与作用；跳过剧情文本仍会依次展示经过的道具。三张科普卡各有相应图像与金色光晕，手机端正文独立滚动。
- 弹窗期间底层游戏控件不可操作；持续按住关闭按键不会继续跳过剧情。Tab 用于焦点导航，方向键与翻页键用于阅读科普，浏览器快捷键保留。
- 背景音乐为用户提供并确认授权使用的 Michael Forster 演奏版《Cornfield Chase》，文件在 `src/assets/audio/cornfield-chase.mp3`。没有从第三方下载站抓取音频；它不是 Hans Zimmer 原声录音。
- 开始游戏/继续存档后启动背景音乐并循环播放；`Sound` 同时控制音效与音乐静音，`Music` 滑块单独调整音乐音量。回到标题或切换到后台时暂停，回到游戏后恢复；浏览器阻止播放时提供重试按钮。

## 本地开发与试玩

需要 Node.js 20+：

```bash
npm install
npm run dev       # 本地开发预览
npm test          # 运行 32 项单元与全结局集成测试
npm run validate  # 校验剧情图连通性与完整性
```

## 给第三方（老师 / 同学）游玩的方式

### 方式一：GitHub Pages（`github.io` 网址，推荐）
仓库已配置自动部署工作流 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)：
1. 将代码推送到 GitHub（`v2` 或合并到 `main`）；
2. 在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**；
3. 自动构建完成后，即可直接分享 `https://<你的用户名>.github.io/<仓库名>/`，手机与电脑点开即玩，无需安装任何软件。

### 方式二：离线单文件版（双击直接玩，适合交作业附件）
运行以下命令可将整个游戏（含像素立绘、道具图标、全部剧情、音效与小游戏）打包为**单个独立的 HTML 文件**：

```bash
npm run build:singlefile
```

生成文件位于 `dist-offline/index.html`（含内嵌音乐，约 7 MB，无外部资源依赖、无 CORS 限制），直接发给任何人双击即可离线游玩。

## 目录结构

- `docs/` — 故事手稿（`Final Project文字终稿(1)_全结局.docx`）与架构设计文档（`V2_SPEC.md`）
- `src/types/` — 公共 TypeScript 类型契约
- `src/engine/` — 纯 TypeScript 状态机、剧情校验器与异常安全存档系统
- `src/audio/` — 轻量 Web Audio 复古像素音效
- `src/data/` — 5 章节结构化剧情、4 个完整结局、道具、科普卡片与 5 题量子物理题库
- `src/assets/pixel/` — 纯代码像素风 SVG 人物立绘、道具图标与场景氛围背景
- `src/components/` — 视觉小说舞台、分栏文本框、转场特效与 3 个交互小游戏
- `tests/` — Vitest 单元测试与全结局路径集成测试

章节/道具/科普与音频的浏览器回归：安装可选的 Playwright（`npm install --no-save --package-lock=false playwright`），启动 `npm run dev -- --port 5174`，构建离线版后运行 `node tests/browser/cinematics.cjs`。默认使用已安装的 Chrome，可通过 `PLAYWRIGHT_CHANNEL` 指定浏览器，通过 `TEST_BASE_URL` 指定预览地址。测试截图保存在忽略的 `artifacts/` 目录。

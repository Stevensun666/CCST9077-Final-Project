# DEUS // 1955 — CCST9077 Interactive Story (v2)

> 本分支 (`v2`) 为全新重构的模块化 React + TypeScript 版本（旧版原型保留在 `main` 分支）。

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

生成文件位于 `dist-offline/index.html`（约 330 KB，无外部资源依赖、无 CORS 限制），直接发给任何人双击即可离线游玩。

## 目录结构

- `docs/` — 故事手稿（`Final Project文字终稿(1)_全结局.docx`）与架构设计文档（`V2_SPEC.md`）
- `src/types/` — 公共 TypeScript 类型契约
- `src/engine/` — 纯 TypeScript 状态机、剧情校验器与异常安全存档系统
- `src/audio/` — 轻量 Web Audio 复古像素音效
- `src/data/` — 5 章节结构化剧情、4 个完整结局、道具、科普卡片与 5 题量子物理题库
- `src/assets/pixel/` — 纯代码像素风 SVG 人物立绘、道具图标与场景氛围背景
- `src/components/` — 视觉小说舞台、分栏文本框、转场特效与 3 个交互小游戏
- `tests/` — Vitest 单元测试与全结局路径集成测试

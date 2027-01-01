# AGENTS.md

本文件面向在此仓库工作的 AI Agent 与开发者，记录**跨学科通用**的项目目标、架构约定、开发规则、测试/提交规范、UI/动画/主题规范和已知约束。修改代码或内容前请先通读本文件。

> **学科指引按需加载**：修改某个学科前，先阅读该学科目录下的 `AGENTS.md`（见下方索引）。学科专属的教材口径、lessonId、题库结构、动画清单、当前状态都放在各自指引中；本文件只保留通用规则。

---

## 0. 学科指引索引

| 学科 | 年级学期 | 学科内部 id | 目录 | 学科指引 |
|---|---|---|---|---|
| 高中数学 | 高一上（g1s1） | `math` | `src/subjects/math/` | `src/subjects/math/AGENTS.md` |
| 高中数学 | 高一下（g1s2） | `math-2` | `src/subjects/math-2/` | `src/subjects/math-2/AGENTS.md` |
| 高中数学 | 高二上（g2s1） | `math-3` | `src/subjects/math-3/` | `src/subjects/math-3/AGENTS.md` |
| 高中数学 | 高二下（g2s2） | `math-4` | `src/subjects/math-4/` | `src/subjects/math-4/AGENTS.md` |
| 物理 | 高一上（g1s1） | `physics` | `src/subjects/physics/` | `src/subjects/physics/AGENTS.md` |
| 物理 | 高一下（g1s2） | `physics-2` | `src/subjects/physics-2/` | `src/subjects/physics-2/AGENTS.md` |
| 物理 | 高二上（g2s1） | `physics-3` | `src/subjects/physics-3/` | `src/subjects/physics-3/AGENTS.md` |
| 物理 | 高二下（g2s2） | `physics-4` | `src/subjects/physics-4/` | `src/subjects/physics-4/AGENTS.md` |
| 化学 | 高一上（g1s1） | `chemistry` | `src/subjects/chemistry/` | `src/subjects/chemistry/AGENTS.md` |
| 化学 | 高一下（g1s2） | `chemistry-2` | `src/subjects/chemistry-2/` | `src/subjects/chemistry-2/AGENTS.md` |
| 化学 | 高二上（g2s1） | `chemistry-3` | `src/subjects/chemistry-3/` | `src/subjects/chemistry-3/AGENTS.md` |
| 化学 | 高二下（g2s2） | `chemistry-4` | `src/subjects/chemistry-4/` | `src/subjects/chemistry-4/AGENTS.md` |
| 生物 | 高一上（g1s1） | `biology` | `src/subjects/biology/` | `src/subjects/biology/AGENTS.md` |
| 生物 | 高一下（g1s2） | `biology-2` | `src/subjects/biology-2/` | `src/subjects/biology-2/AGENTS.md` |
| 生物 | 高二上（g2s1） | `biology-3` | `src/subjects/biology-3/` | `src/subjects/biology-3/AGENTS.md` |
| 生物 | 高二下（g2s2） | `biology-4` | `src/subjects/biology-4/` | `src/subjects/biology-4/AGENTS.md` |
| 小学数学 | 六年级上（g6s1） | `primary-math` | `src/subjects/primary-math/` | `src/subjects/primary-math/AGENTS.md` |
| 小学数学 | 六年级下（g6s2） | `primary-math-2` | `src/subjects/primary-math-2/` | `src/subjects/primary-math-2/AGENTS.md` |
| 初中数学 | 七年级上（g7s1） | `junior-math` | `src/subjects/junior-math/` | `src/subjects/junior-math/AGENTS.md` |
| 生物 | 七年级上（g7s1） | `junior-biology` | `src/subjects/junior-biology/` | `src/subjects/junior-biology/AGENTS.md` |
| 初中数学 | 七年级下（g7s2） | `junior-math-2` | `src/subjects/junior-math-2/` | `src/subjects/junior-math-2/AGENTS.md` |
| 生物 | 七年级下（g7s2） | `junior-biology-2` | `src/subjects/junior-biology-2/` | `src/subjects/junior-biology-2/AGENTS.md` |
| 初中数学 | 八年级上（g8s1） | `junior-math-3` | `src/subjects/junior-math-3/` | `src/subjects/junior-math-3/AGENTS.md` |
| 初中物理 | 八年级上（g8s1） | `junior-physics-3` | `src/subjects/junior-physics-3/` | `src/subjects/junior-physics-3/AGENTS.md` |
| 生物 | 八年级上（g8s1） | `junior-biology-3` | `src/subjects/junior-biology-3/` | `src/subjects/junior-biology-3/AGENTS.md` |
| 生物 | 八年级下（g8s2） | `junior-biology-4` | `src/subjects/junior-biology-4/` | `src/subjects/junior-biology-4/AGENTS.md` |
| 初中数学 | 八年级下（g8s2） | `junior-math-4` | `src/subjects/junior-math-4/` | `src/subjects/junior-math-4/AGENTS.md` |
| 初中物理 | 八年级下（g8s2） | `junior-physics-4` | `src/subjects/junior-physics-4/` | `src/subjects/junior-physics-4/AGENTS.md` |
| 化学 | 九年级上（g9s1） | `junior-chemistry` | `src/subjects/junior-chemistry/` | `src/subjects/junior-chemistry/AGENTS.md` |
| 化学 | 九年级下（g9s2） | `junior-chemistry-2` | `src/subjects/junior-chemistry-2/` | `src/subjects/junior-chemistry-2/AGENTS.md` |
| 初中数学 | 九年级上（g9s1） | `junior-math-5` | `src/subjects/junior-math-5/` | `src/subjects/junior-math-5/AGENTS.md` |
| 初中数学 | 九年级下（g9s2） | `junior-math-6` | `src/subjects/junior-math-6/` | `src/subjects/junior-math-6/AGENTS.md` |
| 初中物理 | 九年级全一册（g9s1 / g9s2） | `junior-physics-5` | `src/subjects/junior-physics-5/` | `src/subjects/junior-physics-5/AGENTS.md` |

- OpenCode 会在读取对应学科目录下的文件时自动加载该目录的 `AGENTS.md`。
- 当前每个学科目录对应一个年级学期；以后若同一学科目录跨多个年级，需要在学科指引中按年级拆分说明，或改用 skill 显式加载。
- 修改学科内容前先读对应学科指引，避免用错 lessonId、教材规范、题库结构或动画约定。

---

## 1. 项目定位

**自学成才**（仓库名 `zixuechengcai`）是一个面向小学、初中到高中的**多学科可视化学习资料站**。

- 使用者：家长在 PC 上制作内容，孩子在 **iPad** 上阅读、做题。
- 当前内容：**高中数学（高一上、高一下）、高中物理（高一上、高一下）、高中化学（高一上、高一下）、高中生物（高一上、高一下）、小学六年级数学、初中七年级上下册（初一）数学、八年级上下册（初二）数学、九年级上下册（初三）数学、九年级上下册化学、七年级上下册生物、八年级上下册生物、八年级上下册物理**。
- 形态：静态站点 + PWA，可“添加到主屏幕”当 App 用。
- 长期计划：错题间隔复习、更多真题/流程题、学习统计，可能引入后端同步（目前练习与记录均为本地）。
- 各学科章节/题量/动画数量/当前状态见各学科目录的 `AGENTS.md`。

### 关键链接

- 线上地址：https://housonghuang.github.io/zixuechengcai/
- GitHub：https://github.com/housonghuang/zixuechengcai
- 本地目录：`D:\src\zixuechengcai`

---

## 2. 快速命令

```powershell
cd D:\src\zixuechengcai
npm.cmd install        # 安装依赖
npm.cmd run dev        # 开发服务器 http://127.0.0.1:5173
npm.cmd run build      # 生产构建，产物在 dist/
npm.cmd run preview    # 预览生产构建
```

> **Windows 环境必须用 `npm.cmd`**：PowerShell 执行策略会拦截 `npm.ps1`，直接 `npm` 会报 `UnauthorizedAccess`。

### GitHub CLI（gh，优先使用）

- 已安装：`C:\Program Files\GitHub CLI\gh.exe`
- 已登录账号：`housonghuang`，协议 HTTPS
- **所有 GitHub 相关操作优先用 `gh`**：查看 Actions、运行日志、PR、Issue、API 调用等，不要手动拼 REST 地址或反复打开网页。

```powershell
gh auth status
gh run list --limit 3
gh run watch <run-id> --exit-status
gh run view <run-id> --log
gh api repos/housonghuang/zixuechengcai
```

- 提交与推送仍用 `git`；`gh` 不替代 `git` 的 commit / push。
- `gh` 与 `git` 都依赖 `github.com`，网络不通时两者都会失败。

### 提交与发布（重要）

- **每次改动只提交到本地，禁止自动推送到 GitHub。**
- 本地提交完成后，必须询问用户「是否推送到 GitHub？」；只有得到明确的肯定回复后才执行 `git push`。
- 用户未回复、回复含糊或否定时，保持本地提交状态，不要推送。
- 推送前确认 pre-commit 已通过（小更新：相关测试 + 改动代码覆盖率；大更新/明确要求：全量测试 + 全量覆盖率 + 改动文件覆盖率）。
- 本地提交：
  ```powershell
  git add -A
  git commit -m "feat: 说明"
  ```
  pre-commit 会自动运行 `npm run test:precommit`（`scripts/pre-commit-tests.mjs`），按改动规模分级：
  - **小更新（默认）**：只跑与本次改动相关的测试（`vitest related`）；若改动逻辑代码，只统计并检查这些改动逻辑文件的覆盖率（≥ 80%）。通过即达到提交/推送标准。
  - **大更新**：本次提交改动文件数 **≥ 10 个**（含新增、修改、删除、重命名）、改动测试基础设施/配置（`vitest.config.ts`、`tsconfig.json`、`package.json`、`package-lock.json`、`.husky/pre-commit`、`.github/workflows/deploy.yml`、`scripts/changed-files.mjs`、`scripts/check-changed-coverage.mjs`、`scripts/pre-commit-tests.mjs`，或 `tests/` 下非 `*.test.ts` 文件），或明确要求全量测试时，运行 `vitest run --coverage`（全量测试 + 全量覆盖率）+ 改动逻辑文件覆盖率检查。
  - **明确要求全量测试**（或小更新想保险）：`$env:ZIXUE_FULL_TESTS=1; git commit ...`（bash：`ZIXUE_FULL_TESTS=1 git commit ...`）；也可手动运行 `npm run test:coverage` + `npm run check:changed-coverage`。
  - 仅改文档/普通页面且未触及测试基础设施、也没有 `src/`/`tests/` 源码改动时，跳过单元测试并直接通过。
- 得到用户确认后才推送：
  ```powershell
  git -c http.version=HTTP/1.1 -c http.sslBackend=openssl push origin main
  gh run list --limit 3
  ```
- 推送到 `main` 会自动触发 GitHub Actions 测试、构建并部署到 GitHub Pages。
- 国内网络访问 GitHub 不稳定：出现 `Failed to connect ... port 443` 或 `schannel: server closed abruptly` 时，**重试**，并优先使用上面的 `-c http.version=HTTP/1.1 -c http.sslBackend=openssl`。
- 部署状态优先用 `gh run list` / `gh run watch <run-id> --exit-status` 查看。
- CI 使用 `actions/checkout@v7`、`actions/setup-node@v7`、`actions/upload-pages-artifact@v5`、`actions/deploy-pages@v5`，构建环境 Node 24。

### 测试与覆盖率

- 测试框架：**Vitest 5 + jsdom + @vitest/coverage-v8**，配置在 `vitest.config.ts`。
- 测试目录：`tests/unit/**/*.test.ts`。测试文件不参与 `vue-tsc` 类型检查（`tsconfig.json` 只包含 `src`）。
- 常用命令：
  ```powershell
  npm run test:precommit  # 按改动规模自动选：小更新跑相关测试+改动覆盖率，大更新跑全量（pre-commit/CI 使用）
  npm run test            # 全部单元测试（不统计覆盖率，手动）
  npm run test:watch      # 监听模式
  npm run test:coverage   # 全部测试 + 全量覆盖率门槛（手动或明确要求全量时）
  npm run test:changed -- <文件...>  # 手动只跑与指定文件相关的测试
  npm run check:changed-coverage  # 检查暂存改动（CI 为 base..HEAD）中逻辑文件的覆盖率
  ```
- **分级测试规则（重要）**：
  - 小更新只跑相应改动的测试、只检查改动代码的覆盖率，通过即达到提交推送标准；不要为了小改动反复跑全量测试。
  - 只有大更新（改动 **≥ 10 个文件**）、改动测试基础设施/配置、或用户/自己特别指明需要全量测试时，才运行全部测试并检查全部覆盖率。
  - CI 同样按此规则执行：checkout 使用 `fetch-depth: 0`，Test 步骤通过 `ZIXUE_DIFF_BASE=${{ github.event.before }}` 比较本次推送的 `base..HEAD`；小更新跑相关测试与改动代码覆盖率，大更新或无可用基线（如 `workflow_dispatch`、新分支 before 全 0）自动回退全量测试。之后照常构建并部署。
- **覆盖率范围（逻辑代码）**：
  - `src/core/**/*.ts`（排除纯类型 `src/core/types.ts`）；
  - `src/subjects/math/anim/graphTicks.ts`、`graphLayout.ts`、`useEqualAxes.ts`；
  - Vue 视图/组件、学科内容与题库数据、路由装配、`src/main.ts` 不计入覆盖率。
- **全局门槛**：全部测试时语句、分支、函数、行覆盖率均 ≥ 80%（`vitest.config.ts` 的 `coverage.thresholds`）。
- **改动门槛**：`scripts/check-changed-coverage.mjs` 读取 `coverage/coverage-final.json`，只针对本次改动的逻辑文件逐一检查语句/分支/函数/行覆盖率均 ≥ 80%；新逻辑文件如果没有测试数据会直接失败。小更新时覆盖率报告只包含改动的逻辑文件，不跑全量覆盖。
- **pre-commit**：`.husky/pre-commit` 已配置为运行 `npm run test:precommit`。不要用 `--no-verify` 绕过；确需绕过时必须先征得用户同意。需要强制全量时用 `ZIXUE_FULL_TESTS=1`。
- 新增逻辑代码时必须同时新增或更新 `tests/unit/` 下的测试，保证改动逻辑文件覆盖率 ≥ 80%；只改文档、样式或非逻辑内容时允许没有相关单元测试。
- CI 在构建前运行同一个 `npm run test:precommit`，不达标不会部署。

---

## 3. 技术栈与关键决策

| 项目 | 选择 |
|---|---|
| 框架 | **Vue 3 + Vite + TypeScript** |
| 路由 | Vue Router，**hash 模式**（静态托管无需重写规则） |
| 样式 | 原生 CSS（scoped），无 UI 框架 |
| 动画 | **SVG + CSS + requestAnimationFrame**，仅 2D |
| 思维导图 | **markmap**（`markmap-lib` + `markmap-view` 0.18.x） |
| 内容渲染 | `marked` 渲染 Markdown；数学正文通过 `marked-katex-extension` + `katex` 渲染公式 |
| PWA | `vite-plugin-pwa`，`registerType: prompt` + 顶部更新提示 |
| 部署 | GitHub Pages + GitHub Actions |

### 不可随意更改的决策

- **只做 2D**，不引入 Three.js / 3Dmol 等 3D 依赖。
- **保持 hash 路由**。如改 history 模式，必须同时为托管平台配置 404/重写规则。
- `vite.config.ts` 中 `base: './'`，以适配 GitHub Pages 子路径 `/zixuechengcai/`。
- 构建脚本为 `vite build`（未启用 `vue-tsc` 类型检查）；`npm run typecheck` 仅用于手动检查。
- 前端判题（练习答案随包加载）是当前阶段方案，**不是最终安全方案**。

---

## 4. 目录结构

```
src/
├─ core/                        # 与学科无关的“外壳”
│  ├─ types.ts                  # Subject / Chapter / Lesson / AnimDef / Exercise
│  ├─ grades.ts                 # 年级/学期定义（默认高一上）
│  ├─ registry.ts               # 学科注册表 + 按年级过滤
│  ├─ paper.ts                  # 整卷组卷（高考题型/分区/分值）
│  ├─ components/
│  │  ├─ AnimHost.vue           # 按「学科 + 动画 id」渲染动画
│  │  ├─ ExerciseList.vue       # 通用练习组件（错题、考试、整卷自评）
│  │  └─ MindMap.vue            # markmap 思维导图（章节/小节共用）
│  ├─ storage/
│  │  ├─ wrongbook.ts           # 错题本 localStorage（版本化 + 导入导出）
│  │  ├─ unitResults.ts         # 单元过关 / 整卷成绩记录
│  │  ├─ recent.ts              # 最近学习记录
│  │  ├─ theme.ts               # 主题选择（深色/浅色/跟随系统）
│  │  └─ prefs.ts               # 上次年级 / 科目
│  └─ views/
│     ├─ Home.vue               # 学科选择
│     ├─ SubjectView.vue        # 学科首页（章节列表 + 整卷入口）
│     ├─ ChapterView.vue        # 章节页（章节导图 + 小节列表 + 单元过关入口）
│     ├─ UnitTestView.vue       # 单元过关练习（独立页面）
│     ├─ PaperView.vue          # 整卷限时训练（独立页面）
│     ├─ KnowledgeView.vue      # 知识点总览（按章节/小节）
│     ├─ HelpView.vue           # 使用说明 / 数据存储 / PWA 安装
│     ├─ WrongBookView.vue      # 错题本
│     ├─ SearchView.vue         # 全文搜索
│     └─ LessonView.vue         # 小节页（导图 + 正文 + 动画 + 练习）
├─ subjects/                    # 各学科数据与动画；详细目录见各学科 AGENTS.md
│  ├─ math/                     # 高中数学（高一上 g1s1）
│  ├─ math-2/                   # 高中数学（高一下 g1s2）
│  ├─ physics/                  # 物理（高一上 g1s1）
│  ├─ physics-2/                # 物理（高一下 g1s2，必修第二册 + 必修第三册）
│  ├─ physics-3/                # 物理（高二上 g2s1，选择性必修第一册）
│  ├─ physics-4/                # 物理（高二下 g2s2，选择性必修第二册、第三册）
│  ├─ chemistry/                # 化学（高一上 g1s1）
│  ├─ chemistry-2/              # 化学（高一下 g1s2）
│  ├─ biology/                  # 生物（高一上 g1s1）
│  ├─ biology-2/                # 生物（高一下 g1s2）
│  ├─ biology-3/                # 生物（高二上 g2s1，选择性必修第一册）
│  ├─ biology-4/                # 生物（高二下 g2s2，选择性必修第二、三册）
│  ├─ primary-math/             # 小学数学六上（g6s1）
│  ├─ primary-math-2/           # 小学数学六下（g6s2）
│  ├─ junior-math/              # 初中七年级上册数学（g7s1）
│  ├─ junior-biology/           # 初中七年级上册生物（g7s1）
│  ├─ junior-math-2/            # 初中七年级下册数学（g7s2）
│  ├─ junior-biology-2/         # 初中七年级下册生物（g7s2）
│  ├─ junior-math-3/            # 初中八年级上册数学（g8s1）
│  ├─ junior-physics-3/         # 初中八年级上册物理（g8s1）
│  ├─ junior-biology-3/         # 初中八年级上册生物（g8s1）
│  ├─ junior-biology-4/         # 初中八年级下册生物（g8s2）
│  ├─ junior-math-4/            # 初中八年级下册数学（g8s2）
│  ├─ junior-physics-4/         # 初中八年级下册物理（g8s2）
│  ├─ junior-physics-5/         # 初中九年级全一册物理（g9s1 / g9s2）
│  ├─ junior-math-5/            # 初中九年级上册数学（g9s1）
│  ├─ junior-math-6/            # 初中九年级下册数学（g9s2）
│  ├─ junior-chemistry/         # 初中九年级上册化学（g9s1）
│  └─ junior-chemistry-2/       # 初中九年级下册化学（g9s2）
├─ router/index.ts
├─ App.vue                      # 侧边栏 + 主内容
├─ main.ts
├─ style.css
└─ theme-light.css             # 浅色主题公共覆盖（各学期学科专属覆盖在 subjects/<学科>/anim/*.css）
```

**设计原则**：`core` 不知道任何具体学科；`subjects/*` 只提供数据与动画组件。新增学科不得修改 `core` 的路由/布局逻辑。

---

## 5. 路由

```
/                                  年级/学期选择 + 学科
/:gradeId                          年级首页（学科列表）
/:gradeId/:subjectId               学科首页（章节列表）
/:gradeId/:subjectId/:chapterId    章节页（含章节导图）
/:gradeId/:subjectId/:chapterId/unit        单元过关练习
/:gradeId/:subjectId/:chapterId/:lessonId   小节页
/wrongbook                         错题本（全局）
/search?q=关键词                    全文搜索
```

默认年级 `g1s1`（高一上）。所有学习内容路由都带 `gradeId`。

小节页底部提供 **上一节 / 目录 / 下一节** 导航，跨章节连续。

---

## 6. 内容规范（通用）

### 6.1 内容定位

- 教材：**人教版高中数学必修第一册、物理必修第一至三册、物理选择性必修第一至三册、化学必修第一册、化学必修第二册、生物必修第一册《分子与细胞》、生物必修第二册《遗传与进化》；人教版（2024 审定）小学数学六年级上册、下册；人教版（2024）初中数学七年级上册、下册、八年级上册；人教版（2024）初中生物七年级上册、下册、八年级上册、下册；人教版（2024）初中化学九年级上册、下册**。
- **高考命题卷别**：广东省高考数学使用全国卷（新课标Ⅰ卷），物理、化学、生物使用广东卷；编写、改编高考题型与“高考常考”时，数学优先参考全国卷，物理、化学、生物优先参考广东卷，并确保素材来源标注准确。
- **中考命题口径**：初中内容以广东省中考及广州、深圳中考题型为主，兼顾广东各地市模拟与广州、深圳名校期中期末；编写、改编时使用「中考常考」「广东中考题型改编」等标注，不虚构具体年份、学校或原题，不使用「高考」字样。
- 每节结构统一为：

```md
## 标题

### 知识点
...

### 对比表格（如适用）
| | A | B |
|---|---|---|
...

> ⚠️ **易错**：...
> 🎯 **高考常考**：...
```

### 6.2 通用写作要求

- 中文表述，简洁、准确，面向高中生。
- 化学式使用 Unicode 上下标：`H₂O`、`Fe²⁺`、`SO₄²⁻`；化学、物理题目与正文不使用 LaTeX。
- **只有数学正文使用 KaTeX**：行内 `$...$`、块级 `$$...$$`；数学题目文本仍用 Unicode 符号，保证判分稳定。
- 重点、易错、高考考点必须显式标出（`> ⚠️` / `> 🎯`）。
- **题型与例题必须合并去重**：小节正文用单一的 `### 典型题型与典型例题` 段落，前半部分只保留各题型的识别特征与方法，后半部分给出完整题干与解答；不要保留两个独立段落，也不要在题型方法里再写 `示例：` 与 `典型例题` 重复同类题。新增素材、新题型优先加入对应学科的 `例题精讲` 标签页数据（如 `coachData*.ts`）或配套练习，不要往正文追加新的同类典型例题段落。
- **例题必须按学生容易理解的方式分步讲解（强制规范，适用于正文例题、例题精讲、题库解析、方法提炼及语音讲稿）**：
  - 按学生思维发生的自然顺序讲解：先明确研究对象与已知条件（必要时画图/建模），再写依据的规律或公式，然后代入、算出结果并注明单位/方向；用 ①②③ 等序号标出步骤，每一步只做一件事。
  - **不能跳步**：关键中间量（如最大静摩擦力、加速度上限、临界条件、转折点、状态分界）必须先单独求出并说明“为什么要求它”，再用它进入下一步；不能省略推导直接抛出结果、范围或结论。
  - **不能打乱顺序**：不要先写结论/分段范围/选项判断再补理由，也不要把后面才得到的量提前使用；例如叠放体问题应先隔离下方物体求加速度上限，再由临界加速度对整体求临界力，最后才分段讨论；辅助的“方法提炼、易错提醒、选项逐项判断”放在完整推导之后。
  - 动画步骤、分步高亮、解析文字与语音讲稿的顺序必须与推导顺序一致，不能出现讲解已到下一步而图示/字幕仍提前显示后续结论的情况。
  - 写完自查：假设自己是第一次学这个知识点的学生，能否只看每一步的文字就推出下一步，而不需要猜或脑补。
- **不确定的学科事实不要写**；宁可少写，不能写错。
- 化学离子方程式与反应动画约定见 `src/subjects/chemistry/AGENTS.md`；数学公式/函数图像规范见 `src/subjects/math/AGENTS.md`；物理/生物/小学数学的学科细则见各自 `AGENTS.md`。

---

## 7. 如何新增内容（通用）

### 7.1 新增学科

1. 新建 `src/subjects/<subject>/index.ts`，导出 `Subject`；
2. 在 `src/core/registry.ts` 的 `subjects` 数组中注册；
3. 需要动画时，在学科自己的 `anims` 中注册。

新增小节 / 动画 / 题库的具体文件位置和步骤见对应学科 `AGENTS.md`。

### 7.2 题库通用字段与展示规则

题目字段：

```ts
{
  id: 'ions-4',               // 全局唯一，不可重复
  type: 'single',             // single | multiple | judge | fill | short
  stem: '题干……',
  options: ['A', 'B', 'C', 'D'], // judge / fill / short 不需要
  answer: 'B',                // 多选写 'AC'；判断写 '对'/'错'；填空写文本；short 写参考答案
  accept: ['...'],            // 填空题 / 可判分解答题的其它写法
  analysis: '解析……',
  source: '高考真题改编',       // 可选：高考常考 / 高考真题改编 / 教材改编
  difficulty: 2,              // 1 基础 / 2 中档 / 3 拔高
  autoGradable: true          // 仅 short：是否自动判分
}
```

展示规则：

- 每次默认只显示 **3 道题**；可按难度筛选、换一批、更多题、重点题（仅显示带 `重点题型` 标签的题）、做错题；
- 判断题用“正确 / 错误”按钮；填空题做归一化比对（全角/半角、上下标、离子写法、`Δ`/高温/点燃/箭头等）；解答题分两类：
  - **可自动判分**（方程式、数值等，`autoGradable`）：输入后提交判分，答错自动进错题本；
  - **开放式**（实验设计、说理等）：只提供“查看参考答案”，不会自动进错题本，需手动点“加入错题本”。
- 填空 / 解答输入框聚焦时显示**对应学科的符号栏**（化学 / 物理 / 数学）；其他学科不显示符号栏；也可直接输入 `H2O`、`Fe3+`、`SO42-`、`π/3` 等简写。
- 填空题「提交」按钮在输入框右侧，解答题「查看参考答案」在输入框上方，避免 iPad 键盘遮挡。
- 可自动判分的解答题清单在对应学科的 `AUTO_GRADABLE_SHORT` 集合中维护（化学在 `chemistry/index.ts`、高一下化学在 `chemistry-2/index.ts`）。

> 「高考真题改编」表示依据经典高考题型改写，**不是逐字原题**。若要标注具体年份/卷别，必须先核对来源再写。

- **外部补充题目约定**：用户额外提供的题目编入题库时，**一律带 `重点题型` 标签**，不需要再向用户强调；若来自学校练习卷/学案，题目、选项、解析、来源和语音讲稿中不得出现学校名称、考试名称（如期中/期末校名）等来源信息，也不必特别说明。物理补充题统一放入 `src/subjects/physics/exercisesSupplement.ts`，数学三角函数基础补充题放入 `src/subjects/math/exercisesTrigBasics.ts`（其他学科按需新建同类补充文件），并注意不要让重复 key 覆盖已有题库；一题含多个不同知识点小问时（如同时涉及半角象限与同角关系），可按知识点拆成单题分别归入对应小节，所有拆分题仍带 `重点题型` 标签。

### 7.3 单元过关通用机制

- 数据按 `chapterId` 组织：物理 `unitExercises.ts`、数学 `unitExercises.ts`、化学 `chapterExercises.ts`、生物 `unitExercises.ts`、小学/初中数学 `unitExercises.ts`；
- 在学科 `index.ts` 中合并到 `Chapter.exercises`；
- 独立页面 `UnitTestView.vue`，路由 `/:gradeId/:subjectId/:chapterId/unit`；
- 章节页底部、侧边栏每章小节列表末尾都有「📝 单元过关练习」入口；
- 章节有 ≥2 道多问综合题时，自动使用章节小整卷：物理/化学/生物 60 分/30 分钟（生物 6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空），数学 60 分/45 分钟，初中数学 60 分/45 分钟（单选 6 + 填空 4 + 解答 2）；否则回退到传统 10 题短测；小学数学全部使用 10 题短测；高中数学 m5 三角函数专项见 `math/AGENTS.md`；
- 小整卷同样支持分区、限时、自动交卷、多选部分分、综合题自评；
- 单元卷按 80% 通过，成绩写入 `localStorage` 的 `zixue:v1:unit-results`，统一按百分制记录历史最佳、是否通过、练习次数。

### 7.4 错题本

- 存储：`localStorage`，键 **`zixue:v1:wrongbook`**，结构 `{ version: 1, items: WrongRecord[] }`。
- 答错自动记录；重做答对只累计 `correctCount`，不自动标记掌握。
- 可自动判分的解答题答错会自动收录；开放式解答题需手动「加入错题本」。
- 支持导出 / 导入 JSON 备份；**清除网站数据会导致丢失**，提醒用户定期备份。
- 版本更新不会清除数据，但若修改 `WrongRecord` 字段，需考虑导入旧数据的兼容。

### 7.5 本地存储键

| 键 | 内容 |
|---|---|
| `zixue:v1:wrongbook` | 错题本（含导入导出） |
| `zixue:v1:unit-results` | 单元过关历史最佳、是否通过、次数 |
| `zixue:v1:recent` | 最近学习的小节 |
| `zixue:v1:font` | 字号档位（0/1/2） |
| `zixue:v1:theme` | 主题选择：`dark` / `light` / `system`，默认 `dark` |
| `zixue:v1:grade` | 上次选择的年级 |
| `zixue:v1:subject` | 上次选择的学科 |
| `zixue:v1:files` | 当前页面版本的更新清单（files.json 快照，用于比较待更新文件） |
| `zixue:v1:subjects` | 当前页面版本的学科数据清单（subjects.json 快照，离线兜底） |

- 版本更新不会清除这些数据；清除 Safari 网站数据会清空。
- 键名带 `v1:`，结构升级时新增迁移逻辑。

### 7.6 年级 / 学期

- 年级定义在 `src/core/grades.ts`：`g6s1` 六年级上、`g6s2` 六年级下、`g7s1` 七年级上（初一上）、`g7s2` 七年级下（初一下）、`g8s1` 八年级上（初二上）、`g8s2` 八年级下（初二下）、`g9s1` 九年级上（初三上）、`g9s2` 九年级下（初三下）、`g1s1` 高一上（默认）、`g1s2`、`g2s1`、`g2s2`、`g3s1`、`g3s2`。
- **界面只显示 `getAvailableGrades()` 返回的、确实有内容的年级**；当前有 `g6s1`、`g6s2`、`g7s1`、`g7s2`、`g8s1`、`g8s2`、`g9s1`、`g9s2`、`g1s1`、`g1s2`。
- 章节可带 `gradeId`；缺省视为 `g1s1`。当前高中数学、物理、化学、生物为 `g1s1`，高中数学（高一下）、物理（高一下）、化学（高一下）、生物（高一下）为 `g1s2`，小学六上为 `g6s1`、六下为 `g6s2`，初中数学（初一上册）与初中生物（初一上册）为 `g7s1`、初中数学（初一下册）为 `g7s2`、初中数学（初二上册）为 `g8s1`、初中数学（初二下册）为 `g8s2`、初中数学（初三上册）为 `g9s1`、初中数学（初三下册）为 `g9s2`。
- `getSubjectsForGrade(gradeId)` 返回该年级有章节的学科；`getChaptersForGrade(subjectId, gradeId)` 过滤章节。
- 路由统一为 `/:gradeId/:subjectId/...`；非法 gradeId 会被路由守卫重定向到首页。
- 上次年级/科目存 `zixue:v1:grade` / `zixue:v1:subject`；首页默认选中上次年级，并显示「继续上次」。
- 新增其他年级内容时，只需给章节加 `gradeId`，无需改路由。

### 7.7 精讲例题语音讲解

- **默认规则：以后新增的例题讲解/精讲/推导动画默认不生成、不接入语音讲解**；只有当用户明确说明该题（或该组件）需要语音讲解时，才编写讲稿、生成 MP3 并挂载 `NarrationButton.vue`。既有精讲组件的语音保持现状，不因此移除；本规则不适用于用户特别指定的语音需求。
- 复用组件：`src/core/components/NarrationButton.vue` 按段顺序播放 `public/audio/<coach>/<tab>-<i>.mp3`，暴露 `start / step / end / stop / pause / resume` 事件；路径自动拼接 `import.meta.env.BASE_URL`，适配 GitHub Pages 子路径。
- 各 Coach 监听 `NarrationButton` 的 `step` 事件，把步骤高亮、动画状态（剪断/复原、受力分析显示、图像绘制、滑块位置、时间预设、选项切换等）与语音同步；切换标签页时音频自动停止。
- 讲稿在 `scripts/narration.json`（每个数组的每一项对应一段音频）；需要更新语音时安装 `edge-tts` 后运行 `python scripts/generate-narration.py [--force]`。该脚本仅用于生成素材，CI 构建和站点运行都不依赖 TTS 服务。生成后需重新生成对应 MP3 并核对路径。
- `vite.config.ts` 的 Workbox 配置为 `/audio/*.mp3` 增加 `CacheFirst` 运行时缓存（`narration-audio`），首次播放后离线可听。
- 当前已接入语音的组件清单与各学科讲稿注意事项见对应学科 `AGENTS.md`（物理、数学）。

---

## 8. 动画开发规范（通用）

- 全部使用 **SVG + CSS + requestAnimationFrame**，不引入 3D 库。
- **能用动画帮助理解的地方必须尽量使用动画（强制规范）**：
  - 概念抽象、图形变换、数轴/坐标系、方程与不等式、统计图表、实验过程等适合动态演示的内容，必须提供**专属交互动画实验台**（滑块、按钮、动点、曲线或图示随参数变化），不能只靠文字、静态图片或通用例题精讲代替。
  - 每个小节至少挂 **1 个专属交互动画**（通过 `defineAsyncComponent` 懒加载并按小节挂到 `lessonAnims`）；能用多个角度演示的小节可挂 2 个及以上；同一小节内动画 key 不能重复，不同动画的 `props.title` 必须互不重复。
  - **对齐精讲标准时必须同时对齐动画（以及例题精讲里的动画）**：新增或升级学科对齐标杆（如高一上数学 `trig-graph`、`trig-identity`，七上/七下数学的 `JuniorCoach`）时，除了正文、题库、导语，还必须同时交付：①每个小节的专属交互动画实验台；②例题精讲每页内嵌的**动态 SVG 示意图 / 可调参数动图**（随分步播放、步骤切换同步更新，支持滑块或按钮探索，不能只有静态步骤文字卡）；③对应的单元测试与深浅主题样式。只对齐文字和题库、漏掉动画或精讲内嵌动画，视为未完成，不得提交。
  - 例题精讲内嵌动画（`CoachFigure.vue` 类组件）应由数据配置驱动（如 `coachVisuals.ts`）覆盖该学科每个小节的 4 个标签页，接收 `step / progress / playing` 并与精讲播放器共用 rAF 与倍速；切换小节/标签页时重置参数并清理 rAF。
  - 交互动画实验台的公共样式可用 CSS 变量定义深浅主题（如 `--j2-bg` / `--cf-bg`），浅色变量与学科专属类覆盖写入该学期学科自己的 css；动画组件需测试：渲染 SVG、标签切换、滑块/按钮交互、播放/暂停/重置、四档倍速、rAF 清理，以及注册表与 `props.title` 唯一性检查。
- **支持播放功能的动画必须有倍速支持（强制规范，以后新增/修改同样适用）**：
  - 凡动画包含播放/暂停、重播、自动演示等播放控制，都必须接入统一倍速控件 `src/core/components/PlaybackSpeedControl.vue` 与纯逻辑模块 `src/core/playback.ts`，提供 `0.2× / 0.5× / 1× / 2×` 档位，默认 `1×` 且保持原播放速度。
  - 所有基于 `requestAnimationFrame` 推进的时间增量（包括一次性补间动画）必须通过 `scalePlaybackDelta()` 按当前倍速缩放，不能只改按钮不改时间步长；切换档位后正在播放的动画立即按新倍速运行，暂停/重播/重置/切换标签页或卸载组件时正确清理 rAF。
  - 若有“慢放 X×”等速度说明文字，必须随倍速动态显示真实倍率（如 `0.2×` 档下慢放 0.5× 显示 0.1×）；达到或超过实时速度时不能仍标成“慢放”。
  - 倍速控件需复用 `.picks` 或现有控件样式；通用 `.speed-control` 浅色覆盖已在 `src/theme-light.css`，学科自定义类名的浅色覆盖写到该学期学科自己的 css 文件。
  - 仅含静态滑块/按钮、没有连续播放或补间动画的动画无需倍速。新增支持播放的动画若缺少倍速支持，视为未完成，不得提交。
  - 各学科已接入的动画清单见对应学科 `AGENTS.md`（当前物理第四章已接入 6 个，其他待补齐）。
- 动画组件必须：
  - 使用 `defineAsyncComponent` 懒加载（每节按需加载）；
  - 带播放/重置或等价控制；
  - 提供 `p-<id>` 卡片式容器，与现有深色风格一致；
  - 不依赖外部网络资源。
- 性能：
  - 优先动画 `transform` / `opacity`，避免动画 `width/height`；
  - 用 `requestAnimationFrame`，不要用 `setInterval` 驱动逐帧；
  - 避免同屏大量并发动画。
- 可访问性：全局样式已包含 `prefers-reduced-motion` 处理，新增动画应尽量兼容。
- **双主题是硬性要求**：所有新增或改动的动画、图像、说明文字都必须同时检查深色与浅色主题。深色主题使用组件内的深色硬编码，浅色主题必须补充 `.app-root.theme-light` 覆盖（`!important`），为所有深色面板、公式列表、步骤条、读数、滑块标签、参数标签和 SVG 底色兜底，确保浅色下不残留深色块、文字对比度足够。**样式按“公共 + 学期学科”拆分**：
  - 公共外壳、通用 `.player` 面板、通用精讲/推导面板类（`.qbox`、`.qtitle`、`.formulas`、`.f-line`、`.step.active`、`.readout span`、`.sliders label`、`.picks button`、`.row` 等）、`.speed-control` 等放在 `src/theme-light.css`，新增组件复用这些类时无需重复编写；
  - 学科专属的浅色/动画覆盖只写到该学期学科自己的 css：`src/subjects/<学科>/anim/<文件名>.css`（当前 24 个学期学科各一个，统一在 `src/main.ts` 中紧跟 `theme-light.css` 之后导入），**不要再往 `src/theme-light.css` 追加学科专属规则**；新增自定义类名必须补到对应学科 css。
- 学科专属的动画/图像规范（数学函数图像、化学准确性、物理实验等）见对应学科 `AGENTS.md`。

---

## 9. UI / 样式规范（通用）

- 深色主题（默认）：
  - 页面背景 `#0b1220`
  - 卡片 `#1e293b`
  - 边框 `#334155`
  - 主色 `#3b82f6`
  - 强调文字 `#93c5fd`
- 浅色主题：
  - 通过 `html.theme-light` + `.app-root.theme-light` 启用；
  - 公共样式（页面背景、侧栏、卡片、输入框、练习标签/选项、错题本、搜索、帮助页、思维导图、通用播放器/精讲面板类）在 `src/theme-light.css`；
  - 各学期学科动画/组件专属覆盖在各自目录的 css 文件：`math/anim/math.css`、`math-2/anim/math2.css`、`math-3/anim/math3.css`、`math-4/anim/math4.css`、`physics/anim/physics.css`、`physics-2/anim/physics2.css`、`physics-3/anim/physics3.css`、`physics-4/anim/physics4.css`、`chemistry/anim/chemistry.css`、`chemistry-2/anim/chemistry2.css`、`biology/anim/biology.css`、`biology-2/anim/biology2.css`、`primary-math/anim/primary-math.css`、`primary-math-2/anim/primary-math2.css`、`junior-math/anim/junior-math.css`、`junior-biology/anim/junior-biology.css`、`junior-math-2/anim/junior-math2.css`、`junior-biology-2/anim/junior-biology-2.css`、`junior-math-3/anim/junior-math3.css`、`junior-physics-3/anim/junior-physics3.css`、`junior-biology-3/anim/junior-biology-3.css`、`junior-math-4/anim/junior-math4.css`、`junior-physics-4/anim/junior-physics4.css`、`junior-physics-5/anim/junior-physics5.css`、`junior-biology-4/anim/junior-biology-4.css`、`junior-math-5/anim/junior-math5.css`、`junior-math-6/anim/junior-math6.css`、`junior-chemistry/anim/junior-chemistry.css`、`junior-chemistry-2/anim/junior-chemistry2.css`，由 `src/main.ts` 在公共样式之后导入；
  - 覆盖各学科动画中的播放器、面板、物体、轨道、标签和 SVG 底色；学科专属覆盖规则见对应学科 `AGENTS.md` 和该学科自己的 css 文件。
- 主题选择：
  - 首页与侧栏均可选择深色 / 浅色 / 跟随系统；
  - 默认跟随系统；选择写入 `localStorage` 的 `zixue:v1:theme`；
  - “跟随系统”通过 `matchMedia('(prefers-color-scheme: light)')` 监听系统变化；
  - `index.html` 内联脚本在首屏前应用已保存/系统主题，`main.ts` 启动后再同步一次，避免闪烁。
- 学习体验：
  - 侧边栏年级下拉，默认上次年级；
  - 首页年级 chips + 学科卡片 + 「继续上次」；
  - 侧边栏搜索框，跳转 `/search?q=关键词`，搜索小节正文与题目；
  - 小节页自动生成本节目录（`##` / `###`），点击平滑滚动；
  - 字号 A- / A+（三档），写入 `localStorage` 的 `zixue:v1:font`；
  - 首页显示最近学习的 5 个小节；
  - 长页面右下角「回到顶部」。
- 动画卡片、练习卡片、导图容器风格保持一致（圆角 16px、内边距 16px）。
- 面向 iPad：
  - 触控目标足够大；
  - 内容单列、避免横向滚动；
  - 字号线 1.7 以上。
- 窄屏（≤820px）：
  - 侧栏改为顶部「目录」抽屉，默认收起；
  - 点击小节/单元/整卷/知识点后自动收起侧栏并滚到内容顶部；
  - 移动端同时只展开一个章节，重新打开目录时会定位到当前小节。
- 练习组件支持单选、多选、判断、填空、解答，以及单元过关的 `examMode`（交卷后统一判分）。
- 导图：章节页 520px 高，小节页 360px 高。

---

## 10. 已知约束与坑

1. **Windows / PowerShell**
   - 使用 `npm.cmd`，不要用 `npm`。
   - 移动/删除含 `.git` 的目录时可能遇到只读属性，需先清除只读再操作。

2. **GitHub 网络与 gh**
   - gh 已安装并登录（账号 `housonghuang`），**优先用 gh** 查看 Actions、日志、PR、Issue、API。
   - 国内访问不稳定，push 可能 443 超时；重试并加 `-c http.version=HTTP/1.1`。
   - gh 与 git 都依赖 `github.com`，网络不通时两者都无法工作。
   - 不要假设 push 一次成功，失败后检查 `git log` 与 `git status`。

3. **markmap**
   - 当前使用 0.18.x，已被标记为 deprecated（官方迁移到 `@markmap/*` 1.x）。
   - 升级时注意 `markmap-dark` 主题类名与 API 变化；浅色主题下 `MindMap` 会移除该类。
   - markmap chunk 约 705 KB（gzip 243 KB），已懒加载，仅章节/小节页加载。

4. **PWA 更新机制**
   - `vite.config.ts`：`strategies: 'injectManifest'`、`registerType: 'prompt'`、`injectRegister: null`；自定义 Service Worker 位于 `src/sw.ts`（激活时 `clients.claim()`，配合 `updateSW(true)` 触发刷新）。
   - 构建版本号取构建时的 UTC 时间（ISO 字符串，精确到毫秒），同时生成 `dist/version.json`（`{"version":"..."}`）并注入 `index.html` 的 `<meta name="app-version">`；前端通过 `src/core/version.ts` 的 `readAppVersion()` 从 meta 读取，不再把版本号打进 JS 包，避免每次构建时间变化导致主包与依赖它的懒加载 chunk 全部改名。`version.json` 用 `globIgnores` 排除在预缓存清单外，避免自引用。
   - 学科数据按“年级/学期 + 学科”拆成 24 个入口（`src/subject-entries/g1s1-math.ts`、`g1s2-math.ts`、`g9s1-chemistry.ts`、`g9s2-chemistry.ts` 等，`build.rollupOptions.input` 多入口，`preserveEntrySignatures: 'strict'`）。构建在 `dist/subjects.json` 记录各学科模块的产物 URL、大小与 gzip 大小；`src/core/subjectLoader.ts` 在应用挂载前按清单动态 `import()` 这些模块（开发/测试环境直接导入源码）。主入口 `main-*.js` 不再包含任何学科正文与题库，修改高一上数学只会改变对应的 `subject-g1s1-math-*.js`。
   - `dist/files.json` 为轻量更新清单：带内容哈希的 Vite 产物直接用 URL 作为版本，条目为 `[url, gzipSize]`；仅 `index.html`、`manifest.webmanifest`、`favicon.svg` 等稳定文件名附带 8 位 `rev`（`[url, gzipSize, rev]`）；不再计算逐文件 SHA-256 或记录 `mtime`，`audio/**`、`version.json`、`subjects.json`、`files.json`、`sw.js` 不列入。
   - 构建通过 `manualChunks` 把 `vue`/`vue-router`、`katex`/`marked`、`markmap`/`d3` 拆成稳定的 vendor chunk，懒加载 chunk 从 vendor 而不是主入口导入公共运行时；`core/storage/theme.ts` 单独成块，避免主入口改名时连带懒加载 chunk 重命名。
   - 客户端对比逻辑在 `src/core/updateManifest.ts`：`parseManifest` 校验清单、`diffManifests` 只做 URL 与 `rev` 字符串比对（带哈希 URL 相同即视为未变，无需计算任何哈希），`loadSavedManifest`/`saveManifest` 把当前页面版本的清单缓存到 `localStorage` 的 `zixue:v1:files`；`parseSubjectManifest`/`loadSavedSubjectManifest`/`saveSubjectManifest` 管理 `zixue:v1:subjects`。
   - Service Worker（`src/sw.ts`）：安装时一次性 `cache.keys()` 读取已有缓存键集合，在内存中与 `self.__WB_MANIFEST`（`vite-plugin-pwa` 注入，`dontCacheBustURLsMatching: /-/` 让带哈希资源 `revision: null`）对比，只并行下载缺失/变更文件（并发 6），不再逐条 `cacheMatch`；沿用 `workbox-precache-v2-<scope>` 缓存名与 `__WB_REVISION__` 键格式，可直接复用旧 Workbox 缓存。激活时清理不在清单中的缓存条目并接管页面；导航请求返回缓存的 `index.html`，音频使用独立的 `narration-audio` 运行时缓存（最多 80 条、180 天）。
   - 检查更新先 `fetch('version.json', { cache: 'no-store' })` 对比版本号：一致立即提示“已是最新版本”，不下载 `sw.js`；不同时再取 `files.json` 对比本地清单，提示“需更新 N 个文件（约 X KB）”，然后才调用 `registration.update()`。`version.json` 请求 4 秒超时，`files.json` 6 秒超时；Service Worker 安装中最多等待 60 秒并显示预计下载量，超时才提示“正在后台下载”。
   - 页面通过 `src/core/version.ts` 的 `APP_VERSION_TEXT` 在侧边栏“检查更新”下方和帮助页显示当前版本（按设备时区格式化为 `YYYY-MM-DD HH:mm`）。
   - `App.vue` 通过 `virtual:pwa-register` 手动注册；新版本就绪时顶部显示「发现新版本 / 点击刷新」，点击调用 `updateSW(true)` 后重载。
   - 每小时以及页面重新可见时检查一次更新（先对比 `version.json`，同一时间只保留一个 `registration.update()` 请求）。
   - 手动检查带超时：iPad 独立 PWA 上 `registration.update()` 偶尔会长时间不返回，不能无限等待；超时后提示“已转入后台检查”，不误报“已是最新版本”。新版本若仍在 `installing`，会持续显示“正在下载”，完成后自动刷新。
   - iPad 上若仍显示旧版：彻底关闭 App 再打开，或到「设置 → Safari → 高级 → 网站数据」清除本站数据。
   - 图标已更新为“打开的书本 + 四色逐级上升学科柱”，体现跨年级、跨学科自学；浏览器 favicon 源文件为 `public/favicon.svg`（换名以绕过浏览器对旧 `icon.svg` 的 favicon 缓存），另有 `pwa-192x192.png`、`pwa-512x512.png`、`pwa-maskable-512x512.png` 与 `apple-touch-icon.png`（iOS 主屏幕图标）；manifest 只登记 PNG 图标，`index.html` 同时登记 `favicon.svg`、PNG 备用图标与 `apple-touch-icon`。

5. **练习安全**
   - 当前判题在前端，答案随 JS 下发，不能防止查看源码。
   - 若未来上线考试/成绩功能，必须把 `answer` 移到服务端。

6. **不要在构建中做类型检查**
   - `npm run build` 只运行 `vite build`；`vue-tsc` 作为可选检查，避免阻塞发布。

7. **不要提交**
   - `node_modules/`、`dist/`、`*.zip`（已在 `.gitignore`）。

---

## 11. 当前状态（通用）

- 各学科章节/题量/动画/导图/题库/整卷细节见对应学科 `AGENTS.md` 的「当前状态」。
- 化学（九年级上，人教版 2024）：绪论 + 7 单元共 8 章 19 节，427 题（练习 352 + 单元过关 75，含 24 道多问综合题、108 道重点题型），19 个专属交互动画实验台 + 19 个小节例题精讲（82 页，含「物质组成的表示」「碳的氧化物」两个 7 页旗舰精讲，对标高一上化学「铁三角」「铁的化合物与酸碱盐」），共 38 个动画 key；8 张章节导图 + 19 张小节导图；常考题型参考广东中考及广州、深圳中考与各地市模拟/名校期中期末；内部 id `junior-chemistry`，入口 `src/subject-entries/g9s1-chemistry.ts`。
- 化学（九年级下，人教版 2024）：第八单元至第十一单元共 4 章 11 节（金属和金属材料、溶液、常见的酸、碱、盐、化学与社会），252 题（练习 212 + 单元过关 40，含 12 道多问综合题、72 道重点题型），11 个专属交互动画实验台 + 11 个小节例题精讲（50 页，含「常见的酸和碱」「常见的盐」两个 7 页旗舰精讲，对标高一上化学「铁三角」「铁的化合物与酸碱盐」），共 22 个动画 key；4 张章节导图 + 11 张小节导图；常考题型参考广东中考及广州、深圳中考与各地市模拟/名校期中期末；内部 id `junior-chemistry-2`，入口 `src/subject-entries/g9s2-chemistry.ts`。
- 高中数学（高二上，选择性必修第一册）：3 章 13 节，153 题（练习 117 + 章末综合 6 + 单元过关 30，含 39 道重点题型），13 个通用例题精讲（每节 4 页，共 52 页，内嵌 `CoachFigure` 动态示意图），共 13 个动画 key；3 张章节导图 + 13 张小节导图；内部 id `math-3`，入口 `src/subject-entries/g2s1-math.ts`。
- 高中数学（高二下，选择性必修第二、三册）：5 章 18 节，222 题（练习 162 + 章末综合 10 + 单元过关 50，含 72 道重点题型），18 个通用例题精讲（每节 4 页，共 72 页，内嵌 `CoachFigure` 动态示意图），共 18 个动画 key；5 张章节导图 + 18 张小节导图；内部 id `math-4`，入口 `src/subject-entries/g2s2-math.ts`。
- 化学（高二上，选择性必修第一册）：4 章 14 节，194 题（练习 154 + 单元过关 32 + 综合 8，全部精讲配套与拔高带重点题型），14 个专属交互实验台（Chem3Lab，14 个动画 key）+ 14 个通用例题精讲（ChemCoach，56 页），4 张章节导图 + 14 张小节导图；内部 id `chemistry-3`，入口 `src/subject-entries/g2s1-chemistry.ts`。
- 化学（高二下，选择性必修第二、三册）：8 章 19 节，289 题（练习 209 + 单元过关 64 + 综合 16），19 个专属交互实验台（Chem4Lab，19 个动画 key）+ 19 个通用例题精讲（ChemCoach，76 页），8 张章节导图 + 19 张小节导图；内部 id `chemistry-4`，入口 `src/subject-entries/g2s2-chemistry.ts`。
- 化学（高一下，必修第二册）：4 章 12 节（硫和氮、无机非金属材料、化学反应与能量、有机化合物、可持续发展），208 题（练习 176 + 单元过关 32，含 8 道多问综合题、56 道重点题型），5 个专用动画组件（8 个动画 key）+ 12 个通用例题精讲（48 页），4 张章节导图 + 12 张小节导图；内部 id `chemistry-2`，入口 `src/subject-entries/g1s2-chemistry.ts`。
- 物理（高一下，人教版必修第二、三册）：9 章 44 节（必修二 4 章 22 节 + 必修三 5 章 22 节），559 题（练习 469 + 单元过关 90，含 155 道重点题型），88 个动画 key（含 `EmLab` / `EmCoach` / `EmFigure`），9 张章节导图 + 44 张小节导图；内部 id `physics-2`，入口 `src/subject-entries/g1s2-physics.ts`。
- 物理（高二下，人教版选择性必修第二、三册）：10 章 41 节，531 题（练习 431 + 单元过关 100，含 164 道重点题型），41 个互动演示台 + 41 个例题精讲（共 123 页精讲、82 个动画 key），10 张章节导图 + 41 张小节导图；内部 id `physics-4`，入口 `src/subject-entries/g2s2-physics.ts`。
- 物理（高二上，人教版选择性必修第一册）：4 章 27 节，321 题（练习 281 + 单元过关 40，含 17 道拔高多问综合题、81 道重点题型），27 个互动演示台 + 27 个例题精讲（共 81 页精讲、54 个动画 key），4 张章节导图 + 27 张小节导图；内部 id `physics-3`，入口 `src/subject-entries/g2s1-physics.ts`。
- 生物（高一下，必修第二册《遗传与进化》）：6 章 18 节，366 题（练习 306 + 单元过关 60，含 18 道多问综合题、78 道重点题型），17 个专用动画组件（18 个动画 key）+ 18 个通用例题精讲（72 页），6 张章节导图 + 18 张小节导图；内部 id `biology-2`，入口 `src/subject-entries/g1s2-biology.ts`。
- 生物（高二上，选择性必修第一册）：5 章 18 节，248 题（练习 198 + 单元过关 40 + 综合 10，含 90 道重点题型），18 个专属交互实验台（Bio3Lab，18 个动画 key）+ 18 个通用例题精讲（BioCoach，72 页），5 张章节导图 + 18 张小节导图；内部 id `biology-3`，入口 `src/subject-entries/g2s1-biology.ts`。
- 生物（高二下，选择性必修第二、三册）：8 章 27 节，377 题（练习 297 + 单元过关 64 + 综合 16，含 135 道重点题型），27 个专属交互实验台（Bio4Lab，27 个动画 key）+ 27 个通用例题精讲（BioCoach，108 页），8 张章节导图 + 27 张小节导图；内部 id `biology-4`，入口 `src/subject-entries/g2s2-biology.ts`。
- 生物（七年级上，人教版 2024）：7 章 20 节，411 题（练习 341 + 单元过关 70，含 21 道多问综合题、87 道重点题型），20 个专用交互动画组件 + `JuniorBioCoach`（20 节 × 4 页 = 80 页精讲），共 40 个动画 key；7 张章节导图 + 20 张小节导图；内部 id `junior-biology`，入口 `src/subject-entries/g7s1-biology.ts`。
- 生物（七年级下，人教版 2024）：7 章 18 节（第五章整章不分节），379 题（练习 309 + 单元过关 70，含 21 道多问综合题、79 道重点题型），18 个专用交互动画组件 + `JuniorBio2Coach`（18 节 × 4 页 = 72 页精讲），共 36 个动画 key；7 张章节导图 + 18 张小节导图；内部 id `junior-biology-2`，入口 `src/subject-entries/g7s2-biology.ts`。
- 生物（八年级上，人教版 2024）：4 章 13 节，260 题（练习 220 + 单元过关 40，含 12 道多问综合题、56 道重点题型），13 个专用交互动画组件 + `JuniorBio3Coach`（13 节 × 4 页 = 52 页精讲），共 26 个动画 key；4 张章节导图 + 13 张小节导图；内部 id `junior-biology-3`，入口 `src/subject-entries/g8s1-biology.ts`。
- 生物（八年级下，人教版 2024）：4 章 13 节（第六单元 生命的延续和发展），260 题（练习 220 + 单元过关 40，含 12 道多问综合题、56 道重点题型），13 个专用交互动画组件 + `JuniorBio4Coach`（13 节 × 4 页 = 52 页精讲），共 26 个动画 key；4 张章节导图 + 13 张小节导图；内部 id `junior-biology-4`，入口 `src/subject-entries/g8s2-biology.ts`。
- 初中数学（七年级上，人教版 2024）：6 章 34 节，452 题，8 个专属交互动画组件（`NumberLineLab`、`RationalBasicsLab`、`RationalOpsLab`、`AlgebraLab`、`PolyLab`、`EquationLab`、`GeometryLab`、`SolidMotionLab`，共 29 个动画 key，原有 4 个实验台已补齐 SVG 动态图解）+ 34 个通用例题精讲（每页内嵌 CoachFigure 动态示意图，共 136 页），合计 63 个动画入口；每个小节至少 1 个专属交互动画；内部 id `junior-math`，入口 `src/subject-entries/g7s1-math.ts`。
- 初中数学（七年级下，人教版 2024）：6 章 32 节，437 题（练习 377 + 单元过关 60，含 25 道多问综合题、128 道重点题型），6 个专属交互动画实验台（LinesLab / RealLab / CoordinateLab / SystemLab / InequalityLab / DataLab，共 32 个专题动画 key）+ 32 个通用例题精讲（每页内嵌 CoachFigure 动态示意图，共 128 页），合计 64 个动画入口；6 张章节导图 + 32 张小节导图；内部 id `junior-math-2`，入口 `src/subject-entries/g7s2-math.ts`。
- 初中数学（八年级上，人教版 2024）：6 章 33 节，441 题（练习 381 + 单元过关 60，含 18 道多问综合题、132 道重点题型），6 个专属交互动画实验台（TriangleLab / CongruentLab / AxisLab / PolyLab / FactorLab / FractionLab，共 33 个专题动画 key）+ 33 个通用例题精讲（每页内嵌 CoachFigure 动态示意图，共 132 页），合计 66 个动画入口；6 张章节导图 + 33 张小节导图；内部 id `junior-math-3`，入口 `src/subject-entries/g8s1-math.ts`。
- 初中物理（八年级上，人教版）：6 章 32 节（26 节新授 + 6 节专题），366 题（练习 306 + 单元过关 60，含 18 道多问综合题、96 道重点题型），6 个章节交互实验台（32 个模式动画 key）+ 32 个例题精讲入口（26 个 `LessonCoach` + 6 个内嵌交互实验台的 `TopicCoach`，共 102 页精讲），共 64 个动画 key / 8 个组件；6 张章节导图 + 32 张小节导图；内部 id `junior-physics-3`，入口 `src/subject-entries/g8s1-physics.ts`。
- 初中数学（八年级下，人教版 2024）：6 章 33 节，441 题（练习 381 + 单元过关 60，含 18 道多问综合题、132 道重点题型），6 个专属交互动画实验台（RadicalLab / PythagorasLab / QuadLab / FunctionLab / LinearLab / StatsLab，共 33 个专题动画 key）+ 33 个通用例题精讲（每页内嵌 CoachFigure 动态示意图，共 132 页），合计 66 个动画入口；6 张章节导图 + 33 张小节导图；内部 id `junior-math-4`，入口 `src/subject-entries/g8s2-math.ts`。
- 初中物理（八年级下，人教版）：6 章 26 节（20 节新授 + 6 节专题），312 题（练习 252 + 单元过关 60，含 18 道多问综合题、78 道重点题型），6 个章节交互实验台（26 个模式动画 key）+ 26 个例题精讲入口（20 个 `LessonCoach` + 6 个内嵌交互实验台的 `TopicCoach`，共 84 页精讲），共 52 个动画 key / 8 个组件；6 张章节导图 + 26 张小节导图；内部 id `junior-physics-4`，入口 `src/subject-entries/g8s2-physics.ts`。
- 初中数学（九年级上，人教版 2024）：6 章 29 节，397 题（练习 337 + 单元过关 60，含 18 道多问综合题、116 道重点题型），6 个专属交互动画实验台（QuadraticLab / QuadFuncLab / InverseLab / RotateLab / CircleLab / CircleLineLab，共 29 个专题动画 key；函数类实验台接入等比例坐标、缩放/平移/悬停/适应图像与曲线截断）+ 29 个通用例题精讲（每页内嵌 CoachFigure 动态示意图，共 116 页），合计 58 个动画入口；6 张章节导图 + 29 张小节导图；内部 id `junior-math-5`，入口 `src/subject-entries/g9s1-math.ts`。
- 初中物理（九年级全一册，人教版）：10 章 30 节（20 节新授 + 10 节专题），400 题（练习 300 + 单元过关 100，含 40 道多问综合题、90 道重点题型），1 个统一交互动画实验台（`PhysicsLab`，30 个模式动画 key）+ 100 页例题精讲（20 个 `LessonCoach` + 10 个 `TopicCoach`），共 60 个动画 key / 3 个组件；10 张章节导图 + 30 张小节导图；章节 `gradeIds` 同时归属 `g9s1` 与 `g9s2`，内部 id `junior-physics-5`，入口 `src/subject-entries/g9s1-physics.ts`。
- 初中数学（九年级下，人教版 2024）：4 章 17 节，239 题（练习 199 + 单元过关 40，含 12 道多问综合题、68 道重点题型），4 个专属交互动画实验台（SimilarLab / TrigLab / ViewModelLab / ProbabilityLab，共 17 个专题动画 key）+ 17 个通用例题精讲（每页内嵌 CoachFigure 动态示意图，共 68 页），合计 34 个动画入口；4 张章节导图 + 17 张小节导图；内部 id `junior-math-6`，入口 `src/subject-entries/g9s2-math.ts`。
- 小学数学（六年级下，人教版 2024 审定）：6 个单元 31 节，519 题，15 个动画组件（23 个专属动画 key，其中 `ReviewLab` 覆盖统计与概率、数学思考、综合与实践 3 节；`ProportionLab` 增加比例基本性质与解比例；`CylinderConeLab` 7 标签页）+ 31 个通用例题精讲（每页内嵌 CoachFigure 动态示意图，共 138 页），合计 54 个动画入口；每个小节至少 1 个专属交互动画；6 张章节导图 + 31 张小节导图；内部 id `primary-math-2`，入口 `src/subject-entries/g6s2-math.ts`。
- 年级：支持 **六年级上册（g6s1）、六年级下册（g6s2）、七年级上册（g7s1）、七年级下册（g7s2）、八年级上册（g8s1）、八年级下册（g8s2）、九年级上册（g9s1）、九年级下册（g9s2）** 和高中各学期；默认 **高一上（g1s1）**，界面只显示有内容的年级；自动记住上次年级与科目。
- 小节结构：思维导图 + 正文（含易错/高考考点）+ 练习；多数小节配动画；化学附录 3 节为纯查阅资料。
- 错题本：答错自动收录，支持筛选、标记掌握、去重做、导出/导入备份。
- 单元过关：有 2 道以上综合题的章节自动升级为章节整卷，否则回退到 10 题短测；小学数学全部使用 10 题短测；单元卷按 80% 通过，成绩按百分制记录。
- 整卷限时训练：各学科题量/时长/结构/分值/达标线见对应学科 `AGENTS.md`。
- 知识点标签：每题自动继承小节标签；搜索可按知识点命中；错题本按未掌握错题统计“薄弱知识点”并可点击筛选。
- 符号键盘：化学、物理、数学分别使用对应学科键盘；其他学科不显示键盘。
- 知识点总览：按章节/小节列出知识点和题量；点击知识点搜题，点击错题数直达错题本筛选。
- 使用说明：首页与侧边栏入口；说明本机存储、数据丢失场景、错题本导出、iPad/安卓/桌面安装到主屏幕、学习流程与常见问题。
- 学习体验：搜索、本节目录、字号调节、最近学习、回到顶部；窄屏首页“最近学习”只显示最近 1 条，点“更多”展开，避免占用过多纵向空间。
- 主题：首页与侧边栏均可选深色 / 浅色 / 跟随系统；**默认跟随系统**，选择写入 `zixue:v1:theme`，下次进入自动恢复；首屏在 `index.html` 内联脚本中提前应用主题，避免闪白/闪黑；浅色主题通过 `html.theme-light` + 公共 `theme-light.css` 覆盖页面、侧栏、练习、导图、使用说明，各学期学科动画专属覆盖分文件放在各自 `anim/*.css`。
- 版本更新：构建时生成 `version.json`（内容为 UTC 构建时间）、`subjects.json`（27 个“年级/学期 + 学科”数据模块 URL）和轻量 `files.json`（带哈希资源以 URL 为版本，稳定文件附带 8 位 rev，不再计算逐文件 SHA-256 或记录时间戳），构建时间同时写入 `index.html` 的 `<meta name="app-version">`，不进入 JS 包；侧边栏“检查更新”下方与帮助页显示当前版本（本地时间 `YYYY-MM-DD HH:mm`）。更新时 Service Worker 一次读取缓存键集合做内存比对，只下载新增或变更的学科数据模块、动画 chunk 等，其余全部复用缓存；修改高一上数学通常只下载该学科数据模块与 `index.html`。点“检查更新”先请求很小的 `version.json` 对比版本：一致立即提示“已是最新版本”，不下载 `sw.js`；不同再对比本地与远端文件清单，提示需更新文件数与预计下载大小。音频仅在点击播放时下载并运行时缓存。Service Worker 下载中显示“正在下载”，完成后自动刷新；超时才转后台检查与顶部横幅提示。手动检查与“回到前台/每小时”自动检查复用同一个 update 请求，避免 iPad 上重复请求排队。顶部“发现新版本”横幅仍保留。
- 学科顺序：高中数学 → 物理 → 化学 → 生物 → 小学六上数学 → 小学六下数学 → 初中七上数学 → 初中七上生物 → 初中七下数学 → 初中七下生物 → 初中八上数学 → 初中八上物理 → 初中八下数学 → 初中八下物理 → 初中九上数学 → 初中九下数学；高一下显示数学、物理、化学、生物（`biology-2`）；六年级上册只显示小学数学上册，六年级下册只显示小学数学下册，七年级上册显示 `junior-math` 与 `junior-biology`，七年级下册显示 `junior-math-2` 与 `junior-biology-2`，八年级上册显示 `junior-math-3`、`junior-physics-3` 与 `junior-biology-3`，八年级下册显示 `junior-math-4`、`junior-physics-4` 与 `junior-biology-4`，九年级上册显示 `junior-math-5`、`junior-physics-5` 与 `junior-chemistry`，九年级下册显示 `junior-math-6`、`junior-physics-5` 与 `junior-chemistry-2`（数学学科名为“数学”，物理、生物、化学学科名分别为“物理”“生物”“化学”）。
- 部署：GitHub Pages 自动部署正常。

---

## 12. Backlog（通用待办）

- [x] 深色 / 浅色 / 跟随系统主题（默认跟随系统；首页与侧栏选择、记忆、首屏预应用、动画与使用说明浅色覆盖）。
- [x] 侧边栏“检查更新”（主动检查并自动更新）、窄屏最近学习折叠。
- [x] 错题本（localStorage，版本化 + 导出/导入）。
- [x] 单元过关（章节小整卷 + 10 题短测回退，成绩百分制）。
- [x] 整卷限时训练（跨章节、3:5:2 难度、含综合大题、自评）。
- [x] 章节单元过关整卷化（有综合题的章节）。
- [x] 知识点标签、按标签搜题、错题本薄弱知识点统计。
- [x] 知识点总览页（章节/小节 + 题量 + 错题直达）。
- [x] 使用说明/帮助页（本机存储风险、PWA 安装、学习流程、FAQ）。
- [x] 搜索、最近学习、页内目录、字号、回到顶部。
- [ ] 错题间隔复习与掌握度分级。
- [ ] 更多拔高题、图像题、流程图。
- [ ] 可核实的年份/卷别真题。
- [ ] 收藏。
- [ ] 练习后端化（题库、判题、统计、账号）。
- [x] PWA 图标重设计（书本 + 四色学科柱），补齐 PNG 与 iOS `apple-touch-icon`。
- [ ] 如需国内加速：迁移到 Gitee + EdgeOne Pages / 国内对象存储。
- [ ] markmap 升级到 `@markmap/*` 1.x。

各学科专属待办见对应学科 `AGENTS.md`。

---

## 13. 变更检查清单

提交前确认：

- [ ] 已阅读并遵守对应学科目录的 `AGENTS.md`（改到学科内容/动画时）。
- [ ] `npm.cmd run build` 通过。
- [ ] `npm.cmd run test:coverage` 通过（全局四项覆盖率 ≥ 80%；大更新或明确要求全量时）。
- [ ] 本次改动的逻辑文件已补充测试，pre-commit 的 `check:changed-coverage` 通过。
- [ ] 新增/修改的 `lessonId` 已同步题库、`lessonMindmaps.ts`、`extraAnims`。
- [ ] 新增章节已确认 `gradeId`（缺省高一上），且所有链接带 `gradeId`。
- [ ] 新小节已配练习题（附录类纯查阅小节除外）。
- [ ] 小节正文已使用合并后的 `### 典型题型与典型例题`，无 `示例：` 与 `典型例题` 重复；新增素材已优先加入例题精讲或配套练习。
- [ ] 新增/修改的例题讲解、题库解析、动画步骤与语音讲稿按学生认知顺序分步书写，不跳步、不提前抛结论或打乱推导顺序。
- [ ] 学科事实 / 化学式 / 方程式 / 化合价准确。
- [ ] 新增动画已用 `defineAsyncComponent` 懒加载。
- [ ] 支持播放功能的动画已接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`，具备 `0.2× / 0.5× / 1× / 2×` 倍速（详见第 8 节强制规范）。
- [ ] 难度 `difficulty` 与可判分 `autoGradable` 已标注。
- [ ] `examMode` 下单题提交被禁用，只有交卷后统一判分。
- [ ] localStorage 新键带 `v1:` 前缀，并考虑迁移。
- [ ] 深色主题与 iPad 布局正常。
- [ ] 浅色主题：公共规则在 `src/theme-light.css`，学期学科专属规则写在对应 `src/subjects/<学科>/anim/*.css`，未往公共 css 追加学科规则。
- [ ] 未提交 `node_modules` / `dist` / `coverage` / `*.zip`。
- [ ] commit message 使用中文 + 前缀（`feat:` / `content:` / `fix:` / `ci:`）。
- [ ] **只提交到本地；推送 GitHub 前已询问用户并得到明确同意。**

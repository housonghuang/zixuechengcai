# AGENTS.md

本文件面向在此仓库工作的 AI Agent 与开发者，记录项目目标、架构约定、内容规范、开发规则和已知约束。修改代码或内容前请先通读。

---

## 1. 项目定位

**自学成才**（仓库名 `zixuechengcai`）是一个面向小学、初中到高中的**多学科可视化学习资料站**。

- 使用者：家长在 PC 上制作内容，孩子在 **iPad** 上阅读、做题。
- 当前内容：**高中数学、高中物理、高中化学、高中生物、小学六年级数学、初中七年级（初一）数学**；高中数学 5 章 29 节、物理 4 章 23 节、化学 4 章 + 附录 21 节、生物（必修第一册）6 章 19 节、小学数学（人教版 2024 六上）9 个单元/实践 31 节、六下 6 个单元 31 节、初中数学（人教版 2024 七上 / 初一上册）6 章 34 节。
- 形态：静态站点 + PWA，可“添加到主屏幕”当 App 用。
- 长期计划：错题间隔复习、更多真题/流程题、学习统计，可能引入后端同步（目前练习与记录均为本地）。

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
├─ subjects/
│  ├─ biology/
│  │  ├─ index.ts               # 学科元信息 + 章节 + 动画/题库注册
│  │  ├─ content.ts             # 人教版必修第一册 6 章 19 节正文
│  │  ├─ exercises.ts           # 基础题库（每节 4 题）
│  │  ├─ exercisesExtra.ts      # 中档题库（每节 3 题）
│  │  ├─ exercisesMore.ts       # 多选与填空（每节 2 多选 + 1 填空）
│  │  ├─ exercisesHard.ts       # 拔高题库（每节 2 题）
│  │  ├─ exercisesComprehensive.ts # 多问综合题（每章 3 道，共 18 道）
│  │  ├─ unitExercises.ts       # 6 章各 10 题单元过关
│  │  ├─ tags.ts                # 知识点标签（小节/章节）
│  │  ├─ mindmaps.ts            # 章节导图
│  │  ├─ lessonMindmaps.ts      # 小节导图
│  │  └─ anim/                  # 16 个生物动画组件（对应 19 个小节）
│  ├─ chemistry/
│  │  ├─ index.ts               # 学科元信息 + 章节 + 动画注册 + 附加动画映射
│  │  ├─ content.ts             # 章节与小节正文（Markdown）
│  │  ├─ reactions.ts           # ReactionPlayer 的反应数据
│  │  ├─ equations.ts           # 离子/普通方程式对照（默认离子）
│  │  ├─ exercises.ts           # 按 lessonId 组织的题库（基础）
│  │  ├─ exercisesExtra.ts      # 补充题库（中档为主）
│  │  ├─ exercisesMore.ts       # 扩充题库（多选、实验、计算）
│  │  ├─ exercisesHard.ts       # 中高难度题库（拔高）
│  │  ├─ exercisesComprehensive.ts # 高考题型多问综合题
│  │  ├─ chapterExercises.ts    # 按 chapterId 组织的单元过关练习
│  │  ├─ tags.ts                # 知识点标签（按小节继承）
│  │  ├─ mindmaps.ts            # 按 chapterId 组织的章节导图
│  │  ├─ lessonMindmaps.ts      # 按 lessonId 组织的小节导图
│  │  ├─ types.ts               # 化学专用类型（Species / Transfer / Reaction）
│  │  └─ anim/                  # 化学动画组件
│  ├─ math/
│  │  ├─ index.ts               # 学科元信息 + 章节 + 动画/题库注册
│  │  ├─ content.ts             # 5 章 29 节正文（Markdown + KaTeX）
│  │  ├─ exercises.ts           # 基础/中档题库
│  │  ├─ exercisesMore.ts       # 专题扩充题库
│  │  ├─ exercisesMore2.ts      # 拔高/高考强化题库
│  │  ├─ exercisesComprehensive.ts # 多问综合题（第一批）
│  │  ├─ exercisesComprehensive2.ts # 多问综合题（第二批）
│  │  ├─ unitExercises.ts       # 章节单元过关
│  │  ├─ mindmaps.ts            # 章节导图
│  │  ├─ lessonMindmaps.ts      # 小节导图
│  │  ├─ tags.ts                # 知识点标签
│  │  └─ anim/                  # 数学动画（27 个：函数/韦恩图/单位圆/三角/推导/精讲等）
│  ├─ primary-math/
│  │  ├─ index.ts               # 人教版小学六上：章节 + 动画/题库注册
│  │  ├─ content.ts             # 9 个单元/实践、31 节正文
│  │  ├─ exercises.ts           # 确定位置/分数乘除法/负数题库
│  │  ├─ exercisesMore.ts       # 圆/百分数/综合实践/复习题库
│  │  ├─ exercisesComprehensive.ts # 综合应用与多问解答
│  │  ├─ unitExercises.ts       # 9 个单元各 10 题
│  │  ├─ mindmaps.ts            # 章节导图
│  │  ├─ lessonMindmaps.ts      # 小节导图
│  │  ├─ tags.ts                # 知识点标签
│  │  └─ anim/                  # 12 个小学动画
│  ├─ primary-math-2/
│  │  ├─ index.ts               # 人教版小学六下：章节 + 动画/题库注册
│  │  ├─ content.ts             # 6 个单元、31 节正文
│  │  ├─ exercises.ts           # 负数/百分数二/圆柱圆锥题库
│  │  ├─ exercisesMore.ts       # 比例/鸽巢/整理复习题库
│  │  ├─ exercisesComprehensive.ts # 综合应用与多问解答
│  │  ├─ unitExercises.ts       # 6 个单元各 10 题
│  │  ├─ mindmaps.ts / lessonMindmaps.ts / tags.ts
│  │  └─ anim/                  # 5 个下册新动画（另复用负数、鸽巢）
│  ├─ junior-math/              # 人教版初中七年级上册（初一上册）数学
│  │  ├─ index.ts               # 学科元信息 + 章节 + 动画/题库注册（gradeId: g7s1）
│  │  ├─ content.ts             # 6 章 34 节正文（Markdown + KaTeX）
│  │  ├─ exercises.ts           # 基础题库（每节 3 题：单选/填空/判断）
│  │  ├─ exercisesMore.ts       # 中档题库（每节 3 题，含多选）
│  │  ├─ exercisesHard.ts       # 拔高题库（每节 1 题）
│  │  ├─ exercisesComprehensive.ts # 多问综合题（18 道，每章 3 道）
│  │  ├─ unitExercises.ts       # 6 章各 10 题单元过关
│  │  ├─ tags.ts / mindmaps.ts / lessonMindmaps.ts
│  │  └─ anim/                  # 6 个交互组件（NumberLineLab / RationalOpsLab / AlgebraLab / PolyLab / EquationLab / GeometryLab），通过 initialTab 复用为 25 个动画 key
│  └─ physics/
│     ├─ index.ts               # 学科元信息 + 章节 + 动画/题库注册
│     ├─ content.ts             # 4 章 23 节正文
│     ├─ exercises.ts           # 基础题库
│     ├─ exercisesMore.ts       # 中高难度
│     ├─ exercisesMore2.ts      # 第二批高考改编
│     ├─ exercisesMore3.ts      # 第三批图像/追及/实验综合
│     ├─ exercisesMore4.ts      # 第四批多过程/连接体/传送带
│     ├─ exercisesMore5.ts      # 第五批多问综合大题
│     ├─ exercisesMore6.ts      # 第六批力学综合多问大题
│     ├─ unitExercises.ts       # 单元过关
│     ├─ tags.ts                # 知识点标签（按小节继承）
│     ├─ mindmaps.ts            # 章节导图
│     ├─ lessonMindmaps.ts      # 小节导图
│     └─ anim/                  # 物理动画
├─ router/index.ts
├─ App.vue                      # 侧边栏 + 主内容
├─ main.ts
├─ style.css
└─ theme-light.css             # 浅色主题覆盖样式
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

## 6. 内容规范（数学 / 物理 / 化学 / 生物 / 初中数学）

### 6.1 内容定位

- 教材：**人教版高中数学必修第一册、物理必修第一册、化学必修第一册、生物必修第一册《分子与细胞》；人教版（2024 审定）小学数学六年级上册、下册；人教版（2024）初中数学七年级上册（初一上册）**。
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

### 6.2 写作要求

- 中文表述，简洁、准确，面向高中生。
- 化学式使用 Unicode 上下标：`H₂O`、`Fe²⁺`、`SO₄²⁻`；化学、物理题目与正文不使用 LaTeX。
- **只有数学正文使用 KaTeX**：行内 `$...$`、块级 `$$...$$`；数学题目文本仍用 Unicode 符号，保证判分稳定。
- **离子反应默认展示离子方程式**，并提供“显示普通方程式”按钮切换。
- 实现方式：`LessonView` 在 `marked` 渲染后，把正文中出现的分子方程式替换为内联 `.eq-pair` 元素（`data-ionic` / `data-molecular`），整节共用一个切换按钮；数据写在 `subjects/chemistry/equations.ts`。
- 正文中必须出现与 `equations.ts` 里 `molecular` **完全一致**的方程式文本，才会被内联替换。
- 动画中的反应方程式若同时提供 `equation`（离子）与 `molecularEquation`（普通），`ReactionPlayer` 会默认显示离子方程式并带切换按钮。
- 重点、易错、高考考点必须显式标出（`> ⚠️` / `> 🎯`）。
- 方程式注意条件（Δ、催化剂、浓/稀）、配平、气体/沉淀符号。
- **不确定的化学事实不要写**；宁可少写，不能写错。

### 6.3 化学准确性红线（高频易错）

- `Na₂O₂` 中氧为 **-1 价**，不是碱性氧化物。
- **Fe 不与碱反应**；Al 才与碱反应。
- 干燥的 `Cl₂` **不漂白**，漂白的是 `HClO`。
- `22.4 L/mol` 只适用于**标准状况下的气体**。
- `Fe₃O₄` 是**纯净物**（FeO·Fe₂O₃），与酸生成 Fe²⁺ 和 Fe³⁺。
- Fe 与稀硝酸的产物取决于**量**：酸过量 → Fe³⁺；Fe 过量 → Fe²⁺。
- 检验 Fe²⁺ 必须先用 KSCN 排除 Fe³⁺ 干扰。
- 容量瓶**不能直接溶解**固体；定容俯视偏高、仰视偏低。
- 电解质/非电解质必须是**化合物**；单质和混合物既不是电解质也不是非电解质。

### 6.4 化学章节与 lessonId（**不要随意改名**）

`lessonId` 是练习题、小节导图、附加动画的关联键，改名会导致内容丢失。

| chapterId | lessonId |
|---|---|
| `ch1` | `classification`、`ions`、`redox` |
| `ch2` | `sodium`、`sodium-amount`、`chlorine`、`chlorine-water`、`flame-test`、`mol`、`solution-prep` |
| `ch3` | `iron-triangle`、`iron-acid-base`、`feoh2`、`iron-experiment`、`metals` |
| `ch4` | `atom`、`periodic-law`、`bond` |
| `appendix` | `periodic-table`、`element-names`、`atomic-mass`（无练习） |

若确需改名，必须同步更新：`exercises.ts`、`lessonMindmaps.ts`、`chemistry/index.ts` 中的 `extraAnims`。

### 6.5 物理章节与 lessonId

| chapterId | lessonId |
|---|---|
| `p1` | `particle`、`time-displacement`、`velocity`、`acceleration` |
| `p2` | `paper-tape`、`velocity-time`、`displacement-time`、`motion-images`、`pursuit`、`free-fall` |
| `p3` | `gravity-elastic`、`hooke-law`、`friction`、`force-composition`、`force-experiment`、`equilibrium` |
| `p4` | `newton-first`、`newton-second`、`newton-second-applications`、`acceleration-experiment`、`newton-third`、`weightlessness`、`newton-laws-comprehensive` |

### 6.6 数学章节与 lessonId

| chapterId | lessonId |
|---|---|
| `m1` | `sets`、`set-relations`、`set-operations`、`logic`、`set-parameter` |
| `m2` | `inequality`、`basic-inequality`、`inequality-application`、`quadratic-inequality`、`quadratic-function` |
| `m3` | `function-concept`、`function-representation`、`monotonicity`、`parity`、`power-function`、`function-comprehensive`、`function-symmetry` |
| `m4` | `exponential`、`logarithm`、`exp-log-compare`、`function-application`、`zero-parameter` |
| `m5` | `angle-radian`、`trig-concept`、`induction`、`trig-graph`、`trig-identity`、`trig-transform`、`trig-comprehensive` |

### 6.6b 初中数学（初一上册）章节与 lessonId

初中数学内部学科 id 为 `junior-math`，显示名“数学”，全部章节属于七年级上学期 `g7s1`。教程按人教版（2024）七年级上册 6 章 34 节组织，正文使用 KaTeX，题目文本使用 Unicode。

| chapterId | lessonId |
|---|---|
| `jm1`（有理数） | `jm-positive-negative`、`jm-rational`、`jm-number-line`、`jm-opposite-absolute`、`jm-compare`、`jm-topic-number-line` |
| `jm2`（有理数的运算） | `jm-add-sub`、`jm-mul-div`、`jm-power`、`jm-mixed-ops`、`jm-scientific`、`jm-topic-ops` |
| `jm3`（代数式） | `jm-algebraic-expr`、`jm-algebraic-value`、`jm-topic-algebra` |
| `jm4`（整式的加减） | `jm-monomial`、`jm-like-terms`、`jm-bracket`、`jm-topic-poly` |
| `jm5`（一元一次方程） | `jm-equation-concept`、`jm-equation-property`、`jm-solve-merge`、`jm-solve-bracket`、`jm-solve-denominator`、`jm-word-basic`、`jm-word-sales`、`jm-topic-equation` |
| `jm6`（几何图形初步） | `jm-solid-plane`、`jm-point-line-body`、`jm-line-segment`、`jm-angle`、`jm-angle-compare`、`jm-complement`、`jm-topic-geometry` |

- 题库：`exercises.ts`（基础，每节 3 题）、`exercisesMore.ts`（中档，每节 3 题）、`exercisesHard.ts`（拔高，每节 1 题）、`exercisesComprehensive.ts`（多问综合 18 道，每章 3 道，`type: 'short'`、不设 `autoGradable`、题干含 `（1）`）、`unitExercises.ts`（每章 10 题），题目 id 全局唯一。
- 整卷：单选 10 题×3 分 + 填空 6 题×3 分 + 解答 6 题（8+8+8+8+10+10），共 22 题 / 100 分 / 120 分钟（`PAPER_SPECS['junior-math']`）。
- 章节小整卷：单选 6 题×4 分 + 填空 4 题×4 分 + 解答 2 题×10 分，共 60 分 / 45 分钟；填空或综合题不足时用同类型题目补足，总题量不足 8 题回退到普通单元过关。高中数学 m5（三角函数）单元过关为固定覆盖全章 7 节的加难专项卷：单选 8×4 + 多选 3×4 + 填空 4×4 + 解答 4×10 = 100 分 / 75 分钟（`paper.ts` 的 `M5_UNIT_PAPER_IDS`，覆盖任意角与弧度制、三角函数概念、诱导公式、图像与性质、三角恒等变换、y=Asin(ωx+φ)、图像与性质综合及其例题难度）。
- 动画：`anim/` 下 6 个组件（`NumberLineLab`、`RationalOpsLab`、`AlgebraLab`、`PolyLab`、`EquationLab`、`GeometryLab`），在 `index.ts` 中通过 `initialTab` 注册为 25 个动画 key，并按小节挂到 `lessonAnims`；浅色主题覆盖在 `theme-light.css` 的“初中数学动画”一节。
- `PaperView.vue` 的 `isJunior` 分支、`SubjectView.vue` 的整卷说明、`SymbolPad.vue` 与 `ExerciseList.vue` 的数学判断均已包含 `junior-math`。

### 6.7 数学内容规范

- 正文公式用 KaTeX；题目文本用 Unicode，避免判分受排版影响。
- 函数图像动画必须包含：坐标轴与刻度、关键点坐标、关键线方程；鼠标悬停显示点/线详情。
- 函图关键线用虚线：对称轴、渐近线、振幅边界；曲线超出视图时必须断开，不能压成边界横线。
- 三角函数关键点、对称轴、渐近线横坐标用 π 表示，如 `π/2`、`3π/4`；x 轴刻度按 π/2 间隔。
- 对勾函数极值和二次函数无理根保留根号，如 `√2`、`3√2/2`、`(−2+√5)/2`。
- 函数图像必须使用等比例坐标（横纵轴单位长度相同），不能为了填满画布而拉伸某一轴。
- 绘图区接近方形（`graphLayout.ts`），缩放、平移后仍保持等比；默认视图要能容纳函数的关键区域。
- 函数图像支持缩放、拖动平移和“适应图像”：`useEqualAxes.ts` + `GraphZoomBar.vue`；刻度、关键点、关键线随视图更新。

### 6.8 物理内容规范

- 使用 Unicode 符号：`v₀`、`m/s²`、`Δx`、`θ`、`μ`，不引入 LaTeX。
- 区分**矢量与标量**，涉及方向时必须写明（如“竖直向下”）。
- 公式要注明适用条件：匀变速直线运动、自由落体、共点力平衡等。
- `g` 默认 9.8 m/s²；题目指定取 10 时按题目。
- 计算题先写公式，再代入数据，最后带单位。
- 重点、易错、高考考点用 `> ⚠️` / `> 🎯` 标出。
- 物理动画用 SVG/CSS，按物理规律实现，不做与规律矛盾的“好看效果”。

### 6.9 物理实验与动画

- 纸带实验：`PaperTape.vue`，演示计数点间距与逐差法。
- 胡克定律：`HookeLaw.vue`，F-x 图像与劲度系数。
- 力的合成实验：复用 `ForceComposition.vue`，强调等效替代。
- 牛顿第二定律实验：`NewtonSecondExperiment.vue`，控制变量与 a=F/m。
- 摩擦力：`Friction.vue`，静摩擦与滑动摩擦切换。
- 自由落体、v-t 图像、超重失重也均有动画。
- 概念动画：惯性、共点力平衡、追及问题（`Inertia.vue`、`Equilibrium.vue`、`Pursuit.vue`）。
- 图像/追及专题：`GraphExplorer.vue`（x-t / v-t / a-t 切换）、`PursuitGraph.vue`（四类追及 v-t 对照）。
- 实验小节必须包含：原理、步骤、注意事项、误差/易错、高考常考。
- 牛顿第二定律例题精讲：`NewtonSecondCoach.vue`（`newton-second` 小节的 `anims: ['newton-second-coach']`），4 个标签页分别对应“例 1 力与运动方向实验室”“例 2 2023 全国甲卷 F-a 图像（斜率/截距/探针 + 分步解析）”“例 3 2024 湖南卷剪断细线瞬时受力动画”“例 4 轻绳与轻弹簧模型对比”；图像、受力图、动画和选项作答均在同一组件内联动。
- 牛顿第二定律变力分析精讲：`NewtonSecondVariableCoach.vue`（`newton-second` 小节的 `anims: ['newton-second-coach', 'newton-second-variable-coach']`），3 个标签页：例 5 竖直弹簧与小球（下落、压缩、平衡位置 a = 0 且 v 最大、最低点受力不平衡，实时显示 v、a、弹力）、例 6 蹦极（O→A 自由落体、A 点速度不是最大、平衡位置速度最大、B 点弹力大于重力）、例 7 双滑块与弹簧（压缩、恢复、伸长、收缩四阶段动画，分第（1）（2）问切换）。3 个例题同步加入 `exercisesSupplement.ts` 的 `newton-second-30` ~ `newton-second-32`。
- 例题涉及的高考原题/改编题与补充重点题（2023 全国甲卷 F-a 图像、2024 湖南卷瞬时加速度、轻绳与弹簧模型对比、力和运动定性关系、桌面滑轮连接体、竖直弹簧、蹦极、双滑块弹簧）已同步加入题库（`exercisesMore.ts` 的 `newton-second-5`、`exercisesMore6.ts` 的 `newton-second-25` ~ `newton-second-28`、`exercisesSupplement.ts` 的 `newton-second-29` ~ `newton-second-32`），并带 `重点题型` 标签；物理 `withTags` 将题目自带标签排在继承的小节标签之前，保证 `重点题型` 在列表中优先显示。
- 专题「牛顿第二定律的应用」：`newton-second-applications` 小节紧接在 `newton-second` 之后（p4 章第 3 节），覆盖两类动力学问题、解题步骤、超重/失重/完全失重比较与解释、判断技巧、临界问题与图像多过程；交互例题 `NewtonSecondApplicationsCoach.vue`（`anims: ['newton-second-applications-coach']`）含 6 个标签页：例 1 电梯 a-t 图像（超重/失重动画与 v、视重实时读数）、例 2 台秤与斜面（烧线动画、θ 滑块、系统整体法）、例 3 拉篮与最省力（运动动画 + F-β 极值曲线）、例 4 物流滑轨（多过程动画 + l₂ 临界检验）、例 5 临界问题（斜劈与小球，F 滑块实时显示 N、T、轻线与水平方向夹角，临界 F = 160/3 N 时 N = 0，F = 60 N 时小球脱离斜面）、例 6 斜面 v-t 多过程（加速度上滑—撤力减速上滑—下滑三段图线探针 + 物块运动动画，斜率与面积法求 μ、F、t₂）。每页均有「答案解析 / 方法提炼」。配套题库在 `exercisesApplications.ts`（11 题，其中 4 题带 `重点题型` 标签：id `newton-second-applications-8` ~ `newton-second-applications-11`）与 `exercisesSupplement.ts`（`newton-second-applications-12` ~ `newton-second-applications-21`，10 道全部为 `重点题型`：临界斜劈小球、斜面 v-t 多过程、斜杆匀速与水平推力、斜杆 F-t/v-t 多过程、冰壶两段滑行、滑雪板上冲斜面、滑雪下滑、气囊斜面、推轮胎斜向下推力多过程、低空跳伞 f = kv²）。
- 专题「牛顿运动定律综合应用」：`newton-laws-comprehensive` 位于 p4 章末尾（`weightlessness` 之后），覆盖动力学图像、传送带、滑块—木板、连接体和等时圆模型；交互例题 `NewtonLawsComprehensiveCoach.vue`（`anims: ['newton-laws-comprehensive-coach']`，支持播放倍速，不配语音）含 6 个标签页：例 1 2024 安徽卷倾斜传送带 v-t 图像、例 2 水平传送带多过程（L = 4.5 m → 3 s，L = 20 m → 7 s）、例 3 2024 黑龙江卷滑块—木板 v-t 图像（ABD）、例 4 斜面弹簧连接体（BC）、例 5 2024 全国甲卷 a-m 图像（D）、例 6 2024 陕西渭南模拟等时圆（C）。每页均有自测选项、答案解析与方法提炼。配套题库在 `exercisesComprehensive.ts`（20 题，其中 2024 安徽卷、2024 黑龙江卷、2024 全国甲卷、2024 陕西渭南模拟、2021 辽宁卷等素材题与补充题带 `重点题型` 标签；另含 2025 湖北仙桃模拟 F-m 图像、等时圆与多过程计算）。精讲中只引用素材卷别或模拟来源，不含学校名称。
- 补充练习题统一放在 `exercisesSupplement.ts`，由 `physics/index.ts` 合并进 `allExercises`；正文不再重复列典型例题文字题，例题的答案、逐项解析、分步演示与方法提炼统一放在各 Coach 组件标签页的“答案解析 / 方法提炼”区。

### 6.10 生物章节与 lessonId

生物内部学科 id 为 `biology`，显示名“生物”，全部章节属于高一上 `g1s1`。正文与题目使用 Unicode 生物符号（`CO₂`、`O₂`、`NADPH`、`K⁺`、`Mg²⁺`、`ATP` 等），不使用 LaTeX，不需要 `equations`。

| chapterId | lessonId |
|---|---|
| `b1`（走近细胞） | `cell-unit`、`cell-diversity` |
| `b2`（组成细胞的分子） | `elements-compounds`、`water-inorganic`、`sugars-lipids`、`proteins`、`nucleic-acids` |
| `b3`（细胞的基本结构） | `cell-membrane`、`organelles`、`nucleus` |
| `b4`（细胞的物质输入和输出） | `passive-transport`、`active-transport` |
| `b5`（细胞的能量供应和利用） | `enzymes`、`atp`、`respiration`、`photosynthesis` |
| `b6`（细胞的生命历程） | `cell-proliferation`、`cell-differentiation`、`cell-aging` |

- 多问综合题 `exercisesComprehensive.ts` 每章 3 道（共 18 道），`type: 'short'`、不设 `autoGradable`，题干含 `（1）` 小问、`answer`/`analysis` 分问给出，以触发章节小整卷。
- 生物动画共 16 个组件、19 个动画 key；`MoleculeExplorer` 通过 `initialTab` 复用于水/糖类脂质，`MembraneTransport` 通过 `initialMode` 复用于被动/主动运输，`CellFate` 通过 `initialTab` 复用于分化/衰老。
- 生物事实以人教版（2019）必修第一册为准；光合作用暗反应产物按教材写 `(CH₂O)`，细胞呼吸、酶、有丝分裂等表述保持教材口径。

---

## 7. 如何新增内容

### 7.1 新增一节

1. 在 `subjects/chemistry/content.ts` 对应章节的 `lessons` 中追加：

```ts
{
  id: 'new-lesson',
  title: '新小节',
  body: `## 标题\n\n正文支持 Markdown。`
}
```

2. （可选）在 `lessonMindmaps.ts` 加小节导图；
3. （可选）在 `equations.ts` 加离子/普通方程式对照（正文需出现对应的分子方程式）；
4. （可选）在 `exercises.ts` 加练习题；
5. （可选）在 `chemistry/index.ts` 的 `extraAnims` 挂动画。

### 7.2 新增动画

**方式 A：复用数据驱动引擎（推荐）**

在 `reactions.ts` 增加 `Reaction` 数据，然后在 `chemistry/index.ts` 注册：

```ts
'anim-id': { component: ReactionPlayer, props: { reaction: reactions.xxx } }
```

`ReactionPlayer` 会根据 `species` 与 `transfers` 自动绘制粒子、电子路径、价态变化和方程。

**方式 B：新写组件**

1. 在 `subjects/chemistry/anim/` 新建 `.vue`；
2. 在 `chemistry/index.ts` 用 `defineAsyncComponent` 懒加载并注册：

```ts
const MyAnim = defineAsyncComponent(() => import('./anim/MyAnim.vue'))
anims: { 'my-anim': { component: MyAnim } }
```

3. 在 `extraAnims` 中按 `lessonId` 挂载，或直接写入 `content.ts` 的 `anims`。

### 7.3 新增练习

题库分四个文件，最终在 `chemistry/index.ts` 中合并：

- `subjects/chemistry/exercises.ts`：基础题（默认难度 1）
- `subjects/chemistry/exercisesExtra.ts`：补充题（默认 2）
- `subjects/chemistry/exercisesMore.ts`：多选、实验、计算（默认 2）
- `subjects/chemistry/exercisesHard.ts`：拔高题（默认 3）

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
- 可自动判分的解答题清单在 `chemistry/index.ts` 的 `AUTO_GRADABLE_SHORT` 集合中维护。

> 「高考真题改编」表示依据经典高考题型改写，**不是逐字原题**。若要标注具体年份/卷别，必须先核对来源再写。

- **外部补充题目约定**：用户额外提供的题目编入题库时，**一律带 `重点题型` 标签**，不需要再向用户强调；若来自学校练习卷/学案，题目、选项、解析、来源和语音讲稿中不得出现学校名称、考试名称（如期中/期末校名）等来源信息，也不必特别说明。物理补充题统一放入 `src/subjects/physics/exercisesSupplement.ts`，数学三角函数基础补充题放入 `src/subjects/math/exercisesTrigBasics.ts`（其他学科按需新建同类补充文件），并注意不要让重复 key 覆盖已有题库；一题含多个不同知识点小问时（如同时涉及半角象限与同角关系），可按知识点拆成单题分别归入对应小节，所有拆分题仍带 `重点题型` 标签。

### 7.4 单元过关练习

- 数据：物理 `unitExercises.ts`、数学 `unitExercises.ts`、化学 `chapterExercises.ts`、生物 `unitExercises.ts`，按 `chapterId` 组织；
- 在学科 `index.ts` 中合并到 `Chapter.exercises`；
- 独立页面 `UnitTestView.vue`，路由 `/:gradeId/:subjectId/:chapterId/unit`；
- 章节页底部、侧边栏每章小节列表末尾都有「📝 单元过关练习」入口；
- 章节有 ≥2 道多问综合题时，自动使用章节小整卷：物理/化学/生物 60 分/30 分钟（生物 6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空），数学 60 分/45 分钟，初中数学 60 分/45 分钟（单选 6 + 填空 4 + 解答 2）；否则回退到传统 10 题短测；
- 小整卷同样支持分区、限时、自动交卷、多选部分分、综合题自评；
- 成绩写入 `localStorage` 的 `zixue:v1:unit-results`，统一按百分制记录历史最佳、是否通过、练习次数。

### 7.5 新增学科

1. 新建 `src/subjects/<subject>/index.ts`，导出 `Subject`；
2. 在 `src/core/registry.ts` 的 `subjects` 数组中注册；
3. 需要动画时，在学科自己的 `anims` 中注册。

数学已按完整学科实现：正文公式使用 KaTeX（行内 `$...$`、块级 `$$...$$`），题目文本用 Unicode；动画在 `math/anim/`，共 27 个组件（函数浏览器通过 7 个带 `initialMode` 的动画 key 复用），包括函数浏览器（最后标签页为 `y=Asin(ωx+φ)`，含虚线基准 `y=sin x` 与可开关的“振幅边界”）、韦恩图、单位圆、抛物线、不等式数轴、判别式、单调性、奇偶性、指对对比、弧度制、复合函数、区间包含、定义域、指数/对数运算律、三角函数符号、二分法、对称平移、诱导公式、两角差余弦公式推导、三角函数图像性质例题精讲、三角恒等变换例题精讲、任意角与弧度制例题精讲、三角函数概念例题精讲、诱导公式例题精讲、y=Asin(ωx+φ)例题精讲、三角函数图像与性质综合例题精讲；函数图像统一支持缩放、坐标刻度，关键点/线标注默认隐藏、可在函数浏览器中按需开关，鼠标悬停关键点/线显示坐标或方程。正文中较宽的块级公式用 `.md .katex-display { overflow-x: auto; }` 在公式内部横向滚动，避免移动端整页溢出。
- 三角函数的图像与性质例题精讲：`TrigGraphCoach.vue`（`trig-graph` 小节 `lessonAnims` 增挂 `trig-graph-coach`），7 个标签页分别对应“例 1 整体代换求值域（动点扫描 + 区间高亮）”“例 2 单调性与参数 ω（ω 滑块、单调状态判定）”“例 3 2023 全国乙卷周期与对称轴（曲线绘制动画 + 对称轴/单调区间/目标点）”“例 4 奇偶性与参数 φ（φ 连续变化演示奇偶性切换）”“例 5 由图像求解析式（最高点/最低点标注 + φ 滑块对比目标曲线）”“例 6 比较大小（正弦曲线扫描动点 + 三个值对比）”“例 7 换元法与恒成立（t = sin x + cos x 换元 + 二次函数动点演示）”，覆盖正文“5. 综合方法与典型题型”的全部三类题型；每页均有「答案解析 / 方法提炼」。配套题库在 `exercisesTrigGraph.ts`（13 题，其中 10 题带 `重点题型` 标签：id `trig-graph-7` ~ `trig-graph-14`、`trig-graph-18`、`trig-graph-19`）；数学 `withMeta` 也把题目自带标签排在继承的小节标签之前。
- 三角恒等变换公式推导动画：`CosDiffDerivation.vue`（`trig-identity` 小节挂 `cos-diff-derivation`，位于精讲之前，不配语音）以 7 个标签页展示同一推导播放器，均含分步说明、公式板、实时数值验证、上一步/下一步、自动演示与重置：① `C(α−β)`：单位圆取 P₁/P₂，算 |P₁P₂|²，绕 O 顺时针旋转 β 转到 A(1,0) 与 P(cos(α−β),sin(α−β))，再算 |AP|²，由旋转保距消去 2 得 cos(α−β)=cosαcosβ+sinαsinβ；② `C(α+β)`：把 C(α−β) 中的 β 全部换成 −β，左边变为 cos(α+β)，右边变为 cosαcos(−β)+sinαsin(−β)，再用诱导公式 cos(−β)=cosβ、sin(−β)=−sinβ 化简推出 cos(α+β)=cosαcosβ−sinαsinβ（不再重复画单位圆，配代换链公式板、偶/奇函数验证卡与 α/β 滑杆）；③ `S/T 和差角`：由 C(α±β) 与诱导公式推正弦，再由 sin/cos 推正切并注明分母条件；④ `二倍角`：令 β=α 推 sin2α、cos2α 三种形式、tan2α 及条件，配单位圆 α/2α 终边；⑤ `降幂`：由二倍角余弦反解 cos²α、sin²α、tan²α、sinαcosα，配降幂扩角公式卡；⑥ `半角`：降幂换元开方得 sin(α/2)、cos(α/2)、tan(α/2) 及有理式，配 α 滑杆、α/2 象限高亮与符号判定；⑦ `辅助角`：提出 r=√(a²+b²)，令 cosφ=a/r、sinφ=b/r，逆用正弦和角公式得 a sinx+b cosx=r sin(x+φ)，配 (a,b) 向量图、a/b/x 滑杆、φ 象限与常见特例预设。
- 函数 y=Asin(ωx+φ) 例题精讲：`TrigTransformCoach.vue`（`trig-transform` 小节挂 `trig-transform-coach`，不配语音），6 个标签页：例 1 参数与图像变换（A/ω/φ 滑杆 + 正弦曲线对照）、例 2 先伸缩后平移（ω/φ 滑杆对比两种顺序的平移量 |φ| 与 |φ|/ω）、例 3 由图像求解析式（最高点/最低点标注 + 分步解析）、例 4 给定区间值域（区间高亮 + 动点扫描）、例 5 零点个数与 ω 范围（ω 滑杆实时统计 (0,π) 内零点）、例 6 平移后为偶函数（φ 滑杆验证关于 y 轴对称）；每页均有自测题、答案解析与方法提炼。配套题库在 `exercisesTrigTransform.ts`（18 题，全部带 `重点题型`，id `trig-transform-7` ~ `trig-transform-24`，覆盖两种变换顺序、由图像求式、区间值域、单调/奇偶/零点与 ω 范围、平移综合，其中 `trig-transform-20`、`trig-transform-24` 为多问解答题）。
- 专题：三角函数图像与性质综合例题精讲：`TrigComprehensiveCoach.vue`（`trig-comprehensive` 小节挂 `trig-comprehensive-coach`，不配语音），6 个标签页：例 1 化简与性质综合（二倍角 + 辅助角化 Asin(ωx+φ)）、例 2 由图像求解析式（含上下平移 b）、例 3 值域与方程根（区间高亮、动点、数形结合求 m 范围）、例 4 单调性与参数 ω（滑杆实时判定单调状态）、例 5 平移与奇偶性（m 滑杆验证关于 y 轴对称）、例 6 换元与最值（t=sinx+cosx 换元、二次函数闭区间最值）；每页均有自测题、答案解析与方法提炼。配套题库在 `exercisesTrigComprehensive.ts`（18 题，全部带 `重点题型`，id `trig-comprehensive-1` ~ `trig-comprehensive-18`，覆盖化简、图像求式、对称/单调/值域、平移奇偶、零点与参数范围、换元最值，其中 `trig-comprehensive-10`、`trig-comprehensive-11`、`trig-comprehensive-12`、`trig-comprehensive-17` 为多问解答题）。
- 三角恒等变换例题精讲：`TrigIdentityCoach.vue`（`trig-identity` 小节挂 `trig-identity-coach`），5 个标签页：例 1 两角和差与公式逆用（单位圆 α/β 滑块探索 α−β 余弦公式）、例 2 二倍角与降幂（象限单位圆 + 2α 终边显示开关）、例 3 辅助角公式与函数性质（等比例函数图像，分解曲线 √3sin2x、cos2x、振幅边界、区间高亮、动点与缩放平移）、例 4 给值求角（单位圆 α、β 滑块 + cos(α+β) 实时对照）、例 5 化简与证明（降幂 + 辅助角化简 f(x)=sin²x+√3sinxcosx，左右归一证明 (1+sin2α)/cos²α=(tanα+1)²；SVG 曲线展示原式与化简式重合、α 滑块动点与数值验证；该页暂无语音，切换时隐藏语音按钮）；每页均有自测题、答案、解析、5 步分析与方法提炼。配套题库在 `exercisesTrigIdentity.ts`（19 题，全部带 `重点题型` 标签，id `trig-identity-1` ~ `trig-identity-19`；覆盖正文第 7 节 5 种题型：给角求值、给值求值、给值求角、化简与证明、与三角函数性质综合；`trig-identity-18` 为辅助角与对称轴，`trig-identity-19` 为降幂辅助角与区间最值多问题）。
- 任意角与弧度制例题精讲：`AngleRadianCoach.vue`（`angle-radian` 小节增挂 `angle-radian-coach`），2 个标签页：例 1 扇形周长、面积与弓形（动态扇形绘制、扇形/三角形/弓形阴影分区）、例 2 终边相同角、象限与对称（选项 A/B/C/D 单位圆逐项演示，直线 y=−x 两条射线，关于 y 轴对称 α+β=(2k+1)·180° 可拖动 α 滑块）；配套题库在 `exercisesTrigBasics.ts` 的 `angle-radian-6` ~ `angle-radian-12`（7 题，全部 `重点题型`）。
- 三角函数的概念例题精讲：`TrigConceptCoach.vue`（`trig-concept` 小节增挂 `trig-concept-coach`），3 个标签页：例 1 同角关系与齐次式（tanα=2，第一/第三象限切换验证 sinα+cosα 符号）、例 2 单位圆上的对称点（α=π/6 与 A(4/5,3/5) 两问、α 滑块探索）、例 3 sinα+cosα 与 sinαcosα（直线 x+y=1/5 与单位圆两交点，舍去 sinα<0 的点）；配套题库 `trig-concept-7` ~ `trig-concept-18`（12 题，全部 `重点题型`）。
- 诱导公式例题精讲：`InductionCoach.vue`（`induction` 小节增挂 `induction-coach`），2 个标签页：例 1 化简求值与弦化切（5 个诱导公式在单位圆逐项变换，第（2）（3）问对应角一键定位）、例 2 角的变换（整体角 θ，选项 A/B/C/D 探索互余、互补、3π/2−θ 关系）；配套题库 `induction-6` ~ `induction-15`（10 题，全部 `重点题型`）。
- 诱导公式推导动画：`InductionFormula.vue`（`induction` 小节原有 `induction-formula`）已升级为完整推导：7 种终边关系（α+2kπ、π+α、−α、π−α、π/2−α、π/2+α、2π−α），同时显示 P、P′ 的坐标投影与对称轴/对称中心/旋转 90° 辅助线（修复了原 π/2+α 无辅助线的问题），每个模式有 4 步推导与三组公式结论，6 段语音按公式一至公式六逐段讲解；正文「诱导公式」新增「诱导公式的推导（单位圆）」小节，用坐标变换 $(x,y)\\to(\\pm x,\\pm y)$、$(y,x)$、$(-y,x)$ 完整推出公式一至六。
- 数学三角函数基础补充题库 `exercisesTrigBasics.ts` 共 29 题（由 `math/index.ts` 合并进 `allExercises`），全部带 `重点题型` 标签；其中原卷第 21、23 题含不同知识点小问，按知识点拆成单题分别放入 `angle-radian` 与 `trig-concept`。

### 7.5.1 精讲例题语音讲解

- **默认规则：以后新增的例题讲解/精讲/推导动画默认不生成、不接入语音讲解**；只有当用户明确说明该题（或该组件）需要语音讲解时，才编写讲稿、生成 MP3 并挂载 `NarrationButton.vue`。既有精讲组件的语音保持现状，不因此移除；本规则不适用于用户特别指定的语音需求。
- 复用组件：`src/core/components/NarrationButton.vue` 按段顺序播放 `public/audio/<coach>/<tab>-<i>.mp3`，暴露 `start / step / end / stop / pause / resume` 事件；路径自动拼接 `import.meta.env.BASE_URL`，适配 GitHub Pages 子路径。
- 已接入 8 个精讲组件（31 个精讲例题页）+ 1 个诱导公式推导动画，共 157 段音频（`public/audio/` 随站点发布，总计约 16.8 MB）：
  - `physics/anim/NewtonSecondCoach.vue` → `newton-second/{motion,fa,instant,models}`（每页 4 / 5 / 5 / 5 段）
  - `physics/anim/NewtonSecondVariableCoach.vue` → `newton-second-variable/{spring,bungee,blocks}`（各 4 段）
  - `physics/anim/NewtonSecondApplicationsCoach.vue` → `newton-second-applications/{elevator,scale,luggage,slide,critical,vtIncline}`（各 5 段）
  - `math/anim/AngleRadianCoach.vue` → `angle-radian-coach/{sector,angles}`（各 5 段）
  - `math/anim/TrigConceptCoach.vue` → `trig-concept-coach/{homogeneous,unit-circle,sum-product}`（各 5 段）
  - `math/anim/InductionCoach.vue` → `induction-coach/{simplify,angle-transform}`（各 5 段）
  - `math/anim/TrigGraphCoach.vue` → `trig-graph/{range,mono,sym,parity,graph,compare,substitute}`（各 5 段）
  - `math/anim/TrigIdentityCoach.vue` → `trig-identity-coach/{sumdiff,double,auxiliary,angle}`（各 5 段）
  - `math/anim/InductionFormula.vue` → `induction-formula/overview`（6 段：公式一至公式六的单位圆推导）
- 各 Coach 监听 `NarrationButton` 的 `step` 事件，把步骤高亮、动画状态（剪断/复原、受力分析显示、图像绘制、滑块位置、时间预设、选项切换等）与语音同步；切换标签页时音频自动停止。
- 讲稿在 `scripts/narration.json`（每个数组的每一项对应一段音频）；需要更新语音时安装 `edge-tts` 后运行 `python scripts/generate-narration.py [--force]`。该脚本仅用于生成素材，CI 构建和站点运行都不依赖 TTS 服务。数学讲稿中的角写“阿尔法/贝塔”，π 写“派”，√ 写“根号”，不要把 `m`、`f`、`g` 等字母留在正文中（TTS 易误读为“米/克”等）；生成后需重新生成对应 MP3 并核对路径。
- `vite.config.ts` 的 Workbox 配置为 `/audio/*.mp3` 增加 `CacheFirst` 运行时缓存（`narration-audio`），首次播放后离线可听。

初中数学（`junior-math`，七年级上册 `g7s1`）也已按完整学科实现：`junior-math/index.ts`、`content.ts`、`exercises.ts`、`exercisesMore.ts`、`exercisesHard.ts`、`exercisesComprehensive.ts`、`unitExercises.ts`、`mindmaps.ts`、`lessonMindmaps.ts`、`tags.ts`、`anim/`，并在 `paper.ts` 中配置独立的整卷与单元卷组卷分支。

物理已按完整学科实现，可作为新增学科的主要参考：`physics/index.ts`、`content.ts`、`exercises.ts`、`exercisesMore.ts`、`exercisesMore2.ts`、`exercisesMore3.ts`、`exercisesMore4.ts`、`exercisesMore5.ts`、`exercisesMore6.ts`、`unitExercises.ts`、`mindmaps.ts`、`lessonMindmaps.ts`。

### 7.6 错题本

- 存储：`localStorage`，键 **`zixue:v1:wrongbook`**，结构 `{ version: 1, items: WrongRecord[] }`。
- 答错自动记录；重做答对只累计 `correctCount`，不自动标记掌握。
- 可自动判分的解答题答错会自动收录；开放式解答题需手动「加入错题本」。
- 支持导出 / 导入 JSON 备份；**清除网站数据会导致丢失**，提醒用户定期备份。
- 版本更新不会清除数据，但若修改 `WrongRecord` 字段，需考虑导入旧数据的兼容。

### 7.7 本地存储键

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

### 7.8 实验专题

- **焰色试验**：`FlameTest.vue`；钠黄、钾紫（需蓝色钴玻璃）、钙橙红；焰色试验是物理变化。
- **氯水成分与漂白**：`ChlorineWater.vue`；干燥 Cl₂ 不漂白，HClO 漂白；久置氯水变稀盐酸。
- **铁的实验**：`iron-experiment` 小节；Fe²⁺/Fe³⁺ 检验、Fe(OH)₂ 制备、铁与水蒸气。
- **铝热反应**：用**镁条引燃**，按钮文案为「点燃镁条（引燃）」，不是笔误。

### 7.9 年级 / 学期

- 年级定义在 `src/core/grades.ts`：`g6s1` 六年级上、`g6s2` 六年级下、`g7s1` 七年级上（初一上）、`g1s1` 高一上（默认）、`g1s2`、`g2s1`、`g2s2`、`g3s1`、`g3s2`。
- **界面只显示 `getAvailableGrades()` 返回的、确实有内容的年级**；当前有 `g6s1`、`g6s2`、`g7s1`、`g1s1`。
- 章节可带 `gradeId`；缺省视为 `g1s1`。当前高中数学、物理、化学、生物为 `g1s1`，小学六上为 `g6s1`、六下为 `g6s2`，初中数学（初一上册）为 `g7s1`。
- `getSubjectsForGrade(gradeId)` 返回该年级有章节的学科；`getChaptersForGrade(subjectId, gradeId)` 过滤章节。
- 路由统一为 `/:gradeId/:subjectId/...`；非法 gradeId 会被路由守卫重定向到首页。
- 上次年级/科目存 `zixue:v1:grade` / `zixue:v1:subject`；首页默认选中上次年级，并显示「继续上次」。
- 新增其他年级内容时，只需给章节加 `gradeId`，无需改路由。

---

## 8. 动画开发规范

- 全部使用 **SVG + CSS + requestAnimationFrame**，不引入 3D 库。
- **支持播放功能的动画必须有倍速支持（强制规范，以后新增/修改同样适用）**：
  - 凡动画包含播放/暂停、重播、自动演示等播放控制，都必须接入统一倍速控件 `src/core/components/PlaybackSpeedControl.vue` 与纯逻辑模块 `src/core/playback.ts`，提供 `0.2× / 0.5× / 1× / 2×` 档位，默认 `1×` 且保持原播放速度。
  - 所有基于 `requestAnimationFrame` 推进的时间增量（包括一次性补间动画）必须通过 `scalePlaybackDelta()` 按当前倍速缩放，不能只改按钮不改时间步长；切换档位后正在播放的动画立即按新倍速运行，暂停/重播/重置/切换标签页或卸载组件时正确清理 rAF。
  - 若有“慢放 X×”等速度说明文字，必须随倍速动态显示真实倍率（如 `0.2×` 档下慢放 0.5× 显示 0.1×）；达到或超过实时速度时不能仍标成“慢放”。
  - 倍速控件需复用 `.picks` 或现有控件样式，并在 `src/theme-light.css` 补浅色主题覆盖（`.speed-control`）。
  - 仅含静态滑块/按钮、没有连续播放或补间动画的动画无需倍速。新增支持播放的动画若缺少倍速支持，视为未完成，不得提交。
  - 当前已接入的动画：物理第四章（运动和力的关系）`Inertia.vue`、`NewtonSecondExperiment.vue`、`NewtonSecondCoach.vue`、`NewtonSecondVariableCoach.vue`、`NewtonSecondApplicationsCoach.vue`、`NewtonLawsComprehensiveCoach.vue`；其他章节待后续按同一规范补齐。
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
- 化学数据准确性优先于视觉效果。
- 函数图像动画必须带坐标刻度、关键点坐标、关键线方程；关键线用虚线；横纵坐标单位长度相同；支持缩放、拖动平移和自适应聚焦；鼠标悬停显示点/线详情。参考 `math/anim/useEqualAxes.ts`、`graphLayout.ts`、`GraphZoomBar.vue`、`graphTicks.ts`。
- **双主题是硬性要求**：所有新增或改动的动画、图像、说明文字都必须同时检查深色与浅色主题。深色主题使用组件内的深色硬编码，浅色主题必须在 `src/theme-light.css` 中为所有深色面板、公式列表、步骤条、读数、滑块标签、参数标签和 SVG 底色补充 `.app-root.theme-light` 覆盖（`!important`），确保浅色下不残留深色块、文字对比度足够；精讲/推导组件通用面板类（`.qbox`、`.qtitle`、`.formulas`、`.f-line`、`.step.active`、`.readout span`、`.sliders label`、`.picks button`、`.row` 等）的浅色覆盖已在 `theme-light.css` 末尾，新增组件复用这些类时无需重复编写，但自定义的新类名必须补覆盖。
- 函数曲线超出当前视图时应断开路径，不能把纵坐标截断到边界后连成横线。
- 三角函数横坐标优先用 π 分数；对勾函数极值和二次函数无理根保留根号。

### 化学动画清单（18 个）

丁达尔效应、离子方程式拆与不拆、电子转移、双线桥、钠与水、实验室制氯气、氯水成分与漂白、焰色试验、物质的量换算、配制溶液、铁三角、铁与稀硝酸的“量”、铁价类二维图、Fe(OH)₂ 变色、铝热反应、核外电子排布、元素周期律、化学键形成。

---

## 9. UI / 样式规范

- 深色主题（默认）：
  - 页面背景 `#0b1220`
  - 卡片 `#1e293b`
  - 边框 `#334155`
  - 主色 `#3b82f6`
  - 强调文字 `#93c5fd`
- 浅色主题：
  - 通过 `html.theme-light` + `.app-root.theme-light` 启用；
  - 覆盖页面背景、侧栏、卡片、输入框、练习标签/选项、错题本、搜索、帮助页、思维导图；
  - 覆盖物理/化学/数学动画中的播放器、面板、物体、轨道、标签和 SVG 底色；
  - 生物动画（`.bio-player`）的深色面板、SVG 深色底与深紫/深蓝/深橙节点改为浅色底 + 深色文字，彩色胶囊改为浅色胶囊，`.player.bio-player` 覆盖规则集中在 `theme-light.css` 末尾；
  - 化学离子方程式的 `.eq-pair` 使用浅蓝底 + 深蓝字；符号键盘 `.pad` 使用浅灰面板 + 白色按键；铁三角连线文字用深色字 + 白色描边；
  - 价类二维图行首价态块使用更深的底色 + 白字；Fe(OH)₂ 变色烧杯使用淡蓝底、烧杯轮廓和颗粒描边，白色沉淀不再融进背景；
  - 函数图像网格线弱化为浅灰，不再形成明显深色格子；
  - 彩色节点内的白色文字、蓝色/橙色/绿色圆形内文字保留白色。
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
   - 学科数据按“年级/学期 + 学科”拆成 7 个入口（`src/subject-entries/g1s1-math.ts` 等，`build.rollupOptions.input` 多入口，`preserveEntrySignatures: 'strict'`）。构建在 `dist/subjects.json` 记录各学科模块的产物 URL、大小与 gzip 大小；`src/core/subjectLoader.ts` 在应用挂载前按清单动态 `import()` 这些模块（开发/测试环境直接导入源码）。主入口 `main-*.js` 不再包含任何学科正文与题库，修改高一上数学只会改变对应的 `subject-g1s1-math-*.js`。
   - `dist/files.json` 为轻量更新清单：带内容哈希的 Vite 产物直接用 URL 作为版本，条目为 `[url, gzipSize]`；仅 `index.html`、`manifest.webmanifest`、`icon.svg` 等稳定文件名附带 8 位 `rev`（`[url, gzipSize, rev]`）；不再计算逐文件 SHA-256 或记录 `mtime`，`audio/**`、`version.json`、`subjects.json`、`files.json`、`sw.js` 不列入。
   - 构建通过 `manualChunks` 把 `vue`/`vue-router`、`katex`/`marked`、`markmap`/`d3` 拆成稳定的 vendor chunk，懒加载 chunk 从 vendor 而不是主入口导入公共运行时；`core/storage/theme.ts` 单独成块，避免主入口改名时连带懒加载 chunk 重命名。
   - 客户端对比逻辑在 `src/core/updateManifest.ts`：`parseManifest` 校验清单、`diffManifests` 只做 URL 与 `rev` 字符串比对（带哈希 URL 相同即视为未变，无需计算任何哈希），`loadSavedManifest`/`saveManifest` 把当前页面版本的清单缓存到 `localStorage` 的 `zixue:v1:files`；`parseSubjectManifest`/`loadSavedSubjectManifest`/`saveSubjectManifest` 管理 `zixue:v1:subjects`。
   - Service Worker（`src/sw.ts`）：安装时一次性 `cache.keys()` 读取已有缓存键集合，在内存中与 `self.__WB_MANIFEST`（`vite-plugin-pwa` 注入，`dontCacheBustURLsMatching: /-/` 让带哈希资源 `revision: null`）对比，只并行下载缺失/变更文件（并发 6），不再逐条 `cacheMatch`；沿用 `workbox-precache-v2-<scope>` 缓存名与 `__WB_REVISION__` 键格式，可直接复用旧 Workbox 缓存。激活时清理不在清单中的缓存条目并接管页面；导航请求返回缓存的 `index.html`，音频使用独立的 `narration-audio` 运行时缓存（最多 80 条、180 天）。
   - 检查更新先 `fetch('version.json', { cache: 'no-store' })` 对比版本号：一致立即提示“已是最新版本”，不下载 `sw.js`；不同时再取 `files.json` 对比本地清单，提示“需更新 N 个文件（约 X KB）”，然后才调用 `registration.update()`。`version.json` 请求 4 秒超时，`files.json` 6 秒超时；Service Worker 安装中最多等待 60 秒并显示预计下载量，超时才提示“正在后台下载”。
   - 页面通过 `src/core/version.ts` 的 `APP_VERSION_TEXT` 在侧边栏“检查更新”下方和帮助页显示当前版本（按设备时区格式化为 `YYYY-MM-DD HH:mm`）。
   - `App.vue` 通过 `virtual:pwa-register` 手动注册；新版本就绪时顶部显示「发现新版本 / 点击刷新」，点击调用 `updateSW(true)` 后重载。
   - 每小时以及页面重新可见时检查一次更新（先对比 `version.json`，同一时间只保留一个 `registration.update()` 请求）。
   - 手动检查带超时：iPad 独立 PWA 上 `registration.update()` 偶尔会长时间不返回，不能无限等待；超时后提示“已转入后台检查”，不误报“已是最新版本”。新版本若仍在 `installing`，会持续显示“正在下载”，完成后自动刷新。
   - iPad 上若仍显示旧版：彻底关闭 App 再打开，或到「设置 → Safari → 高级 → 网站数据」清除本站数据。
   - 图标目前只登记 SVG，iOS「添加到主屏幕」可能显示默认图标；如需完善，添加 `pwa-192x192.png`、`pwa-512x512.png` 和 `apple-touch-icon.png` 并更新 manifest。

5. **练习安全**
   - 当前判题在前端，答案随 JS 下发，不能防止查看源码。
   - 若未来上线考试/成绩功能，必须把 `answer` 移到服务端。

6. **不要在构建中做类型检查**
   - `npm run build` 只运行 `vite build`；`vue-tsc` 作为可选检查，避免阻塞发布。

7. **不要提交**
   - `node_modules/`、`dist/`、`*.zip`（已在 `.gitignore`）。

---

## 11. 当前状态

- 化学必修第一册 + 附录：**4 章 + 附录，共 21 节**，215 道题（练习 172 + 单元过关 43）。
- 生物必修第一册（人教版 2019《分子与细胞》）：**6 章 19 节**，306 道题（练习 246 + 单元过关 60，含 18 道多问综合题），16 个动画组件（19 个动画 key）；6 张章节导图 + 19 张小节导图。
- 生物题库：基础 76 单选 + 中档 57 单选 + 多选 38/填空 19 + 拔高 38 单选 + 综合 18 + 单元过关 60（36 单选 + 12 填空 + 12 多选）；有效难度分布为基础 115、中档 135、拔高 56；学科内部 id `biology`。
- 物理必修第一册：**4 章 23 节**，351 道题，17 个动画。
- 物理题库：小节练习 311 题 + 单元过关 40 题，共 351 题（其中 `exercisesSupplement.ts` 补充练习 14 题全部带 `重点题型` 标签，`exercisesComprehensive.ts` 牛顿运动定律综合应用专题 20 题中 11 题带 `重点题型` 标签）。
- 小学数学（人教版 2024 审定六年级上册）：**9 个单元/实践，31 节**，308 道题（练习 218 + 单元过关 90，含 32 道综合应用/多问解答），12 个动画；学科显示名称为“数学”，内部 id 为 `primary-math`。
- 小学数学（人教版 2024 审定六年级下册）：**6 个单元，31 节**，376 道题（练习 316 + 单元过关 60，含 37 道综合应用/多问解答，另含 93 道提高题），7 个动画组件；内部 id 为 `primary-math-2`。
- 小学数学下册单元：负数、百分数（二）（折扣/成数/税率/利率）、圆柱与圆锥、比例（正反比例、比例尺、放大缩小）、鸽巢问题、整理和复习。
- 小学数学单元：确定位置、分数乘法、分数除法、生活中的负数、圆、体育中的数学、百分数、水是生命之源、复习与关联（含数学广角——鸽巢问题）。
- 小学数学严格按 2024 审定教材目录编排，不再包含旧教材的“比”“扇形统计图”“数与形”单元。
- 数学必修第一册：**5 章 29 节**，441 道题（小节练习 391 + 单元过关 50），27 个动画组件（33 个动画 key）；m5 单元过关使用固定覆盖全章 7 节的 100 分 / 75 分钟专项卷（`M5_UNIT_PAPER_IDS`）。
- 数学精讲专题：**7 个**（集合含参、基本不等式应用、函数性质综合、指对比较大小、三角函数综合、零点/恒成立/含参讨论、轴对称/中心对称/平移）。
- 多问综合大题：物理 42 道 + 化学 12 道 + 数学 37 道 + 生物 18 道（每题 2~4 问，含分步详解）。
- 数学公式：正文使用 KaTeX 渲染，支持 `$...$` 行内与 `$$...$$` 块级公式。
- 物理实验：纸带、胡克定律、力的合成、牛顿第二定律实验均有动画演示。
- 年级：支持 **六年级上册（g6s1）、六年级下册（g6s2）** 和高中各学期；默认 **高一上（g1s1）**，界面只显示有内容的年级；自动记住上次年级与科目。
- 小节结构：思维导图 + 正文（含易错/高考考点）+ 练习；多数小节配动画；附录 3 节为纯查阅资料。
- 化学练习题：**172 道**（含 **15 道多选**），单元过关 **43 道**。
- 化学难度分布：基础 54、中档 130、拔高 31。
- 化学动画：**18 个**。
- 物理动画：**17 个**（v-t 图像、自由落体、力的合成、超重失重、纸带、胡克定律、牛二实验、牛顿第二定律例题精讲、牛顿第二定律变力分析精讲、牛顿第二定律应用专题精讲、牛顿运动定律综合应用专题精讲、摩擦力、惯性、共点力平衡、追及问题、运动图像浏览器、追及图像）；第四章“运动和力的关系”的 6 个带播放动画已支持统一播放倍速（0.2× / 0.5× / 1× / 2×，`src/core/playback.ts` + `PlaybackSpeedControl.vue`），其余章节暂未接入。
- 数学动画：**26 个**（函数浏览器、韦恩图、单位圆、抛物线、不等式数轴、判别式、单调性、奇偶性、指对对比、弧度制、复合函数、区间包含、定义域、指数运算律、对数运算律、三角函数符号、二分法、对称与平移、诱导公式、三角恒等变换公式推导（7 标签页）、三角函数图像性质精讲、三角恒等变换精讲、任意角与弧度制精讲、三角函数概念精讲、诱导公式精讲）。
- 小学数学动画：上册 **12 个**、下册 **7 个组件**（负数、百分数二、圆柱圆锥、比例、比例尺/缩放、自行车、鸽巢）。
- 数学函数图像动画统一使用等比例坐标与近方形绘图区，支持缩放（+/−、滚轮/触控板）、拖动平移和“适应图像”，可重置。
- 函数图像在桌面与移动端都保持横纵单位等长，避免把陡峭的函数画得平缓；触屏上横向拖动平移，纵向滑动仍用于滚动页面。
- 函数浏览器（`FunctionExplorer.vue`）：支持二次、指数、对数、幂、对勾、正弦、余弦、正切，最后为 `y=Asin(ωx+φ)`（带虚线 `y=sin x` 基准；`trig-transform` 与 `trig-comprehensive` 小节使用该模式，原独立 `TrigTransform.vue` 已并入）；按小节通过动画 key + `props.initialMode` 默认选中对应函数（`function-explorer`、`-power`、`-exp`、`-log`、`-hook`、`-sine`、`-asin`），`LessonView` 的动画 key 含小节 id 以保证切换小节时重新初始化。
- 函数浏览器性质：零点、顶点、对称中心、对称轴、极值点、周期、单调区间、渐近线、定点、y 轴交点等全部**默认隐藏**，由图形下方“.features”按钮逐个开关；打开后显示对应点/虚线/单调区间背景带（绿增橙减）/周期括号，并在“.props”面板列出坐标、含 `k` 的通解、周期与单调区间（周期函数附 `（k∈Z）`，多区间用 `∪` 连接）；重合点合并显示（如“零点/对称中心”）。退化情形（`a = 0`、`A = 0`、`k ≤ 0`）给出文字提示。浅色主题覆盖见 `theme-light.css` 末尾函数浏览器段。
- 函数图像统一标注坐标刻度、关键点坐标和关键线方程；鼠标悬停关键点/线时显示坐标或方程。
- 三角函数关键点、对称轴、渐近线的横坐标用 π 表示（如 π/2、3π/4）；三角函数图像的 x 轴刻度按 π/2 间隔标注。
- 弧度角显示尽量转换为 π 的分数形式；单位圆、弧度制、诱导公式和 φ 参数标签均按 π 显示，无法化简时才退回小数。
- 对勾函数极值与二次函数无理根保留根号（如 √2、3√2/2、(−2+√5)/2），不强制转小数。
- 思维导图：高中数学章节 5 张 + 小节 29 张；小学数学上册章节 9 张 + 小节 31 张、下册章节 6 张 + 小节 31 张；化学章节 4 张 + 小节 17 张；物理章节 4 张 + 小节 22 张；生物章节 6 张 + 小节 19 张。
- 错题本：答错自动收录，支持筛选、标记掌握、去重做、导出/导入备份。
- 单元过关：有 2 道以上综合题的章节自动升级为章节整卷（物理/化学/生物 60 分/30 分钟，数学 60 分/45 分钟，高中数学 m5 三角函数专项 100 分/75 分钟并固定覆盖全章 7 节），否则回退到 10 题短测；小学数学全部使用 10 题短测；单元卷按 80% 通过，成绩按百分制记录。
- 整卷限时训练：物理 17 题/90 分钟、化学 15 题/75 分钟、生物 16 题/75 分钟、高中数学 19 题/120 分钟、小学数学 24 题/60 分钟；物理/化学/生物难度约 3:5:2，数学拔高题占比更高；物理“单选 8×4 + 多选 4×6 + 实验 2×10 + 计算 3×8”，化学“单选 10×3 + 非选择 5×14”，生物“单选 12×3（4 基础 + 8 中档）+ 非选择 4×16（多问综合）”，高中数学“单选 8×5 + 多选 3×6 + 填空 3×5 + 解答 5 题共 77 分”，小学数学“填空 8×2 + 选择 6×3 + 计算 6×6 + 解决问题 4 题共 30 分”；物理/化学/生物满分 100，高中数学满分 150，小学数学满分 100；多选漏选给一半分，综合大题交卷后自评并计入总分；整卷按 60% 达标。
- 知识点标签：每题自动继承小节标签；搜索可按知识点命中；错题本按未掌握错题统计“薄弱知识点”并可点击筛选。
- 符号键盘：化学、物理、数学分别使用对应学科键盘；其他学科不显示键盘。
- 知识点总览：按章节/小节列出知识点和题量；点击知识点搜题，点击错题数直达错题本筛选。
- 使用说明：首页与侧边栏入口；说明本机存储、数据丢失场景、错题本导出、iPad/安卓/桌面安装到主屏幕、学习流程与常见问题。
- 学习体验：搜索、本节目录、字号调节、最近学习、回到顶部；窄屏首页“最近学习”只显示最近 1 条，点“更多”展开，避免占用过多纵向空间。
- 主题：首页与侧边栏均可选深色 / 浅色 / 跟随系统；**默认跟随系统**，选择写入 `zixue:v1:theme`，下次进入自动恢复；首屏在 `index.html` 内联脚本中提前应用主题，避免闪白/闪黑；浅色主题通过 `html.theme-light` + `theme-light.css` 覆盖页面、侧栏、练习、导图、使用说明及小学/物理/化学/生物/高中数学动画。
- 版本更新：构建时生成 `version.json`（内容为 UTC 构建时间）、`subjects.json`（7 个“年级/学期 + 学科”数据模块 URL）和轻量 `files.json`（带哈希资源以 URL 为版本，稳定文件附带 8 位 rev，不再计算逐文件 SHA-256 或记录时间戳），构建时间同时写入 `index.html` 的 `<meta name="app-version">`，不进入 JS 包；侧边栏“检查更新”下方与帮助页显示当前版本（本地时间 `YYYY-MM-DD HH:mm`）。更新时 Service Worker 一次读取缓存键集合做内存比对，只下载新增或变更的学科数据模块、动画 chunk 等，其余全部复用缓存；修改高一上数学通常只下载该学科数据模块与 `index.html`。点“检查更新”先请求很小的 `version.json` 对比版本：一致立即提示“已是最新版本”，不下载 `sw.js`；不同再对比本地与远端文件清单，提示需更新文件数与预计下载大小。音频仅在点击播放时下载并运行时缓存。Service Worker 下载中显示“正在下载”，完成后自动刷新；超时才转后台检查与顶部横幅提示。手动检查与“回到前台/每小时”自动检查复用同一个 update 请求，避免 iPad 上重复请求排队。顶部“发现新版本”横幅仍保留。
- 学科顺序：高中数学 → 物理 → 化学 → 生物 → 小学六上数学 → 小学六下数学；六年级上册只显示小学数学上册，六年级下册只显示小学数学下册（学科名均为“数学”）。
- 部署：GitHub Pages 自动部署正常。

---

## 12. Backlog（待办）

- [x] 给数学补内容、导图与动画（必修第一册 5 章 29 节，403 道题，26 个动画组件）。
- [x] 函数图像坐标刻度、关键点/线标注、悬停提示、等比例坐标、拖动平移与自适应聚焦。
- [x] 三角函数 π 表示、对勾函数/二次函数根号保留。
- [x] 深色 / 浅色 / 跟随系统主题（默认跟随系统；首页与侧栏选择、记忆、首屏预应用、动画与使用说明浅色覆盖）。
- [x] 侧边栏“检查更新”（主动检查并自动更新）、窄屏最近学习折叠。
- [x] 小学数学（人教版 2024 六上）：9 个单元/实践 31 节、308 题、12 个动画、9 张章节导图。
- [x] 小学数学（人教版 2024 六下）：6 个单元 31 节、376 题、7 个动画组件、6 张章节导图。
- [x] 高中生物（人教版必修第一册）：6 章 19 节、306 题（含 18 道多问综合题）、16 个动画组件（19 个动画 key）、6 张章节导图 + 19 张小节导图。
- [x] 物理第四章「运动和力的关系」专题：牛顿第二定律应用、牛顿运动定律综合应用（4 章 23 节、351 题、17 个动画）。
- [ ] 物理继续补拔高题、实验题与更多动画。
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
- [ ] PWA 图标补 PNG，优化 iOS 安装体验。
- [ ] 如需国内加速：迁移到 Gitee + EdgeOne Pages / 国内对象存储。
- [ ] markmap 升级到 `@markmap/*` 1.x。

---

## 13. 变更检查清单

提交前确认：

- [ ] `npm.cmd run build` 通过。
- [ ] `npm.cmd run test:coverage` 通过（全局四项覆盖率 ≥ 80%）。
- [ ] 本次改动的逻辑文件已补充测试，pre-commit 的 `check:changed-coverage` 通过。
- [ ] 新增/修改的 `lessonId` 已同步题库、`lessonMindmaps.ts`、`extraAnims`。
- [ ] 新增章节已确认 `gradeId`（缺省高一上），且所有链接带 `gradeId`。
- [ ] 新小节已配练习题（附录类纯查阅小节除外）。
- [ ] 化学式、方程式、化合价准确。
- [ ] 新增动画已用 `defineAsyncComponent` 懒加载。
- [ ] 支持播放功能的动画已接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`，具备 `0.2× / 0.5× / 1× / 2×` 倍速（详见第 8 节强制规范）。
- [ ] 难度 `difficulty` 与可判分 `autoGradable` 已标注。
- [ ] `examMode` 下单题提交被禁用，只有交卷后统一判分。
- [ ] localStorage 新键带 `v1:` 前缀，并考虑迁移。
- [ ] 深色主题与 iPad 布局正常。
- [ ] 未提交 `node_modules` / `dist` / `coverage` / `*.zip`。
- [ ] commit message 使用中文 + 前缀（`feat:` / `content:` / `fix:` / `ci:`）。
- [ ] **只提交到本地；推送 GitHub 前已询问用户并得到明确同意。**

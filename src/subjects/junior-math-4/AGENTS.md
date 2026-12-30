# 初中数学八年级下（g8s2）AGENTS.md

本文件适用于 `src/subjects/junior-math-4/` 下的人教版（2024）初中数学八年级下册内容。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-math-4`
- 显示名称：数学
- 年级学期：`g8s2`（八年级下）
- 教材：人教版（2024）初中数学八年级下册
- 命题参考：常考题型与例题精讲重点参考**广东省中考**、**广州市/深圳市中考**、广东各地市模拟题及广州深圳名校期中期末题（全部标注为“改编”，不逐字照搬，题目/选项/解析/来源不出现具体学校名称，不编造具体年份真题）。

---

## 目录结构

```
src/subjects/junior-math-4/
├─ index.ts                     # 学科元信息 + 章节 + 动画/题库注册（gradeId: g8s2）
├─ content.ts                   # 汇总 6 个章节（contentCh19 ~ contentCh24）
├─ contentCh19.ts ~ contentCh24.ts # 6 章 33 节扩写正文（知识梳理/典型题型与典型例题/易错/中考常考/📌）
├─ exerciseKit.ts               # 题库构造函数（single/multiple/fill/judge/short/coachQ）
├─ exercises.ts                 # 基础题库（每节 3 题：单选/填空/判断）
├─ exercisesMore.ts             # 中档题库（每节 3 题：单选/填空/多选）
├─ exercisesHard.ts             # 拔高题库（每节 1 题）
├─ exercisesComprehensive.ts    # 多问综合题（18 道）
├─ exercisesCoach.ts            # 33 个小节配套重点题型聚合（132 题）
├─ exercisesCoachJ19.ts ~ exercisesCoachJ24.ts # 按章拆分的重点题型（每节 4 题）
├─ unitExercises.ts             # 6 章各 10 题单元过关
├─ tags.ts / mindmaps.ts / lessonMindmaps.ts
└─ anim/                        # 6 个交互动画实验台 + 通用例题精讲 JuniorCoach + 内嵌动态示意图
   ├─ RadicalLab.vue            # 二次根式实验室（概念、性质、乘除、加减、混合运算与化简）
   ├─ PythagorasLab.vue         # 勾股定理实验室（定理、面积法证明、逆定理、实际应用、最短路径与综合）
   ├─ QuadLab.vue               # 四边形实验室（多边形内角和、平行四边形、中位线、矩形、菱形、正方形、中点四边形）
   ├─ FunctionLab.vue           # 函数实验室（变量与函数、表示方法、图象、图象应用）
   ├─ LinearLab.vue             # 一次函数实验室（概念、图象与性质、待定系数法、与方程不等式、实际应用、方案选择）
   ├─ StatsLab.vue              # 数据的分析实验室（平均数、中位数与众数、方差、四分位数与箱线图、频数分布、综合决策）
   ├─ useLabLoop.ts             # 实验台统一 rAF 循环（scalePlaybackDelta 倍速、暂停/重置/卸载清理）
   ├─ JuniorCoach.vue           # 通用例题精讲（自测作答 / 动态示意图 / 分步解析 / 方法提炼 / 倍速播放）
   ├─ CoachFigure.vue           # 例题精讲页内嵌动态 SVG 示意图（随步骤与播放进度变化，支持参数滑块）
   ├─ coachVisuals.ts           # 132 页精讲动态示意图配置（33 小节 × 4 标签页）
   ├─ coachKit.ts               # 精讲数据类型、选项工具与 tab 构造器
   ├─ coachData.ts              # 精讲数据聚合（coachTabs / coachLessonIds）
   ├─ coachDataJ19.ts ~ coachDataJ24.ts # 6 章 33 小节精讲数据（每节 4 页，共 132 页）
   └─ junior-math4.css          # 初中数学八下浅色主题/交互动画/CoachFigure 专属覆盖
```

---

## 章节与 lessonId

初中数学八下内部学科 id 为 `junior-math-4`，显示名“数学”，全部章节属于八年级下学期 `g8s2`。教程按人教版（2024）八年级下册 6 章 33 节组织，正文使用 KaTeX，题目文本使用 Unicode。

| chapterId | lessonId |
|---|---|
| `jm19`（二次根式） | `j4-radical-concept`、`j4-radical-property`、`j4-radical-multiply`、`j4-radical-add`、`j4-radical-mixed` |
| `jm20`（勾股定理） | `j4-pythagoras-theorem`、`j4-pythagoras-proof`、`j4-pythagoras-converse`、`j4-pythagoras-apply`、`j4-pythagoras-topic` |
| `jm21`（四边形） | `j4-quad-polygon`、`j4-quad-parallelogram`、`j4-quad-midsegment`、`j4-quad-rectangle`、`j4-quad-rhombus`、`j4-quad-square`、`j4-quad-topic` |
| `jm22`（函数） | `j4-function-concept`、`j4-function-notation`、`j4-function-graph`、`j4-function-apply` |
| `jm23`（一次函数） | `j4-linear-concept`、`j4-linear-graph`、`j4-linear-determine`、`j4-linear-equation`、`j4-linear-apply`、`j4-linear-topic` |
| `jm24`（数据的分析） | `j4-stats-average`、`j4-stats-median`、`j4-stats-variance`、`j4-stats-quartile`、`j4-stats-group`、`j4-stats-topic` |

---

## 内容与教材口径

- 每节结构遵循通用模板：思维导图 + 正文（知识梳理 / 典型题型与典型例题 / 易错提醒 / 中考与名校常考 / 学习提示 / 📌 例题精讲指引）+ 练习；每节均配通用例题精讲。
- **题型与例题去重规则（重要）**：33 个小节统一使用单一段落 `### 典型题型与典型例题`——前半部分是各题型的识别特征与方法（不写 `示例：`），后半部分是完整题干与解答；不得保留独立的 `### 典型题型与方法` 或 `### 典型例题` 段落；新增素材/新题型优先加入 `anim/coachDataJ*.ts` 的例题精讲标签页或 `exercisesCoachJ*.ts` 配套练习。
- 正文公式用 KaTeX；题目、精讲、选项与解析文本用 Unicode，避免判分受排版影响。
- 全部正文均超过 1200 字，含 `> ⚠️`、`> 🎯` 与 `📌` 指引。
- 教材采用 2024 人教版八下：包含二次根式、勾股定理、四边形、函数、一次函数、数据的分析六章；多边形及其内角和属于本册四边形一章。

---

## 通用例题精讲与标准对齐

- **每个小节至少 1 个专属交互动画实验台**（强制，对齐七上数学、七下数学与八上数学精讲标准）：`index.ts` 注册 6 个实验台组件、33 个专题动画 key，并按 `lessonLabs` 挂到每个小节的 `lessonAnims`；所有实验台使用 `useLabLoop.ts` 的 rAF 循环与 `PlaybackSpeedControl.vue`（`0.2× / 0.5× / 1× / 2×`），暂停/切换标签/卸载清理 rAF。
- 通用例题精讲 `JuniorCoach.vue`：`junior-math-4/index.ts` 为 33 个小节分别注册 `<lessonId>-coach`（`props: { lessonId, title: '例题精讲' }`，不配语音）。数据按章拆在 `coachDataJ19.ts` ~ `coachDataJ24.ts`，每节 4 个标签页，共 132 页；每页含单选自测（错误提示）、**内嵌 `CoachFigure.vue` 动态 SVG 示意图**（由 `coachVisuals.ts` 的 132 组配置驱动，随步骤/播放进度更新并支持滑块调节）、4 步分步解析、4 行 SVG 步骤卡、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×` 倍速（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），可点步骤/上一步/下一步/重置，暂停/切换标签/切换小节/卸载清理 rAF。
- 配套重点题型：`exercisesCoachJ19.ts` ~ `exercisesCoachJ24.ts` 为 33 个小节各新增 4 题（`<lessonId>-c1` 单选、`-c2` 多选、`-c3` 填空、`-c4` 开放解答，共 132 题，全部带 `重点题型` 标签；`-c4` 不设 `autoGradable`），由 `exercisesCoach.ts` 聚合并合并进学科题库。
- 题目来源全部标注为改编类，主要包括 `广东中考改编`、`广州中考改编`、`深圳中考改编`、`广州模拟改编`、`深圳模拟改编`、`名校期中改编`、`名校期末改编`、`期末统考改编`、`八下常考·…` 等；不出现具体学校名称，不编造具体年份真题。
- 浅色主题专属覆盖：公共 `.player.lesson-coach` 在 `theme-light.css`；初中数学八下专属覆盖在 `anim/junior-math4.css`，已补充 `.player.junior-coach` 的 `.lc-diagram-body`、`.lc-panel-on`、`.lc-progress`、`.lc-step-readout`、`.cc-case-detail`，以及 `.player.jm4-lab` / `.player.junior-coach .coach-figure` 的 CSS 变量、浅色变量、自定义类和 SVG 底色覆盖。

---

## 题库 / 整卷 / 单元过关 / 动画

- 题库：`exercises.ts`（基础，每节 3 题，99 题）、`exercisesMore.ts`（中档，每节 3 题，99 题，含多选）、`exercisesHard.ts`（拔高，每节 1 题，33 题）、`exercisesComprehensive.ts`（多问综合 18 道）、`exercisesCoach.ts`（重点题型 132 题）、`unitExercises.ts`（每章 10 题，60 题），共 **441 题**（练习 381 + 单元过关 60，含 132 道重点题型），题目 id 全局唯一。
- 整卷：单选 10 题×3 分 + 填空 6 题×3 分 + 解答 6 题（8+8+8+8+10+10），共 22 题 / 100 分 / 120 分钟（`PAPER_SPECS['junior-math-4']`，复用初中数学组卷）。
- 章节小整卷：单选 6 题×4 分 + 填空 4 题×4 分 + 解答 2 题×10 分，共 60 分 / 45 分钟；填空或综合题不足时用同类型题目补足，总题量不足 8 题回退到普通单元过关。
- 动画：6 个专属交互动画实验台（`RadicalLab`、`PythagorasLab`、`QuadLab`、`FunctionLab`、`LinearLab`、`StatsLab`）按 `LAB_ANIMS` 注册 33 个专题动画 key，加上 `JuniorCoach` 的 33 个 `<lessonId>-coach` 入口，共 **66 个动画 key**；每个小节至少挂 1 个专属实验台 + 1 个含内嵌动态示意图的例题精讲；各实验台动画 `props.title` 互不重复。单元测试 `tests/unit/junior-math-4-anim.test.ts` 验证注册表、标题唯一性、6 个实验台的 SVG/滑块/播放/倍速/rAF 清理，以及 `CoachFigure` 的 132 页配置与动态渲染。
- `PaperView.vue` 的 `isJunior` 分支、`SubjectView.vue` 的整卷说明、`SymbolPad.vue` 与 `ExerciseList.vue` 的数学判断均已包含 `junior-math-4`。
- 单元过关：初中数学按章节小整卷 60 分 / 45 分钟（有 2 道以上综合题时）；否则回退到 10 题短测；按 80% 通过。
- 多问综合题：`exercisesComprehensive.ts` 18 道 + 单元过关每章 3 道多问解答（共 18 道）。
- 思维导图：章节 6 张 + 小节 33 张。

# 初中数学七年级下（g7s2）AGENTS.md

本文件适用于 `src/subjects/junior-math-2/` 下的人教版（2024）初中数学七年级下册内容。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-math-2`
- 显示名称：数学
- 年级学期：`g7s2`（七年级下）
- 教材：人教版（2024）初中数学七年级下册
- 命题参考：常考题型与例题精讲重点参考**广东省中考**、**广州市/深圳市中考**、广东各地市模拟题及广州深圳名校期中期末题（全部标注为“改编”，不逐字照搬，题目/选项/解析/来源不出现具体学校名称，不编造具体年份真题）。

---

## 目录结构

```
src/subjects/junior-math-2/
├─ index.ts                     # 学科元信息 + 章节 + 动画/题库注册（gradeId: g7s2）
├─ content.ts                   # 汇总 6 个章节（contentCh7 ~ contentCh12）
├─ contentCh7.ts ~ contentCh12.ts # 6 章 32 节扩写正文（知识梳理/典型题型与典型例题/易错/中考常考/📌）
├─ exerciseKit.ts               # 题库构造函数（single/multiple/fill/judge/short/coachQ）
├─ exercises.ts                 # 基础题库（每节 3 题：单选/填空/判断）
├─ exercisesMore.ts             # 中档题库（每节 3 题：单选/填空/多选）
├─ exercisesHard.ts             # 拔高题库（每节 1 题）
├─ exercisesComprehensive.ts    # 多问综合题（25 道）
├─ exercisesCoach.ts            # 32 个小节配套重点题型聚合（128 题）
├─ exercisesCoachJ7.ts ~ exercisesCoachJ12.ts # 按章拆分的重点题型（每节 4 题）
├─ unitExercises.ts             # 6 章各 10 题单元过关
├─ tags.ts / mindmaps.ts / lessonMindmaps.ts
└─ anim/                        # 6 个交互动画实验台 + 通用例题精讲 JuniorCoach + 内嵌动态示意图
   ├─ LinesLab.vue              # 相交线与平行线实验室（对顶角、垂直、三线八角、平行公理/判定/性质、命题、平移、拐点）
   ├─ RealLab.vue               # 实数实验室（平方根面积、立方根体积、实数与数轴、无理数估算）
   ├─ CoordinateLab.vue         # 平面直角坐标系实验室（象限/距离/对称、图形面积与中点、位置与路线、坐标平移、面积与规律）
   ├─ SystemLab.vue             # 二元一次方程组实验室（方程图像、代入/加减消元、配套问题、三元消元、含参图像）
   ├─ InequalityLab.vue         # 不等式实验室（解集数轴、性质天平、解不等式步骤、不等式组公共部分、方案/计费/含参）
   ├─ DataLab.vue               # 统计实验室（抽样与频率、直方图组距、统计图选择与样本估计）
   ├─ useLabLoop.ts             # 实验台统一 rAF 循环（scalePlaybackDelta 倍速、暂停/重置/卸载清理）
   ├─ JuniorCoach.vue           # 通用例题精讲（自测作答 / 动态示意图 / 分步解析 / 方法提炼 / 倍速播放）
   ├─ CoachFigure.vue           # 例题精讲页内嵌动态 SVG 示意图（随步骤与播放进度变化，支持参数滑块）
   ├─ coachVisuals.ts           # 128 页精讲动态示意图配置（32 小节 × 4 标签页）
   ├─ coachKit.ts               # 精讲数据类型、选项工具与 tab 构造器
   ├─ coachData.ts              # 精讲数据聚合（coachTabs / coachLessonIds）
   ├─ coachDataJ7.ts ~ coachDataJ12.ts # 6 章 32 小节精讲数据（每节 4 页，共 128 页）
   └─ junior-math2.css          # 初中数学七下浅色主题/交互动画/CoachFigure 专属覆盖
```

---

## 章节与 lessonId

初中数学七下内部学科 id 为 `junior-math-2`，显示名“数学”，全部章节属于七年级下学期 `g7s2`。教程按人教版（2024）七年级下册 6 章 32 节组织，正文使用 KaTeX，题目文本使用 Unicode。

| chapterId | lessonId |
|---|---|
| `jm7`（相交线与平行线） | `j2-lines-intersect`、`j2-perpendicular`、`j2-three-lines`、`j2-parallel-concept`、`j2-parallel-judge`、`j2-parallel-property`、`j2-proposition`、`j2-translation`、`j2-topic-parallel` |
| `jm8`（实数） | `j2-square-root`、`j2-cube-root`、`j2-real-number`、`j2-topic-real` |
| `jm9`（平面直角坐标系） | `j2-coord-concept`、`j2-coord-figure`、`j2-coord-location`、`j2-coord-translate`、`j2-topic-coord` |
| `jm10`（二元一次方程组） | `j2-system-concept`、`j2-system-substitution`、`j2-system-elimination`、`j2-system-application`、`j2-system-triple`、`j2-topic-system` |
| `jm11`（不等式与不等式组） | `j2-inequality-concept`、`j2-inequality-property`、`j2-linear-inequality`、`j2-inequality-system`、`j2-topic-inequality` |
| `jm12`（数据的收集、整理与描述） | `j2-survey`、`j2-histogram`、`j2-topic-data` |

---

## 内容与教材口径

- 每节结构遵循通用模板：思维导图 + 正文（知识梳理 / 典型题型与典型例题 / 易错提醒 / 中考与名校常考 / 📌 例题精讲指引）+ 练习；每节均配通用例题精讲。
- **题型与例题去重规则（重要）**：32 个小节统一使用单一段落 `### 典型题型与典型例题`——前半部分是各题型的识别特征与方法（不写 `示例：`），后半部分是完整题干与解答；不得保留独立的 `### 典型题型与方法` 或 `### 典型例题` 段落；新增素材/新题型优先加入 `anim/coachDataJ*.ts` 的例题精讲标签页或 `exercisesCoachJ*.ts` 配套练习。
- 正文公式用 KaTeX；题目、精讲、选项与解析文本用 Unicode，避免判分受排版影响。
- 全部正文均超过 1200 字，含 `> ⚠️`、`> 🎯` 与 `📌` 指引。

---

## 通用例题精讲与标准对齐

- **每个小节至少 1 个专属交互动画实验台**（强制，对齐七上数学与高一上数学精讲标准）：`index.ts` 注册 6 个实验台组件、32 个专题动画 key，并按 `lessonLabs` 挂到每个小节的 `lessonAnims`（部分小节挂 2 个角度不同的动画）；平面直角坐标系 5 节分别挂 `coord-concept`、`coord-figure`、`coord-location`、`coord-translate`、`coord-topic`（另加 `coord-figure` 辅助），其余章节同理。所有实验台使用 `useLabLoop.ts` 的 rAF 循环与 `PlaybackSpeedControl.vue`（`0.2× / 0.5× / 1× / 2×`），暂停/切换标签/卸载清理 rAF。
- 通用例题精讲 `JuniorCoach.vue`：`junior-math-2/index.ts` 为 32 个小节分别注册 `<lessonId>-coach`（`props: { lessonId, title: '例题精讲' }`，不配语音）。数据按章拆在 `coachDataJ7.ts` ~ `coachDataJ12.ts`，每节 4 个标签页，共 128 页；每页含单选自测（错误提示）、**内嵌 `CoachFigure.vue` 动态 SVG 示意图**（由 `coachVisuals.ts` 的 128 组配置驱动，随步骤/播放进度更新并支持滑块调节）、4 步分步解析、4 行 SVG 步骤卡、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×` 倍速（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），可点步骤/上一步/下一步/重置，暂停/切换标签/切换小节/卸载清理 rAF。
- 配套重点题型：`exercisesCoachJ7.ts` ~ `exercisesCoachJ12.ts` 为 32 个小节各新增 4 题（`<lessonId>-c1` 单选、`-c2` 多选、`-c3` 填空、`-c4` 开放解答，共 128 题，全部带 `重点题型` 标签；`-c4` 不设 `autoGradable`），由 `exercisesCoach.ts` 聚合并合并进学科题库。
- 题目来源全部标注为改编类，主要包括 `广东中考改编`、`广州中考改编`、`深圳中考改编`、`广州模拟改编`、`深圳模拟改编`、`名校期中改编`、`名校期末改编`、`期末统考改编` 等；不出现具体学校名称，不编造具体年份真题。
- 浅色主题专属覆盖：公共 `.player.lesson-coach` 在 `theme-light.css`；初中数学七下专属覆盖在 `anim/junior-math2.css`，已补充 `.player.junior-coach` 的 `.lc-diagram-body`、`.lc-panel-on`、`.lc-progress`、`.lc-step-readout`、`.cc-case-detail`，以及 `.player.jm2-lab` / `.player.junior-coach .coach-figure` 的 CSS 变量、浅色变量、自定义类和 SVG 底色覆盖。

---

## 题库 / 整卷 / 单元过关 / 动画

- 题库：`exercises.ts`（基础，每节 3 题）、`exercisesMore.ts`（中档，每节 3 题，含多选）、`exercisesHard.ts`（拔高，每节 1 题）、`exercisesComprehensive.ts`（多问综合 25 道）、`exercisesCoach.ts`（重点题型 128 题）、`unitExercises.ts`（每章 10 题），共 **437 题**（练习 377 + 单元过关 60，含 128 道重点题型），题目 id 全局唯一。
- 整卷：单选 10 题×3 分 + 填空 6 题×3 分 + 解答 6 题（8+8+8+8+10+10），共 22 题 / 100 分 / 120 分钟（`PAPER_SPECS['junior-math-2']`）。
- 章节小整卷：单选 6 题×4 分 + 填空 4 题×4 分 + 解答 2 题×10 分，共 60 分 / 45 分钟；填空或综合题不足时用同类型题目补足，总题量不足 8 题回退到普通单元过关。
- 动画：6 个专属交互动画实验台（`LinesLab`、`RealLab`、`CoordinateLab`、`SystemLab`、`InequalityLab`、`DataLab`）按 `LAB_ANIMS` 注册 32 个专题动画 key，加上 `JuniorCoach` 的 32 个 `<lessonId>-coach` 入口，共 **64 个动画 key**；每个小节至少挂 1 个专属实验台 + 1 个含内嵌动态示意图的例题精讲；各实验台动画 `props.title` 互不重复。单元测试 `tests/unit/junior-math-2-anim.test.ts` 验证注册表、标题唯一性、6 个实验台的 SVG/滑块/播放/倍速/rAF 清理，以及 `CoachFigure` 的 128 页配置与动态渲染。
- `PaperView.vue` 的 `isJunior` 分支、`SubjectView.vue` 的整卷说明、`SymbolPad.vue` 与 `ExerciseList.vue` 的数学判断均已包含 `junior-math-2`。
- 单元过关：初中数学按章节小整卷 60 分 / 45 分钟（有 2 道以上综合题时）；否则回退到 10 题短测；按 80% 通过。
- 多问综合题：25 道。
- 思维导图：章节 6 张 + 小节 32 张。

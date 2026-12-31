# 初中数学九年级下（g9s2）AGENTS.md

本文件适用于 `src/subjects/junior-math-6/` 下的人教版（2024）初中数学九年级下册内容。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-math-6`
- 显示名称：数学
- 年级学期：`g9s2`（九年级下）
- 教材：人教版（2024）初中数学九年级下册
- 命题参考：常考题型与例题精讲重点参考**广东省中考**、**广州市/深圳市中考**、广东各地市模拟题及广州深圳名校期中期末题（全部标注为“改编”，不逐字照搬，题目/选项/解析/来源不出现具体学校名称，不编造具体年份真题）。

---

## 目录结构

```
src/subjects/junior-math-6/
├─ index.ts                     # 学科元信息 + 章节 + 动画/题库注册（gradeId: g9s2）
├─ content.ts                   # 汇总 4 个章节（contentCh31 ~ contentCh34）
├─ contentCh31.ts ~ contentCh34.ts # 4 章 17 节扩写正文（知识梳理/典型题型与典型例题/易错/中考常考/📌）
├─ exerciseKit.ts               # 题库构造函数（single/multiple/fill/judge/short/coachQ）
├─ exercises.ts                 # 基础题库（每节 3 题：单选/填空/判断）
├─ exercisesMore.ts             # 中档题库（每节 3 题：单选/填空/多选）
├─ exercisesHard.ts             # 拔高题库（每节 1 题）
├─ exercisesComprehensive.ts    # 多问综合题（12 道）
├─ exercisesCoach.ts            # 17 个小节配套重点题型聚合（68 题）
├─ exercisesCoachJ31.ts ~ exercisesCoachJ34.ts # 按章拆分的重点题型（每节 4 题）
├─ unitExercises.ts             # 4 章各 10 题单元过关
├─ tags.ts / mindmaps.ts / lessonMindmaps.ts
└─ anim/                        # 4 个交互动画实验台 + 通用例题精讲 JuniorCoach + 内嵌动态示意图
   ├─ SimilarLab.vue            # 相似实验室（图形的相似、平行线分线段成比例、相似判定、相似性质、相似应用、位似）
   ├─ TrigLab.vue               # 锐角三角函数实验室（定义、特殊角、解直角三角形、解直角三角形应用）
   ├─ ViewModelLab.vue          # 投影与视图实验室（投影、三视图的画法、由三视图想象几何体）
   ├─ ProbabilityLab.vue        # 概率实验室（随机事件、概率、用列举法求概率、用频率估计概率）
   ├─ useLabLoop.ts             # 实验台统一 rAF 循环（scalePlaybackDelta 倍速、暂停/重置/卸载清理）
   ├─ plot.ts                   # 数值格式化工具
   ├─ JuniorCoach.vue           # 通用例题精讲（自测作答 / 动态示意图 / 分步解析 / 方法提炼 / 倍速播放）
   ├─ CoachFigure.vue           # 例题精讲页内嵌动态 SVG 示意图（随步骤与播放进度变化，支持参数滑块）
   ├─ coachVisuals.ts           # 68 页精讲动态示意图配置（17 小节 × 4 标签页）
   ├─ coachKit.ts               # 精讲数据类型、选项工具与 tab 构造器
   ├─ coachData.ts              # 精讲数据聚合（coachTabs / coachLessonIds）
   ├─ coachDataJ31.ts ~ coachDataJ34.ts # 4 章 17 小节精讲数据（每节 4 页，共 68 页）
   └─ junior-math6.css          # 初中数学九下浅色主题/交互动画/CoachFigure 专属覆盖
```

---

## 章节与 lessonId

初中数学九下内部学科 id 为 `junior-math-6`，显示名“数学”，全部章节属于九年级下学期 `g9s2`。教程按人教版（2024）九年级下册 4 章 17 节组织，正文使用 KaTeX，题目文本使用 Unicode。

| chapterId | lessonId |
|---|---|
| `jm31`（相似） | `j6-similar-concept`、`j6-similar-parallel`、`j6-similar-judge`、`j6-similar-property`、`j6-similar-apply`、`j6-similar-homothetic` |
| `jm32`（锐角三角函数） | `j6-trig-concept`、`j6-trig-special`、`j6-trig-solve`、`j6-trig-apply` |
| `jm33`（投影与视图） | `j6-projection`、`j6-view-draw`、`j6-view-restore` |
| `jm34`（随机事件的概率） | `j6-prob-event`、`j6-prob-concept`、`j6-prob-list`、`j6-prob-frequency` |

---

## 内容与教材口径

- 每节结构遵循通用模板：思维导图 + 正文（知识梳理 / 典型题型与典型例题 / 易错提醒 / 中考与名校常考 / 学习提示 / 📌 例题精讲指引）+ 练习；每节均配通用例题精讲。
- **题型与例题去重规则（重要）**：17 个小节统一使用单一段落 `### 典型题型与典型例题`——前半部分是各题型的识别特征与方法（不写 `示例：`），后半部分是完整题干与解答；不得保留独立的 `### 典型题型与方法` 或 `### 典型例题` 段落；新增素材/新题型优先加入 `anim/coachDataJ*.ts` 的例题精讲标签页或 `exercisesCoachJ*.ts` 配套练习。
- 正文公式用 KaTeX；题目、精讲、选项与解析文本用 Unicode，避免判分受排版影响。
- 全部正文均超过 1200 字，含 `> ⚠️`、`> 🎯` 与 `📌` 指引。
- 教材采用 2024 人教版九下：相似、锐角三角函数、投影与视图、随机事件的概率四章；反比例函数与圆、直线与圆的位置关系已在九上 `junior-math-5` 中学习，本册不重复编排。

---

## 通用例题精讲与标准对齐

- **每个小节至少 1 个专属交互动画实验台**（强制，对齐高一上数学与七上/七下/八上/八下/九上数学精讲标准）：`index.ts` 注册 4 个实验台组件、17 个专题动画 key，并按 `lessonLabs` 挂到每个小节的 `lessonAnims`；所有实验台使用 `useLabLoop.ts` 的 rAF 循环与 `PlaybackSpeedControl.vue`（`0.2× / 0.5× / 1× / 2×`），暂停/切换标签/卸载清理 rAF。
- 通用例题精讲 `JuniorCoach.vue`：`junior-math-6/index.ts` 为 17 个小节分别注册 `<lessonId>-coach`（`props: { lessonId, title: '例题精讲' }`，不配语音）。数据按章拆在 `coachDataJ31.ts` ~ `coachDataJ34.ts`，每节 4 个标签页，共 68 页；每页含单选自测（错误提示）、**内嵌 `CoachFigure.vue` 动态 SVG 示意图**（由 `coachVisuals.ts` 的 68 组配置驱动，随步骤/播放进度更新并支持滑块调节）、4 步分步解析、4 行 SVG 步骤卡、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×` 倍速（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），可点步骤/上一步/下一步/重置，暂停/切换标签/切换小节/卸载清理 rAF。
- 配套重点题型：`exercisesCoachJ31.ts` ~ `exercisesCoachJ34.ts` 为 17 个小节各新增 4 题（`<lessonId>-c1` 单选、`-c2` 多选、`-c3` 填空、`-c4` 开放解答，共 68 题，全部带 `重点题型` 标签；`-c4` 不设 `autoGradable`），由 `exercisesCoach.ts` 聚合并合并进学科题库。
- 题目来源全部标注为改编类，主要包括 `广东中考改编`、`广州中考改编`、`深圳中考改编`、`广州模拟改编`、`深圳模拟改编`、`名校期中改编`、`名校期末改编`、`期末统考改编`、`九下常考·…` 等；不出现具体学校名称，不编造具体年份真题。
- 浅色主题专属覆盖：公共 `.player.lesson-coach` 在 `theme-light.css`；初中数学九下专属覆盖在 `anim/junior-math6.css`，已补充 `.player.junior-coach` 的 `.lc-diagram-body`、`.lc-panel-on`、`.lc-progress`、`.lc-step-readout`、`.cc-case-detail`，以及 `.player.jm6-lab` / `.player.junior-coach .coach-figure` 的 CSS 变量、浅色变量、自定义类和 SVG 底色覆盖。

---

## 题库 / 整卷 / 单元过关 / 动画

- 题库：`exercises.ts`（基础，每节 3 题，51 题）、`exercisesMore.ts`（中档，每节 3 题，51 题，含多选）、`exercisesHard.ts`（拔高，每节 1 题，17 题）、`exercisesComprehensive.ts`（多问综合 12 道）、`exercisesCoach.ts`（重点题型 68 题）、`unitExercises.ts`（每章 10 题，40 题），共 **239 题**（练习 199 + 单元过关 40，含 12 道多问综合题、68 道重点题型），题目 id 全局唯一。
- 整卷：单选 10 题×3 分 + 填空 6 题×3 分 + 解答 6 题（8+8+8+8+10+10），共 22 题 / 100 分 / 120 分钟（`PAPER_SPECS['junior-math-6']`，复用初中数学组卷）。
- 章节小整卷：单选 6 题×4 分 + 填空 4 题×4 分 + 解答 2 题×10 分，共 60 分 / 45 分钟；填空或综合题不足时用同类型题目补足，总题量不足 8 题回退到普通单元过关。
- 动画：4 个专属交互动画实验台（`SimilarLab`、`TrigLab`、`ViewModelLab`、`ProbabilityLab`）按 `LAB_ANIMS` 注册 17 个专题动画 key，加上 `JuniorCoach` 的 17 个 `<lessonId>-coach` 入口，共 **34 个动画 key**；每个小节至少挂 1 个专属实验台 + 1 个含内嵌动态示意图的例题精讲；各实验台动画 `props.title` 互不重复。单元测试 `tests/unit/junior-math-6-anim.test.ts` 验证注册表、标题唯一性、4 个实验台的 SVG/滑块/播放/倍速/rAF 清理，以及 `CoachFigure` 的 68 页配置与动态渲染。
- `PaperView.vue` 的 `isJunior` 分支、`SubjectView.vue` 的整卷说明、`SymbolPad.vue` 与 `ExerciseList.vue` 的数学判断均已包含 `junior-math-6`。
- 单元过关：初中数学按章节小整卷 60 分 / 45 分钟（有 2 道以上综合题时）；否则回退到 10 题短测；按 80% 通过。
- 多问综合题：`exercisesComprehensive.ts` 12 道 + 单元过关每章 2 道多问解答（共 8 道）。
- 思维导图：章节 4 张 + 小节 17 张。

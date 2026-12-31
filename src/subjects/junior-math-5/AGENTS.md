# 初中数学九年级上（g9s1）AGENTS.md

本文件适用于 `src/subjects/junior-math-5/` 下的人教版（2024）初中数学九年级上册内容。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-math-5`
- 显示名称：数学
- 年级学期：`g9s1`（九年级上）
- 教材：人教版（2024）初中数学九年级上册
- 命题参考：常考题型与例题精讲重点参考**广东省中考**、**广州市/深圳市中考**、广东各地市模拟题及广州深圳名校期中期末题（全部标注为“改编”，不逐字照搬，题目/选项/解析/来源不出现具体学校名称，不编造具体年份真题）。

---

## 目录结构

```
src/subjects/junior-math-5/
├─ index.ts                     # 学科元信息 + 章节 + 动画/题库注册（gradeId: g9s1）
├─ content.ts                   # 汇总 6 个章节（contentCh25 ~ contentCh30）
├─ contentCh25.ts ~ contentCh30.ts # 6 章 29 节扩写正文（知识梳理/典型题型与典型例题/易错/中考常考/📌）
├─ exerciseKit.ts               # 题库构造函数（single/multiple/fill/judge/short/coachQ）
├─ exercises.ts                 # 基础题库（每节 3 题：单选/填空/判断）
├─ exercisesMore.ts             # 中档题库（每节 3 题：单选/填空/多选）
├─ exercisesHard.ts             # 拔高题库（每节 1 题）
├─ exercisesComprehensive.ts    # 多问综合题（18 道）
├─ exercisesCoach.ts            # 29 个小节配套重点题型聚合（116 题）
├─ exercisesCoachJ25.ts ~ exercisesCoachJ30.ts # 按章拆分的重点题型（每节 4 题）
├─ unitExercises.ts             # 6 章各 10 题单元过关
├─ tags.ts / mindmaps.ts / lessonMindmaps.ts
└─ anim/                        # 6 个交互动画实验台 + 通用例题精讲 JuniorCoach + 内嵌动态示意图
   ├─ QuadraticLab.vue          # 一元二次方程实验室（概念、配方、公式、因式分解、韦达定理、实际应用）
   ├─ QuadFuncLab.vue           # 二次函数实验室（概念、y=ax²、顶点式、一般式、与方程、实际应用）
   ├─ InverseLab.vue            # 反比例函数实验室（概念、图象与性质、实际应用）
   ├─ RotateLab.vue             # 旋转实验室（旋转、中心对称、中心对称图形、关于原点对称）
   ├─ CircleLab.vue             # 圆实验室（概念、过三点、垂径定理、圆心角弧弦、圆周角、弧长扇形）
   ├─ CircleLineLab.vue         # 直线与圆实验室（位置关系、切线、内切圆、正多边形与圆）
   ├─ useLabLoop.ts             # 实验台统一 rAF 循环（scalePlaybackDelta 倍速、暂停/重置/卸载清理）
   ├─ useEqualAxes.ts           # 等比例坐标视口（缩放、拖动平移、适应图像）
   ├─ graphLayout.ts / graphTicks.ts / plot.ts # 函数图像绘图区、刻度、采样截断与根式工具
   ├─ GraphZoomBar.vue          # 函数图像缩放/平移工具条
   ├─ JuniorCoach.vue           # 通用例题精讲（自测作答 / 动态示意图 / 分步解析 / 方法提炼 / 倍速播放）
   ├─ CoachFigure.vue           # 例题精讲页内嵌动态 SVG 示意图（随步骤与播放进度变化，支持参数滑块）
   ├─ coachVisuals.ts           # 116 页精讲动态示意图配置（29 小节 × 4 标签页）
   ├─ coachKit.ts               # 精讲数据类型、选项工具与 tab 构造器
   ├─ coachData.ts              # 精讲数据聚合（coachTabs / coachLessonIds）
   ├─ coachDataJ25.ts ~ coachDataJ30.ts # 6 章 29 小节精讲数据（每节 4 页，共 116 页）
   └─ junior-math5.css          # 初中数学九上浅色主题/交互动画/CoachFigure 专属覆盖
```

---

## 章节与 lessonId

初中数学九上内部学科 id 为 `junior-math-5`，显示名“数学”，全部章节属于九年级上学期 `g9s1`。教程按人教版（2024）九年级上册 6 章 29 节组织，正文使用 KaTeX，题目文本使用 Unicode。

| chapterId | lessonId |
|---|---|
| `jm25`（一元二次方程） | `j5-quadratic-concept`、`j5-quadratic-complete`、`j5-quadratic-formula`、`j5-quadratic-factor`、`j5-quadratic-vieta`、`j5-quadratic-apply` |
| `jm26`（二次函数） | `j5-quadfunc-concept`、`j5-quadfunc-ax2`、`j5-quadfunc-vertex`、`j5-quadfunc-general`、`j5-quadfunc-equation`、`j5-quadfunc-apply` |
| `jm27`（反比例函数） | `j5-inverse-concept`、`j5-inverse-graph`、`j5-inverse-apply` |
| `jm28`（旋转） | `j5-rotate-concept`、`j5-rotate-center`、`j5-rotate-symmetric`、`j5-rotate-origin` |
| `jm29`（圆） | `j5-circle-concept`、`j5-circle-three`、`j5-circle-chord`、`j5-circle-central`、`j5-circle-inscribed`、`j5-circle-arc` |
| `jm30`（直线与圆的位置关系） | `j5-circle-line`、`j5-circle-tangent`、`j5-circle-incircle`、`j5-circle-polygon` |

---

## 内容与教材口径

- 每节结构遵循通用模板：思维导图 + 正文（知识梳理 / 典型题型与典型例题 / 易错提醒 / 中考与名校常考 / 学习提示 / 📌 例题精讲指引）+ 练习；每节均配通用例题精讲。
- **题型与例题去重规则（重要）**：29 个小节统一使用单一段落 `### 典型题型与典型例题`——前半部分是各题型的识别特征与方法（不写 `示例：`），后半部分是完整题干与解答；不得保留独立的 `### 典型题型与方法` 或 `### 典型例题` 段落；新增素材/新题型优先加入 `anim/coachDataJ*.ts` 的例题精讲标签页或 `exercisesCoachJ*.ts` 配套练习。
- 正文公式用 KaTeX；题目、精讲、选项与解析文本用 Unicode，避免判分受排版影响。
- 全部正文均超过 1200 字，含 `> ⚠️`、`> 🎯` 与 `📌` 指引。
- 教材采用 2024 人教版九上：一元二次方程、二次函数、反比例函数、旋转、圆、直线与圆的位置关系六章。

---

## 通用例题精讲与标准对齐

- **每个小节至少 1 个专属交互动画实验台**（强制，对齐高一上数学与七上/七下/八上/八下数学精讲标准）：`index.ts` 注册 6 个实验台组件、29 个专题动画 key，并按 `lessonLabs` 挂到每个小节的 `lessonAnims`；所有实验台使用 `useLabLoop.ts` 的 rAF 循环与 `PlaybackSpeedControl.vue`（`0.2× / 0.5× / 1× / 2×`），暂停/切换标签/卸载清理 rAF。函数类实验台（`QuadraticLab`、`QuadFuncLab`、`InverseLab`）使用 `useEqualAxes.ts` 等比例坐标视口，带坐标轴与刻度、关键点/关键线、悬停坐标、滚轮缩放、拖动平移、适应图像与 `GraphZoomBar.vue`；曲线超出视图时由 `plot.ts` 断成多段，不会在边界形成多余横线；二次方程无理根保留根号。
- 通用例题精讲 `JuniorCoach.vue`：`junior-math-5/index.ts` 为 29 个小节分别注册 `<lessonId>-coach`（`props: { lessonId, title: '例题精讲' }`，不配语音）。数据按章拆在 `coachDataJ25.ts` ~ `coachDataJ30.ts`，每节 4 个标签页，共 116 页；每页含单选自测（错误提示）、**内嵌 `CoachFigure.vue` 动态 SVG 示意图**（由 `coachVisuals.ts` 的 116 组配置驱动，随步骤/播放进度更新并支持滑块调节）、4 步分步解析、4 行 SVG 步骤卡、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×` 倍速（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），可点步骤/上一步/下一步/重置，暂停/切换标签/切换小节/卸载清理 rAF。
- 配套重点题型：`exercisesCoachJ25.ts` ~ `exercisesCoachJ30.ts` 为 29 个小节各新增 4 题（`<lessonId>-c1` 单选、`-c2` 多选、`-c3` 填空、`-c4` 开放解答，共 116 题，全部带 `重点题型` 标签；`-c4` 不设 `autoGradable`），由 `exercisesCoach.ts` 聚合并合并进学科题库。
- 题目来源全部标注为改编类，主要包括 `广东中考改编`、`广州中考改编`、`深圳中考改编`、`广州模拟改编`、`深圳模拟改编`、`名校期中改编`、`名校期末改编`、`期末统考改编`、`九上常考·…` 等；不出现具体学校名称，不编造具体年份真题。
- 浅色主题专属覆盖：公共 `.player.lesson-coach` 在 `theme-light.css`；初中数学九上专属覆盖在 `anim/junior-math5.css`，已补充 `.player.junior-coach` 的 `.lc-diagram-body`、`.lc-panel-on`、`.lc-progress`、`.lc-step-readout`、`.cc-case-detail`，以及 `.player.jm5-lab` / `.player.junior-coach .coach-figure` 的 CSS 变量、浅色变量、自定义类和 SVG 底色覆盖。

---

## 题库 / 整卷 / 单元过关 / 动画

- 题库：`exercises.ts`（基础，每节 3 题，87 题）、`exercisesMore.ts`（中档，每节 3 题，87 题，含多选）、`exercisesHard.ts`（拔高，每节 1 题，29 题）、`exercisesComprehensive.ts`（多问综合 18 道）、`exercisesCoach.ts`（重点题型 116 题）、`unitExercises.ts`（每章 10 题，60 题），共 **397 题**（练习 337 + 单元过关 60，含 116 道重点题型），题目 id 全局唯一。
- 整卷：单选 10 题×3 分 + 填空 6 题×3 分 + 解答 6 题（8+8+8+8+10+10），共 22 题 / 100 分 / 120 分钟（`PAPER_SPECS['junior-math-5']`，复用初中数学组卷）。
- 章节小整卷：单选 6 题×4 分 + 填空 4 题×4 分 + 解答 2 题×10 分，共 60 分 / 45 分钟；填空或综合题不足时用同类型题目补足，总题量不足 8 题回退到普通单元过关。
- 动画：6 个专属交互动画实验台（`QuadraticLab`、`QuadFuncLab`、`InverseLab`、`RotateLab`、`CircleLab`、`CircleLineLab`）按 `LAB_ANIMS` 注册 29 个专题动画 key，加上 `JuniorCoach` 的 29 个 `<lessonId>-coach` 入口，共 **58 个动画 key**；每个小节至少挂 1 个专属实验台 + 1 个含内嵌动态示意图的例题精讲；各实验台动画 `props.title` 互不重复。单元测试 `tests/unit/junior-math-5-anim.test.ts` 验证注册表、标题唯一性、6 个实验台的 SVG/滑块/播放/倍速/rAF 清理，以及 `CoachFigure` 的 116 页配置与动态渲染。
- `PaperView.vue` 的 `isJunior` 分支、`SubjectView.vue` 的整卷说明、`SymbolPad.vue` 与 `ExerciseList.vue` 的数学判断均已包含 `junior-math-5`。
- 单元过关：初中数学按章节小整卷 60 分 / 45 分钟（有 2 道以上综合题时）；否则回退到 10 题短测；按 80% 通过。
- 多问综合题：`exercisesComprehensive.ts` 18 道 + 单元过关每章 3 道多问解答（共 18 道）。
- 思维导图：章节 6 张 + 小节 29 张。

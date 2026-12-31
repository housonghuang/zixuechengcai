# 高中数学（高二下）AGENTS.md

本文件适用于 `src/subjects/math-4/` 下的高中数学选择性必修第二册、第三册内容。修改该学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`math-4`
- 年级学期：`g2s2`（高二下）
- 教材：人教版高中数学选择性必修第二册（第四章 数列、第五章 一元函数的导数及其应用）、选择性必修第三册（第六章 计数原理、第七章 随机变量及其分布、第八章 成对数据的统计分析）（2019 人教 A 版）
- 高考命题：广东省高考数学使用全国卷（新课标Ⅰ卷）；编写、改编高考题型与“高考常考”时优先参考全国卷。
- 对应入口：`src/subject-entries/g2s2-math.ts`

---

## 目录结构

```
src/subjects/math-4/
├─ index.ts                    # 学科元信息 + 章节 + 动画/题库注册
├─ contentCh1.ts               # 第四章 数列（4 节）
├─ contentCh2.ts               # 第五章 一元函数的导数及其应用（3 节）
├─ contentCh3.ts               # 第六章 计数原理（3 节）
├─ contentCh4.ts               # 第七章 随机变量及其分布（5 节）
├─ contentCh5.ts               # 第八章 成对数据的统计分析（3 节）
├─ content.ts                  # 合并五章正文（Markdown + KaTeX）
├─ exercises.ts                # 基础题（每节 3 题，难度 1）
├─ exercisesMore.ts            # 中档题（每节 2 题，难度 2，含 1 道难度 3 多选）
├─ exercisesHard.ts            # 拔高题（每节 1 题，难度 3）
├─ exercisesCoach.ts           # 精讲配套题（每节 3 题，重点题型）
├─ exercisesComprehensive.ts   # 章末多问综合题（每章 2 题，共 10 题）
├─ unitExercises.ts            # 每章 10 道单元过关题（共 50 题）
├─ exerciseKit.ts              # 题库构造辅助函数
├─ mindmaps.ts                 # 章节导图（5 张）
├─ lessonMindmaps.ts           # 小节导图（18 张）
├─ tags.ts                     # 知识点标签
└─ anim/                       # 动画与精讲
   ├─ math4.css                # 精讲/示意图样式与浅色主题覆盖
   ├─ coachKit.ts              # 精讲标签页数据结构与构造函数
   ├─ coachDataCh1.ts          # 第四章 4 节 × 4 页精讲数据
   ├─ coachDataCh2.ts          # 第五章 3 节 × 4 页精讲数据
   ├─ coachDataCh3.ts          # 第六章 3 节 × 4 页精讲数据
   ├─ coachDataCh4.ts          # 第七章 5 节 × 4 页精讲数据
   ├─ coachDataCh5.ts          # 第八章 3 节 × 4 页精讲数据
   ├─ coachData.ts             # 合并 18 节共 72 页精讲数据
   ├─ CoachFigure.vue          # 随步骤/滑块变化的动态 SVG 示意图
   └─ Math4Coach.vue           # 通用例题精讲（自测、分步播放、倍速控制）
```

---

## 章节与 lessonId

| chapterId | lessonId |
|---|---|
| `s4` 第四章 数列 | `seq-concept`、`seq-arithmetic`、`seq-geometric`、`seq-induction` |
| `s5` 第五章 一元函数的导数及其应用 | `derivative-concept`、`derivative-calc`、`derivative-apply` |
| `s6` 第六章 计数原理 | `counting-principles`、`permutation-combination`、`binomial-theorem` |
| `s7` 第七章 随机变量及其分布 | `conditional-probability`、`random-variable`、`numeric-characteristics`、`binomial-hypergeometric`、`normal-distribution` |
| `s8` 第八章 成对数据的统计分析 | `correlation`、`regression`、`independence-test` |

---

## 内容与题库规模

- 5 章 18 节；每节练习 9 题（基础 3 + 中档 2 + 拔高 1 + 重点题型 3），章末综合 10 题，单元过关 50 题，共 222 题（含 72 道重点题型）。
- 正文公式用 KaTeX（`$...$` / `$$...$$`）；题目文本用 Unicode，避免判分受排版影响。
- 每节正文均包含知识梳理、典型题型与典型例题、`> ⚠️ 易错`、`> 📌 典型例题`、`> 🎯 高考常考`。
- 整卷：19 题 / 150 分 / 120 分钟（单选 8 + 多选 3 + 填空 3 + 解答 5）；单元过关小整卷：10 题 / 60 分 / 45 分钟（单选 4 + 多选 2 + 填空 2 + 解答 2）。

---

## 动画与精讲约定

- 每个小节挂 1 个例题精讲动画 key（`<lessonId>-coach`），通过 `props.lessonId` 从 `coachTabs` 取出本节 4 页精讲。
- `Math4Coach.vue` 支持自测判对错、标签页切换、上一步/下一步、自动分步播放与 `0.2× / 0.5× / 1× / 2×` 倍速；rAF 统一用 `scalePlaybackDelta()`，切换小节/标签或卸载时清理。
- `CoachFigure.vue` 按 `visual.kind + visual.mode` 渲染 18 种动态 SVG 示意图：
  - `seq`：`concept` / `arithmetic` / `geometric` / `induction`
  - `deriv`：`concept` / `calc` / `apply`
  - `count`：`principles` / `perm` / `binom`
  - `prob`：`cprob` / `rvar` / `numc` / `bino` / `normal`
  - `stat`：`corr` / `regress` / `indep`
- 深色样式写在 `anim/math4.css` 的 `.m4-*` 规则中，浅色覆盖统一用 `.app-root.theme-light .player.m4-coach ...` 放在同一文件，不往 `src/theme-light.css` 追加学科专属规则。
- 测试：`tests/unit/math-4-content.test.ts`、`tests/unit/math-4-coach.test.ts`、`tests/unit/math-4-anim.test.ts`。

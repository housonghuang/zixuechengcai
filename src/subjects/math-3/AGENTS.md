# 高中数学（高二上）AGENTS.md

本文件适用于 `src/subjects/math-3/` 下的高中数学选择性必修第一册内容。修改该学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`math-3`
- 年级学期：`g2s1`（高二上）
- 教材：人教版高中数学选择性必修第一册（2019 人教 A 版）
- 高考命题：广东省高考数学使用全国卷（新课标Ⅰ卷）；编写、改编高考题型与“高考常考”时优先参考全国卷。
- 对应入口：`src/subject-entries/g2s1-math.ts`

---

## 目录结构

```
src/subjects/math-3/
├─ index.ts                    # 学科元信息 + 章节 + 动画/题库注册
├─ contentCh1.ts               # 第一章 空间向量与立体几何（4 节）
├─ contentCh2.ts               # 第二章 直线和圆的方程（5 节）
├─ contentCh3.ts               # 第三章 圆锥曲线的方程（4 节）
├─ content.ts                  # 合并三章正文（Markdown + KaTeX）
├─ exercises.ts                # 基础题（每节 3 题，难度 1）
├─ exercisesMore.ts            # 中档题（每节 2 题，难度 2）
├─ exercisesHard.ts            # 拔高题（每节 1 题，难度 3）
├─ exercisesCoach.ts           # 精讲配套题（每节 3 题，重点题型）
├─ exercisesComprehensive.ts   # 章末多问综合题（每章 2 题，共 6 题）
├─ unitExercises.ts            # 每章 10 道单元过关题
├─ exerciseKit.ts              # 题库构造辅助函数
├─ mindmaps.ts                 # 章节导图（3 张）
├─ lessonMindmaps.ts           # 小节导图（13 张）
├─ tags.ts                     # 知识点标签
└─ anim/                       # 动画与精讲
   ├─ math3.css                # 精讲/示意图样式与浅色主题覆盖
   ├─ coachKit.ts              # 精讲标签页数据结构与构造函数
   ├─ coachDataCh1.ts          # 第一章 4 节 × 4 页精讲数据
   ├─ coachDataCh2.ts          # 第二章 5 节 × 4 页精讲数据
   ├─ coachDataCh3.ts          # 第三章 4 节 × 4 页精讲数据
   ├─ coachData.ts             # 合并 13 节共 52 页精讲数据
   ├─ CoachFigure.vue          # 随步骤/滑块变化的动态 SVG 示意图
   └─ Math3Coach.vue           # 通用例题精讲（自测、分步播放、倍速控制）
```

---

## 章节与 lessonId

| chapterId | lessonId |
|---|---|
| `s1` 第一章 空间向量与立体几何 | `space-vector-ops`、`space-vector-basis`、`space-vector-coord`、`space-vector-apply` |
| `s2` 第二章 直线和圆的方程 | `line-slope`、`line-equation`、`line-distance`、`circle-equation`、`circle-position` |
| `s3` 第三章 圆锥曲线的方程 | `ellipse`、`hyperbola`、`parabola`、`conic-line` |

---

## 内容与题库规模

- 3 章 13 节；每节练习 9 题（基础 3 + 中档 2 + 拔高 1 + 重点题型 3），章末综合 6 题，单元过关 30 题，共 153 题。
- 正文公式用 KaTeX（`$...$` / `$$...$$`）；题目文本用 Unicode，避免判分受排版影响。
- 每节正文均包含知识梳理、典型题型与典型例题、`> ⚠️ 易错`、`> 📌 典型例题`、`> 🎯 高考常考`。
- 整卷：19 题 / 150 分 / 120 分钟（单选 8 + 多选 3 + 填空 3 + 解答 5）；单元过关小整卷：10 题 / 60 分 / 45 分钟（单选 4 + 多选 2 + 填空 2 + 解答 2）。

---

## 动画与精讲约定

- 每个小节挂 1 个例题精讲动画 key（`<lessonId>-coach`），通过 `props.lessonId` 从 `coachTabs` 取出本节 4 页精讲。
- `Math3Coach.vue` 支持自测判对错、标签页切换、上一步/下一步、自动分步播放与 `0.2× / 0.5× / 1× / 2×` 倍速；rAF 统一用 `scalePlaybackDelta()`，切换小节/标签或卸载时清理。
- `CoachFigure.vue` 按 `visual.kind + visual.mode` 渲染 13 种动态 SVG 示意图：
  - `space`：`ops` / `basis` / `coord` / `apply`
  - `line`：`slope` / `equation` / `distance` / `circle` / `position`
  - `conic`：`ellipse` / `hyperbola` / `parabola` / `conic-line`
- 深色样式写在 `anim/math3.css` 的 `.m3-*` 规则中，浅色覆盖统一用 `.app-root.theme-light .player.m3-coach ...` 放在同一文件，不往 `src/theme-light.css` 追加学科专属规则。
- 测试：`tests/unit/math-3-content.test.ts`、`tests/unit/math-3-coach.test.ts`、`tests/unit/math-3-anim.test.ts`。

# 初中数学七年级上（g7s1）AGENTS.md

本文件适用于 `src/subjects/junior-math/` 下的人教版（2024）初中数学七年级上册（初一上册）内容。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-math`
- 显示名称：数学
- 年级学期：`g7s1`（七年级上 / 初一上）
- 教材：人教版（2024）初中数学七年级上册

---

## 目录结构

```
src/subjects/junior-math/
├─ index.ts                     # 学科元信息 + 章节 + 动画/题库注册（gradeId: g7s1）
├─ content.ts                   # 6 章 34 节正文（Markdown + KaTeX）
├─ exercises.ts                 # 基础题库（每节 3 题：单选/填空/判断）
├─ exercisesMore.ts             # 中档题库（每节 3 题，含多选）
├─ exercisesHard.ts             # 拔高题库（每节 1 题）
├─ exercisesComprehensive.ts    # 多问综合题（18 道，每章 3 道）
├─ unitExercises.ts             # 6 章各 10 题单元过关
├─ tags.ts / mindmaps.ts / lessonMindmaps.ts
└─ anim/                        # 6 个交互组件（NumberLineLab / RationalOpsLab / AlgebraLab / PolyLab / EquationLab / GeometryLab），通过 initialTab 复用为 25 个动画 key
```

---

## 章节与 lessonId

初中数学内部学科 id 为 `junior-math`，显示名“数学”，全部章节属于七年级上学期 `g7s1`。教程按人教版（2024）七年级上册 6 章 34 节组织，正文使用 KaTeX，题目文本使用 Unicode。

| chapterId | lessonId |
|---|---|
| `jm1`（有理数） | `jm-positive-negative`、`jm-rational`、`jm-number-line`、`jm-opposite-absolute`、`jm-compare`、`jm-topic-number-line` |
| `jm2`（有理数的运算） | `jm-add-sub`、`jm-mul-div`、`jm-power`、`jm-mixed-ops`、`jm-scientific`、`jm-topic-ops` |
| `jm3`（代数式） | `jm-algebraic-expr`、`jm-algebraic-value`、`jm-topic-algebra` |
| `jm4`（整式的加减） | `jm-monomial`、`jm-like-terms`、`jm-bracket`、`jm-topic-poly` |
| `jm5`（一元一次方程） | `jm-equation-concept`、`jm-equation-property`、`jm-solve-merge`、`jm-solve-bracket`、`jm-solve-denominator`、`jm-word-basic`、`jm-word-sales`、`jm-topic-equation` |
| `jm6`（几何图形初步） | `jm-solid-plane`、`jm-point-line-body`、`jm-line-segment`、`jm-angle`、`jm-angle-compare`、`jm-complement`、`jm-topic-geometry` |

---

## 题库 / 整卷 / 单元过关 / 动画

- 题库：`exercises.ts`（基础，每节 3 题）、`exercisesMore.ts`（中档，每节 3 题，含多选）、`exercisesHard.ts`（拔高，每节 1 题）、`exercisesComprehensive.ts`（多问综合 18 道，每章 3 道，`type: 'short'`、不设 `autoGradable`、题干含 `（1）`）、`unitExercises.ts`（每章 10 题），题目 id 全局唯一。
- 整卷：单选 10 题×3 分 + 填空 6 题×3 分 + 解答 6 题（8+8+8+8+10+10），共 22 题 / 100 分 / 120 分钟（`PAPER_SPECS['junior-math']`）。
- 章节小整卷：单选 6 题×4 分 + 填空 4 题×4 分 + 解答 2 题×10 分，共 60 分 / 45 分钟；填空或综合题不足时用同类型题目补足，总题量不足 8 题回退到普通单元过关。
- 动画：`anim/` 下 6 个组件（`NumberLineLab`、`RationalOpsLab`、`AlgebraLab`、`PolyLab`、`EquationLab`、`GeometryLab`），在 `index.ts` 中通过 `initialTab` 注册为 25 个动画 key，并按小节挂到 `lessonAnims`；公共 `.player` 浅色规则在 `theme-light.css`，初中数学专属浅色覆盖在 `anim/junior-math.css`。
- `PaperView.vue` 的 `isJunior` 分支、`SubjectView.vue` 的整卷说明、`SymbolPad.vue` 与 `ExerciseList.vue` 的数学判断均已包含 `junior-math`。
- 初中数学（`junior-math`，七年级上册 `g7s1`）也已按完整学科实现：`junior-math/index.ts`、`content.ts`、`exercises.ts`、`exercisesMore.ts`、`exercisesHard.ts`、`exercisesComprehensive.ts`、`unitExercises.ts`、`mindmaps.ts`、`lessonMindmaps.ts`、`tags.ts`、`anim/`，并在 `paper.ts` 中配置独立的整卷与单元卷组卷分支。
- 单元过关：初中数学按章节小整卷 60 分 / 45 分钟（有 2 道以上综合题时）；否则回退到 10 题短测；按 80% 通过。
- 多问综合题：18 道（每章 3 道）。

---

## 数学内容规范（与高中数学相同）

- 正文公式用 KaTeX；题目文本用 Unicode，避免判分受排版影响。
- 涉及函数图像时：必须包含坐标轴与刻度、关键点坐标、关键线方程；关键线用虚线；函数图像使用等比例坐标、近方形绘图区；曲线超出视图时断开路径；支持缩放、拖动平移和“适应图像”；鼠标悬停显示点/线详情。
- 三角函数横坐标优先用 π 分数；对勾函数极值和二次函数无理根保留根号。

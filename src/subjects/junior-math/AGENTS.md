# 初中数学七年级上（g7s1）AGENTS.md

本文件适用于 `src/subjects/junior-math/` 下的人教版（2024）初中数学七年级上册（初一上册）内容。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-math`
- 显示名称：数学
- 年级学期：`g7s1`（七年级上 / 初一上）
- 教材：人教版（2024）初中数学七年级上册
- 命题参考：常考题型与例题精讲重点参考**广东省中考**、**广州市/深圳市中考**、广东各地市模拟题及广州深圳名校期中期末题（全部标注为“改编”，不逐字照搬，题目/选项/解析/来源不出现具体学校名称，不编造具体年份真题）。

---

## 目录结构

```
src/subjects/junior-math/
├─ index.ts                     # 学科元信息 + 章节 + 动画/题库注册（gradeId: g7s1）
├─ content.ts                   # 汇总 6 个章节（contentCh1 ~ contentCh6）
├─ contentCh1.ts ~ contentCh6.ts # 6 章 34 节扩写正文（知识梳理/典型题型与典型例题/易错/中考常考/📌）
├─ exercises.ts                 # 基础题库（每节 3 题：单选/填空/判断）
├─ exercisesMore.ts             # 中档题库（每节 3 题，含多选）
├─ exercisesHard.ts             # 拔高题库（每节 1 题）
├─ exercisesComprehensive.ts    # 多问综合题（18 道，每章 3 道）
├─ exercisesCoach.ts            # 34 个小节配套重点题型聚合（136 题）
├─ exercisesCoachJ1.ts ~ exercisesCoachJ6.ts # 按章拆分的重点题型（每节 4 题）
├─ unitExercises.ts             # 6 章各 10 题单元过关
├─ tags.ts / mindmaps.ts / lessonMindmaps.ts
└─ anim/                        # 8 个交互组件 + 通用例题精讲 JuniorCoach + 内嵌动态示意图
   ├─ JuniorCoach.vue           # 通用例题精讲（自测作答 / 动态示意图 / 分步解析 / 方法提炼 / 倍速播放）
   ├─ CoachFigure.vue           # 例题精讲内嵌动态 SVG 示意图（34 小节分类映射，随步骤/播放变化，支持参数滑块）
   ├─ useLabLoop.ts             # 七上动画统一 rAF 循环（倍速缩放、暂停/重置/卸载清理）
   ├─ coachKit.ts               # 精讲数据类型与选项工具
   ├─ coachData.ts              # 精讲数据聚合（coachTabs / coachLessonIds）
   ├─ coachDataJ1.ts ~ coachDataJ6.ts # 6 章 34 小节精讲数据（每节 4 页，共 136 页）
   ├─ NumberLineLab / RationalOpsLab / AlgebraLab / PolyLab / EquationLab / GeometryLab
   ├─ RationalBasicsLab.vue     # 正负数与相反意义的量（温度计/海拔/收支）、有理数分类树与数轴
   ├─ SolidMotionLab.vue        # 点动成线/线动成面/面动成体、立体图形展开图动画、三视图
   └─ junior-math.css           # 初中数学七上动画（jm1-lab / CoachFigure）浅色主题专属覆盖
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

## 内容与教材口径

- 每节结构遵循通用模板：思维导图 + 正文（知识梳理 / 典型题型与典型例题 / 易错提醒 / 中考与名校常考 / 📌 例题精讲指引）+ 练习；多数小节配动画。
- **题型与例题去重规则（重要）**：34 个小节统一使用单一段落 `### 典型题型与典型例题`——前半部分是各题型的识别特征与方法（不写 `示例：`），后半部分是对应完整题干与解答；不得保留独立的 `### 典型题型与方法` 或 `### 典型例题` 段落；新增素材/新题型优先加入 `anim/coachDataJ*.ts` 的例题精讲标签页或 `exercisesCoachJ*.ts` 配套练习。
- 正文公式用 KaTeX；题目、精讲、选项与解析文本用 Unicode，避免判分受排版影响。
- 涉及函数图像时：必须包含坐标轴与刻度、关键点坐标、关键线方程；关键线用虚线；函数图像使用等比例坐标、近方形绘图区；曲线超出视图时断开路径；支持缩放、拖动平移和“适应图像”；鼠标悬停显示点/线详情。
- 三角函数横坐标优先用 π 分数；对勾函数极值和二次函数无理根保留根号。

---

## 通用例题精讲与标准对齐

- 通用例题精讲 `JuniorCoach.vue`：`junior-math/index.ts` 为 34 个小节分别注册 `<lessonId>-coach`（`props: { lessonId, title: '例题精讲' }`，不配语音）。数据按章拆在 `coachDataJ1.ts` ~ `coachDataJ6.ts`，每节 4 个标签页，共 136 页；每页含单选自测（错误提示）、**内嵌 `CoachFigure.vue` 动态 SVG 示意图**（按小节映射到数轴/运算/代数式/方程天平/几何图形等动态图解，随步骤/播放进度更新并支持滑块调节）、4 步分步解析、4 行 SVG 步骤卡、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×` 倍速（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），可点步骤/上一步/下一步/重置，暂停/切换标签/切换小节/卸载清理 rAF。
- 动画对齐要求：七上已有 8 个专属交互动画实验台（29 个动画 key）覆盖所有小节，例题精讲每页均内嵌 `CoachFigure.vue` 动态示意图；后续修改七上内容时不得退回为只有静态步骤卡的精讲。
- 动画覆盖与交互：`RationalBasicsLab`（`positive-negative`、`rational-classify`）提供温度计/海拔/收支场景与有理数分类树，含播放/暂停/倍速；`SolidMotionLab`（`point-line-body`、`solid-net`）提供点线面体动画、圆柱/圆锥/正方体展开进度与三视图切换，含播放/暂停/倍速。原有 `RationalOpsLab`、`AlgebraLab`、`PolyLab`、`EquationLab` 均已补齐 SVG 动态图解（数轴跳转、面积模型、乘方链、混合运算流程、代数式/整式条块、方程天平与解方程步骤、实际应用进度），`GeometryLab` 与 `NumberLineLab` 原有的 SVG 交互保留。后续新增或修改七上动画必须继续同步深浅主题与单元测试。
- 34 个小节正文均已扩写（`contentCh1.ts` ~ `contentCh6.ts`，由 `content.ts` 汇总导出 `chapters`）：补充知识梳理、合并去重后的 `### 典型题型与典型例题`、易错提醒、广东中考与名校常考及 `> 📌 例题精讲` 指引，正文均超过 1200 字。
- 配套重点题型：`exercisesCoachJ1.ts` ~ `exercisesCoachJ6.ts` 为 34 个小节各新增 4 题（`<lessonId>-c1` 单选、`-c2` 多选、`-c3` 填空、`-c4` 开放解答，共 136 题，全部带 `重点题型` 标签；`-c4` 不设 `autoGradable`），由 `exercisesCoach.ts` 聚合并合并进学科题库。
- 题目来源全部标注为改编类，主要包括 `广东中考改编`、`广州中考改编`、`深圳中考改编`、`广州模拟改编`、`深圳模拟改编`、`名校期中改编`、`名校期末改编`、`期末统考改编` 等；不出现具体学校名称，不编造具体年份真题。
- 浅色主题专属覆盖：公共 `.player.lesson-coach` 在 `theme-light.css`；初中数学专属覆盖在 `anim/junior-math.css`，已补充 `.player.junior-coach` 的 `.lc-diagram-body`、`.lc-panel-on`、`.lc-progress`、`.lc-step-readout`、`.cc-case-detail`，以及 `.player.junior-coach .coach-figure` 的 CSS 变量、浅色变量、SVG 底色与滑块/读数样式。

---

## 题库 / 整卷 / 单元过关 / 动画

- 题库：`exercises.ts`（基础，每节 3 题）、`exercisesMore.ts`（中档，每节 3 题，含多选）、`exercisesHard.ts`（拔高，每节 1 题）、`exercisesComprehensive.ts`（多问综合 18 道）、`exercisesCoach.ts`（重点题型 136 题）、`unitExercises.ts`（每章 10 题），共 **452 题**（练习 392 + 单元过关 60，含 136 道重点题型），题目 id 全局唯一。
- 整卷：单选 10 题×3 分 + 填空 6 题×3 分 + 解答 6 题（8+8+8+8+10+10），共 22 题 / 100 分 / 120 分钟（`PAPER_SPECS['junior-math']`）。
- 章节小整卷：单选 6 题×4 分 + 填空 4 题×4 分 + 解答 2 题×10 分，共 60 分 / 45 分钟；填空或综合题不足时用同类型题目补足，总题量不足 8 题回退到普通单元过关。
- 动画：`anim/` 下 8 个交互组件（`NumberLineLab`、`RationalBasicsLab`、`RationalOpsLab`、`AlgebraLab`、`PolyLab`、`EquationLab`、`GeometryLab`、`SolidMotionLab`）通过 `initialTab` / `only` 注册为 29 个动画 key，加上 `JuniorCoach` 的 34 个 `<lessonId>-coach` 入口，共 63 个动画入口（每个小节至少 1 个专属实验台 + 1 个含内嵌动态示意图的精讲）；`tests/unit/junior-math-anim.test.ts` 验证注册表、标题唯一性、新实验台播放/倍速/rAF 清理、原有实验台全部标签页 SVG 与交互，以及深浅主题 CSS。
- `PaperView.vue` 的 `isJunior` 分支、`SubjectView.vue` 的整卷说明、`SymbolPad.vue` 与 `ExerciseList.vue` 的数学判断均已包含 `junior-math`。
- 单元过关：初中数学按章节小整卷 60 分 / 45 分钟（有 2 道以上综合题时）；否则回退到 10 题短测；按 80% 通过。
- 多问综合题：18 道（每章 3 道）。
- 思维导图：章节 6 张 + 小节 34 张。

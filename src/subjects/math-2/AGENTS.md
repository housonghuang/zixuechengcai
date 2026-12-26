# 高中数学（高一下）AGENTS.md

本文件适用于 `src/subjects/math-2/` 下的高中数学必修第二册内容。修改该学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`math-2`
- 年级学期：`g1s2`（高一下）
- 教材：人教版高中数学必修第二册（2019 人教 A 版）
- 高考命题：广东省高考数学使用全国卷（新课标Ⅰ卷）；编写、改编高考题型与“高考常考”时优先参考全国卷。
- 对应入口：`src/subject-entries/g1s2-math.ts`

---

## 目录结构

```
src/subjects/math-2/
├─ index.ts                    # 学科元信息 + 章节 + 动画/题库注册
├─ content.ts                  # 5 章 24 节正文（Markdown + KaTeX）
├─ exercises.ts                # 基础题（每节 4 题，难度 1）
├─ exercisesMore.ts            # 中档题（每节 3 题，难度 2，部分带重点题型）
├─ exercisesHard.ts            # 拔高题（每节 2 题，难度 3）
├─ exercisesCoach.ts           # 精讲例题配套题（重点题型）
├─ exercisesComprehensive.ts   # 多问综合题（16 题，难度 3）
├─ unitExercises.ts            # 每章 10 道单元过关题
├─ mindmaps.ts                 # 章节导图（5 张）
├─ lessonMindmaps.ts           # 小节导图（24 张）
├─ tags.ts                     # 知识点标签
└─ anim/                       # 动画与精讲（12 个组件、46 个动画 key）
   ├─ math2.css                # 动画/精讲通用样式与浅色主题覆盖
   ├─ CoachExample.vue         # 补充例题通用组件（自测/解析/分步/方法提炼）
   ├─ VectorOps.vue            # 平面向量动态演示（概念/加减数乘/数量积/坐标）
   ├─ VectorCoach.vue          # 平面向量例题精讲（6 标签页）
   ├─ TriangleLaws.vue         # 解三角形动态演示
   ├─ TriangleCoach.vue        # 解三角形例题精讲（5 标签页）
   ├─ ComplexCoach.vue         # 复数例题精讲（5 标签页）
   ├─ ComplexPlane.vue         # 复平面与运算演示
   ├─ SolidFigures.vue         # 空间几何体动态视图（6 种几何体）
   ├─ SolidCoach.vue           # 立体几何例题精讲（7 标签页）
   ├─ StatsLab.vue             # 统计实验（分层抽样/直方图/数字特征）
   ├─ StatsProbCoach.vue       # 统计与概率例题精讲（8 标签页）
   └─ ProbabilitySim.vue       # 概率模拟（事件关系/古典概型/独立事件/频率）
```

---

## 章节与 lessonId

| chapterId | lessonId |
|---|---|
| `m6` 第六章 平面向量及其应用 | `vector-concept`、`vector-linear`、`vector-dot`、`vector-basis`、`vector-coordinate`、`triangle-laws`、`triangle-application` |
| `m7` 第七章 复数 | `complex-concept`、`complex-ops`、`complex-trig` |
| `m8` 第八章 立体几何初步 | `solid-shape`、`solid-intuitive`、`solid-metric`、`space-relation`、`space-parallel`、`space-perpendicular` |
| `m9` 第九章 统计 | `sampling`、`sample-distribution`、`sample-summary`、`stats-case` |
| `m10` 第十章 概率 | `random-event`、`classical-prob`、`independence`、`frequency-prob` |

---

## 数学内容规范

- 正文公式用 KaTeX（`$...$` / `$$...$$`）；题目文本用 Unicode，避免判分受排版影响。
- 向量用 Unicode 符号（`a·b`、`AB`、`|a|` 等），立体几何插图为 SVG 2D 投影示意。
- 几何/统计读数与动画均需同时检查深色、浅色主题；动画统一复用 `m2-anim` 系列类，浅色覆盖集中在 `anim/math2.css`。
- 动画不依赖外部网络资源；支持交互滑块/按钮的动画在 iPad 触控下需保持可用。

---

## 精讲 / 动画说明

- **平面向量 · 例题精讲** `VectorCoach.vue`（`vector-concept`、`vector-linear`、`vector-dot`、`vector-basis`、`vector-coordinate` 分别挂 `vector-coach-concept/linear/dot/basis/coords`，通过 `initialTab` + `only` 只显示本节相关标签页）：6 个标签页分别对应概念与线性运算（平行四边形法则）、三点共线（系数和为 1）、数量积与投影、基底分解、坐标垂直与平行、三角形中线与模；每页含自测选择题、动态 SVG、答案解析、分步「上一步/下一步」与方法提炼。
- **解三角形 · 例题精讲** `TriangleCoach.vue`（`triangle-laws` 挂 `triangle-coach-laws` 显示余弦/正弦/判断形状/面积最值，`triangle-application` 挂 `triangle-coach-app` 只显示测量应用）：余弦定理、正弦定理、判断形状、面积最值、测量应用 5 个标签页；三角函数与不等式综合求最值、外接圆半径等。
- **复数 · 例题精讲** `ComplexCoach.vue`（`complex-concept`、`complex-ops`、`complex-trig` 分别挂 `complex-coach-concept/ops/trig`，只显示本节相关标签页）：概念分类求参数、四则运算（分母实数化）、几何意义与模、i 的幂周期性、三角形式与棣莫弗定理 5 个标签页。
- **立体几何 · 例题精讲** `SolidCoach.vue`（m8 全部 6 个小节分别挂 `solid-coach-shape/intuitive/metric/relation/parallel/perp`，每节只显示对应标签页）：基本立体图形结构辨析、斜二测面积、圆柱表面积体积、长方体外接球、线面平行证明（中位线）、线面角、空间位置关系与异面直线所成角 7 个标签页，配随步骤逐条显形的辅助线示意图。
- **统计与概率 · 例题精讲** `StatsProbCoach.vue`（m9、m10 全部 8 个小节分别挂 `stats-coach-sampling/hist/summary/case/event/classical/independence/frequency`，每节只显示对应标签页）：分层抽样、直方图与百分位数、分层样本合并方差、不放回摸球古典概型、独立事件、统计案例分析、随机事件与概率性质、频率与概率 8 个标签页。
- **动态演示**：
  - `VectorOps.vue`：概念/加减数乘/数量积/坐标四个标签页，滑块拖动向量坐标，显示平行四边形、投影、夹角、垂直与平行判定；
  - `TriangleLaws.vue`：滑块改变两边与夹角，实时计算第三边、其余角、外接圆半径与面积；
  - `ComplexPlane.vue`：复平面点/向量、共轭、辐角、四则运算与三角形式；
  - `SolidFigures.vue`：四棱柱、四棱锥、圆柱、圆锥、圆台、球六种几何体可旋转 360° 的 2D 投影视图中拖拽视角并显示表面积/体积公式；
  - `StatsLab.vue`：分层抽样比例分配、频率分布直方图与百分位数、数据变换对平均数/方差的影响；
  - `ProbabilitySim.vue`：事件关系预设、两枚骰子 36 格古典概型、独立事件概率条、频率模拟折线图。
- 精讲按小节覆盖常考题型：每个小节至少 2 个例题标签页（多数 2~4 个），新补充例题使用 `CoachExample.vue` 复用自测、解析、分步与方法提炼结构。
- 精讲配套题库在 `exercisesCoach.ts`（`vec-coach-*`、`vc-coach-*`、`tri-coach-*`、`cplx-coach-*`、`solid-coach-*`、`sp-coach-*`、`pr-coach-*`、`rnd-coach-*`、`freq-coach-*`，全部带 `重点题型`），覆盖全部 24 个小节。

---

## 整卷 / 单元过关 / 思维导图 / 状态

- 高一下数学必修第二册：**5 章 24 节**；每节 9 道基础/中档/拔高题 + 精讲配套题；另有 16 道多问综合题与每章 10 道单元过关题。每个小节都挂有对应章节的例题精讲动画。
- 整卷限时训练：沿用高中数学规格 **19 题 / 120 分钟 / 满分 150 分**（单选 8×5 + 多选 3×6 + 填空 3×5 + 解答 5 题共 77 分；多选漏选给一半分，解答题交卷后自评）。
- 单元过关：每章均有 ≥2 道多问综合题，使用数学 60 分 / 45 分钟小整卷（单选 4×5 + 多选 2×5 + 填空 2×5 + 解答 2×10）。
- 思维导图：章节 5 张 + 小节 24 张。
- 动画组件 12 个、动画 key 46 个（精讲按小节独立配置动画 key；演示组件通过 `initialMode` / `initialTab` 让每个小节默认选中对应标签页，并在 props 变化时同步切换）；支持播放的动画目前均以滑块/按钮交互为主，无连续自动播放，故未接入倍速控件；若后续增加自动演示/补间播放，须按根目录规范接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`。
- 浅色主题：`anim/math2.css` 提供 `.app-root.theme-light .m2-*` 覆盖；新增自定义类名需同步补覆盖。

---

## Backlog（高一下数学专属）

- [x] 完成必修第二册 5 章 24 节正文、导图、标签。
- [x] 基础/中档/拔高/综合题库与精讲配套题。
- [x] 11 个动画组件与 5 个例题精讲（24 个小节全覆盖，与高一上三角函数章节精讲标准对齐）。
- [x] 每章 10 题单元过关与 150 分整卷组卷验证。
- [ ] 如需语音讲解，按根目录 7.7 规则由用户明确指定后再补讲稿与 MP3。
- [ ] 立体几何二面角/空间向量（后续学期内容）与更多动态测量案例。

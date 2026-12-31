# 化学（九年级上，人教版 2024）AGENTS.md

本文件适用于 `src/subjects/junior-chemistry/` 下的初中化学九年级上册内容。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`，标准对齐 `src/subjects/chemistry/AGENTS.md`（高一上化学，特别是「铁三角」「铁的化合物与酸碱盐」两节）。

- 学科内部 id：`junior-chemistry`
- 显示名：化学
- 年级学期：`g9s1`（九年级上学期）
- 教材：人教版（2024 审定）义务教育教科书《化学》九年级上册（绪论 + 第一至七单元）
- 考试口径：**广东省中考、广州市/深圳市中考、广东各地市模拟题及广州深圳名校期中期末题型**；题目来源标注使用「广东中考常考」「广东中考题型改编」「广州深圳中考题型改编」「广东各地市模拟改编」「名校期中期末改编」「教材改编」，不出现具体年份/学校名称，也不出现「高考」字样。

---

## 章节、lessonId 与动画 key（**不要随意改名**）

| chapterId | 章标题 | lessonId | 节标题 | 专属动画 key | 例题精讲 key |
|---|---|---|---|---|---|
| `jc9-0` | 绪论 化学使世界变得更加绚丽多彩 | `jc9-intro` | 化学使世界变得更加绚丽多彩 | `jc9-intro-lab` | `jc9-intro-coach` |
| `jc9-1` | 第一单元 走进化学世界 | `jc9-change` | 物质的变化和性质 | `jc9-change-lab` | `jc9-change-coach` |
| `jc9-1` | 同上 | `jc9-experiment` | 化学实验与科学探究 | `jc9-experiment-lab` | `jc9-experiment-coach` |
| `jc9-2` | 第二单元 空气和氧气 | `jc9-air` | 我们周围的空气 | `jc9-air-lab` | `jc9-air-coach` |
| `jc9-2` | 同上 | `jc9-oxygen` | 氧气 | `jc9-oxygen-lab` | `jc9-oxygen-coach` |
| `jc9-2` | 同上 | `jc9-oxygen-prep` | 制取氧气 | `jc9-oxygen-prep-lab` | `jc9-oxygen-prep-coach` |
| `jc9-3` | 第三单元 物质构成的奥秘 | `jc9-molecule` | 分子和原子 | `jc9-molecule-lab` | `jc9-molecule-coach` |
| `jc9-3` | 同上 | `jc9-atom` | 原子结构 | `jc9-atom-lab` | `jc9-atom-coach` |
| `jc9-3` | 同上 | `jc9-element` | 元素 | `jc9-element-lab` | `jc9-element-coach` |
| `jc9-4` | 第四单元 自然界的水 | `jc9-water-res` | 水资源及其利用 | `jc9-water-res-lab` | `jc9-water-res-coach` |
| `jc9-4` | 同上 | `jc9-water-comp` | 水的组成 | `jc9-water-comp-lab` | `jc9-water-comp-coach` |
| `jc9-4` | 同上 | `jc9-formula` | 物质组成的表示 | `jc9-formula-lab` | `jc9-formula-coach` |
| `jc9-5` | 第五单元 化学反应的定量关系 | `jc9-mass` | 质量守恒定律 | `jc9-mass-lab` | `jc9-mass-coach` |
| `jc9-5` | 同上 | `jc9-equation` | 化学方程式 | `jc9-equation-lab` | `jc9-equation-coach` |
| `jc9-6` | 第六单元 碳和碳的氧化物 | `jc9-carbon` | 碳单质的多样性 | `jc9-carbon-lab` | `jc9-carbon-coach` |
| `jc9-6` | 同上 | `jc9-carbon-oxide` | 碳的氧化物 | `jc9-carbon-oxide-lab` | `jc9-carbon-oxide-coach` |
| `jc9-6` | 同上 | `jc9-co2-prep` | 二氧化碳的实验室制取 | `jc9-co2-prep-lab` | `jc9-co2-prep-coach` |
| `jc9-7` | 第七单元 能源的合理利用与开发 | `jc9-combustion` | 燃料的燃烧 | `jc9-combustion-lab` | `jc9-combustion-coach` |
| `jc9-7` | 同上 | `jc9-fossil` | 化石能源的合理利用 | `jc9-fossil-lab` | `jc9-fossil-coach` |

合计 **8 章 19 节，38 个动画 key / 22 个注册动画组件**（19 个专属实验台 + `JuniorChemCoach` + 两个 7 页旗舰精讲 `FormulaValenceCoach`、`CarbonTriangleCoach`，另有 `CoachFigure` 动态示意图辅助组件）。两个旗舰小节 `jc9-formula`（物质组成的表示）与 `jc9-carbon-oxide`（碳的氧化物，含「碳三角」转化）对标高一上化学「铁三角」「铁的化合物与酸碱盐」的 7 页精讲、16 题配套重点题型与综合题深度。

---

## 目录结构

```
src/subjects/junior-chemistry/
├─ index.ts                     # 学科元信息 + 8 章 19 节 + 题库 + 38 动画 key
├─ content.ts                   # 聚合 8 章正文
├─ contentCh0.ts ~ contentCh7.ts
├─ exercises.ts                 # 基础（每节 4 单选，共 76）
├─ exercisesExtra.ts            # 中档（每节 3 单选，共 57）
├─ exercisesMore.ts             # 每节 2 多选 + 1 填空（共 57）
├─ exercisesHard.ts             # 拔高（每节 2 单选，共 38）
├─ exercisesCoach.ts            # 聚合 8 章重点题型
├─ exercisesCoachJ0.ts ~ exercisesCoachJ7.ts  # 普通节 4 题、旗舰节 16 题（共 100）
├─ exercisesComprehensive.ts    # 每章 3 道多问综合题（共 24）
├─ unitExercises.ts             # 绪论 5 题 + 其余每章 10 题（共 75）
├─ tags.ts / mindmaps.ts / lessonMindmaps.ts
└─ anim/
   ├─ 19 个专属交互动画实验台（*Lab.vue）
   ├─ JuniorChemCoach.vue       # 通用例题精讲（4 标签页、自测、分步解析、四档倍速）
   ├─ FormulaValenceCoach.vue   # jc9-formula 专用 7 页旗舰精讲（化合价网格 + 质量分数柱状图）
   ├─ CarbonTriangleCoach.vue   # jc9-carbon-oxide 专用 7 页旗舰精讲（碳三角转化图）
   ├─ CoachFigure.vue           # 步骤联动动态 SVG 示意图
   ├─ coachKit.ts / coachData.ts / coachDataCh0.ts ~ coachDataCh7.ts（82 页精讲数据）
   └─ junior-chemistry.css      # 深浅主题变量与浅色覆盖
```

---

## 题目 ID 约定（全局唯一，统一 `j9c` 前缀）

前缀映射：`jc9-intro`→`j9c-intro`、`jc9-change`→`j9c-chg`、`jc9-experiment`→`j9c-exp`、`jc9-air`→`j9c-air`、`jc9-oxygen`→`j9c-o2`、`jc9-oxygen-prep`→`j9c-o2p`、`jc9-molecule`→`j9c-mol`、`jc9-atom`→`j9c-atom`、`jc9-element`→`j9c-elem`、`jc9-water-res`→`j9c-wres`、`jc9-water-comp`→`j9c-wcomp`、`jc9-formula`→`j9c-form`、`jc9-mass`→`j9c-mass`、`jc9-equation`→`j9c-eq`、`jc9-carbon`→`j9c-c`、`jc9-carbon-oxide`→`j9c-cox`、`jc9-co2-prep`→`j9c-co2p`、`jc9-combustion`→`j9c-comb`、`jc9-fossil`→`j9c-fos`。

| 文件 | ID 格式 | 类型与难度 |
|---|---|---|
| `exercises.ts` | `<prefix>-1` ~ `-4` | `single`，难度 1 |
| `exercisesExtra.ts` | `<prefix>-e1` ~ `-e3` | `single`，难度 2 |
| `exercisesMore.ts` | `<prefix>-m1`、`-m2`、`-f1` | `multiple` ×2 + `fill` ×1，难度 2 |
| `exercisesHard.ts` | `<prefix>-h1`、`-h2` | `single`，难度 3 |
| `exercisesCoachJ*.ts` | `<prefix>-c1` ~ `-c4`（旗舰到 `-c16`） | 全部带 `重点题型` 标签，难度 2~3 |
| `exercisesComprehensive.ts` | `<chapterId>-c1` ~ `-c3` | `short`（含 `（1）` 多问），`-c3` 带 `重点题型` |
| `unitExercises.ts` | `<chapterId>-u1` ~ `-u10` | 每章 10 题（绪论 5 题），含单选/填空/判断 |

---

## 内容规范与化学准确性红线

- 化学式使用 Unicode 上下标（`H₂O`、`CO₂`、`KMnO₄`）；正文与题目**不使用 LaTeX**；方程式配平与条件准确，气体/沉淀符号规范。
- 每节正文结构：`## 标题` → `### 知识点` → 对比表格（适用时）→ `> ⚠️ **易错**：` → `> 🎯 **中考常考**：` → `### 典型题型与典型例题`（题型方法 + 完整题干与解答，合并去重）→ `> 📌 **例题精讲**：...`。
- 空气氧气约 1/5 体积；催化剂只改变化学反应速率、不改变生成物总量；质量守恒定律适用于化学变化；电解水「正氧负氢、氢二氧一」；硬水用肥皂水区分、煮沸/蒸馏软化；CO₂ 用澄清石灰水检验、燃着木条放瓶口验满；CO 还原 CuO 先通气后加热、先停热后停气；实验室制 CO₂ 用大理石（或石灰石）与稀盐酸；燃烧三条件、着火点一般不可降低；`Fe₃O₄` 为纯净物；不确定的事实不写。

## 动画与主题规范

- 每个实验台根元素 `div.player.jc9-lab`，仅用 SVG + CSS + `requestAnimationFrame`（2D），颜色一律 `var(--jc9-*)` 主题变量，接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`（0.2× / 0.5× / 1× / 2×），`onBeforeUnmount` 清理 rAF；不配语音。
- 例题精讲根元素 `div.player.jc9-coach`，每页含自测、案例切换、步骤联动动态 SVG（`CoachFigure`）、分步播放与倍速、答案解析与方法提炼；旗舰精讲额外内嵌碳三角转化图 / 化合价网格与质量分数柱状图。
- 浅色覆盖只写在 `anim/junior-chemistry.css`，公共样式不追加学科专属规则。

---

## 状态 / 题库 / 整卷 / 单元过关

- 人教版（2024）九年级上册：绪论 + 7 单元，**8 章 19 节**，8 张章节导图 + 19 张小节导图。
- 题库：基础 76 + 中档 57 + 多选填空 57 + 拔高 38 + 重点题型 100 + 多问综合 24 = **352 道练习题** + 单元过关 75，共 **427 题**；重点题型 100 + 8（综合 `-c3`）= **108 道**。
- 动画：19 个专属实验台 + 19 个小节例题精讲（17×4 + 2×7 = **82 页**），注册 **38 个动画 key**。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，化学 60 分/30 分钟（6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空）；按 80% 通过。
- 整卷限时训练：广东中考口径，**单选 15×3 + 填空 4×4 + 实验探究与计算 3×13 = 100 分 / 60 分钟**，按 60% 达标。
- 构建入口：`src/subject-entries/g9s1-chemistry.ts`；`vite.config.ts` 的 `SUBJECT_UNITS` 与 `src/core/subjectLoader.ts` 的 `SUBJECT_UNIT_KEYS` 含 `g9s1/chemistry`；`src/main.ts` 导入 `src/subjects/junior-chemistry/anim/junior-chemistry.css`。
- 符号键盘：复用化学符号栏（chemistryGroups）。

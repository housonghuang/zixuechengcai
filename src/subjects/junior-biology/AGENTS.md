# 生物（七年级上）AGENTS.md

本文件适用于 `src/subjects/junior-biology/` 下的初中生物七年级上册内容，标准对齐高一下生物 `src/subjects/biology-2/AGENTS.md`。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-biology`
- 显示名：生物
- 年级学期：`g7s1`（七年级上学期）
- 教材：人教版（2024）义务教育教科书《生物学》七年级上册
- 考试口径：中考常考（替代高一下生物的「高考常考」标记）；题目来源标注使用「中考题型改编」「教材改编」等，不出现具体学校/考试名称。

---

## 章节、lessonId 与动画 key

| chapterId | 章标题（单元） | lessonId | 节标题 | 课程动画 key | 动画组件 |
|---|---|---|---|---|---|
| `jb1` | 第一章 认识生物（第一单元 生物和细胞） | `jb-observe` | 第一节 观察周边环境中的生物 | `jb-observe-lab` | `ObserveLab.vue` |
| `jb1` | 同上 | `jb-features` | 第二节 生物的特征 | `jb-features-lab` | `FeaturesLab.vue` |
| `jb2` | 第二章 认识细胞（第一单元） | `jb-microscope` | 第一节 学习使用显微镜 | `jb-microscope-lab` | `MicroscopeLab.vue` |
| `jb2` | 同上 | `jb-plant-cell` | 第二节 植物细胞 | `jb-plant-cell-lab` | `PlantCellLab.vue` |
| `jb2` | 同上 | `jb-animal-cell` | 第三节 动物细胞 | `jb-animal-cell-lab` | `AnimalCellLab.vue` |
| `jb2` | 同上 | `jb-cell-life` | 第四节 细胞的生活 | `jb-cell-life-lab` | `CellLifeLab.vue` |
| `jb3` | 第三章 从细胞到生物体（第一单元） | `jb-division` | 第一节 细胞通过分裂产生新细胞 | `jb-division-lab` | `DivisionLab.vue` |
| `jb3` | 同上 | `jb-animal-levels` | 第二节 动物体的结构层次 | `jb-animal-levels-lab` | `AnimalLevelsLab.vue` |
| `jb3` | 同上 | `jb-plant-levels` | 第三节 植物体的结构层次 | `jb-plant-levels-lab` | `PlantLevelsLab.vue` |
| `jb3` | 同上 | `jb-unicellular` | 第四节 单细胞生物 | `jb-unicellular-lab` | `UnicellularLab.vue` |
| `jb4` | 第四章 藻类与植物的类群（第二单元 多种多样的生物） | `jb-algae` | 第一节 藻类、苔藓植物和蕨类植物 | `jb-algae-lab` | `AlgaeLab.vue` |
| `jb4` | 同上 | `jb-seed-plants` | 第二节 种子植物 | `jb-seed-plants-lab` | `SeedPlantsLab.vue` |
| `jb5` | 第五章 动物的类群（第二单元） | `jb-invertebrates` | 第一节 无脊椎动物 | `jb-invertebrates-lab` | `InvertebratesLab.vue` |
| `jb5` | 同上 | `jb-vertebrates` | 第二节 脊椎动物 | `jb-vertebrates-lab` | `VertebratesLab.vue` |
| `jb6` | 第六章 微生物（第二单元） | `jb-microbe-distribution` | 第一节 微生物的分布 | `jb-microbe-distribution-lab` | `MicrobeDistributionLab.vue` |
| `jb6` | 同上 | `jb-bacteria` | 第二节 细菌 | `jb-bacteria-lab` | `BacteriaLab.vue` |
| `jb6` | 同上 | `jb-fungi` | 第三节 真菌 | `jb-fungi-lab` | `FungiLab.vue` |
| `jb6` | 同上 | `jb-viruses` | 第四节 病毒 | `jb-viruses-lab` | `VirusesLab.vue` |
| `jb7` | 第七章 生物分类的方法（第二单元） | `jb-classify` | 第一节 尝试对生物进行分类 | `jb-classify-lab` | `ClassifyLab.vue` |
| `jb7` | 同上 | `jb-taxonomy` | 第二节 从种到界 | `jb-taxonomy-lab` | `TaxonomyLab.vue` |

每节还注册 `${lessonId}-coach`（`JuniorBioCoach.vue`），合计 **40 个动画 key / 21 个组件**。

---

## 目录结构

```
src/subjects/junior-biology/
├─ index.ts                     # 学科元信息 + 7 章 20 节 + 题库 + 40 动画 key
├─ content.ts                   # 聚合 7 章正文
├─ contentCh1.ts ~ contentCh7.ts
├─ exercises.ts                 # 基础（每节 4 单选，共 80）
├─ exercisesExtra.ts            # 中档（每节 3 单选，共 60）
├─ exercisesMore.ts             # 每节 2 多选 + 1 填空（共 60）
├─ exercisesHard.ts             # 拔高（每节 2 单选，共 40）
├─ exercisesCoach.ts            # 聚合 7 章重点题型
├─ exercisesCoachB1.ts ~ exercisesCoachB7.ts  # 每节 4 题（单选/多选/填空/简答，均带重点题型标签），共 80
├─ exercisesComprehensive.ts    # 每章 3 道多问综合题（共 21，含 7 道重点综合）
├─ unitExercises.ts             # 每章 10 题单元过关（共 70）
├─ tags.ts                      # lessonTags / chapterTags
├─ mindmaps.ts                  # 7 张章节导图
├─ lessonMindmaps.ts            # 20 张小节导图
└─ anim/
   ├─ JuniorBioCoach.vue        # 通用例题精讲（4 标签页、自测、分步解析、四档倍速）
   ├─ coachKit.ts / coachData.ts / coachDataJ1.ts ~ coachDataJ7.ts  # 20 节 × 4 页 = 80 页
   ├─ junior-biology.css        # 浅色主题覆盖（.player.jb-player / .player.jb-coach）
   └─ 20 个专属交互动画组件（见上表）
```

---

## 题目 ID 约定（全局唯一）

每节前缀：`jb-observe`→`ob`、`jb-features`→`ft`、`jb-microscope`→`mi`、`jb-plant-cell`→`pc`、`jb-animal-cell`→`ac`、`jb-cell-life`→`cl`、`jb-division`→`dv`、`jb-animal-levels`→`al`、`jb-plant-levels`→`pl`、`jb-unicellular`→`uc`、`jb-algae`→`alg`、`jb-seed-plants`→`sp`、`jb-invertebrates`→`iv`、`jb-vertebrates`→`vt`、`jb-microbe-distribution`→`md`、`jb-bacteria`→`ba`、`jb-fungi`→`fu`、`jb-viruses`→`vi`、`jb-classify`→`cs`、`jb-taxonomy`→`tx`。

| 文件 | ID 格式 | 类型与难度 |
|---|---|---|
| `exercises.ts` | `<prefix>-1` ~ `<prefix>-4` | `single`，难度 1 |
| `exercisesExtra.ts` | `<prefix>-e1` ~ `<prefix>-e3` | `single`，难度 2 |
| `exercisesMore.ts` | `<prefix>-m1`、`-m2`、`-f1` | `multiple` ×2 + `fill` ×1，难度 2 |
| `exercisesHard.ts` | `<prefix>-h1`、`-h2` | `single`，难度 3 |
| `exercisesCoachB*.ts` | `<prefix>-c1` ~ `-c4` | c1 单选 / c2 多选 / c3 填空 / c4 简答，均 `tags: ['重点题型']` |
| `exercisesComprehensive.ts` | `<chapterId>-c1`、`-c2`、`-c4` | `short`、`autoGradable: false`，题干/答案/解析含 `（1）`，`-c4` 带 `重点题型` 标签 |
| `unitExercises.ts` | `<chapterId>-u1` ~ `-u10` | 每章 10 题（含单选、填空、判断），难度 1~3 |

练习题合计 341 + 单元过关 70 = **411 题**；重点题型 80 + 7 = **87 道**。

---

## 内容规范

- 正文与题目使用 Unicode 符号（`CO₂`、`O₂`），不使用 LaTeX，不需要 `equations`。
- 每节正文 `> 1200` 字，结构为：`## 标题` → `### 知识点` → 对比表格（适用时）→ `> ⚠️ **易错**：` → `> 🎯 **中考常考**：` → `### 典型题型与典型例题`（题型识别与方法 + 完整题干与解答，合并去重，不写「示例：」重复段落）→ `> 📌 **例题精讲**：...`。
- 生物事实以人教版（2024）七年级上册为准：
  - 生物的特征（营养、呼吸、排出废物、对刺激作出反应、生长发育繁殖、遗传变异、除病毒外由细胞构成）；观察法与调查法。
  - 显微镜：放大倍数＝目镜×物镜，成倒像，物像偏哪装片往哪移，先低倍后高倍，高倍下只用细准焦螺旋。
  - 植物细胞特有细胞壁、液泡、叶绿体（绿色部分）；动、植物细胞都有细胞膜、细胞质、细胞核、线粒体；细胞膜控制物质进出，细胞核含遗传物质，叶绿体与线粒体是能量转换器。
  - 细胞分裂时染色体先复制再均分，新细胞与原细胞遗传物质相同；细胞分化形成组织；动物体有系统、植物体无系统。
  - 藻类无根茎叶分化；苔藓有茎叶无真根、无输导组织，叶仅一层细胞，是监测空气污染的指示植物；蕨类有根茎叶和输导组织，用孢子繁殖；种子植物分裸子植物与被子植物，区别在于种子外有无果皮包被。
  - 无脊椎动物主要类群：刺胞、扁形、线虫、环节、软体、节肢、棘皮；脊椎动物：鱼、两栖、爬行、鸟、哺乳，各自主要特征严格按教材表述。
  - 细菌无成形细胞核，分裂生殖，芽孢是休眠体；真菌有成形细胞核，孢子生殖（酵母菌可出芽生殖）；病毒无细胞结构，由蛋白质外壳和内部遗传物质组成，必须寄生在活细胞中。
  - 分类单位：界、门、纲、目、科、属、种；种是最基本的分类单位；双名法（属名 + 种加词，林奈）。
- 不确定的学科事实不要写；宁可少写，不能写错。

---

## 动画规范

- 每个课程动画根元素 `div.player.jb-player`，仅用 SVG + CSS + `requestAnimationFrame`（2D），不使用 `window.setInterval/setTimeout`，带按钮/滑块交互与播放/重置控制。
- 凡含播放/自动演示的动画均接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`（0.2× / 0.5× / 1× / 2×），并在 `onBeforeUnmount` 中 `cancelAnimationFrame`。
- 例题精讲 `JuniorBioCoach.vue` 根元素 `div.player.jb-coach`，4 个标签页，动态 SVG 示意图随 `step` 高亮，内置自测、分步播放、四档倍速；标题为「例题精讲 · 中考常考题型精讲」。
- 浅色主题覆盖写在 `anim/junior-biology.css`，公共样式不追加学科专属规则。

---

## 状态 / 题库 / 整卷 / 单元过关

- 人教版（2024）七年级上册：**7 章 20 节**，7 张章节导图 + 20 张小节导图。
- 题库：基础 80 + 中档 60 + 多选填空 60 + 拔高 40 + 重点题型 80 + 多问综合 21 = **341 道练习题** + 单元过关 70，共 **411 题**。
- 动画：20 个课程动画 + `JuniorBioCoach`（20 节 × 4 页 = 80 页精讲），注册 **40 个动画 key**。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，生物 60 分/30 分钟（6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空）；按 80% 通过。
- 整卷限时训练：复用生物整卷规格（16 题 / 75 分钟，满分 100，单选 12×3 + 非选择 4×16；按 60% 达标）。
- 构建入口：`src/subject-entries/g7s1-biology.ts`；`vite.config.ts` 的 `SUBJECT_UNITS` 与 `src/core/subjectLoader.ts` 的 `SUBJECT_UNIT_KEYS` 含 `g7s1/biology`；`src/main.ts` 导入 `src/subjects/junior-biology/anim/junior-biology.css`。
- 符号键盘：生物不显示学科符号键盘。

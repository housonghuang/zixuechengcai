# 生物（高一下）AGENTS.md

本文件适用于 `src/subjects/biology-2/` 下的高中生物必修第二册内容。修改生物学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`biology-2`
- 显示名：生物
- 年级学期：`g1s2`（高一下）
- 教材：人教版（2019）生物必修第二册《遗传与进化》
- 高考命题：广东省高考生物使用广东卷；编写、改编高考题型与"高考常考"时优先参考广东卷。

---

## 目录结构

```
src/subjects/biology-2/
├─ index.ts                     # 学科元信息 + 章节 + 题库 + 36 个动画 key 注册
├─ content.ts                   # 聚合 6 章正文
├─ contentCh1.ts ~ contentCh6.ts  # 6 章正文（按章拆分）
├─ exercises.ts                 # 基础题库（每节 4 题，共 72 题）
├─ exercisesExtra.ts            # 中档题库（每节 3 题，共 54 题）
├─ exercisesMore.ts             # 多选与填空（每节 2 多选 + 1 填空，共 54 题）
├─ exercisesHard.ts             # 拔高题库（每节 2 题，共 36 题）
├─ exercisesCoach.ts            # 18 个小节配套重点题型聚合（每节 4 题，共 72 题）
├─ exercisesCoachB1.ts ~ exercisesCoachB6.ts  # 按章拆分的重点题型（均带重点题型标签）
├─ exercisesComprehensive.ts    # 多问综合题（每章 3 道，共 18 道，含 6 道重点综合）
├─ unitExercises.ts             # 6 章各 10 题单元过关
├─ tags.ts                      # 知识点标签（小节/章节）
├─ mindmaps.ts                  # 章节导图（6 张）
├─ lessonMindmaps.ts            # 小节导图（18 张）
└─ anim/
   ├─ biology2.css              # 浅色主题覆盖（.player.bio2-player 与 .player.bio2-coach）
   ├─ coachKit.ts               # 精讲数据辅助构造
   ├─ BioCoach.vue              # 通用例题精讲组件（4 标签页、自测、分步播放、四档倍速）
   ├─ coachData.ts              # 聚合 H1~H6 精讲数据（18 节 × 4 页 = 72 页）
   ├─ coachDataH1.ts ~ coachDataH6.ts  # 按章拆分的精讲数据
   ├─ MendelLab.vue             # 孟德尔杂交实验模拟（一对/两对，可播放；mendel-one-sim、mendel-two-sim 复用）
   ├─ MeiosisLab.vue            # 减数分裂与受精作用（可播放）
   ├─ GenesChromosomes.vue      # 萨顿假说与摩尔根果蝇实验
   ├─ SexLinked.vue             # 伴性遗传（红绿色盲等）
   ├─ DnaEvidence.vue           # DNA 是主要遗传物质的实验证据
   ├─ DnaStructure.vue          # DNA 双螺旋结构
   ├─ DnaReplication.vue        # DNA 半保留复制（可播放）
   ├─ GeneFragment.vue          # 基因是有遗传效应的 DNA 片段
   ├─ GeneExpression.vue        # 转录与翻译（可播放）
   ├─ GeneTrait.vue             # 基因控制性状与表观遗传
   ├─ GeneMutation.vue          # 基因突变与基因重组
   ├─ ChromosomeVariation.vue   # 染色体变异（单倍体/多倍体育种）
   ├─ GeneticDisease.vue        # 人类遗传病（21 三体、猫叫综合征等）
   ├─ EvolutionEvidence.vue     # 生物进化的证据
   ├─ NaturalSelectionLab.vue   # 自然选择与适应（可播放）
   ├─ GeneFrequencyLab.vue      # 种群基因频率变化（可播放）
   └─ Coevolution.vue           # 协同进化与生物多样性
```

---

## 章节与 lessonId

| chapterId | lessonId |
|---|---|
| `h1`（遗传因子的发现） | `mendel-one`、`mendel-two` |
| `h2`（基因和染色体的关系） | `meiosis`、`genes-chromosomes`、`sex-linked` |
| `h3`（基因的本质） | `dna-main-material`、`dna-structure`、`dna-replication`、`gene-dna-fragment` |
| `h4`（基因的表达） | `gene-expression`、`gene-trait` |
| `h5`（基因突变及其他变异） | `gene-mutation`、`chromosome-variation`、`human-genetic-disease` |
| `h6`（生物的进化） | `common-ancestor`、`natural-selection`、`population-speciation`、`coevolution-biodiversity` |

---

## 生物内容规范

- 正文与题目使用 Unicode 生物符号（`CO₂`、`O₂`、`X^B`、`X^b`、`³²P`、`³⁵S`、`^15N` 等），不使用 LaTeX，不需要 `equations`。
- 生物事实以人教版（2019）必修第二册《遗传与进化》为准；孟德尔定律、减数分裂、DNA 结构与复制、基因表达、变异与进化等表述保持教材口径。
- 多问综合题 `exercisesComprehensive.ts` 每章 3 道（共 18 道，含 6 道重点综合 `h1-c4` ~ `h6-c4`，均带 `重点题型` 标签）；全部 `type: 'short'`、`autoGradable: false`，题干含 `（1）` 小问、`answer`/`analysis` 分问给出，以触发章节小整卷。
- 动画统一根元素 `div.player.bio2-player`，仅用 SVG + CSS + `requestAnimationFrame`（2D），不使用 `window.setInterval/setTimeout`；可播放动画（MendelLab、MeiosisLab、DnaReplication、GeneExpression、NaturalSelectionLab、GeneFrequencyLab）均接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`，四档倍速 0.2× / 0.5× / 1× / 2×，并在 `onBeforeUnmount` 中 `cancelAnimationFrame`。
- 通用例题精讲由 `BioCoach.vue` 提供，每节 4 个标签页（自测单选题、分步解析、方法提炼、倍速播放）；精讲数据在 `coachDataH*.ts`，新增或修改例题须同步正文末尾 `📌` 指引与 `exercisesCoachB*.ts` 的 c1~c4 重点题型。
- 浅色主题覆盖写在 `anim/biology2.css`，公共样式不追加学科专属规则；新增自定义类名必须同步补充浅色覆盖。

---

## 状态 / 题库 / 整卷 / 单元过关

- 生物必修第二册（人教版 2019《遗传与进化》）：**6 章 18 节**，6 张章节导图 + 18 张小节导图。
- 正文：18 个小节均含知识点、典型题型与典型例题、易错/高考标记与精讲指引。
- 题库：基础 72 + 中档 54 + 多选填空 54 + 拔高 36 + 重点题型 72 + 综合题 18 = **306 道练习题** + 单元过关 60（6 章 × 10），共 **366 题**。
- 重点题型标签：72 道（exercisesCoach，每节 c1 单选 / c2 多选 / c3 填空 / c4 简答）+ 6 道（重点综合 `h1-c4` ~ `h6-c4`）= **78 道**。
- 多问综合大题：18 道（每章 3 道，含 6 道重点综合，每题 2~4 问，含分步详解）。
- 动画：**17 个专用动画组件 + BioCoach（共 18 个组件）**，注册 **36 个动画 key**（18 个课程动画 + 18 个 `${lessonId}-coach` 精讲）；每节正文动画与精讲同页展示；`MendelLab` 通过 `initialMode: 'one' | 'two'` 复用于 `mendel-one-sim` / `mendel-two-sim`。
- 例题精讲：18 个小节 × 4 个标签页 = **72 页**，全部为单选；与 72 道重点题型考点一一对应。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，生物 60 分/30 分钟（6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空）；按 80% 通过。
- 整卷限时训练：生物 **16 题 / 75 分钟**，满分 100，难度约 3:5:2：单选 12×3（4 基础 + 8 中档）+ 非选择 4×16（多问综合）；整卷按 60% 达标。
- 构建入口：`src/subject-entries/g1s2-biology.ts`；`vite.config.ts` 的 `SUBJECT_UNITS` 与 `src/core/subjectLoader.ts` 的 `SUBJECT_UNIT_KEYS` 均包含 `g1s2/biology`；`src/main.ts` 导入 `src/subjects/biology-2/anim/biology2.css`。
- 符号键盘：生物不显示学科符号键盘。

---

## Backlog

- [x] 6 章 18 节正文、典型题型与典型例题、易错/高考标记。
- [x] 分层题库（306 道练习 + 60 道单元过关）、78 道重点题型、18 道多问综合题。
- [x] 章节/小节思维导图与知识点标签。
- [x] 17 个专用动画组件 + 通用 `BioCoach` 例题精讲（72 页）并接入四档倍速。
- [x] 生物整卷（16 题 / 75 分钟）与章节小整卷集成。
- [x] 浅色主题覆盖、单元测试、学科指引与根目录文档更新。

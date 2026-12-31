# 生物（八年级下）AGENTS.md

本文件适用于 `src/subjects/junior-biology-4/` 下的初中生物八年级下册内容，标准对齐高一下生物 `src/subjects/biology-2/AGENTS.md` 与七上/七下/八上生物 `src/subjects/junior-biology/AGENTS.md`、`src/subjects/junior-biology-2/AGENTS.md`、`src/subjects/junior-biology-3/AGENTS.md`。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-biology-4`
- 显示名：生物
- 年级学期：`g8s2`（八年级下学期）
- 教材：人教版（2024）义务教育教科书《生物学》八年级下册（2026 春启用，第六单元 生命的延续和发展）
- 考试口径：中考常考（替代高一下生物的「高考常考」标记）；题目来源标注使用「中考题型改编」「教材改编」，不出现具体学校/考试名称。

---

## 章节、lessonId 与动画 key

| chapterId | 章标题（第六单元 生命的延续和发展） | lessonId | 节标题 | 课程动画 key | 动画组件 |
|---|---|---|---|---|---|
| `jb4-1` | 第一章 生物的生殖 | `jb4-asexual` | 第一节 无性生殖 | `jb4-asexual-lab` | `AsexualLab.vue` |
| `jb4-1` | 同上 | `jb4-sexual` | 第二节 有性生殖 | `jb4-sexual-lab` | `SexualLab.vue` |
| `jb4-2` | 第二章 生物的遗传与变异 | `jb4-gene-trait` | 第一节 基因与生物性状的关系 | `jb4-gene-trait-lab` | `GeneTraitLab.vue` |
| `jb4-2` | 同上 | `jb4-gene-pass` | 第二节 基因在亲子代间的传递 | `jb4-gene-pass-lab` | `GenePassLab.vue` |
| `jb4-2` | 同上 | `jb4-dominance` | 第三节 基因的显性和隐性 | `jb4-dominance-lab` | `DominanceLab.vue` |
| `jb4-2` | 同上 | `jb4-sex-determ` | 第四节 人的性别决定 | `jb4-sex-determ-lab` | `SexDetermLab.vue` |
| `jb4-2` | 同上 | `jb4-variation` | 第五节 生物的变异 | `jb4-variation-lab` | `VariationLab.vue` |
| `jb4-3` | 第三章 生物的进化 | `jb4-origin` | 第一节 地球上生命的起源 | `jb4-origin-lab` | `OriginLab.vue` |
| `jb4-3` | 同上 | `jb4-evidence` | 第二节 生物进化的历程 | `jb4-evidence-lab` | `EvidenceLab.vue` |
| `jb4-3` | 同上 | `jb4-natural-selection` | 第三节 生物进化的原因 | `jb4-natural-selection-lab` | `NaturalSelectionLab.vue` |
| `jb4-3` | 同上 | `jb4-human-origin` | 第四节 人类的起源 | `jb4-human-origin-lab` | `HumanOriginLab.vue` |
| `jb4-4` | 第四章 生物多样性及其保护 | `jb4-biodiversity` | 第一节 进化与生物多样性 | `jb4-biodiversity-lab` | `BiodiversityLab.vue` |
| `jb4-4` | 同上 | `jb4-harmony` | 第二节 人与自然和谐共生 | `jb4-harmony-lab` | `HarmonyLab.vue` |

每节还注册 `${lessonId}-coach`（`JuniorBio4Coach.vue`），合计 **26 个动画 key / 14 个组件**。

---

## 目录结构

```
src/subjects/junior-biology-4/
├─ index.ts                     # 学科元信息 + 4 章 13 节 + 题库 + 26 动画 key
├─ content.ts                   # 聚合 4 章正文
├─ contentCh1.ts ~ contentCh4.ts
├─ exercises.ts                 # 基础（每节 4 单选，共 52）
├─ exercisesExtra.ts            # 中档（每节 3 单选，共 39）
├─ exercisesMore.ts             # 每节 2 多选 + 1 填空（共 39）
├─ exercisesHard.ts             # 拔高（每节 2 单选，共 26）
├─ exercisesCoach.ts            # 聚合 4 章重点题型
├─ exercisesCoachJ1.ts ~ exercisesCoachJ4.ts  # 每节 4 题（单选/多选/填空/简答，均带重点题型标签），共 52
├─ exercisesComprehensive.ts    # 每章 3 道多问综合题（共 12，含 4 道重点综合）
├─ unitExercises.ts             # 每章 10 题单元过关（共 40）
├─ tags.ts                      # lessonTags / chapterTags
├─ mindmaps.ts                  # 4 张章节导图
├─ lessonMindmaps.ts            # 13 张小节导图
└─ anim/
   ├─ JuniorBio4Coach.vue       # 通用例题精讲（4 标签页、自测、分步解析、四档倍速）
   ├─ coachKit.ts / coachData.ts / coachDataJ1.ts ~ coachDataJ4.ts  # 13 节 × 4 页 = 52 页
   ├─ junior-biology-4.css      # 浅色主题变量与覆盖（.player.jb4-player / .player.jb4-coach）
   └─ 13 个专属交互动画组件（见上表）
```

---

## 题目 ID 约定（全局唯一，统一 `j4b` 前缀，避免与任何其他学科冲突）

每节前缀：`jb4-asexual`→`j4base`、`jb4-sexual`→`j4bsex`、`jb4-gene-trait`→`j4bgt`、`jb4-gene-pass`→`j4bgp`、`jb4-dominance`→`j4bdom`、`jb4-sex-determ`→`j4bsd`、`jb4-variation`→`j4bvar`、`jb4-origin`→`j4bor`、`jb4-evidence`→`j4bev`、`jb4-natural-selection`→`j4bns`、`jb4-human-origin`→`j4bho`、`jb4-biodiversity`→`j4bbio`、`jb4-harmony`→`j4bhar`。

| 文件 | ID 格式 | 类型与难度 |
|---|---|---|
| `exercises.ts` | `<prefix>-1` ~ `<prefix>-4` | `single`，难度 1 |
| `exercisesExtra.ts` | `<prefix>-e1` ~ `<prefix>-e3` | `single`，难度 2 |
| `exercisesMore.ts` | `<prefix>-m1`、`-m2`、`-f1` | `multiple` ×2 + `fill` ×1，难度 2 |
| `exercisesHard.ts` | `<prefix>-h1`、`-h2` | `single`，难度 3 |
| `exercisesCoachJ*.ts` | `<prefix>-c1` ~ `-c4` | c1 单选 / c2 多选 / c3 填空 / c4 简答，均 `tags: ['重点题型']` |
| `exercisesComprehensive.ts` | `<chapterId>-c1`、`-c2`、`-c4` | `short`、`autoGradable: false`，题干/答案/解析含 `（1）`，`-c4` 带 `重点题型` 标签 |
| `unitExercises.ts` | `<chapterId>-u1` ~ `-u10` | 每章 10 题（含单选、填空、判断），难度 1~3 |

练习题合计 52 + 39 + 39 + 26 + 52 + 12 = **220 道练习题** + 单元过关 40，共 **260 题**；重点题型 52 + 4 = **56 道**。

---

## 内容规范

- 正文与题目使用 Unicode 符号（`CO₂`、`O₂`、`H₂O`），不使用 LaTeX，不需要 `equations`。
- 每节正文 `> 1200` 字，结构为：`## 标题` → `### 知识点` → 对比表格（适用时）→ `> ⚠️ **易错**：` → `> 🎯 **中考常考**：` → `### 典型题型与典型例题`（题型识别与方法 + 完整题干与解答，合并去重，不写「示例：」重复段落）→ `> 📌 **例题精讲**：...`。
- 生物事实以人教版（2024）八年级下册（第六单元）为准，关键口径：
  - 无性生殖不经过两性生殖细胞结合，由母体直接产生新个体，保持母体优良性状；扦插（下切口斜向、上切口水平，保留少量叶）、嫁接（接穗与砧木的形成层紧密结合）、压条、组织培养（利用植物细胞全能性，快速繁殖、培育脱毒苗）。
  - 有性生殖经精子与卵细胞结合成受精卵再发育为新个体，具有双亲遗传特性；花的主要结构是雄蕊与雌蕊，子房发育成果实、胚珠发育成种子、受精卵发育成胚；昆虫完全变态（卵→幼虫→蛹→成虫，如家蚕、蜜蜂、菜粉蝶、蚊、蝇）与不完全变态（卵→若虫→成虫，如蝗虫、蟋蟀、螳螂、蝉）；两栖动物体外受精、变态发育，幼体蝌蚪用鳃呼吸，成体用肺呼吸、皮肤辅助；鸟类体内受精、卵生，胚盘是胚胎发育部位，卵黄与卵白提供营养，气室提供氧气，孵卵育雏提高后代成活率。
  - 性状包括形态结构、生理和行为；相对性状指同种生物同一性状的不同表现形式；转基因超级鼠实验说明基因控制性状；基因是有遗传效应的 DNA 片段，位于染色体上，性状还受环境影响；人的体细胞有 23 对（46 条）染色体，生殖细胞有 23 条。
  - 基因随染色体经生殖细胞在亲子代间传递：形成生殖细胞时每对染色体各有一条进入精子或卵细胞，染色体数减半，受精后恢复体细胞数目。
  - 显性基因用大写字母、隐性基因用小写字母；体细胞中基因成对存在，DD、Dd 表现显性性状，dd 表现隐性性状；Dd×Dd 子代基因型比 1:2:1、性状比 3:1；近亲结婚使隐性致病基因相遇机会增加，应禁止近亲结婚。
  - 人的体细胞含 22 对常染色体 + 1 对性染色体，女性 XX、男性 XY；卵细胞只含 X，精子含 X 或 Y（1:1）；含 X 精子与卵细胞结合发育为女孩（XX），含 Y 精子与卵细胞结合发育为男孩（XY），生男生女机会均等。
  - 变异分可遗传变异（遗传物质改变，如基因突变、基因重组、染色体变异）与不可遗传变异（仅由环境引起、遗传物质未变）；有利/不利是相对特定环境而言；育种方式有人工选择育种、杂交育种、诱变育种（太空椒）、多倍体育种（无籽西瓜）。
  - 原始大气含水蒸气、氢气、氨、甲烷、二氧化碳、硫化氢等，没有氧气；米勒实验模拟原始地球条件由无机小分子合成氨基酸等有机小分子；原始海洋是生命诞生的摇篮；化学进化大致经历无机小分子→有机小分子→有机大分子→原始生命，属于科学假说而非直接证实。
  - 化石是研究生物进化最直接、最重要的证据：越古老地层中生物越简单、越低等、水生生物越多，越晚近地层中生物越复杂、越高等、陆生生物越多；比较解剖学的同源器官、胚胎学与分子生物学也提供证据；进化总体趋势是由简单到复杂、由低等到高等、由水生到陆生；植物大致由藻类→苔藓→蕨类→裸子植物→被子植物，脊椎动物大致由鱼类→两栖类→爬行类→鸟类与哺乳类。
  - 达尔文自然选择学说包括过度繁殖、生存斗争、遗传变异、适者生存；变异一般是不定向的，自然选择是定向的，环境定向保留有利变异；抗药性来自原有可遗传变异被农药或抗生素定向选择，并非生物为适应环境而主动产生；桦尺蛾工业黑化是经典实例。
  - 人类与现代类人猿（长臂猿、猩猩、大猩猩、黑猩猩）的共同祖先是森林古猿；直立行走是人猿分界的重要标准，劳动、工具制造和语言促进人类发展；化石（如「露西」）提供重要证据。
  - 生物多样性包括基因（遗传）多样性、物种（生物种类）多样性、生态系统多样性；物种多样性是直观体现，基因多样性是物种多样性的内在基础；生物进化与共同进化形成生物多样性。
  - 生物多样性面临栖息地丧失与碎片化、过度开发利用、环境污染、外来物种入侵、气候变化等威胁；保护生物多样性的根本措施是保护生物的栖息环境、保护生态系统的多样性；建立自然保护区（就地保护）是最有效措施，另有迁地保护（动物园、植物园、种质库）与法制管理；人与自然和谐共生，维护生态安全，践行绿色低碳与可持续发展。
- 不确定的学科事实不要写；宁可少写，不能写错。

---

## 动画规范

- 每个课程动画根元素 `div.player.jb4-player`，仅用 SVG + CSS + `requestAnimationFrame`（2D），不使用 `window.setInterval/setTimeout`，带按钮/滑块交互与播放/重置控制。
- **所有颜色一律使用 `var(--jb4-*)` 主题变量**（在 `<style scoped>` 和 SVG `fill`/`stroke` 属性中都用变量，禁止硬编码色值），深浅主题由 `anim/junior-biology-4.css` 统一切换，避免浅色主题出现深色块。
- 凡含播放/自动演示的动画均接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`（0.2× / 0.5× / 1× / 2×），并在 `onBeforeUnmount` 中 `cancelAnimationFrame`。
- 例题精讲 `JuniorBio4Coach.vue` 根元素 `div.player.jb4-coach`，4 个标签页，动态 SVG 示意图随 `step` 高亮，内置自测、分步播放、四档倍速；标题为「例题精讲 · 中考常考题型精讲」。
- 浅色主题覆盖写在 `anim/junior-biology-4.css`，公共样式不追加学科专属规则。

---

## 状态 / 题库 / 整卷 / 单元过关

- 人教版（2024）八年级下册：**4 章 13 节**，4 张章节导图 + 13 张小节导图。
- 题库：基础 52 + 中档 39 + 多选填空 39 + 拔高 26 + 重点题型 52 + 多问综合 12 = **220 道练习题** + 单元过关 40，共 **260 题**。
- 重点题型标签：52 道（exercisesCoach，每节 c1 单选 / c2 多选 / c3 填空 / c4 简答）+ 4 道（重点综合 `jb4-1-c4` ~ `jb4-4-c4`）= **56 道**。
- 动画：13 个课程动画 + `JuniorBio4Coach`（13 节 × 4 页 = 52 页精讲），注册 **26 个动画 key**。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，生物 60 分/30 分钟（6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空）；按 80% 通过。
- 整卷限时训练：复用生物整卷规格（16 题 / 75 分钟，满分 100，单选 12×3 + 非选择 4×16；按 60% 达标）。
- 构建入口：`src/subject-entries/g8s2-biology.ts`；`vite.config.ts` 的 `SUBJECT_UNITS` 与 `src/core/subjectLoader.ts` 的 `SUBJECT_UNIT_KEYS` 含 `g8s2/biology`；`src/main.ts` 导入 `src/subjects/junior-biology-4/anim/junior-biology-4.css`。
- 符号键盘：生物不显示学科符号键盘。

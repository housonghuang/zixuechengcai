# 生物（七年级下）AGENTS.md

本文件适用于 `src/subjects/junior-biology-2/` 下的初中生物七年级下册内容，标准对齐高一下生物 `src/subjects/biology-2/AGENTS.md` 与七上生物 `src/subjects/junior-biology/AGENTS.md`。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-biology-2`
- 显示名：生物
- 年级学期：`g7s2`（七年级下学期）
- 教材：人教版（2024）义务教育教科书《生物学》七年级下册（第三单元 植物的生活；第四单元 人体生理与健康（一））
- 考试口径：中考常考（替代高一下生物的「高考常考」标记）；题目来源标注使用「中考题型改编」「教材改编」，不出现具体学校/考试名称。

---

## 章节、lessonId 与动画 key

| chapterId | 章标题（单元） | lessonId | 节标题 | 课程动画 key | 动画组件 |
|---|---|---|---|---|---|
| `jb2-1` | 第一章 被子植物的一生（第三单元 植物的生活） | `jb2-germination` | 第一节 种子的萌发 | `jb2-germination-lab` | `GerminationLab.vue` |
| `jb2-1` | 同上 | `jb2-growth` | 第二节 植株的生长 | `jb2-growth-lab` | `GrowthLab.vue` |
| `jb2-1` | 同上 | `jb2-flowering` | 第三节 开花和结果 | `jb2-flowering-lab` | `FloweringLab.vue` |
| `jb2-2` | 第二章 植物体内的物质与能量变化（第三单元） | `jb2-water` | 第一节 水的利用与散失 | `jb2-water-lab` | `WaterLab.vue` |
| `jb2-2` | 同上 | `jb2-photosynthesis` | 第二节 光合作用 | `jb2-photosynthesis-lab` | `PhotosynthesisLab.vue` |
| `jb2-2` | 同上 | `jb2-respiration` | 第三节 呼吸作用 | `jb2-respiration-lab` | `RespirationLab.vue` |
| `jb2-2` | 同上 | `jb2-plant-role` | 第四节 植物在自然界中的作用 | `jb2-plant-role-lab` | `PlantRoleLab.vue` |
| `jb2-3` | 第一章 人的生殖和发育（第四单元 人体生理与健康（一）） | `jb2-reproduction` | 第一节 人的生殖 | `jb2-reproduction-lab` | `ReproductionLab.vue` |
| `jb2-3` | 同上 | `jb2-puberty` | 第二节 青春期 | `jb2-puberty-lab` | `PubertyLab.vue` |
| `jb2-4` | 第二章 人体的营养（第四单元） | `jb2-nutrients` | 第一节 食物中的营养物质 | `jb2-nutrients-lab` | `NutrientsLab.vue` |
| `jb2-4` | 同上 | `jb2-digestion` | 第二节 消化和吸收 | `jb2-digestion-lab` | `DigestionLab.vue` |
| `jb2-4` | 同上 | `jb2-diet` | 第三节 合理营养与食品安全 | `jb2-diet-lab` | `DietLab.vue` |
| `jb2-5` | 第三章 人体的呼吸（第四单元） | `jb2-airway` | 第一节 呼吸道对空气的处理 | `jb2-airway-lab` | `AirwayLab.vue` |
| `jb2-5` | 同上 | `jb2-lung-exchange` | 第二节 发生在肺内的气体交换 | `jb2-lung-exchange-lab` | `LungExchangeLab.vue` |
| `jb2-6` | 第四章 人体内物质的运输（第四单元） | `jb2-blood` | 第一节 流动的组织——血液 | `jb2-blood-lab` | `BloodLab.vue` |
| `jb2-6` | 同上 | `jb2-vessels` | 第二节 血流的管道——血管 | `jb2-vessels-lab` | `VesselsLab.vue` |
| `jb2-6` | 同上 | `jb2-heart` | 第三节 输送血液的泵——心脏 | `jb2-heart-lab` | `HeartLab.vue` |
| `jb2-7` | 第五章 人体内废物的排出（第四单元，整章不分节） | `jb2-excretion` | 人体内废物的排出 | `jb2-excretion-lab` | `ExcretionLab.vue` |

> 人教版（2024）七年级下册第五章「人体内废物的排出」不分节，本站以整章作为一个小节 `jb2-excretion` 呈现。

每节还注册 `${lessonId}-coach`（`JuniorBio2Coach.vue`），合计 **36 个动画 key / 19 个组件**。

---

## 目录结构

```
src/subjects/junior-biology-2/
├─ index.ts                     # 学科元信息 + 7 章 18 节 + 题库 + 36 动画 key
├─ content.ts                   # 聚合 7 章正文
├─ contentCh1.ts ~ contentCh7.ts
├─ exercises.ts                 # 基础（每节 4 单选，共 72）
├─ exercisesExtra.ts            # 中档（每节 3 单选，共 54）
├─ exercisesMore.ts             # 每节 2 多选 + 1 填空（共 54）
├─ exercisesHard.ts             # 拔高（每节 2 单选，共 36）
├─ exercisesCoach.ts            # 聚合 7 章重点题型
├─ exercisesCoachJ1.ts ~ exercisesCoachJ7.ts  # 每节 4 题（单选/多选/填空/简答，均带重点题型标签），共 72
├─ exercisesComprehensive.ts    # 每章 3 道多问综合题（共 21，含 7 道重点综合）
├─ unitExercises.ts             # 每章 10 题单元过关（共 70）
├─ tags.ts                      # lessonTags / chapterTags
├─ mindmaps.ts                  # 7 张章节导图
├─ lessonMindmaps.ts            # 18 张小节导图
└─ anim/
   ├─ JuniorBio2Coach.vue       # 通用例题精讲（4 标签页、自测、分步解析、四档倍速）
   ├─ coachKit.ts / coachData.ts / coachDataJ1.ts ~ coachDataJ7.ts  # 18 节 × 4 页 = 72 页
   ├─ junior-biology-2.css      # 浅色主题覆盖（.player.jb2-player / .player.jb2-coach）
   └─ 18 个专属交互动画组件（见上表）
```

---

## 题目 ID 约定（全局唯一，统一 `j2` 前缀，避免与任何其他学科冲突）

每节前缀：`jb2-germination`→`j2ger`、`jb2-growth`→`j2gro`、`jb2-flowering`→`j2flo`、`jb2-water`→`j2wat`、`jb2-photosynthesis`→`j2pho`、`jb2-respiration`→`j2res`、`jb2-plant-role`→`j2rol`、`jb2-reproduction`→`j2rep`、`jb2-puberty`→`j2pub`、`jb2-nutrients`→`j2nut`、`jb2-digestion`→`j2dig`、`jb2-diet`→`j2die`、`jb2-airway`→`j2air`、`jb2-lung-exchange`→`j2lun`、`jb2-blood`→`j2bld`、`jb2-vessels`→`j2ves`、`jb2-heart`→`j2hrt`、`jb2-excretion`→`j2exc`。

| 文件 | ID 格式 | 类型与难度 |
|---|---|---|
| `exercises.ts` | `<prefix>-1` ~ `<prefix>-4` | `single`，难度 1 |
| `exercisesExtra.ts` | `<prefix>-e1` ~ `<prefix>-e3` | `single`，难度 2 |
| `exercisesMore.ts` | `<prefix>-m1`、`-m2`、`-f1` | `multiple` ×2 + `fill` ×1，难度 2 |
| `exercisesHard.ts` | `<prefix>-h1`、`-h2` | `single`，难度 3 |
| `exercisesCoachJ*.ts` | `<prefix>-c1` ~ `-c4` | c1 单选 / c2 多选 / c3 填空 / c4 简答，均 `tags: ['重点题型']` |
| `exercisesComprehensive.ts` | `<chapterId>-c1`、`-c2`、`-c4` | `short`、`autoGradable: false`，题干/答案/解析含 `（1）`，`-c4` 带 `重点题型` 标签 |
| `unitExercises.ts` | `<chapterId>-u1` ~ `-u10` | 每章 10 题（含单选、填空、判断），难度 1~3 |

练习题合计 72 + 54 + 54 + 36 + 72 + 21 = **309 道练习题** + 单元过关 70，共 **379 题**；重点题型 72 + 7 = **79 道**。

---

## 内容规范

- 正文与题目使用 Unicode 符号（`CO₂`、`O₂`、`H₂O`），不使用 LaTeX，不需要 `equations`。
- 每节正文 `> 1200` 字，结构为：`## 标题` → `### 知识点` → 对比表格（适用时）→ `> ⚠️ **易错**：` → `> 🎯 **中考常考**：` → `### 典型题型与典型例题`（题型识别与方法 + 完整题干与解答，合并去重，不写「示例：」重复段落）→ `> 📌 **例题精讲**：...`。
- 生物事实以人教版（2024）七年级下册为准，关键口径：
  - 种子萌发的外界条件：适宜的温度、一定的水分、充足的空气；自身条件：完整的有生命力的胚、不在休眠期、有足够的营养储备；胚根先突破种皮发育成根，胚芽发育成茎和叶，胚轴伸长连接根和茎；菜豆种子营养来自子叶，玉米种子营养来自胚乳。
  - 根尖由下至上：根冠、分生区、伸长区、成熟区（根毛区）；根的生长靠分生区细胞分裂增加数量和伸长区细胞体积增大；枝条由芽发育成；木本植物茎加粗靠形成层；植物需要含氮、磷、钾的无机盐最多。
  - 花的主要结构是雄蕊和雌蕊；传粉分自花传粉与异花传粉；受精是精子与卵细胞结合成受精卵；子房→果实，子房壁→果皮，胚珠→种子，珠被→种皮，受精卵→胚。
  - 水分由成熟区根毛吸收，经导管向上运输，绝大部分通过叶片气孔以水蒸气形式散失（蒸腾作用）；气孔由两个保卫细胞围成，是蒸腾失水的「门户」与气体交换的「窗口」；蒸腾作用促进水分吸收与运输、降低叶片温度、参与生物圈水循环。
  - 光合作用：原料 CO₂ 和水，条件光，场所主要是叶绿体，产物有机物（储存能量）和 O₂；「绿叶在光下制造有机物」实验需先暗处理，酒精隔水加热脱色，加碘液后见光部分变蓝；合理密植提高光能利用率。
  - 呼吸作用：有机物 + O₂ → CO₂ + 水 + 能量，主要在线粒体中进行；呼吸作用与光合作用相互依存；松土、排涝促进呼吸，低温、干燥、低氧抑制呼吸以利储藏。
  - 人的生殖：睾丸产生精子并分泌雄性激素，卵巢产生卵细胞并分泌雌性激素；受精在输卵管；胚泡植入子宫内膜（怀孕）；胚胎通过胎盘和脐带与母体进行物质交换；胎儿约 38 周成熟经阴道分娩。
  - 青春期是生长发育的第二个高峰期，显著特点是身高突增；出现第二性征，女孩出现月经、男孩出现遗精；应正确对待生理与心理变化。
  - 六类营养物质：糖类（主要供能物质）、脂肪（备用能源）、蛋白质（建造和修复身体的重要原料）、水、无机盐、维生素；缺维生素 A 易患夜盲症，缺维生素 C 易患坏血病，缺维生素 D 易患佝偻病；缺钙患佝偻病/骨质疏松，缺铁患缺铁性贫血，缺碘患地方性甲状腺肿。
  - 消化系统由消化道和消化腺组成；肝脏是人体最大的消化腺，分泌的胆汁不含消化酶但能乳化脂肪；淀粉在口腔开始消化，蛋白质在胃开始消化，脂肪在小肠开始消化；小肠是消化和吸收的主要场所（长 5~6 米、有皱襞和小肠绒毛、壁仅一层上皮细胞、有多种消化液）。
  - 呼吸系统由呼吸道和肺组成；呼吸道使吸入的空气温暖、湿润、清洁，但处理能力有限；吸气时肋间肌和膈肌收缩、胸廓扩大、肺内气压低于外界；肺泡与血液通过扩散作用交换气体，O₂ 进入血液与血红蛋白结合，CO₂ 进入肺泡。
  - 血液由血浆和血细胞组成；红细胞运输 O₂（成熟红细胞无细胞核，含血红蛋白），白细胞防御保护（有细胞核），血小板止血和凝血；输血以输同型血为原则。
  - 动脉将血液从心脏送到全身，静脉将血液从全身送回心脏（四肢静脉有静脉瓣），毛细血管管壁仅一层扁平上皮细胞、红细胞单行通过，是物质交换的场所。
  - 心脏四腔，房室瓣和动脉瓣保证血液单向流动；体循环：左心室→主动脉→全身毛细血管→上、下腔静脉→右心房（动脉血变静脉血）；肺循环：右心室→肺动脉→肺部毛细血管→肺静脉→左心房（静脉血变动脉血）。
  - 排泄途径：呼吸系统排出 CO₂ 和少量水、皮肤排汗、泌尿系统排尿（主要途径）；肾单位是肾脏结构和功能的基本单位（肾小球、肾小囊、肾小管）；尿的形成包括肾小球和肾小囊内壁的过滤作用（形成原尿）与肾小管的重吸收作用（全部葡萄糖、大部分水、部分无机盐被重吸收，形成尿液）。
- 不确定的学科事实不要写；宁可少写，不能写错。

---

## 动画规范

- 每个课程动画根元素 `div.player.jb2-player`，仅用 SVG + CSS + `requestAnimationFrame`（2D），不使用 `window.setInterval/setTimeout`，带按钮/滑块交互与播放/重置控制。
- 凡含播放/自动演示的动画均接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`（0.2× / 0.5× / 1× / 2×），并在 `onBeforeUnmount` 中 `cancelAnimationFrame`。
- 例题精讲 `JuniorBio2Coach.vue` 根元素 `div.player.jb2-coach`，4 个标签页，动态 SVG 示意图随 `step` 高亮，内置自测、分步播放、四档倍速；标题为「例题精讲 · 中考常考题型精讲」。
- 浅色主题覆盖写在 `anim/junior-biology-2.css`，公共样式不追加学科专属规则；组件内所有深色/高亮填充、描边、文字配色必须有对应浅色覆盖，避免七上生物曾出现的浅色主题显示异常。

---

## 状态 / 题库 / 整卷 / 单元过关

- 人教版（2024）七年级下册：**7 章 18 节**，7 张章节导图 + 18 张小节导图。
- 题库：基础 72 + 中档 54 + 多选填空 54 + 拔高 36 + 重点题型 72 + 多问综合 21 = **309 道练习题** + 单元过关 70，共 **379 题**。
- 重点题型标签：72 道（exercisesCoach，每节 c1 单选 / c2 多选 / c3 填空 / c4 简答）+ 7 道（重点综合 `jb2-1-c4` ~ `jb2-7-c4`）= **79 道**。
- 动画：18 个课程动画 + `JuniorBio2Coach`（18 节 × 4 页 = 72 页精讲），注册 **36 个动画 key**。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，生物 60 分/30 分钟（6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空）；按 80% 通过。
- 整卷限时训练：复用生物整卷规格（16 题 / 75 分钟，满分 100，单选 12×3 + 非选择 4×16；按 60% 达标）。
- 构建入口：`src/subject-entries/g7s2-biology.ts`；`vite.config.ts` 的 `SUBJECT_UNITS` 与 `src/core/subjectLoader.ts` 的 `SUBJECT_UNIT_KEYS` 含 `g7s2/biology`；`src/main.ts` 导入 `src/subjects/junior-biology-2/anim/junior-biology-2.css`。
- 符号键盘：生物不显示学科符号键盘。

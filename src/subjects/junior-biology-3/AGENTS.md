# 生物（八年级上）AGENTS.md

本文件适用于 `src/subjects/junior-biology-3/` 下的初中生物八年级上册内容，标准对齐高一下生物 `src/subjects/biology-2/AGENTS.md` 与七上/七下生物 `src/subjects/junior-biology/AGENTS.md`、`src/subjects/junior-biology-2/AGENTS.md`。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-biology-3`
- 显示名：生物
- 年级学期：`g8s1`（八年级上学期）
- 教材：人教版（2024）义务教育教科书《生物学》八年级上册（第四单元 人体生理与健康（二）；第五单元 生物与环境）
- 考试口径：中考常考（替代高一下生物的「高考常考」标记）；题目来源标注使用「中考题型改编」「教材改编」，不出现具体学校/考试名称。

---

## 章节、lessonId 与动画 key

| chapterId | 章标题（单元） | lessonId | 节标题 | 课程动画 key | 动画组件 |
|---|---|---|---|---|---|
| `jb3-1` | 第六章 人体生命活动的调节（第四单元 人体生理与健康（二）） | `jb3-sense` | 第一节 人体对外界环境的感知 | `jb3-sense-lab` | `SenseLab.vue` |
| `jb3-1` | 同上 | `jb3-nerve` | 第二节 神经调节 | `jb3-nerve-lab` | `NerveLab.vue` |
| `jb3-1` | 同上 | `jb3-movement` | 第三节 神经系统支配下的运动 | `jb3-movement-lab` | `MovementLab.vue` |
| `jb3-1` | 同上 | `jb3-hormone` | 第四节 激素调节 | `jb3-hormone-lab` | `HormoneLab.vue` |
| `jb3-2` | 第七章 健康地生活（第四单元） | `jb3-infectious` | 第一节 传染病及其预防 | `jb3-infectious-lab` | `InfectiousLab.vue` |
| `jb3-2` | 同上 | `jb3-immunity` | 第二节 免疫与免疫规划 | `jb3-immunity-lab` | `ImmunityLab.vue` |
| `jb3-2` | 同上 | `jb3-firstaid` | 第三节 用药与急救 | `jb3-firstaid-lab` | `FirstAidLab.vue` |
| `jb3-2` | 同上 | `jb3-lifestyle` | 第四节 选择健康的生活方式 | `jb3-lifestyle-lab` | `LifestyleLab.vue` |
| `jb3-3` | 第一章 生态系统（第五单元 生物与环境） | `jb3-interaction` | 第一节 生物与环境的相互作用 | `jb3-interaction-lab` | `InteractionLab.vue` |
| `jb3-3` | 同上 | `jb3-ecosystem` | 第二节 生态系统的结构和功能 | `jb3-ecosystem-lab` | `EcosystemLab.vue` |
| `jb3-3` | 同上 | `jb3-biosphere` | 第三节 生物圈 | `jb3-biosphere-lab` | `BiosphereLab.vue` |
| `jb3-4` | 第二章 生态安全（第五单元） | `jb3-human-impact` | 第一节 分析人类活动对生态环境的影响 | `jb3-human-impact-lab` | `HumanImpactLab.vue` |
| `jb3-4` | 同上 | `jb3-eco-security` | 第二节 维护生态安全 | `jb3-eco-security-lab` | `EcoSecurityLab.vue` |

每节还注册 `${lessonId}-coach`（`JuniorBio3Coach.vue`），合计 **26 个动画 key / 14 个组件**。

---

## 目录结构

```
src/subjects/junior-biology-3/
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
   ├─ JuniorBio3Coach.vue       # 通用例题精讲（4 标签页、自测、分步解析、四档倍速）
   ├─ coachKit.ts / coachData.ts / coachDataJ1.ts ~ coachDataJ4.ts  # 13 节 × 4 页 = 52 页
   ├─ junior-biology-3.css      # 浅色主题变量与覆盖（.player.jb3-player / .player.jb3-coach）
   └─ 13 个专属交互动画组件（见上表）
```

---

## 题目 ID 约定（全局唯一，统一 `j3b` 前缀，避免与任何其他学科冲突）

每节前缀：`jb3-sense`→`j3bsen`、`jb3-nerve`→`j3bnrv`、`jb3-movement`→`j3bmov`、`jb3-hormone`→`j3bhrm`、`jb3-infectious`→`j3binf`、`jb3-immunity`→`j3bimm`、`jb3-firstaid`→`j3bfst`、`jb3-lifestyle`→`j3blif`、`jb3-interaction`→`j3bint`、`jb3-ecosystem`→`j3beco`、`jb3-biosphere`→`j3bbio`、`jb3-human-impact`→`j3bhum`、`jb3-eco-security`→`j3bsec`。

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
- 生物事实以人教版（2024）八年级上册为准，关键口径：
  - 眼球：角膜、虹膜（控制瞳孔大小）、晶状体（看近物曲度变大、看远物曲度变小）、视网膜是成像部位；视觉在大脑皮层视觉中枢形成，物像倒立缩小；近视因晶状体曲度过大或眼球前后径过长，物像落在视网膜前方，用凹透镜矫正。耳：鼓膜振动→听小骨→耳蜗内听觉感受器→听觉神经→大脑皮层听觉中枢；半规管与前庭感受头部位置变化、维持平衡；咽鼓管保持鼓膜两侧气压平衡。
  - 神经系统包括中枢部分（脑、脊髓）和周围部分（脑神经、脊神经）；神经元是结构和功能基本单位；反射是神经调节的基本方式，结构基础是反射弧（感受器→传入神经→神经中枢→传出神经→效应器）；简单反射生来就有，复杂反射后天形成，与语言文字有关的是人类特有；大脑皮层是最高级中枢，小脑协调运动维持平衡，脑干调节心跳、呼吸、血压等基本生命活动。
  - 运动系统由骨、关节和肌肉组成；骨骼肌受神经传来的兴奋收缩，牵拉骨绕关节活动；屈肘肱二头肌收缩、肱三头肌舒张，伸肘相反；关节由关节面（覆盖关节软骨）、关节囊、关节腔（含滑液）构成；脱臼是关节头从关节窝滑脱。
  - 内分泌腺无导管，激素直接进入血液；生长激素（垂体，幼年不足侏儒症、过多巨人症）、甲状腺激素（甲状腺，幼年不足呆小症、过多甲亢，碘为合成原料）、胰岛素（胰岛，降低血糖，不足患糖尿病）、肾上腺素（应急反应）；神经调节与激素调节共同作用，以神经调节为主。
  - 传染病由病原体引起，具有传染性和流行性；三个基本环节为传染源、传播途径、易感人群；预防措施对应控制传染源、切断传播途径、保护易感人群；艾滋病经性、血液、母婴传播，蚊虫叮咬与共餐不传播。
  - 免疫三道防线：皮肤和黏膜（第一道）、体液中的杀菌物质和吞噬细胞（第二道）属非特异性免疫；免疫器官和免疫细胞产生抗体针对特定抗原（第三道）属特异性免疫；疫苗通常用失活或减毒的病原体制成，接种属保护易感人群、特异性免疫。
  - 安全用药：处方药 Rx、非处方药 OTC，按说明书使用，抗生素只对细菌有效、不滥用；急救先保证安全、呼救 120、再现场处置；心跳骤停做胸外心脏按压与人工呼吸（成人按压频率 100~120 次/分、深度至少 5 厘米，按压与人工呼吸 30:2）；溺水先清理口鼻异物保持呼吸道通畅、不先控水；烫伤立即流动冷水冲洗。
  - 健康指身体上、心理上和社会适应方面的良好状态，不仅是没有疾病；生活方式病与吸烟、酗酒、熬夜、高盐高脂饮食、缺乏运动等有关。
  - 生态因素包括非生物因素和生物因素；生物间关系有捕食、竞争、合作、寄生、共生；生物适应环境也影响和改变环境；「光对鼠妇分布的影响」设置明暗对照、单一变量、重复取平均值。
  - 生态系统由生物部分（生产者、消费者、分解者）和非生物部分组成；食物链起点是生产者、箭头指向捕食者，不含分解者和非生物部分；能量单向流动、逐级递减，有毒物质沿食物链富集；物质循环往复；生态系统有自动调节能力但有一定限度，生物种类越多、营养结构越复杂，自动调节能力越强。
  - 生物圈包括大气圈的底部、水圈的大部和岩石圈的表面，是最大的生态系统；生物圈Ⅱ号失败说明人类尚不能建造长期适合人类生存的人工生态系统。
  - 生态安全是国家安全的重要组成部分；维护措施包括保护生物多样性、建立自然保护区、防治污染、节约资源与绿色低碳生活、防范外来物种入侵、生态修复与法律法规。
- 不确定的学科事实不要写；宁可少写，不能写错。

---

## 动画规范

- 每个课程动画根元素 `div.player.jb3-player`，仅用 SVG + CSS + `requestAnimationFrame`（2D），不使用 `window.setInterval/setTimeout`，带按钮/滑块交互与播放/重置控制。
- **所有颜色一律使用 `var(--jb3-*)` 主题变量**（在 `<style scoped>` 和 SVG `fill`/`stroke` 属性中都用变量，禁止硬编码色值），深浅主题由 `anim/junior-biology-3.css` 统一切换，避免浅色主题出现深色块。
- 凡含播放/自动演示的动画均接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`（0.2× / 0.5× / 1× / 2×），并在 `onBeforeUnmount` 中 `cancelAnimationFrame`。
- 例题精讲 `JuniorBio3Coach.vue` 根元素 `div.player.jb3-coach`，4 个标签页，动态 SVG 示意图随 `step` 高亮，内置自测、分步播放、四档倍速；标题为「例题精讲 · 中考常考题型精讲」。
- 浅色主题覆盖写在 `anim/junior-biology-3.css`，公共样式不追加学科专属规则。

---

## 状态 / 题库 / 整卷 / 单元过关

- 人教版（2024）八年级上册：**4 章 13 节**，4 张章节导图 + 13 张小节导图。
- 题库：基础 52 + 中档 39 + 多选填空 39 + 拔高 26 + 重点题型 52 + 多问综合 12 = **220 道练习题** + 单元过关 40，共 **260 题**。
- 重点题型标签：52 道（exercisesCoach，每节 c1 单选 / c2 多选 / c3 填空 / c4 简答）+ 4 道（重点综合 `jb3-1-c4` ~ `jb3-4-c4`）= **56 道**。
- 动画：13 个课程动画 + `JuniorBio3Coach`（13 节 × 4 页 = 52 页精讲），注册 **26 个动画 key**。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，生物 60 分/30 分钟（6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空）；按 80% 通过。
- 整卷限时训练：复用生物整卷规格（16 题 / 75 分钟，满分 100，单选 12×3 + 非选择 4×16；按 60% 达标）。
- 构建入口：`src/subject-entries/g8s1-biology.ts`；`vite.config.ts` 的 `SUBJECT_UNITS` 与 `src/core/subjectLoader.ts` 的 `SUBJECT_UNIT_KEYS` 含 `g8s1/biology`；`src/main.ts` 导入 `src/subjects/junior-biology-3/anim/junior-biology-3.css`。
- 符号键盘：生物不显示学科符号键盘。

# 化学（高一上）AGENTS.md

本文件适用于 `src/subjects/chemistry/` 下的高中化学必修第一册内容。修改化学学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`chemistry`
- 年级学期：`g1s1`（高一上）
- 教材：人教版化学必修第一册 + 附录
- 高考命题：广东省高考化学使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。

---

## 目录结构

```
src/subjects/chemistry/
├─ index.ts                     # 学科元信息 + 章节 + 动画注册 + 附加动画映射
├─ content.ts                   # 章节与小节正文（Markdown）
├─ reactions.ts                 # ReactionPlayer 的反应数据
├─ equations.ts                 # 离子/普通方程式对照（默认离子）
├─ exercises.ts                 # 按 lessonId 组织的题库（基础）
├─ exercisesExtra.ts            # 补充题库（中档为主）
├─ exercisesMore.ts             # 扩充题库（多选、实验、计算）
├─ exercisesHard.ts             # 中高难度题库（拔高）
├─ exercisesMole.ts             # 物质的量高考常考配套题（重点题型）
├─ exercisesIron.ts             # 铁三角高考常考配套题（重点题型）
├─ exercisesIronAcidBase.ts     # 铁的化合物与酸碱盐高考常考配套题（重点题型）
├─ exercisesCoach.ts            # 第一至四章 15 个非参考小节配套重点题型（60 题，均带重点题型标签）
├─ exercisesComprehensive.ts    # 高考题型多问综合题
├─ chapterExercises.ts          # 按 chapterId 组织的单元过关练习
├─ tags.ts                      # 知识点标签（按小节继承）
├─ mindmaps.ts                  # 按 chapterId 组织的章节导图
├─ lessonMindmaps.ts            # 按 lessonId 组织的小节导图
├─ types.ts                     # 化学专用类型（Species / Transfer / Reaction）
└─ anim/                        # 化学动画组件
   ├─ ChemCoach.vue             # 通用例题精讲组件（自测作答 / 分步解析 / 方法提炼 / 倍速播放）
   ├─ coachKit.ts               # 精讲数据类型与选项工具
   ├─ coachData.ts              # 精讲数据聚合（coachTabs / coachLessonIds）
   ├─ coachDataCh1.ts ~ coachDataCh4.ts  # 第一至四章 15 个小节的精讲数据（共 60 个标签页）
   └─ ...                       # 各小节动画与专题精讲组件
```

---

## 写作要求（化学专属）

- 化学式使用 Unicode 上下标：`H₂O`、`Fe²⁺`、`SO₄²⁻`；化学题目与正文不使用 LaTeX。
- 化学式、方程式注意条件（Δ、催化剂、浓/稀）、配平、气体/沉淀符号。
- **不确定的化学事实不要写**；宁可少写，不能写错。
- **离子反应默认展示离子方程式**，并提供“显示普通方程式”按钮切换。
- 实现方式：`LessonView` 在 `marked` 渲染后，把正文中出现的分子方程式替换为内联 `.eq-pair` 元素（`data-ionic` / `data-molecular`），整节共用一个切换按钮；数据写在 `subjects/chemistry/equations.ts`。
- 正文中必须出现与 `equations.ts` 里 `molecular` **完全一致**的方程式文本，才会被内联替换。
- 动画中的反应方程式若同时提供 `equation`（离子）与 `molecularEquation`（普通），`ReactionPlayer` 会默认显示离子方程式并带切换按钮。

---

## 化学准确性红线（高频易错）

- `Na₂O₂` 中氧为 **-1 价**，不是碱性氧化物。
- **Fe 不与碱反应**；Al 才与碱反应。
- 干燥的 `Cl₂` **不漂白**，漂白的是 `HClO`。
- `22.4 L/mol` 只适用于**标准状况下的气体**。
- `Fe₃O₄` 是**纯净物**（FeO·Fe₂O₃），与酸生成 Fe²⁺ 和 Fe³⁺。
- Fe 与稀硝酸的产物取决于**量**：酸过量 → Fe³⁺；Fe 过量 → Fe²⁺。
- 检验 Fe²⁺ 必须先用 KSCN 排除 Fe³⁺ 干扰。
- 容量瓶**不能直接溶解**固体；定容俯视偏高、仰视偏低。
- 电解质/非电解质必须是**化合物**；单质和混合物既不是电解质也不是非电解质。
- 化学数据准确性优先于视觉效果。

---

## 章节与 lessonId（**不要随意改名**）

`lessonId` 是练习题、小节导图、附加动画的关联键，改名会导致内容丢失。

| chapterId | lessonId |
|---|---|
| `ch1` | `classification`、`ions`、`redox` |
| `ch2` | `sodium`、`sodium-amount`、`chlorine`、`chlorine-water`、`flame-test`、`mol`、`solution-prep` |
| `ch3` | `iron-triangle`、`iron-acid-base`、`feoh2`、`iron-experiment`、`metals` |
| `ch4` | `atom`、`periodic-law`、`bond` |
| `appendix` | `periodic-table`、`element-names`、`atomic-mass`（无练习） |

若确需改名，必须同步更新：`exercises.ts`、`lessonMindmaps.ts`、`chemistry/index.ts` 中的 `extraAnims`。

---

## 如何新增内容（化学）

### 新增一节

1. 在 `subjects/chemistry/content.ts` 对应章节的 `lessons` 中追加：

```ts
{
  id: 'new-lesson',
  title: '新小节',
  body: `## 标题\n\n正文支持 Markdown。`
}
```

2. （可选）在 `lessonMindmaps.ts` 加小节导图；
3. （可选）在 `equations.ts` 加离子/普通方程式对照（正文需出现对应的分子方程式）；
4. （可选）在 `exercises.ts` 加练习题；
5. （可选）在 `chemistry/index.ts` 的 `extraAnims` 挂动画。

### 新增动画

**方式 A：复用数据驱动引擎（推荐）**

在 `reactions.ts` 增加 `Reaction` 数据，然后在 `chemistry/index.ts` 注册：

```ts
'anim-id': { component: ReactionPlayer, props: { reaction: reactions.xxx } }
```

`ReactionPlayer` 会根据 `species` 与 `transfers` 自动绘制粒子、电子路径、价态变化和方程。

**方式 B：新写组件**

1. 在 `subjects/chemistry/anim/` 新建 `.vue`；
2. 在 `chemistry/index.ts` 用 `defineAsyncComponent` 懒加载并注册：

```ts
const MyAnim = defineAsyncComponent(() => import('./anim/MyAnim.vue'))
anims: { 'my-anim': { component: MyAnim } }
```

3. 在 `extraAnims` 中按 `lessonId` 挂载，或直接写入 `content.ts` 的 `anims`。

### 新增练习

题库分五个文件，最终在 `chemistry/index.ts` 中合并：

- `subjects/chemistry/exercises.ts`：基础题（默认难度 1）
- `subjects/chemistry/exercisesExtra.ts`：补充题（默认 2）
- `subjects/chemistry/exercisesMore.ts`：多选、实验、计算（默认 2）
- `subjects/chemistry/exercisesHard.ts`：拔高题（默认 3）
- `subjects/chemistry/exercisesMole.ts`：物质的量高考常考配套题（默认 2，全部带 `重点题型` 标签）
- `subjects/chemistry/exercisesIron.ts`：铁三角高考常考配套题（默认 2，全部带 `重点题型` 标签）
- `subjects/chemistry/exercisesIronAcidBase.ts`：铁的化合物与酸碱盐高考常考配套题（默认 2，全部带 `重点题型` 标签）
- `subjects/chemistry/exercisesCoach.ts`：第一至四章 15 个非参考小节配套重点题型（每节 4 题，共 60 题，全部带 `重点题型` 标签）

题目字段和练习通用展示规则见根目录 `AGENTS.md` 的「题库通用字段与展示规则」。

- 可自动判分的解答题清单在 `chemistry/index.ts` 的 `AUTO_GRADABLE_SHORT` 集合中维护。
- 化学离子/方程式符号归一化与 `.eq-pair` 规则见上文「写作要求（化学专属）」。

---

## 实验专题

- **焰色试验**：`FlameTest.vue`；钠黄、钾紫（需蓝色钴玻璃）、钙橙红；焰色试验是物理变化。
- **氯水成分与漂白**：`ChlorineWater.vue`；干燥 Cl₂ 不漂白，HClO 漂白；久置氯水变稀盐酸。
- **铁的实验**：`iron-experiment` 小节；Fe²⁺/Fe³⁺ 检验、Fe(OH)₂ 制备、铁与水蒸气。
- **铝热反应**：用**镁条引燃**，按钮文案为「点燃镁条（引燃）」，不是笔误。

---

## 化学动画清单（37 个）

丁达尔效应、离子方程式拆与不拆、电子转移、双线桥、钠与水、实验室制氯气、氯水成分与漂白、焰色试验、元素周期表（PeriodicTable）、物质的量换算、物质的量例题精讲（MoleCoach）、配制溶液、铁三角、铁与稀硝酸的“量”、铁三角例题精讲（IronTriangleCoach）、铁价类二维图、铁的化合物与酸碱盐例题精讲（IronAcidBaseCoach）、Fe(OH)₂ 变色、铝热反应、核外电子排布、元素周期律、化学键形成，以及第一至四章 15 个非参考小节的通用例题精讲 `<lessonId>-coach`（`ChemCoach`）。

- 通用例题精讲 `ChemCoach.vue`：`chemistry/index.ts` 为 `classification`、`ions`、`redox`、`sodium`、`sodium-amount`、`chlorine`、`chlorine-water`、`flame-test`、`solution-prep`、`feoh2`、`iron-experiment`、`metals`、`atom`、`periodic-law`、`bond` 共 15 个小节分别注册 `<lessonId>-coach`（均带 `props: { lessonId, title: '例题精讲' }`，不配语音）。数据按章拆在 `coachDataCh1.ts` ~ `coachDataCh4.ts`，每节 4 个标签页共 60 页；每页含单选自测（错误提示）、4 步以上分步解析、SVG 示意图、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×` 倍速（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），可点步骤/上一步/下一步/重置，暂停/切换标签/切换小节/卸载清理 rAF；浅色覆盖在 `anim/chemistry.css` 的 `.player.chem-coach` 段落（组件根类同时复用 `theme-light.css` 的 `.player.lesson-coach` 通用覆盖）。
- 15 个小节正文均已对齐铁三角标准：扩写知识点、方法总结、对比表格、`> ⚠️` 易错、`> 🎯` 高考常考、`### 典型例题` 与 `> 📌 例题精讲` 指引；`equations.ts` 补充了 `redox`（歧化反应）、`chlorine`（漂白粉失效）、`metals`（Al₂O₃ 与酸/碱）、`iron-experiment` 等离子/普通方程式对照，正文分子方程式与 `equations.ts` 完全一致。
- 配套重点题型：`exercisesCoach.ts` 为上述 15 个小节各新增 4 题（id `<lessonId>-c1` ~ `<lessonId>-c4`，共 60 题，全部带 `重点题型` 标签）；其中 11 道可自动判分 short 题（`classification-c4`、`ions-c4`、`redox-c4`、`sodium-c4`、`sodium-amount-c4`、`chlorine-c4`、`chlorine-water-c4`、`solution-prep-c4`、`feoh2-c4`、`iron-experiment-c4`、`metals-c4`）已加入 `AUTO_GRADABLE_SHORT`。`exercisesComprehensive.ts` 新增 5 道多问综合题（`chlorine-water-3`、`flame-test-4`、`iron-experiment-7`、`atom-10`、`bond-10`，均带 `重点题型`），综合题总数 23 道。
- 旧动画补齐播放倍速与 rAF 清理：`SodiumWater.vue`、`SolutionPrep.vue`、`ColorChange.vue`、`ReactionPlayer.vue`、`Thermite.vue`、`IronNitric.vue`、`BondFormation.vue`、`ChlorinePrep.vue` 全部由 `setTimeout/setInterval` 或 CSS 动画改为 rAF 推进，接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`，支持四档倍速，暂停/重置/切换/卸载清理 rAF；CSS 动画时长（钠与水游动气泡、Fe(OH)₂ 变色、铝热火花与铁水、铁与稀硝酸气泡等）随倍速按比例缩放。

- 铁的化合物与酸碱盐例题精讲：`IronAcidBaseCoach.vue`（`iron-acid-base` 小节的 `anims: ['valence-grid', 'iron-ab-coach']`），不配语音；7 个标签页分别对应“例 1 价类二维图（可点击网格 + 类别判断）”“例 2 铁的氧化物（FeO/Fe₂O₃/Fe₃O₄ 样品切换）”“例 3 铁的氢氧化物（Fe(OH)₂/Fe(OH)₃ 对比 + 氧化变色示意）”“例 4 Fe³⁺ 氧化性与 Fe²⁺ 还原性（8 个反应切换 + Cu + FeCl₃ 溶液变蓝绿动画，接入播放倍速）”“例 5 除杂试剂（5 种方案切换）”“例 6 配制与保存（6 种操作/蒸干产物切换）”“例 7 铁盐计算（n(Cu) 滑块 + 守恒法解析）”；每页均有“答案解析 / 方法提炼”，浅色覆盖在 `anim/chemistry.css` 的 `.player.iron-ab`。
- 铁的化合物配套练习：`exercisesIronAcidBase.ts` 16 题（`iron-acid-base-12` ~ `iron-acid-base-27`，全部带 `重点题型` 标签）+ `exercisesComprehensive.ts` 2 道多问综合题（`iron-acid-base-28` 废液回收流程、`iron-acid-base-29` Fe³⁺/Cu²⁺ 混合液加铁粉计算，`重点题型`）。`iron-acid-base` 的正文方程式已接入 `equations.ts`（默认展示离子方程式，可切换普通方程式）。

- 铁三角例题精讲：`IronTriangleCoach.vue`（`iron-triangle` 小节的 `anims: ['iron-triangle', 'iron-nitric', 'iron-triangle-coach']`），不配语音；7 个标签页分别对应“例 1 六条转化路线（铁三角 SVG 高亮 + 一步实现判断）”“例 2 强弱氧化剂与产物价态（7 个反应切换）”“例 3 Fe 与稀硝酸的量的问题（n(Fe) 滑块 + 产物分区示意）”“例 4 离子反应先后顺序（Fe 加入 Fe³⁺/Cu²⁺/H⁺ 混合液反应动画，接入播放倍速）”“例 5 Fe + Fe₂O₃ 溶于盐酸（Fe 滑块 + 溶液颜色与 KSCN 现象联动）”“例 6 检验与除杂（4 种除杂方案切换）”“例 7 守恒计算（两组用量对比）”；每页均有“答案解析 / 方法提炼”，浅色覆盖在 `anim/chemistry.css` 的 `.player.iron-coach`。
- 铁三角配套练习：`exercisesIron.ts` 16 题（`iron-triangle-13` ~ `iron-triangle-28`，全部带 `重点题型` 标签，其中 `iron-triangle-28` 在 `AUTO_GRADABLE_SHORT` 中可自动判分）+ `exercisesComprehensive.ts` 2 道多问综合计算（`iron-triangle-29`、`iron-triangle-30`，`重点题型`），与精讲 7 个标签页考点对应。

- 物质的量例题精讲：`MoleCoach.vue`（`mol` 小节的 `anims: ['mole-concept', 'mole-coach']`），不配语音；7 个标签页分别对应“例 1 以 n 为桥梁的换算链（物质/滑块联动 + 换算流程播放 + 播放倍速）”“例 2 N_A 正误判断（选项自测 + 陷阱速查）”“例 3 结构与微粒数（Na₂O₂/Na₂O 构成 + Na₂O₂ 与水电子转移动画，接入播放倍速）”“例 4 电子转移与可逆反应（7 个反应切换）”“例 5 物质的量浓度与稀释（溶质/质量/体积滑块联动）”“例 6 阿伏加德罗定律与混合气体（CO 体积分数滑块联动）”“例 7 配制误差分析（8 种操作 + 俯视/仰视视线示意）”；每页均有“答案解析 / 方法提炼”，浅色覆盖在 `anim/chemistry.css` 的 `.player.mole-coach`。
- 物质的量配套练习：`exercisesMole.ts` 16 题（`mol-12` ~ `mol-27`，全部带 `重点题型` 标签）+ `exercisesComprehensive.ts` 2 道多问综合计算（`mol-28`、`mol-29`，`重点题型`），与精讲 7 个标签页考点一一对应。

---

## 浅色主题专属覆盖

- 化学离子方程式的 `.eq-pair` 使用浅蓝底 + 深蓝字；符号键盘 `.pad` 使用浅灰面板 + 白色按键；铁三角连线文字用深色字 + 白色描边。
- 价类二维图行首价态块使用更深的底色 + 白字；Fe(OH)₂ 变色烧杯使用淡蓝底、烧杯轮廓和颗粒描边，白色沉淀不再融进背景。
- 化学（高一上）全部动画/精讲浅色覆盖集中在 `anim/chemistry.css`；通用例题精讲 `ChemCoach` 在该文件的 `.player.chem-coach` 段落补充了 `.lc-diagram-body`、`.lc-panel-on`、`.lc-progress`、`.lc-step-readout`、`.cc-case-detail` 等浅色覆盖（公共外壳与通用 `.player` 规则仍在 `theme-light.css`）。

---

## 整卷 / 单元过关 / 题库状态

- 化学必修第一册 + 附录：**4 章 + 附录，共 21 节**，334 道题（练习 291 + 单元过关 43）。
- 化学练习题：**291 道**（含 **32 道多选**），单元过关 **43 道**。
- 化学难度分布：基础 108、中档 183、拔高 43。
- 化学动画：**37 个**（22 个既有/专题动画 + 15 个通用例题精讲 `<lessonId>-coach`）。
- 化学重点题型：全学科带 `重点题型` 标签共 **119 题**（练习部分：`exercisesMole.ts` 18 题、`exercisesIron.ts` 18 题、`exercisesIronAcidBase.ts` 18 题、`exercisesCoach.ts` 60 题、`exercisesComprehensive.ts` 5 题）。
- 多问综合大题：化学 **23 道**（每题 2~4 问，含分步详解）。
- 附录 3 节为纯查阅资料（无练习）。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，化学 60 分/30 分钟；否则回退到 10 题短测；按 80% 通过。
- 整卷限时训练：化学 **15 题 / 75 分钟**，满分 100，难度约 3:5:2：单选 10×3 + 非选择 5×14；整卷按 60% 达标；多选漏选给一半分，综合大题交卷后自评并计入总分。
- 思维导图：化学章节 4 张 + 小节 17 张。

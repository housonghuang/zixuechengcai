# 生物（高一上）AGENTS.md

本文件适用于 `src/subjects/biology/` 下的高中生物必修第一册内容。修改生物学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`biology`
- 显示名：生物
- 年级学期：`g1s1`（高一上）
- 教材：人教版（2019）生物必修第一册《分子与细胞》
- 高考命题：广东省高考生物使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。

---

## 目录结构

```
src/subjects/biology/
├─ index.ts                     # 学科元信息 + 章节 + 动画/题库注册
├─ content.ts                   # 人教版必修第一册 6 章 19 节正文
├─ exercises.ts                 # 基础题库（每节 4 题）
├─ exercisesExtra.ts            # 中档题库（每节 3 题）
├─ exercisesMore.ts             # 多选与填空（每节 2 多选 + 1 填空）
├─ exercisesHard.ts             # 拔高题库（每节 2 题）
├─ exercisesCoach.ts            # 19 个小节配套重点题型聚合（每节 4 题，共 76 题）
├─ exercisesCoachB1.ts ~ exercisesCoachB6.ts  # 按章拆分的重点题型（均带重点题型标签）
├─ exercisesComprehensive.ts    # 多问综合题（每章 3 道 + 新增 6 道重点综合，共 24 道）
├─ unitExercises.ts             # 6 章各 10 题单元过关
├─ tags.ts                      # 知识点标签（小节/章节）
├─ mindmaps.ts                  # 章节导图
├─ lessonMindmaps.ts            # 小节导图
└─ anim/                        # 16 个生物动画组件 + 通用精讲
   ├─ BioCoach.vue              # 通用例题精讲组件（自测作答 / 分步解析 / 方法提炼 / 倍速播放）
   ├─ coachKit.ts               # 精讲数据类型与选项工具
   ├─ coachData.ts              # 精讲数据聚合（coachTabs / coachLessonIds）
   ├─ coachDataB1.ts ~ coachDataB6.ts  # 6 章 19 个小节的精讲数据（共 76 个标签页）
   └─ ...                       # 各小节动画组件
```

---

## 章节与 lessonId

| chapterId | lessonId |
|---|---|
| `b1`（走近细胞） | `cell-unit`、`cell-diversity` |
| `b2`（组成细胞的分子） | `elements-compounds`、`water-inorganic`、`sugars-lipids`、`proteins`、`nucleic-acids` |
| `b3`（细胞的基本结构） | `cell-membrane`、`organelles`、`nucleus` |
| `b4`（细胞的物质输入和输出） | `passive-transport`、`active-transport` |
| `b5`（细胞的能量供应和利用） | `enzymes`、`atp`、`respiration`、`photosynthesis` |
| `b6`（细胞的生命历程） | `cell-proliferation`、`cell-differentiation`、`cell-aging` |

---

## 生物内容规范

- 正文与题目使用 Unicode 生物符号（`CO₂`、`O₂`、`NADPH`、`K⁺`、`Mg²⁺`、`ATP` 等），不使用 LaTeX，不需要 `equations`。
- 生物事实以人教版（2019）必修第一册为准；光合作用暗反应产物按教材写 `(CH₂O)`，细胞呼吸、酶、有丝分裂等表述保持教材口径。
- 多问综合题 `exercisesComprehensive.ts` 原每章 3 道（18 道），本次新增 6 道重点综合题（`b1-c4` ~ `b6-c4`，每章 1 道，均带 `重点题型`），共 24 道；全部 `type: 'short'`、`autoGradable: false`，题干含 `（1）` 小问、`answer`/`analysis` 分问给出，以触发章节小整卷。
- 生物动画共 17 个组件（16 个原有动画组件 + 通用精讲 `BioCoach`）、38 个动画 key（19 个原有动画 key + 19 个通用例题精讲 `<lessonId>-coach`）；`MoleculeExplorer` 通过 `initialTab` 复用于水/糖类脂质，`MembraneTransport` 通过 `initialMode` 复用于被动/主动运输，`CellFate` 通过 `initialTab` 复用于分化/衰老。
- 浅色主题专属覆盖：生物动画（`.bio-player`）的深色面板、SVG 深色底与深紫/深蓝/深橙节点改为浅色底 + 深色文字，彩色胶囊改为浅色胶囊，`.player.bio-player` 覆盖规则集中在 `anim/biology.css`；通用精讲 `BioCoach` 复用 `theme-light.css` 的 `.player.lesson-coach`，并在 `anim/biology.css` 补充 `.player.bio-coach` 段落（`.lc-diagram-body`、`.lc-panel-on`、`.lc-progress`、`.lc-step-readout`、`.cc-case-detail` 等）。

### 通用例题精讲与标准对齐

- 通用例题精讲 `BioCoach.vue`：`biology/index.ts` 为 19 个小节分别注册 `<lessonId>-coach`（`props: { lessonId, title: '例题精讲' }`，不配语音）。数据按章拆在 `coachDataB1.ts` ~ `coachDataB6.ts`，每节 4 个标签页共 76 页；每页含单选自测（错误提示）、4 步分步解析、4 行 SVG 示意图、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×` 倍速（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），可点步骤/上一步/下一步/重置，暂停/切换标签/切换小节/卸载清理 rAF。
- 19 个小节正文均已扩写：补充方法总结、易错与高考常考、`### 典型例题` 与 `> 📌 例题精讲` 指引，正文均超过 1200 字。
- 配套重点题型：`exercisesCoachB1.ts` ~ `exercisesCoachB6.ts` 为 19 个小节各新增 4 题（`<lessonId>-c1` 单选、`-c2` 多选、`-c3` 填空、`-c4` 开放解答，共 76 题，全部带 `重点题型` 标签；`-c4` 不设 `autoGradable`），由 `exercisesCoach.ts` 聚合并合并进学科题库。另新增 6 道重点多问综合题（`b1-c4` ~ `b6-c4`）。
- 旧动画补齐播放倍速与 rAF 清理：`Mitosis.vue`、`MembraneTransport.vue`、`CellExplore.vue`、`CellularRespiration.vue`、`AtpCycle.vue`、`CellMembrane.vue` 均接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`，自动演示改为 rAF 推进（`CellMembrane` 的膜流动由 rAF 相位驱动），暂停/重置/切换/卸载清理 rAF；`MembraneTransport` 初始自动播放，`CellExplore` 自动演示可暂停继续。

---

## 状态 / 题库 / 整卷 / 单元过关

- 生物必修第一册（人教版 2019《分子与细胞》）：**6 章 19 节**，388 道题（练习 328 + 单元过关 60，含 24 道多问综合题），17 个动画组件（16 个原有组件 + `BioCoach`，38 个动画 key，含 19 个通用例题精讲）；6 张章节导图 + 19 张小节导图。
- 生物题库：练习 328 道（单选 190、多选 57、填空 38、解答 43）+ 单元过关 60（36 单选 + 12 填空 + 12 多选）；全学科带 `重点题型` 标签共 82 题（`exercisesCoach` 76 题 + 综合题 6 题）；有效难度分布为基础 149、中档 168、拔高 71。
- 多问综合大题：生物 24 道（原 18 道 + 新增 6 道重点综合 `b1-c4` ~ `b6-c4`，每题 2~4 问，含分步详解）。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，生物 60 分/30 分钟（6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空）；否则回退到 10 题短测；按 80% 通过。
- 整卷限时训练：生物 **16 题 / 75 分钟**，满分 100，难度约 3:5:2：单选 12×3（4 基础 + 8 中档）+ 非选择 4×16（多问综合）；整卷按 60% 达标；多选漏选给一半分，综合大题交卷后自评并计入总分。
- 思维导图：生物章节 6 张 + 小节 19 张。
- 符号键盘：生物不显示学科符号键盘。

---

## Backlog（生物专属）

- [x] 高中生物（人教版必修第一册）：6 章 19 节、388 题（含 24 道多问综合题、82 道重点题型）、17 个动画组件（38 个动画 key，含 19 个通用例题精讲）、6 张章节导图 + 19 张小节导图。
- [x] 19 个小节对齐高一上化学标准：正文扩写（方法/典型例题/📌 指引）、通用 `BioCoach` 76 页精讲、76 道配套重点题型、6 道重点综合题、6 个旧动画补齐统一倍速与 rAF 清理、浅色主题覆盖、单元测试。

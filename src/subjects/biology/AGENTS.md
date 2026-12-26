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
├─ exercisesComprehensive.ts    # 多问综合题（每章 3 道，共 18 道）
├─ unitExercises.ts             # 6 章各 10 题单元过关
├─ tags.ts                      # 知识点标签（小节/章节）
├─ mindmaps.ts                  # 章节导图
├─ lessonMindmaps.ts            # 小节导图
└─ anim/                        # 16 个生物动画组件（对应 19 个小节）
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
- 多问综合题 `exercisesComprehensive.ts` 每章 3 道（共 18 道），`type: 'short'`、不设 `autoGradable`，题干含 `（1）` 小问、`answer`/`analysis` 分问给出，以触发章节小整卷。
- 生物动画共 16 个组件、19 个动画 key；`MoleculeExplorer` 通过 `initialTab` 复用于水/糖类脂质，`MembraneTransport` 通过 `initialMode` 复用于被动/主动运输，`CellFate` 通过 `initialTab` 复用于分化/衰老。
- 浅色主题专属覆盖：生物动画（`.bio-player`）的深色面板、SVG 深色底与深紫/深蓝/深橙节点改为浅色底 + 深色文字，彩色胶囊改为浅色胶囊，`.player.bio-player` 覆盖规则集中在 `theme-light.css` 末尾。

---

## 状态 / 题库 / 整卷 / 单元过关

- 生物必修第一册（人教版 2019《分子与细胞》）：**6 章 19 节**，306 道题（练习 246 + 单元过关 60，含 18 道多问综合题），16 个动画组件（19 个动画 key）；6 张章节导图 + 19 张小节导图。
- 生物题库：基础 76 单选 + 中档 57 单选 + 多选 38/填空 19 + 拔高 38 单选 + 综合 18 + 单元过关 60（36 单选 + 12 填空 + 12 多选）；有效难度分布为基础 115、中档 135、拔高 56。
- 多问综合大题：生物 18 道（每题 2~4 问，含分步详解）。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，生物 60 分/30 分钟（6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空）；否则回退到 10 题短测；按 80% 通过。
- 整卷限时训练：生物 **16 题 / 75 分钟**，满分 100，难度约 3:5:2：单选 12×3（4 基础 + 8 中档）+ 非选择 4×16（多问综合）；整卷按 60% 达标；多选漏选给一半分，综合大题交卷后自评并计入总分。
- 思维导图：生物章节 6 张 + 小节 19 张。
- 符号键盘：生物不显示学科符号键盘。

---

## Backlog（生物专属）

- [x] 高中生物（人教版必修第一册）：6 章 19 节、306 题（含 18 道多问综合题）、16 个动画组件（19 个动画 key）、6 张章节导图 + 19 张小节导图。

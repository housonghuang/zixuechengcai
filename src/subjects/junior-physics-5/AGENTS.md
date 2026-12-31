# 初中物理九年级全一册（g9s1 / g9s2）AGENTS.md

本文件适用于 `src/subjects/junior-physics-5/` 下的人教版九年级全一册物理内容，标准对齐八年级上册 `src/subjects/junior-physics-3/AGENTS.md`。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-physics-5`
- 显示名称：物理
- 年级学期：整册同时归属 `g9s1`（九年级上）与 `g9s2`（九年级下），章节使用 `gradeIds: ['g9s1','g9s2']`，两个学期入口指向同一份内容；九年级学科顺序为 数学 → 物理 → 化学。
- 教材：人教版九年级全一册物理（内能、内能的利用、电流和电路、电压 电阻、欧姆定律、电功率、生活用电、电与磁、信息的传递、能源与可持续发展）
- 命题参考：广东中考物理常考题型（全部标注为“改编”，不出现具体学校名称或编造年份真题）。
- 对应入口：`src/subject-entries/g9s1-physics.ts`

---

## 目录结构

```
src/subjects/junior-physics-5/
├─ index.ts                     # 学科元信息 + 10 章 30 节 + 60 个动画/精讲 key 注册（gradeIds: g9s1/g9s2）
├─ content.ts                   # 汇总 10 章正文（contentCh1 ~ contentCh10）
├─ contentCh1.ts ~ contentCh10.ts # 10 章 30 节正文（20 节新授 + 10 节专题）
├─ exerciseKit.ts               # 题库构造函数（single/multiple/fill/judge/short/coachQ/comp）
├─ exercises.ts                 # 聚合基础/中档/拔高/精讲/综合题库并按小节挂载
├─ exercisesCh1.ts ~ exercisesCh10.ts # 每章 base/more/hard/coach/comp 五类题目
├─ unitExercises.ts             # 聚合 10 章各 10 题单元过关
├─ unitCh1.ts / unitCh4.ts / unitCh7.ts # 每章 10 题单元过关（6 单选 + 1 多选 + 2 填空 + 1 多问综合）
├─ tags.ts / meta.ts            # lessonTags / chapterTags / mindmaps / lessonMindmaps
├─ coachData.ts                 # 100 个精讲标签页聚合（coachTabs / coachLessonIds）
├─ coachDataCh1.ts ~ coachDataCh10.ts # 每章例题精讲数据（常规节 3 页、专题 4 页）
└─ anim/
   ├─ useLabLoop.ts             # 实验台统一 rAF 循环（倍速、暂停/重置/卸载清理）
   ├─ LessonCoach.vue           # 常规小节通用例题精讲
   ├─ TopicCoach.vue            # 专题精讲（内嵌交互实验台）
   ├─ TopicFigure.vue           # 10 个专题 × 4 页 = 40 个交互小实验
   ├─ PhysicsLab.vue            # 统一交互实验台（30 个 mode，按章展示对应场景）
   ├─ coachKit.ts               # 精讲数据类型与 SVG 工具
   └─ junior-physics5.css       # 浅色主题与动画/精讲专属覆盖（.p9-*）
```

---

## 章节与 lessonId

| chapterId | 章标题 | lessonId |
|---|---|---|
| `p9c1` | 第十三章 内能 | `p9-molecular-heat`、`p9-specific-heat`、`p9-internal-topic` |
| `p9c2` | 第十四章 内能的利用 | `p9-heat-engine`、`p9-energy-conservation`、`p9-heat-use-topic` |
| `p9c3` | 第十五章 电流和电路 | `p9-charge-current`、`p9-series-parallel`、`p9-circuit-topic` |
| `p9c4` | 第十六章 电压 电阻 | `p9-voltage`、`p9-resistance-rheostat`、`p9-voltage-resistance-topic` |
| `p9c5` | 第十七章 欧姆定律 | `p9-ohm-law`、`p9-measure-resistance`、`p9-ohm-topic` |
| `p9c6` | 第十八章 电功率 | `p9-electric-power`、`p9-joule-law`、`p9-power-topic` |
| `p9c7` | 第十九章 生活用电 | `p9-home-circuit`、`p9-safety-electric`、`p9-life-electric-topic` |
| `p9c8` | 第二十章 电与磁 | `p9-magnetism`、`p9-electromagnetic`、`p9-magnet-topic` |
| `p9c9` | 第二十一章 信息的传递 | `p9-phone-wave`、`p9-broadcast-info`、`p9-info-topic` |
| `p9c10` | 第二十二章 能源与可持续发展 | `p9-energy`、`p9-solar-sustain`、`p9-energy-topic` |

- 每章末节为专题课（`*-topic`），整合本章高频题型与广东中考综合题。

---

## 内容与题库规范

- 正文与题目使用 Unicode 符号（`℃`、`Ω`、`J/(kg·℃)`、`kW·h` 等），物理学科不引入 LaTeX。
- 每节正文结构：知识点 → `> ⚠️ **易错**` → `> 🎯 **中考常考**` → `> 📌 **典型例题精讲**`。
- 题目类型：`single`、`multiple`、`fill`（带 `accept`）、`short`（`autoGradable: false`，多问综合题题干和答案都必须含 `（1）` `（2）`）。
- 每章 10 题单元过关（`unitCh*.ts`）；整卷与章节小整卷由 `src/core/paper.ts` 生成。

---

## 例题精讲与交互标准

- **常规小节**：`LessonCoach.vue`（根类 `player coach lesson-coach p9-coach`），每节 3 个标签页；自测判分、SVG 示意图、4 步分步解析、方法提炼、四档倍速；不配语音。
- **专题小节**：`TopicCoach.vue` + `TopicFigure.vue`，每专题 4 个标签页，每页内嵌可拖动滑块的交互 SVG 实验；不配语音。
- 每节挂 1 个实验台与 1 个精讲：`anims: ['<lessonId>-lab', '<lessonId>-coach']`。
- 浅色主题：公共规则在 `src/theme-light.css`；本学科专属 `.p9-lab`、`.p9-coach`、`.p9-topic-figure` 变量与兜底在 `anim/junior-physics5.css`。

---

## 当前状态

- 人教版九年级全一册：**10 章 30 节**（20 节新授 + 10 节专题）。
- 题库：练习 300 + 单元过关 100 = **400 题**；精讲配套 `重点题型` 90 题（每节 3 题）；每章另有 3 道多问综合题（共 30 道，挂在专题小节下），每章单元过关 1 道多问综合题（共 10 道）。
- 动画：`PhysicsLab.vue` 30 个模式 key + 30 个精讲 key（20 个 `LessonCoach` + 10 个 `TopicCoach`），共 **60 个动画 key / 3 个组件**；例题精讲共 **100 页**（20×3 + 10×4）。
- 思维导图：章节 10 张 + 小节 30 张。
- 单元过关：每章 10 题；章节小整卷 60 分 / 30 分钟。
- 整卷限时训练：`PAPER_SPECS['junior-physics-5']`，21 题 / 80 分钟 / 满分 100。
- 双学期入口：`gradeIds: ['g9s1','g9s2']`，入口文件 `g9s1-physics.ts`；`SUBJECT_UNIT_KEYS` 与 `vite.config.ts` 中 key 为 `g9s1/physics`。
- 测试：`tests/unit/junior-physics-5-content.test.ts` 与 `tests/unit/junior-physics-5-anim.test.ts`。

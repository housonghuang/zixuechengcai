# 初中物理八年级下（g8s2）AGENTS.md

本文件适用于 `src/subjects/junior-physics-4/` 下的人教版八年级下册物理内容，标准对齐高一上物理 `src/subjects/physics/AGENTS.md`（特别是「牛顿第二定律的应用」专题的交互精讲标准）与八上物理 `src/subjects/junior-physics-3/AGENTS.md`。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-physics-4`
- 显示名称：物理
- 年级学期：`g8s2`（八年级下）
- 教材：人教版八年级下册物理（力、运动和力、压强、浮力、功和机械能、简单机械）
- 命题参考：常考题型与例题精讲重点参考**广东省中考物理**、**广州市/深圳市中考物理**、广东各地市模拟题及广州深圳名校期中期末题（全部标注为“改编”，不逐字照搬，题干/选项/解析/来源不出现具体学校名称，不编造具体年份真题）。
- 对应入口：`src/subject-entries/g8s2-physics.ts`

---

## 目录结构

```
src/subjects/junior-physics-4/
├─ index.ts                     # 学科元信息 + 6 章 26 节 + 52 个动画/精讲 key 注册（gradeId: g8s2）
├─ content.ts                   # 汇总 6 章正文（contentCh1 ~ contentCh6）
├─ contentCh1.ts ~ contentCh6.ts # 6 章 26 节正文（20 节新授 + 6 节专题；知识点/实验/易错/中考常考/📌）
├─ exerciseKit.ts               # 题库构造函数（single/multiple/fill/judge/short/coachQ/comp）
├─ exercises.ts                 # 聚合基础/中档/拔高/精讲/综合题库并按小节挂载
├─ exercisesCh1.ts ~ exercisesCh6.ts # 每章 base/more/hard/coach/comp 五类题目
├─ unitExercises.ts             # 聚合 6 章各 10 题单元过关
├─ unitCh1.ts ~ unitCh6.ts      # 每章 10 题单元过关（6 单选 + 1 多选 + 2 填空 + 1 多问综合）
├─ tags.ts                      # lessonTags / chapterTags / mindmaps / lessonMindmaps 聚合
├─ metaCh1.ts ~ metaCh6.ts      # 每章知识点标签、章节/小节导图
├─ coachData.ts                 # 84 个精讲标签页聚合（coachTabs / coachLessonIds）
├─ coachDataCh1.ts ~ coachDataCh6.ts # 每章例题精讲数据（常规节 3 页、专题 4 页）
└─ anim/
   ├─ useLabLoop.ts             # 实验台统一 rAF 循环（scalePlaybackDelta 倍速、暂停/重置/卸载清理）
   ├─ LessonCoach.vue           # 常规小节通用例题精讲（自测 / SVG 示意图 / 分步解析 / 方法提炼 / 倍速）
   ├─ TopicCoach.vue            # 专题精讲（与 NewtonSecondApplicationsCoach 同标准：内嵌交互实验台）
   ├─ TopicFigure.vue           # 6 个专题 × 4 页 = 24 个交互小实验（滑块/按钮实时改变 SVG 与读数）
   ├─ ForceLab.vue              # 第七章实验台（力的作用效果/弹簧伸长/重力/受力分析综合）
   ├─ MotionForceLab.vue        # 第八章实验台（牛顿第一定律/二力平衡/摩擦力/测滑动摩擦力）
   ├─ PressureLab.vue           # 第九章实验台（固体压强/液体压强/托里拆利/流体压强/容器底压力）
   ├─ BuoyancyLab.vue           # 第十章实验台（称重法/阿基米德原理/浮沉条件/轮船与密度计）
   ├─ WorkEnergyLab.vue         # 第十一章实验台（功/功率/动能势能/机械能转化/P=Fv）
   ├─ SimpleMachineLab.vue      # 第十二章实验台（杠杆/滑轮与滑轮组/机械效率/斜面与水平滑轮组）
   ├─ coachKit.ts               # 精讲数据类型与 SVG 工具
   └─ junior-physics4.css       # 浅色主题与动画/精讲专属覆盖（.p8b-*）
```

---

## 章节与 lessonId

| chapterId | 章标题 | lessonId |
|---|---|---|
| `p8c7` | 第七章 力 | `p8-force`、`p8-elastic`、`p8-gravity`、`p8-force-topic` |
| `p8c8` | 第八章 运动和力 | `p8-newton-first`、`p8-balance`、`p8-friction`、`p8-motion-force-topic` |
| `p8c9` | 第九章 压强 | `p8-pressure`、`p8-liquid-pressure`、`p8-atmosphere`、`p8-fluid-pressure`、`p8-pressure-topic` |
| `p8c10` | 第十章 浮力 | `p8-buoyancy`、`p8-archimedes`、`p8-float-sink`、`p8-buoyancy-topic` |
| `p8c11` | 第十一章 功和机械能 | `p8-work`、`p8-power`、`p8-energy`、`p8-energy-conversion`、`p8-work-energy-topic` |
| `p8c12` | 第十二章 简单机械 | `p8-lever`、`p8-pulley`、`p8-mechanical-efficiency`、`p8-simple-machine-topic` |

- 每章末节为专题课（`*-topic`），借鉴高一上物理「牛顿第二定律的应用」专题标准：整合本章高频题型、实验探究与广东中考综合题。

---

## 内容与题库规范

- 正文与题目使用 Unicode 符号（`v₀`、`m/s²`、`Pa`、`N·m`、`J`、`W`、`%` 等），物理学科不引入 LaTeX。
- 每节正文结构：知识点（分点/表格/实验原理·步骤·注意事项·误差）→ `> ⚠️ **易错**` → `> 🎯 **中考常考**` → `> 📌 **典型例题**` 指向下方精讲；题型与例题不重复堆叠，新增题型优先进入 `coachDataCh*.ts` 与 `exercisesCh*.ts`。
- 涉及方向、过程、状态必须写清楚（如“竖直向下”“垂直于斜面向上”“漂浮/悬浮/下沉”“机械能守恒/减少”）；物理量必须带单位；计算先公式、再代入、后结果带单位。
- 题目来源只用 `广东中考改编·…`、`广州中考改编·…`、`深圳中考改编·…`、`广州模拟改编·…`、`深圳模拟改编·…`、`名校期中改编·…`、`名校期末改编·…`、`八下常考·…` 等改编标注，不出现学校名称或具体年份。
- 题目类型：`single`（4 选项，答案 A-D 单字母）、`multiple`（4 选项，答案至少 2 个不重复字母，精讲页 `multiple: true`）、`fill`（带 `accept`）、`short`（`autoGradable: false`，多问综合题题干和答案都必须含 `（1）` `（2）`）。
- 每章 10 题单元过关（`unitChN.ts`）；整卷与章节小整卷由 `src/core/paper.ts` 生成。

---

## 例题精讲与交互标准

- **常规小节**：`LessonCoach.vue`（根类 `player coach lesson-coach p8b-coach`），每节 3 个标签页；每页含单选题（可多选）、错误提示、公式、SVG 示意图、4 步分步解析、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×`（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），切换标签/小节/卸载清理 rAF；不配语音。
- **专题小节**：`TopicCoach.vue` + `TopicFigure.vue`，每专题 4 个标签页，每页内嵌一个可拖动滑块/按钮的交互 SVG 实验（读数、图形、光路、受力图随参数实时变化），对齐「牛顿第二定律的应用」专题标准；具备自测、分步播放、倍速、重置与方法提炼；不配语音。
- 每节至少挂 1 个专属交互动画实验台与 1 个例题精讲：`anims: ['<lessonId>-lab', '<lessonId>-coach']`。
- 6 个实验台按章共享组件、通过 `mode` 传入不同专题；每个模式渲染对应 SVG 与滑块/按钮，含播放/暂停、重置和四档倍速，切换模式/卸载清理 rAF；`props.title` 全局唯一。
- 浅色主题：通用 `.player.lesson-coach` 规则在 `src/theme-light.css`；本学科专属 `.p8b-lab`、`.p8b-coach`、`.p8b-topic-figure` 变量与兜底在 `anim/junior-physics4.css`。

---

## 题库 / 整卷 / 单元过关 / 当前状态

- 人教版八年级下册：**6 章 26 节**（20 节新授 + 6 节专题）。
- 题库：练习题 **252** + 单元过关 **60** = **312 题**；其中精讲配套 `重点题型` **78 题**（每节 `c1` 单选、`c2` 多选、`c3` 填空，共 26×3）；每章另有 3 道多问综合题（共 18 道，挂在专题小节下），每章单元过关 1 道多问综合题（共 6 道）。
- 动画：6 个章节交互实验台（26 个模式 key）+ 26 个精讲 key（20 个 `LessonCoach` + 6 个 `TopicCoach`），共 **52 个动画 key / 8 个组件**；例题精讲共 **84 页**（20×3 + 6×4）。
- 思维导图：章节 6 张 + 小节 26 张。
- 单元过关：每章 10 题；有 2 道以上多问综合题时由 `buildUnitPaper` 生成章节小整卷（单选 6×4 + 多选 2×6 + 综合 2×12 = 60 分 / 30 分钟），按 80% 通过。
- 整卷限时训练：`PAPER_SPECS['junior-physics-4']`，按广东中考物理口径 **21 题 / 80 分钟 / 满分 100**（单选 10×3 + 填空 6×4 + 实验探究 2×12 + 计算与综合 3 题共 22 分，按 60% 达标）。
- 学科基础设施：`vite.config.ts` 的 `SUBJECT_UNITS`、`src/core/subjectLoader.ts` 的 `SUBJECT_UNIT_KEYS` 与开发态加载、`src/main.ts` 的 CSS 导入、`paper.ts` / `PaperView.vue` / `SubjectView.vue` / `ExerciseList.vue` / `SymbolPad.vue` 均已包含 `junior-physics-4`；入口为 `g8s2-physics.ts`。
- 测试：`tests/unit/junior-physics-4-content.test.ts` 与 `tests/unit/junior-physics-4-anim.test.ts`。

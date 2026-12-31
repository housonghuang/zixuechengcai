# 初中物理八年级上（g8s1）AGENTS.md

本文件适用于 `src/subjects/junior-physics-3/` 下的人教版八年级上册物理内容，标准对齐高一上物理 `src/subjects/physics/AGENTS.md`（特别是「牛顿第二定律的应用」专题的交互精讲标准）。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`junior-physics-3`
- 显示名称：物理
- 年级学期：`g8s1`（八年级上）
- 教材：人教版八年级上册物理（机械运动、声现象、物态变化、光现象、透镜及其应用、质量与密度）
- 命题参考：常考题型与例题精讲重点参考**广东省中考物理**、**广州市/深圳市中考物理**、广东各地市模拟题及广州深圳名校期中期末题（全部标注为“改编”，不逐字照搬，题干/选项/解析/来源不出现具体学校名称，不编造具体年份真题）。
- 对应入口：`src/subject-entries/g8s1-physics.ts`

---

## 目录结构

```
src/subjects/junior-physics-3/
├─ index.ts                     # 学科元信息 + 6 章 32 节 + 64 个动画/精讲 key 注册（gradeId: g8s1）
├─ content.ts                   # 汇总 6 章正文（contentCh1 ~ contentCh6）
├─ contentCh1.ts ~ contentCh6.ts # 6 章 32 节正文（26 节新授 + 6 节专题；知识点/实验/易错/中考常考/📌）
├─ exerciseKit.ts               # 题库构造函数（single/multiple/fill/judge/short/coachQ/comp）
├─ exercises.ts                 # 聚合基础/中档/拔高/精讲/综合题库并按小节挂载
├─ exercisesCh1.ts ~ exercisesCh6.ts # 每章 base/more/hard/coach/comp 五类题目
├─ unitExercises.ts             # 聚合 6 章各 10 题单元过关
├─ unitCh1.ts ~ unitCh6.ts      # 每章 10 题单元过关（6 单选 + 1 多选 + 2 填空 + 1 多问综合）
├─ tags.ts                      # lessonTags / chapterTags / mindmaps / lessonMindmaps 聚合
├─ metaCh1.ts ~ metaCh6.ts      # 每章知识点标签、章节/小节导图
├─ coachData.ts                 # 102 个精讲标签页聚合（coachTabs / coachLessonIds）
├─ coachDataCh1.ts ~ coachDataCh6.ts # 每章例题精讲数据（常规节 3 页、专题 4 页）
└─ anim/
   ├─ useLabLoop.ts             # 实验台统一 rAF 循环（scalePlaybackDelta 倍速、暂停/重置/卸载清理）
   ├─ LessonCoach.vue           # 常规小节通用例题精讲（自测 / SVG 示意图 / 分步解析 / 方法提炼 / 倍速）
   ├─ TopicCoach.vue            # 专题精讲（与 NewtonSecondApplicationsCoach 同标准：内嵌交互实验台）
   ├─ TopicFigure.vue           # 6 个专题 × 4 页 = 24 个交互小实验（滑块/按钮实时改变 SVG 与读数）
   ├─ MotionLab.vue             # 第一章实验台（刻度尺/参照物/限速/斜面测平均速度/s-t 图像）
   ├─ AcousticsLab.vue          # 第二章实验台（音叉振动/波形/回声/噪声/真空罩）
   ├─ ThermalLab.vue            # 第三章实验台（温度计/熔化曲线/沸腾气泡/碘升华/六种物态变化）
   ├─ OpticsLab.vue             # 第四章实验台（小孔成像/反射/平面镜/折射/色散/反射折射综合）
   ├─ LensLab.vue               # 第五章实验台（透镜对光/生活透镜/成像规律/眼睛眼镜/显微镜望远镜/成像实验）
   ├─ DensityLab.vue            # 第六章实验台（天平/密度/剩余法误差/浮沉/m-V 图像）
   ├─ coachKit.ts               # 精讲数据类型与 SVG 工具
   └─ junior-physics3.css       # 浅色主题与动画/精讲专属覆盖（.p8-*）
```

---

## 章节与 lessonId

| chapterId | 章标题 | lessonId |
|---|---|---|
| `p8c1` | 第一章 机械运动 | `p8-length-time`、`p8-motion-desc`、`p8-speed`、`p8-avg-speed`、`p8-motion-topic` |
| `p8c2` | 第二章 声现象 | `p8-sound-produce`、`p8-sound-features`、`p8-sound-use`、`p8-noise`、`p8-sound-topic` |
| `p8c3` | 第三章 物态变化 | `p8-temperature`、`p8-melting`、`p8-vaporization`、`p8-sublimation`、`p8-thermal-topic` |
| `p8c4` | 第四章 光现象 | `p8-light-straight`、`p8-reflection`、`p8-plane-mirror`、`p8-refraction`、`p8-dispersion`、`p8-optics-topic` |
| `p8c5` | 第五章 透镜及其应用 | `p8-lens`、`p8-lens-life`、`p8-convex-rules`、`p8-eyes-glasses`、`p8-microscope`、`p8-lens-topic` |
| `p8c6` | 第六章 质量与密度 | `p8-mass`、`p8-density`、`p8-measure-density`、`p8-density-life`、`p8-density-topic` |

- 每章末节为专题课（`*-topic`），借鉴高一上物理「牛顿第二定律的应用」专题标准：整合本章高频题型、实验探究与广东中考综合题。

---

## 内容与题库规范

- 正文与题目使用 Unicode 符号（`v₀`、`m/s²`、`g/cm³`、`℃`、`Ω` 等按需），物理学科不引入 LaTeX。
- 每节正文结构：知识点（分点/表格/实验原理·步骤·注意事项·误差）→ `> ⚠️ **易错**` → `> 🎯 **中考常考**` → `> 📌 **典型例题**` 指向下方精讲；题型与例题不重复堆叠，新增题型优先进入 `coachDataCh*.ts` 与 `exercisesCh*.ts`。
- 涉及方向、过程、状态必须写清楚（如“倒立放大实像”“固液共存”“漂浮/下沉”）；物理量必须带单位；计算先公式、再代入、后结果带单位。
- 题目来源只用 `广东中考改编·…`、`广州中考改编·…`、`深圳中考改编·…`、`广州模拟改编·…`、`深圳模拟改编·…`、`名校期中改编·…`、`名校期末改编·…`、`八上常考·…` 等改编标注，不出现学校名称或具体年份。
- 题目类型：`single`（4 选项，答案 A-D 单字母）、`multiple`（4 选项，答案至少 2 个不重复字母，精讲页 `multiple: true`）、`fill`（带 `accept`）、`short`（`autoGradable: false`，多问综合题题干和答案都必须含 `（1）` `（2）`）。
- 每章 10 题单元过关（`unitChN.ts`）；整卷与章节小整卷由 `src/core/paper.ts` 生成。

---

## 例题精讲与交互标准

- **常规小节**：`LessonCoach.vue`（根类 `player coach lesson-coach p8-coach`），每节 3 个标签页；每页含单选题（可多选）、错误提示、公式、SVG 示意图、4 步分步解析、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×`（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），切换标签/小节/卸载清理 rAF；不配语音。
- **专题小节**：`TopicCoach.vue` + `TopicFigure.vue`，每专题 4 个标签页，每页内嵌一个可拖动滑块/按钮的交互 SVG 实验（读数、图形、光路、图像随参数实时变化），对齐「牛顿第二定律的应用」专题标准；具备自测、分步播放、倍速、重置与方法提炼；不配语音。
- 每节至少挂 1 个专属交互动画实验台与 1 个例题精讲：`anims: ['<lessonId>-lab', '<lessonId>-coach']`。
- 6 个实验台按章共享组件、通过 `mode` 传入不同专题；每个模式渲染对应 SVG 与滑块/按钮，含播放/暂停、重置和四档倍速，切换模式/卸载清理 rAF；`props.title` 全局唯一。
- 浅色主题：通用 `.player.lesson-coach` 规则在 `src/theme-light.css`；本学科专属 `.p8-lab`、`.p8-coach`、`.p8-topic-figure` 变量与兜底在 `anim/junior-physics3.css`。

---

## 题库 / 整卷 / 单元过关 / 当前状态

- 人教版八年级上册：**6 章 32 节**（26 节新授 + 6 节专题）。
- 题库：练习题 306 + 单元过关 60 = **366 题**；其中精讲配套 `重点题型` **96 题**（每节 `c1` 单选、`c2` 多选、`c3` 填空，共 32×3）；每章另有 3 道多问综合题（共 18 道，挂在专题小节下），每章单元过关 1 道多问综合题（共 6 道）。
- 动画：6 个章节交互实验台（32 个模式 key）+ 32 个精讲 key（26 个 `LessonCoach` + 6 个 `TopicCoach`），共 **64 个动画 key / 8 个组件**；例题精讲共 **102 页**（26×3 + 6×4）。
- 思维导图：章节 6 张 + 小节 32 张。
- 单元过关：每章 10 题；有 2 道以上多问综合题时由 `buildUnitPaper` 生成章节小整卷（单选 6×4 + 多选 2×6 + 综合 2×12 = 60 分 / 30 分钟），按 80% 通过。
- 整卷限时训练：`PAPER_SPECS['junior-physics-3']`，按广东中考物理口径 **21 题 / 80 分钟 / 满分 100**（单选 10×3 + 填空 6×4 + 实验探究 2×12 + 计算与综合 3 题共 22 分，按 60% 达标）。
- 学科基础设施：`vite.config.ts` 的 `SUBJECT_UNITS`、`src/core/subjectLoader.ts` 的 `SUBJECT_UNIT_KEYS` 与开发态加载、`src/main.ts` 的 CSS 导入、`paper.ts` / `PaperView.vue` / `SubjectView.vue` / `ExerciseList.vue` / `SymbolPad.vue` 均已包含 `junior-physics-3`；`src/subjects/junior-physics-3` 入口为 `g8s1-physics.ts`。
- 测试：`tests/unit/junior-physics-3-content.test.ts` 与 `tests/unit/junior-physics-3-anim.test.ts`。

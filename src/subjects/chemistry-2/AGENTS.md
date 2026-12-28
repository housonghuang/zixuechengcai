# 化学（高一下）AGENTS.md

本文件适用于 `src/subjects/chemistry-2/` 下的高中化学必修第二册内容。修改化学学科前请先阅读本文件与 `src/subjects/chemistry/AGENTS.md`；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`chemistry-2`
- 学科显示名称：化学
- 年级学期：`g1s2`（高一下）
- 教材：人教版化学必修第二册
- 高考命题：广东省高考化学使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。

---

## 目录结构

```
src/subjects/chemistry-2/
├─ index.ts                     # 学科元信息 + 章节 + 动画注册 + 练习题合并
├─ content.ts                   # 汇总 contentCh5 ~ contentCh8
├─ contentCh5.ts                # 第五章 化工生产中的重要非金属元素（硫、氮、无机非金属材料）
├─ contentCh6.ts                # 第六章 化学反应与能量（能量变化、速率与限度）
├─ contentCh7.ts                # 第七章 有机化合物（甲烷、乙烯、乙醇乙酸、基本营养物质）
├─ contentCh8.ts                # 第八章 化学与可持续发展（资源、化学品、环境）
├─ equations.ts                 # 离子/普通方程式对照（默认离子）
├─ exercises.ts                 # 基础题（每节 4 题，默认难度 1）
├─ exercisesExtra.ts            # 补充题（每节 4 题，默认难度 2）
├─ exercisesHard.ts             # 拔高题（每节 2 题，含多问综合，默认难度 3）
├─ exercisesCoach.ts            # 每节 4 道重点题型（共 48 题，全部带「重点题型」）
├─ exercisesComprehensive.ts    # 每章 2 道多问综合题（共 8 题，全部带「重点题型」）
├─ chapterExercises.ts          # 每章 8 道单元过关题（共 32 题）
├─ tags.ts                      # 知识点标签（按小节继承）
├─ mindmaps.ts                  # 章节导图（ch5 ~ ch8）
├─ lessonMindmaps.ts            # 小节导图（12 张）
└─ anim/
   ├─ coachData.ts              # 12 节 × 4 页精讲数据汇总
   ├─ coachDataCh5.ts ~ coachDataCh8.ts # 分章精讲数据（48 页）
   ├─ SulfurLab.vue             # 硫及其化合物实验探究
   ├─ NitrogenValence.vue       # 氮及其化合物价类二维图
   ├─ ReactionEnergy.vue        # 化学反应能量变化（rAF + 倍速）
   ├─ RateLimit.vue             # 反应速率影响因素（rAF + 倍速）
   └─ OrganicLab.vue            # 有机模块通用实验探究（methane/ethylene/ethanol/nutrient 四种 mode）
```

---

## 章节与 lessonId（不要随意改名）

| chapterId | lessonId | 标题 |
|---|---|---|
| `ch5` | `sulfur` | 硫及其化合物 |
| `ch5` | `nitrogen` | 氮及其化合物 |
| `ch5` | `nonmetal-materials` | 无机非金属材料 |
| `ch6` | `energy-change` | 化学反应与能量变化 |
| `ch6` | `rate-limit` | 化学反应的速率与限度 |
| `ch7` | `organic-basics` | 认识有机化合物 |
| `ch7` | `ethylene-polymers` | 乙烯与有机高分子材料 |
| `ch7` | `ethanol-acetic` | 乙醇与乙酸 |
| `ch7` | `nutrients` | 基本营养物质 |
| `ch8` | `resources` | 自然资源的开发利用 |
| `ch8` | `chemicals-use` | 化学品的合理使用 |
| `ch8` | `environment` | 环境保护与绿色化学 |

若确需改名，必须同步更新：`contentCh5~8.ts`、`exercises*.ts`、`chapterExercises.ts`、`equations.ts`、`tags.ts`、`mindmaps.ts`、`lessonMindmaps.ts`、`anim/coachData*.ts`、`chemistry-2/index.ts`。

---

## 内容与题型标准（对齐高一上化学，特别是铁三角一节）

- 每节正文 ≥ 1200 字（当前 2200~3600 字），包含：`##` 标题、编号知识点、对比表格、`### 典型例题`（2~3 题，含答案与解析）、`> ⚠️ 易错`、`> 🎯 高考常考`、`> 📌 例题精讲` 指引。
- 化学式使用 Unicode 上下标，不使用 LaTeX；方程式注意条件、配平、气体/沉淀符号。
- 离子/普通方程式对照写在 `equations.ts`，正文必须出现与 `molecular` 完全一致的文本，LessonView 才会替换为 `.eq-pair`。
- 每节配备通用例题精讲 `<lessonId>-coach`：复用 `src/subjects/chemistry/anim/ChemCoach.vue`，通过可选 `tabs` prop 传入 `coachData.ts` 数据；每节 4 页，共 48 页，不配语音。每页含单选自测（错误提示）、4 步分步解析、4 行 SVG 示意图、答案解析与方法提炼；分步播放支持 `0.2× / 0.5× / 1× / 2×` 倍速。
- 每节另有 1 个专用交互动画（共 8 个组件 key，`OrganicLab` 复用 4 个 mode）；带播放功能的 `ReactionEnergy`、`RateLimit` 均使用 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()` 并在卸载时清理 rAF。
- 题库：每节基础 4 + 补充 4 + 拔高 2 + 重点题型 4 = 14 题；每章另有单元过关 8 题、多问综合 2 题（共 2 题/章，8 题全学科）。合计 **208 题**（练习 176 + 单元过关 32）。
- 每章小整卷：有 2 道多问综合题，自动使用“单选 6 + 非选择 4”的 60 分 / 30 分钟章节小整卷；整卷训练沿用化学规格 15 题 / 75 分钟。
- 所有重点题型（`exercisesCoach.ts` 与 `exercisesComprehensive.ts`）带 `重点题型` 标签；`<lessonId>-c4` 与各章 `chX-u8` 可自动判分，清单在 `chemistry-2/index.ts` 的 `AUTO_GRADABLE_SHORT` 中维护。
- 动画注册：自定义 key 为 `sulfur-lab`、`nitrogen-valence`、`reaction-energy`、`rate-limit`、`methane-lab`、`ethylene-lab`、`ethanol-lab`、`nutrient-lab`；其余小节 `anims` 为空，仅挂载 coach，与高一上部分小节一致。
- 浅色主题覆盖：复用 `src/theme-light.css` 的 `.player.lesson-coach` 通用浅色规则；高一下化学专属 SVG/舞台样式在 `anim/chemistry2.css` 的 `.player.lab2` 段落。

---

## 当前状态

- 化学（高一下，人教版必修第二册）：**4 章 12 节**，208 道题（练习 176 + 单元过关 32，含 8 道多问综合题），8 个专用交互动画 key + 12 个通用例题精讲（共 20 个动画 key），4 张章节导图 + 12 张小节导图。
- 重点题型：56 题（`exercisesCoach.ts` 48 + `exercisesComprehensive.ts` 8）。
- 动画组件：5 个（`SulfurLab`、`NitrogenValence`、`ReactionEnergy`、`RateLimit`、`OrganicLab`），复用高一上 `ChemCoach`。
- 单元测试：`tests/unit/chemistry-2-content.test.ts`。
- 模块入口：`src/subject-entries/g1s2-chemistry.ts`，在 `src/core/subjectLoader.ts` 与 `vite.config.ts` 中登记为 `g1s2/chemistry`。

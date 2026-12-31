# 化学（九年级下，人教版 2024）AGENTS.md

本文件适用于 `src/subjects/junior-chemistry-2/` 下的初中化学九年级下册内容。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`，标准对齐 `src/subjects/chemistry/AGENTS.md`（高一上化学，特别是「铁三角」「铁的化合物与酸碱盐」两节）与 `src/subjects/junior-chemistry/AGENTS.md`（九年级上册，本册的体例来源）。

- 学科内部 id：`junior-chemistry-2`
- 显示名：化学
- 年级学期：`g9s2`（九年级下学期）
- 教材：人教版（2024 审定）义务教育教科书《化学》九年级下册（第八至第十一单元）
- 考试口径：**广东省中考、广州市/深圳市中考、广东各地市模拟题及广州深圳名校期中期末题型**；题目来源标注使用「广东中考常考」「广东中考题型改编」「广州深圳中考题型改编」「广东各地市模拟改编」「名校期中期末改编」「教材改编」，不出现具体年份/学校名称，也不出现「高考」字样。

---

## 章节、lessonId 与动画 key（**不要随意改名**）

| chapterId | 章标题 | lessonId | 节标题 | 专属动画 key | 例题精讲 key |
|---|---|---|---|---|---|
| `jc9d-0` | 第八单元 金属和金属材料 | `jc9d-metal` | 金属材料 | `jc9d-metal-lab` | `jc9d-metal-coach` |
| `jc9d-0` | 同上 | `jc9d-metal-props` | 金属的化学性质 | `jc9d-metal-props-lab` | `jc9d-metal-props-coach` |
| `jc9d-0` | 同上 | `jc9d-metal-res` | 金属资源的利用和保护 | `jc9d-metal-res-lab` | `jc9d-metal-res-coach` |
| `jc9d-1` | 第九单元 溶液 | `jc9d-solution` | 溶液及其应用 | `jc9d-solution-lab` | `jc9d-solution-coach` |
| `jc9d-1` | 同上 | `jc9d-solubility` | 溶解度 | `jc9d-solubility-lab` | `jc9d-solubility-coach` |
| `jc9d-1` | 同上 | `jc9d-concentration` | 溶质的质量分数 | `jc9d-concentration-lab` | `jc9d-concentration-coach` |
| `jc9d-2` | 第十单元 常见的酸、碱、盐 | `jc9d-ph` | 溶液的酸碱性 | `jc9d-ph-lab` | `jc9d-ph-coach` |
| `jc9d-2` | 同上 | `jc9d-acid-base` | 常见的酸和碱 | `jc9d-acid-base-lab` | `jc9d-acid-base-coach` |
| `jc9d-2` | 同上 | `jc9d-salt` | 常见的盐 | `jc9d-salt-lab` | `jc9d-salt-coach` |
| `jc9d-3` | 第十一单元 化学与社会 | `jc9d-health` | 化学与人体健康 | `jc9d-health-lab` | `jc9d-health-coach` |
| `jc9d-3` | 同上 | `jc9d-sustain` | 化学与可持续发展 | `jc9d-sustain-lab` | `jc9d-sustain-coach` |

合计 **4 章 11 节，22 个动画 key / 14 个注册动画组件**（11 个专属实验台 + `JuniorChem2Coach` + 两个 7 页旗舰精讲 `AcidBaseCoach`、`SaltNetworkCoach`，另有 `CoachFigure` 动态示意图辅助组件）。两个旗舰小节 `jc9d-acid-base`（常见的酸和碱）与 `jc9d-salt`（常见的盐）对标高一上化学「铁三角」「铁的化合物与酸碱盐」的 7 页精讲、16 题配套重点题型与综合题深度。

---

## 目录结构

```
src/subjects/junior-chemistry-2/
├─ index.ts                     # 学科元信息 + 4 章 11 节 + 题库 + 22 动画 key
├─ content.ts                   # 聚合 4 章正文
├─ contentCh0.ts ~ contentCh3.ts
├─ exercises.ts                 # 基础（每节 4 单选，共 44）
├─ exercisesExtra.ts            # 中档（每节 3 单选，共 33）
├─ exercisesMore.ts             # 每节 2 多选 + 1 填空（共 33）
├─ exercisesHard.ts             # 拔高（每节 2 单选，共 22）
├─ exercisesCoach.ts            # 聚合 4 章重点题型
├─ exercisesCoachJ0.ts ~ exercisesCoachJ3.ts  # 普通节 4 题、旗舰节 16 题（共 68）
├─ exercisesComprehensive.ts    # 每章 3 道多问综合题（共 12）
├─ unitExercises.ts             # 每章 10 题（共 40）
├─ tags.ts / mindmaps.ts / lessonMindmaps.ts
└─ anim/
   ├─ 11 个专属交互动画实验台（*Lab.vue）
   ├─ JuniorChem2Coach.vue      # 通用例题精讲（4 标签页、自测、分步解析、四档倍速）
   ├─ AcidBaseCoach.vue         # jc9d-acid-base 专用 7 页旗舰精讲（pH 轴 + 酸碱通性网络）
   ├─ SaltNetworkCoach.vue      # jc9d-salt 专用 7 页旗舰精讲（酸碱盐转化与复分解网络）
   ├─ CoachFigure.vue           # 步骤联动动态 SVG 示意图
   ├─ coachKit.ts / coachData.ts / coachDataCh0.ts ~ coachDataCh3.ts（50 页精讲数据）
   └─ junior-chemistry2.css     # 深浅主题变量（--jc9d-*）与浅色覆盖
```

---

## 题目 ID 约定（全局唯一，统一 `j9c2` 前缀）

前缀映射：`jc9d-metal`→`j9c2-metal`、`jc9d-metal-props`→`j9c2-mprop`、`jc9d-metal-res`→`j9c2-mres`、`jc9d-solution`→`j9c2-sol`、`jc9d-solubility`→`j9c2-solu`、`jc9d-concentration`→`j9c2-conc`、`jc9d-ph`→`j9c2-ph`、`jc9d-acid-base`→`j9c2-ab`、`jc9d-salt`→`j9c2-salt`、`jc9d-health`→`j9c2-health`、`jc9d-sustain`→`j9c2-sus`。

| 文件 | ID 格式 | 类型与难度 |
|---|---|---|
| `exercises.ts` | `<prefix>-1` ~ `-4` | `single`，难度 1 |
| `exercisesExtra.ts` | `<prefix>-e1` ~ `-e3` | `single`，难度 2 |
| `exercisesMore.ts` | `<prefix>-m1`、`-m2`、`-f1` | `multiple` ×2 + `fill` ×1，难度 2 |
| `exercisesHard.ts` | `<prefix>-h1`、`-h2` | `single`，难度 3 |
| `exercisesCoachJ*.ts` | `<prefix>-c1` ~ `-c4`（旗舰到 `-c16`） | 全部带 `重点题型` 标签，难度 2~3 |
| `exercisesComprehensive.ts` | `jc9d-<章号>-c1` ~ `-c3` | `short`（含 `（1）` 多问），`-c3` 带 `重点题型` |
| `unitExercises.ts` | `jc9d-<章号>-u1` ~ `-u10` | 每章 10 题，含单选/填空/判断 |

---

## 内容规范与化学准确性红线

- 化学式使用 Unicode 上下标（`H₂O`、`CO₂`、`Fe₂O₃`、`FeSO₄`、`Na₂CO₃`、`Ca(OH)₂`）；正文与题目**不使用 LaTeX**；方程式配平与条件（点燃/高温/Δ）准确，气体/沉淀符号规范。
- 每节正文结构：`## 标题` → `### 知识点` → 对比表格（适用时）→ `> ⚠️ **易错**：` → `> 🎯 **中考常考**：` → `### 典型题型与典型例题`（题型方法 + 完整题干与解答，合并去重）→ `> 📌 **例题精讲**：...（<lessonId>-coach）`。
- 金属活动性顺序 `K Ca Na Mg Al Zn Fe Sn Pb (H) Cu Hg Ag Pt Au`；氢前金属与稀盐酸/稀硫酸反应放 H₂，铁生成 Fe²⁺（浅绿色）；K、Ca、Na 不能置换盐溶液中的金属；`3CO + Fe₂O₃ =高温= 2Fe + 3CO₂`；铁生锈是 O₂ 与 H₂O 共同作用；铝靠致密 Al₂O₃ 薄膜抗腐蚀；合金硬度大于成分金属、熔点一般低于成分金属；生铁含碳 2%~4.3%、钢 0.03%~2%。
- 溶解度：一定温度下 100 g 溶剂（水）中最多溶解溶质的质量；气体溶解度随温度升高而减小、压强增大而增大；溶质质量分数 = 溶质质量/溶液质量 ×100%；稀释前后溶质质量不变；NaCl 溶解温度变化不明显、NaOH 放热、NH₄NO₃ 吸热。
- 浓硫酸稀释「酸入水，沿器壁缓慢倒入并不断搅拌」；盐酸有挥发性；NaOH 俗名烧碱/火碱/苛性钠、易潮解、强腐蚀性、`2NaOH + CO₂ = Na₂CO₃ + H₂O`；Ca(OH)₂ 俗名熟石灰/消石灰、微溶；中和反应实质 `H⁺ + OH⁻ = H₂O`；治疗胃酸过多用 Al(OH)₃/Mg(OH)₂/NaHCO₃，不能用 NaOH/Ca(OH)₂；pH<7 酸性、=7 中性、>7 碱性，酸雨 pH<5.6；pH 试纸不能湿润、只能读整数。
- Na₂CO₃ 俗名纯碱/苏打、溶液显碱性但属盐；NaHCO₃ 小苏打、与酸反应速率比 Na₂CO₃ 快；复分解反应条件：生成沉淀、气体或水；常见沉淀 CaCO₃、BaCO₃、BaSO₄、AgCl、Mg(OH)₂、Cu(OH)₂、Fe(OH)₃；粗盐提纯溶解—过滤—蒸发；铵态氮肥不能与碱性物质混用。
- 化学与健康：六大营养素（蛋白质、糖类、油脂、维生素、无机盐、水）；缺维生素 C 坏血病、缺铁贫血、缺碘甲状腺肿大、缺钙骨质疏松；甲醛、亚硝酸钠、黄曲霉毒素有毒。化学与社会：化石能源不可再生；氢能热值高、产物只有水、来源广；碳中和、绿色化学、白色污染与垃圾分类回收。不确定的事实不写。

## 动画与主题规范

- 每个实验台根元素 `div.player.jc9d-lab`，仅用 SVG + CSS + `requestAnimationFrame`（2D），颜色一律 `var(--jc9d-*)` 主题变量，接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`（0.2× / 0.5× / 1× / 2×），`onBeforeUnmount` 清理 rAF；不配语音。
- 例题精讲根元素 `div.player.jc9d-coach`，每页含自测、案例切换、步骤联动动态 SVG（`CoachFigure`）、分步播放与倍速、答案解析与方法提炼；旗舰精讲额外内嵌 pH 轴与酸碱通性网络 / 酸碱盐转化与复分解网络。
- 浅色覆盖只写在 `anim/junior-chemistry2.css`，公共样式不追加学科专属规则。

---

## 状态 / 题库 / 整卷 / 单元过关

- 人教版（2024）九年级下册：4 单元 **4 章 11 节**，4 张章节导图 + 11 张小节导图。
- 题库：基础 44 + 中档 33 + 多选填空 33 + 拔高 22 + 重点题型 68 + 多问综合 12 = **212 道练习题** + 单元过关 40，共 **252 题**；重点题型 68 + 4（综合 `-c3`）= **72 道**。
- 动画：11 个专属实验台 + 11 个小节例题精讲（9×4 + 2×7 = **50 页**），注册 **22 个动画 key**。
- 单元过关：各章均使用章节小整卷，化学 60 分/30 分钟（6 单选×4 + 2 填空×5 + 2 综合×9，填空不足时回退到其他填空）；按 80% 通过。
- 整卷限时训练：广东中考口径，**单选 15×3 + 填空 4×4 + 实验探究与计算 3×13 = 100 分 / 60 分钟**，按 60% 达标。
- 构建入口：`src/subject-entries/g9s2-chemistry.ts`；`vite.config.ts` 的 `SUBJECT_UNITS` 与 `src/core/subjectLoader.ts` 的 `SUBJECT_UNIT_KEYS` 含 `g9s2/chemistry`；`src/main.ts` 导入 `src/subjects/junior-chemistry-2/anim/junior-chemistry2.css`。
- 符号键盘：复用化学符号栏（chemistryGroups）。

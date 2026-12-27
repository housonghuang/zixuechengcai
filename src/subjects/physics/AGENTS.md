# 物理（高一上）AGENTS.md

本文件适用于 `src/subjects/physics/` 下的高中物理必修第一册内容。修改物理学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`physics`
- 年级学期：`g1s1`（高一上）
- 教材：人教版物理必修第一册
- 高考命题：广东省高考物理使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。

---

## 目录结构

```
src/subjects/physics/
├─ index.ts                     # 学科元信息 + 章节 + 动画/题库注册
├─ content.ts                   # 4 章 23 节正文
├─ exercises.ts                 # 基础题库
├─ exercisesMore.ts             # 中高难度
├─ exercisesMore2.ts            # 第二批高考改编
├─ exercisesMore3.ts            # 第三批图像/追及/实验综合
├─ exercisesMore4.ts            # 第四批多过程/连接体/传送带
├─ exercisesMore5.ts            # 第五批多问综合大题
├─ exercisesMore6.ts            # 第六批力学综合多问大题
├─ exercisesApplications.ts     # 牛顿第二定律的应用专题配套题
├─ exercisesComprehensive.ts    # 牛顿运动定律综合应用专题配套题
├─ exercisesSupplement.ts       # 补充练习题（重点题型）
├─ unitExercises.ts             # 单元过关
├─ tags.ts                      # 知识点标签（按小节继承）
├─ mindmaps.ts                  # 章节导图
├─ lessonMindmaps.ts            # 小节导图
└─ anim/                        # 物理动画
```

---

## 章节与 lessonId

| chapterId | lessonId |
|---|---|
| `p1` | `particle`、`time-displacement`、`velocity`、`acceleration` |
| `p2` | `paper-tape`、`velocity-time`、`displacement-time`、`motion-images`、`pursuit`、`free-fall` |
| `p3` | `gravity-elastic`、`hooke-law`、`friction`、`force-composition`、`force-experiment`、`equilibrium` |
| `p4` | `newton-first`、`newton-second`、`newton-second-applications`、`acceleration-experiment`、`newton-third`、`weightlessness`、`newton-laws-comprehensive` |

- `newton-second-applications` 紧接在 `newton-second` 之后（p4 章第 3 节）。
- `newton-laws-comprehensive` 位于 p4 章末尾（`weightlessness` 之后）。

---

## 物理内容规范

- 使用 Unicode 符号：`v₀`、`m/s²`、`Δx`、`θ`、`μ`，不引入 LaTeX。
- 区分**矢量与标量**，涉及方向时必须写明（如“竖直向下”）。
- 公式要注明适用条件：匀变速直线运动、自由落体、共点力平衡等。
- `g` 默认 9.8 m/s²；题目指定取 10 时按题目。
- 计算题先写公式，再代入数据，最后带单位。
- 重点、易错、高考考点用 `> ⚠️` / `> 🎯` 标出。
- 物理动画用 SVG/CSS，按物理规律实现，不做与规律矛盾的“好看效果”。

---

## 物理实验与动画

- 纸带实验：`PaperTape.vue`，演示计数点间距与逐差法。
- 胡克定律：`HookeLaw.vue`，F-x 图像与劲度系数。
- 力的合成实验：复用 `ForceComposition.vue`，强调等效替代。
- 牛顿第二定律实验：`NewtonSecondExperiment.vue`，控制变量与 a=F/m。
- 摩擦力：`Friction.vue`，静摩擦与滑动摩擦切换。
- 自由落体、v-t 图像、超重失重也均有动画。
- 概念动画：惯性、共点力平衡、追及问题（`Inertia.vue`、`Equilibrium.vue`、`Pursuit.vue`）。
- 图像/追及专题：`GraphExplorer.vue`（x-t / v-t / a-t 切换）、`PursuitGraph.vue`（四类追及 v-t 对照）。
- 实验小节必须包含：原理、步骤、注意事项、误差/易错、高考常考。
- 牛顿第二定律例题精讲：`NewtonSecondCoach.vue`（`newton-second` 小节的 `anims: ['newton-second-coach']`），4 个标签页分别对应“例 1 力与运动方向实验室”“例 2 2023 全国甲卷 F-a 图像（斜率/截距/探针 + 分步解析）”“例 3 2024 湖南卷剪断细线瞬时受力动画”“例 4 轻绳与轻弹簧模型对比”；图像、受力图、动画和选项作答均在同一组件内联动。
- 牛顿第二定律变力分析精讲：`NewtonSecondVariableCoach.vue`（`newton-second` 小节的 `anims: ['newton-second-coach', 'newton-second-variable-coach']`），3 个标签页：例 5 竖直弹簧与小球（下落、压缩、平衡位置 a = 0 且 v 最大、最低点受力不平衡，实时显示 v、a、弹力）、例 6 蹦极（O→A 自由落体、A 点速度不是最大、平衡位置速度最大、B 点弹力大于重力）、例 7 双滑块与弹簧（压缩、恢复、伸长、收缩四阶段动画，分第（1）（2）问切换）。3 个例题同步加入 `exercisesSupplement.ts` 的 `newton-second-30` ~ `newton-second-32`。
- 例题涉及的高考原题/改编题与补充重点题（2023 全国甲卷 F-a 图像、2024 湖南卷瞬时加速度、轻绳与弹簧模型对比、力和运动定性关系、桌面滑轮连接体、竖直弹簧、蹦极、双滑块弹簧）已同步加入题库（`exercisesMore.ts` 的 `newton-second-5`、`exercisesMore6.ts` 的 `newton-second-25` ~ `newton-second-28`、`exercisesSupplement.ts` 的 `newton-second-29` ~ `newton-second-32`），并带 `重点题型` 标签；物理 `withTags` 将题目自带标签排在继承的小节标签之前，保证 `重点题型` 在列表中优先显示。
- 专题「牛顿第二定律的应用」：`newton-second-applications` 小节紧接在 `newton-second` 之后（p4 章第 3 节），覆盖两类动力学问题、解题步骤、超重/失重/完全失重比较与解释、判断技巧、临界问题与图像多过程；交互例题 `NewtonSecondApplicationsCoach.vue`（`anims: ['newton-second-applications-coach']`）含 7 个标签页：例 1 电梯 a-t 图像（超重/失重动画与 v、视重实时读数）、例 2 台秤与斜面（烧线动画、θ 滑块、系统整体法）、例 3 拉篮与最省力（运动动画 + F-β 极值曲线）、例 4 物流滑轨（多过程动画 + l₂ 临界检验）、例 5 临界问题（斜劈与小球，F 滑块实时显示 N、T、轻线与水平方向夹角，临界 F = 160/3 N 时 N = 0，F = 60 N 时小球脱离斜面；主图直接绘制 B 的受力与矢量合成，计算用分数/根式表示）、例 6 斜面 v-t 多过程（加速度上滑—撤力减速上滑—下滑三段图线探针 + 物块运动动画，斜率与面积法求 μ、F、t₂）、例 7 斜劈与木块（粗糙斜面上木块与斜面体一起向左加速，F 滑块与自动演示扫描 0~380 N，实时显示 a、N、所需静摩擦 f与 μN、相对静止/临界/滑动状态，解析按「先隔离木块列符号方程 N − mg cosθ = ma sinθ、f − mg sinθ = −ma cosθ，得 N = m(g cosθ + a sinθ)、f = m(g sinθ − a cosθ)；再由 |f| ≤ μN 约去 m 得 |g sinθ − a cosθ| ≤ μ(g cosθ + a sinθ)，完整移项解出 a ≥ g(sinθ − μ cosθ)/(cosθ + μ sinθ) 与 a ≤ g(sinθ + μ cosθ)/(cosθ − μ sinθ)，最后代入数值得 0 ≤ a ≤ 38.75 m/s²（并用临界方程 f = −μN 验证）；再由整体 F = (M+m)a 求 F 范围」展开，主图右侧面板同步列出符号方程、移项公式、代入过程与 a = 38.75 m/s²，各力箭头按固定比例绘制（mg 及其分力长度不随 F 变化），图中另画出合力 ma（mg、N、f 的矢量和，并注明不是额外受力），「受力分析」按钮可切换显示重力与合力 ma 沿斜面/垂直斜面的虚线分力箭头，「隔离木块 m」按钮可展开单独的隔离木块受力分析图，答案 0 ≤ F ≤ 310 N；不配语音）。每页均有「答案解析 / 方法提炼」。配套题库在 `exercisesApplications.ts`（11 题，其中 4 题带 `重点题型` 标签：id `newton-second-applications-8` ~ `newton-second-applications-11`）与 `exercisesSupplement.ts`（`newton-second-applications-12` ~ `newton-second-applications-22`，11 道全部为 `重点题型`：临界斜劈小球、斜面 v-t 多过程、斜杆匀速与水平推力、斜杆 F-t/v-t 多过程、冰壶两段滑行、滑雪板上冲斜面、滑雪下滑、气囊斜面、推轮胎斜向下推力多过程、低空跳伞 f = kv²、斜劈与木块水平推力范围）。
- 专题「牛顿运动定律综合应用」：`newton-laws-comprehensive` 位于 p4 章末尾（`weightlessness` 之后），覆盖动力学图像、传送带、滑块—木板、连接体、等时圆与叠放体临界模型；交互例题 `NewtonLawsComprehensiveCoach.vue`（`anims: ['newton-laws-comprehensive-coach']`，支持播放倍速，不配语音）含 7 个标签页：例 1 2024 安徽卷倾斜传送带 v-t 图像、例 2 水平传送带多过程（L = 4.5 m → 3 s，L = 20 m → 7 s）、例 3 2024 黑龙江卷滑块—木板 v-t 图像（ABD）、例 4 斜面弹簧连接体（BC）、例 5 2024 全国甲卷 a-m 图像（D）、例 6 2024 陕西渭南模拟等时圆（C）、例 7 叠放滑块 A、B 的临界问题（A 质量 2m 在 B 质量 m 上，A、B 间动摩擦因数 μ，B 与地面间 μ/2，水平拉力 F 作用在 A；F 滑块与运动动画分段显示静止 / 一起加速 / A 相对 B 滑动，实时显示 a_A、a_B、f_AB、f地；选项 BCD，其中 B 的加速度始终不超过 1/2 μg）。每页均有自测选项、答案解析与方法提炼。配套题库在 `exercisesComprehensive.ts`（21 题，其中 2024 安徽卷、2024 黑龙江卷、2024 全国甲卷、2024 陕西渭南模拟、2021 辽宁卷等素材题与补充题带 `重点题型` 标签；另含 2025 湖北仙桃模拟 F-m 图像、等时圆与多过程计算、叠放滑块临界问题 `newton-laws-comprehensive-21`）。精讲中只引用素材卷别或模拟来源，不含学校名称。
- 补充练习题统一放在 `exercisesSupplement.ts`，由 `physics/index.ts` 合并进 `allExercises`；正文不再重复列典型例题文字题，例题的答案、逐项解析、分步演示与方法提炼统一放在各 Coach 组件标签页的“答案解析 / 方法提炼”区。

### 已接入语音的物理精讲

- `physics/anim/NewtonSecondCoach.vue` → `public/audio/newton-second/{motion,fa,instant,models}`（每页 4 / 5 / 5 / 5 段）
- `physics/anim/NewtonSecondVariableCoach.vue` → `public/audio/newton-second-variable/{spring,bungee,blocks}`（各 4 段）
- `physics/anim/NewtonSecondApplicationsCoach.vue` → `public/audio/newton-second-applications/{elevator,scale,luggage,slide,critical,vtIncline}`（各 5 段；新增例 7 不配语音，按钮在该页隐藏）
- 语音全局规则与生成脚本见根目录 `AGENTS.md` 的「精讲例题语音讲解」。

### 播放倍速已接入情况

- 物理第四章（运动和力的关系）：`Inertia.vue`、`NewtonSecondExperiment.vue`、`NewtonSecondCoach.vue`、`NewtonSecondVariableCoach.vue`、`NewtonSecondApplicationsCoach.vue`、`NewtonLawsComprehensiveCoach.vue` 已接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`。
- 其余章节待后续按同一强制规范补齐。

---

## 整卷 / 单元过关 / 思维导图

- 物理必修第一册：**4 章 23 节**，353 道题（小节练习 313 题 + 单元过关 40 题），17 个动画。
- 题库：其中 `exercisesSupplement.ts` 补充练习 15 题全部带 `重点题型` 标签，`exercisesComprehensive.ts` 牛顿运动定律综合应用专题 21 题中 12 题带 `重点题型` 标签。
- 多问综合大题：物理 42 道（每题 2~4 问，含分步详解）。
- 单元过关：有 2 道以上综合题的章节使用章节小整卷，物理 60 分/30 分钟；否则回退到 10 题短测；按 80% 通过。
- 整卷限时训练：物理 **17 题 / 90 分钟**，满分 100，难度约 3:5:2：单选 8×4 + 多选 4×6 + 实验 2×10 + 计算 3×8；整卷按 60% 达标；多选漏选给一半分，综合大题交卷后自评并计入总分。
- 思维导图：物理章节 4 张 + 小节 22 张。
- 物理实验：纸带、胡克定律、力的合成、牛顿第二定律实验均有动画演示。

---

## 当前状态

- 物理必修第一册：**4 章 23 节**，353 道题，17 个动画。
- 物理动画：**17 个**（v-t 图像、自由落体、力的合成、超重失重、纸带、胡克定律、牛二实验、牛顿第二定律例题精讲、牛顿第二定律变力分析精讲、牛顿第二定律应用专题精讲、牛顿运动定律综合应用专题精讲、摩擦力、惯性、共点力平衡、追及问题、运动图像浏览器、追及图像）。
- 第四章“运动和力的关系”的 6 个带播放动画已支持统一播放倍速（0.2× / 0.5× / 1× / 2×，`src/core/playback.ts` + `PlaybackSpeedControl.vue`），其余章节暂未接入。

---

## Backlog（物理专属）

- [x] 物理第四章「运动和力的关系」专题：牛顿第二定律应用、牛顿运动定律综合应用（4 章 23 节、353 题、17 个动画）。
- [x] 物理已按完整学科实现，可作为新增学科的主要参考：`physics/index.ts`、`content.ts`、`exercises.ts`、`exercisesMore.ts`、`exercisesMore2.ts`、`exercisesMore3.ts`、`exercisesMore4.ts`、`exercisesMore5.ts`、`exercisesMore6.ts`、`unitExercises.ts`、`mindmaps.ts`、`lessonMindmaps.ts`。
- [ ] 物理继续补拔高题、实验题与更多动画。

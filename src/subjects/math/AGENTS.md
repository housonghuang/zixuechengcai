# 高中数学（高一上）AGENTS.md

本文件适用于 `src/subjects/math/` 下的高中数学必修第一册内容。修改数学学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`math`
- 年级学期：`g1s1`（高一上）
- 教材：人教版高中数学必修第一册
- 高考命题：广东省高考数学使用全国卷（新课标Ⅰ卷）；编写、改编高考题型与“高考常考”时优先参考全国卷。

---

## 目录结构

```
src/subjects/math/
├─ index.ts                     # 学科元信息 + 章节 + 动画/题库注册
├─ content.ts                   # 5 章 29 节正文（Markdown + KaTeX；m1~m4 用 contentCore1/2 覆盖强化）
├─ contentCore1.ts              # 第一、二章正文强化版（知识梳理、典型题型与方法、易错/高考常考）
├─ contentCore2.ts              # 第三、四章正文强化版
├─ exercises.ts                 # 基础/中档题库
├─ exercisesMore.ts             # 专题扩充题库
├─ exercisesMore2.ts            # 拔高/高考强化题库
├─ exercisesComprehensive.ts    # 多问综合题（第一批）
├─ exercisesComprehensive2.ts   # 多问综合题（第二批）
├─ exercisesCore.ts             # 第一至四章重点题型配套练习汇总（合并 M1~M4）
├─ exercisesCoreM1.ts           # 第一章 集合与逻辑 重点题型（20 题）
├─ exercisesCoreM2.ts           # 第二章 不等式与二次函数 重点题型（20 题）
├─ exercisesCoreM3.ts           # 第三章 函数概念与性质 重点题型（28 题）
├─ exercisesCoreM4.ts           # 第四章 指数函数与对数函数 重点题型（20 题）
├─ exercisesCoreComprehensive.ts # 第一至四章章末综合与压轴题（每章 4 题）
├─ exercisesTrigBasics.ts       # 三角函数基础补充题（重点题型）
├─ exercisesTrigGraph.ts        # 三角函数图像与性质精讲配套题
├─ exercisesTrigTransform.ts    # y=Asin(ωx+φ) 精讲配套题
├─ exercisesTrigComprehensive.ts # 三角函数综合精讲配套题
├─ exercisesTrigIdentity.ts     # 三角恒等变换精讲配套题
├─ unitExercises.ts             # 章节单元过关
├─ mindmaps.ts                  # 章节导图
├─ lessonMindmaps.ts            # 小节导图
├─ tags.ts                      # 知识点标签
└─ anim/                        # 数学动画（28 个组件：函数/韦恩图/单位圆/三角/推导/精讲等；含 CoreCoach 与 examplesCore*.ts）
```

---

## 章节与 lessonId

| chapterId | lessonId |
|---|---|
| `m1` | `sets`、`set-relations`、`set-operations`、`logic`、`set-parameter` |
| `m2` | `inequality`、`basic-inequality`、`inequality-application`、`quadratic-inequality`、`quadratic-function` |
| `m3` | `function-concept`、`function-representation`、`monotonicity`、`parity`、`power-function`、`function-comprehensive`、`function-symmetry` |
| `m4` | `exponential`、`logarithm`、`exp-log-compare`、`function-application`、`zero-parameter` |
| `m5` | `angle-radian`、`trig-concept`、`induction`、`trig-graph`、`trig-identity`、`trig-transform`、`trig-comprehensive` |

---

## 数学内容规范

- 正文公式用 KaTeX；题目文本用 Unicode，避免判分受排版影响。
- 函数图像动画必须包含：坐标轴与刻度、关键点坐标、关键线方程；鼠标悬停显示点/线详情。
- 函图关键线用虚线：对称轴、渐近线、振幅边界；曲线超出视图时必须断开，不能压成边界横线。
- 三角函数关键点、对称轴、渐近线横坐标用 π 表示，如 `π/2`、`3π/4`；x 轴刻度按 π/2 间隔。
- 对勾函数极值和二次函数无理根保留根号，如 `√2`、`3√2/2`、`(−2+√5)/2`。
- 函数图像必须使用等比例坐标（横纵轴单位长度相同），不能为了填满画布而拉伸某一轴。
- 绘图区接近方形（`graphLayout.ts`），缩放、平移后仍保持等比；默认视图要能容纳函数的关键区域。
- 函数图像支持缩放、拖动平移和“适应图像”：`useEqualAxes.ts` + `GraphZoomBar.vue`；刻度、关键点、关键线随视图更新。参考 `math/anim/useEqualAxes.ts`、`graphLayout.ts`、`GraphZoomBar.vue`、`graphTicks.ts`。
- 函数曲线超出当前视图时应断开路径，不能把纵坐标截断到边界后连成横线。
- 三角函数横坐标优先用 π 分数；对勾函数极值和二次函数无理根保留根号。

---

## 数学学科实现与精讲组件

数学已按完整学科实现：正文公式使用 KaTeX（行内 `$...$`、块级 `$$...$$`），题目文本用 Unicode；动画在 `math/anim/`，共 28 个组件（函数浏览器通过 7 个带 `initialMode` 的动画 key 复用），包括函数浏览器（最后标签页为 `y=Asin(ωx+φ)`，含虚线基准 `y=sin x` 与可开关的“振幅边界”）、韦恩图、单位圆、抛物线、不等式数轴、判别式、单调性、奇偶性、指对对比、弧度制、复合函数、区间包含、定义域、指数/对数运算律、三角函数符号、二分法、对称平移、诱导公式、两角差余弦公式推导、三角函数图像性质例题精讲、三角恒等变换例题精讲、任意角与弧度制例题精讲、三角函数概念例题精讲、诱导公式例题精讲、y=Asin(ωx+φ)例题精讲、三角函数图像与性质综合例题精讲、第一至四章通用例题精讲（`CoreCoach.vue`）；函数图像统一支持缩放、坐标刻度，关键点/线标注默认隐藏、可在函数浏览器中按需开关，鼠标悬停关键点/线显示坐标或方程。正文中较宽的块级公式用 `.md .katex-display { overflow-x: auto; }` 在公式内部横向滚动，避免移动端整页溢出。

- 第一至四章通用例题精讲：`CoreCoach.vue`（数据在 `anim/examplesCore1.ts`、`examplesCore2.ts`、`examplesCore.ts`，类型 `examplesCoreTypes.ts`；`index.ts` 为 `coreLessonIds` 的 22 个小节各注册 `core-coach-<lessonId>` 并增挂到 `lessonAnims`），每个小节 4 个例题标签页（共 88 道例题），含题目、分步解析（显示解析后逐步展开）、答案与方法提炼，不配语音；正文由 `contentCore1.ts`/`contentCore2.ts` 覆盖强化，按“知识梳理 / 典型题型与方法 / 易错与高考常考”重写，`content.ts` 只对 m1~m4 命中 id 的正文做替换，m5 保持原样。配套练习在 `exercisesCoreM1.ts`~`M4.ts`（每小节 4 题，共 88 题，全部带 `重点题型`）与 `exercisesCoreComprehensive.ts`（每章 2 道客观题 + 2 道多问解答题，共 16 题，带 `重点题型`、`章末综合`，每章最后一题另带 `压轴题`），均由 `index.ts` 合并进 `allExercises`。
- 浅色主题覆盖：公共 `.player.coach` 面板在 `theme-light.css`；数学专属覆盖在 `anim/math.css`，已为 `.player.core-coach` 的标签按钮、`.result-box`、`.answer-line`、`.method-line`、函数浏览器与三角推导等补充覆盖。

- 三角函数的图像与性质例题精讲：`TrigGraphCoach.vue`（`trig-graph` 小节 `lessonAnims` 增挂 `trig-graph-coach`），7 个标签页分别对应“例 1 整体代换求值域（动点扫描 + 区间高亮）”“例 2 单调性与参数 ω（ω 滑块、单调状态判定）”“例 3 2023 全国乙卷周期与对称轴（曲线绘制动画 + 对称轴/单调区间/目标点）”“例 4 奇偶性与参数 φ（φ 连续变化演示奇偶性切换）”“例 5 由图像求解析式（最高点/最低点标注 + φ 滑块对比目标曲线）”“例 6 比较大小（正弦曲线扫描动点 + 三个值对比）”“例 7 换元法与恒成立（t = sin x + cos x 换元 + 二次函数动点演示）”，覆盖正文“5. 综合方法与典型题型”的全部三类题型；每页均有「答案解析 / 方法提炼」。配套题库在 `exercisesTrigGraph.ts`（13 题，其中 10 题带 `重点题型` 标签：id `trig-graph-7` ~ `trig-graph-14`、`trig-graph-18`、`trig-graph-19`）；数学 `withMeta` 也把题目自带标签排在继承的小节标签之前。
- 三角恒等变换公式推导动画：`CosDiffDerivation.vue`（`trig-identity` 小节挂 `cos-diff-derivation`，位于精讲之前，不配语音）以 7 个标签页展示同一推导播放器，均含分步说明、公式板、实时数值验证、上一步/下一步、自动演示与重置：① `C(α−β)`：单位圆取 P₁/P₂，算 |P₁P₂|²，绕 O 顺时针旋转 β 转到 A(1,0) 与 P(cos(α−β),sin(α−β))，再算 |AP|²，由旋转保距消去 2 得 cos(α−β)=cosαcosβ+sinαsinβ；② `C(α+β)`：把 C(α−β) 中的 β 全部换成 −β，左边变为 cos(α+β)，右边变为 cosαcos(−β)+sinαsin(−β)，再用诱导公式 cos(−β)=cosβ、sin(−β)=−sinβ 化简推出 cos(α+β)=cosαcosβ−sinαsinβ（不再重复画单位圆，配代换链公式板、偶/奇函数验证卡与 α/β 滑杆）；③ `S/T 和差角`：由 C(α±β) 与诱导公式推正弦，再由 sin/cos 推正切并注明分母条件；④ `二倍角`：令 β=α 推 sin2α、cos2α 三种形式、tan2α 及条件，配单位圆 α/2α 终边；⑤ `降幂`：由二倍角余弦反解 cos²α、sin²α、tan²α、sinαcosα，配降幂扩角公式卡；⑥ `半角`：降幂换元开方得 sin(α/2)、cos(α/2)、tan(α/2) 及有理式，配 α 滑杆、α/2 象限高亮与符号判定；⑦ `辅助角`：提出 r=√(a²+b²)，令 cosφ=a/r、sinφ=b/r，逆用正弦和角公式得 a sinx+b cosx=r sin(x+φ)，配 (a,b) 向量图、a/b/x 滑杆、φ 象限与常见特例预设。
- 函数 y=Asin(ωx+φ) 例题精讲：`TrigTransformCoach.vue`（`trig-transform` 小节挂 `trig-transform-coach`，不配语音），6 个标签页：例 1 参数与图像变换（A/ω/φ 滑杆 + 正弦曲线对照）、例 2 先伸缩后平移（ω/φ 滑杆对比两种顺序的平移量 |φ| 与 |φ|/ω）、例 3 由图像求解析式（最高点/最低点标注 + 分步解析）、例 4 给定区间值域（区间高亮 + 动点扫描）、例 5 零点个数与 ω 范围（ω 滑杆实时统计 (0,π) 内零点）、例 6 平移后为偶函数（φ 滑杆验证关于 y 轴对称）；每页均有自测题、答案解析与方法提炼。配套题库在 `exercisesTrigTransform.ts`（18 题，全部带 `重点题型`，id `trig-transform-7` ~ `trig-transform-24`，覆盖两种变换顺序、由图像求式、区间值域、单调/奇偶/零点与 ω 范围、平移综合，其中 `trig-transform-20`、`trig-transform-24` 为多问解答题）。
- 专题：三角函数图像与性质综合例题精讲：`TrigComprehensiveCoach.vue`（`trig-comprehensive` 小节挂 `trig-comprehensive-coach`，不配语音），6 个标签页：例 1 化简与性质综合（二倍角 + 辅助角化 Asin(ωx+φ)）、例 2 由图像求解析式（含上下平移 b）、例 3 值域与方程根（区间高亮、动点、数形结合求 m 范围）、例 4 单调性与参数 ω（滑杆实时判定单调状态）、例 5 平移与奇偶性（m 滑杆验证关于 y 轴对称）、例 6 换元与最值（t=sinx+cosx 换元、二次函数闭区间最值）；每页均有自测题、答案解析与方法提炼。配套题库在 `exercisesTrigComprehensive.ts`（18 题，全部带 `重点题型`，id `trig-comprehensive-1` ~ `trig-comprehensive-18`，覆盖化简、图像求式、对称/单调/值域、平移奇偶、零点与参数范围、换元最值，其中 `trig-comprehensive-10`、`trig-comprehensive-11`、`trig-comprehensive-12`、`trig-comprehensive-17` 为多问解答题）。
- 三角恒等变换例题精讲：`TrigIdentityCoach.vue`（`trig-identity` 小节挂 `trig-identity-coach`），5 个标签页：例 1 两角和差与公式逆用（单位圆 α/β 滑块探索 α−β 余弦公式）、例 2 二倍角与降幂（象限单位圆 + 2α 终边显示开关）、例 3 辅助角公式与函数性质（等比例函数图像，分解曲线 √3sin2x、cos2x、振幅边界、区间高亮、动点与缩放平移）、例 4 给值求角（单位圆 α、β 滑块 + cos(α+β) 实时对照）、例 5 化简与证明（降幂 + 辅助角化简 f(x)=sin²x+√3sinxcosx，左右归一证明 (1+sin2α)/cos²α=(tanα+1)²；SVG 曲线展示原式与化简式重合、α 滑块动点与数值验证；该页暂无语音，切换时隐藏语音按钮）；每页均有自测题、答案、解析、5 步分析与方法提炼。配套题库在 `exercisesTrigIdentity.ts`（19 题，全部带 `重点题型` 标签，id `trig-identity-1` ~ `trig-identity-19`；覆盖正文第 7 节 5 种题型：给角求值、给值求值、给值求角、化简与证明、与三角函数性质综合；`trig-identity-18` 为辅助角与对称轴，`trig-identity-19` 为降幂辅助角与区间最值多问题）。
- 任意角与弧度制例题精讲：`AngleRadianCoach.vue`（`angle-radian` 小节增挂 `angle-radian-coach`），2 个标签页：例 1 扇形周长、面积与弓形（动态扇形绘制、扇形/三角形/弓形阴影分区）、例 2 终边相同角、象限与对称（选项 A/B/C/D 单位圆逐项演示，直线 y=−x 两条射线，关于 y 轴对称 α+β=(2k+1)·180° 可拖动 α 滑块）；配套题库在 `exercisesTrigBasics.ts` 的 `angle-radian-6` ~ `angle-radian-12`（7 题，全部 `重点题型`）。
- 三角函数的概念例题精讲：`TrigConceptCoach.vue`（`trig-concept` 小节增挂 `trig-concept-coach`），3 个标签页：例 1 同角关系与齐次式（tanα=2，第一/第三象限切换验证 sinα+cosα 符号）、例 2 单位圆上的对称点（α=π/6 与 A(4/5,3/5) 两问、α 滑块探索）、例 3 sinα+cosα 与 sinαcosα（直线 x+y=1/5 与单位圆两交点，舍去 sinα<0 的点）；配套题库 `trig-concept-7` ~ `trig-concept-18`（12 题，全部 `重点题型`）。
- 诱导公式例题精讲：`InductionCoach.vue`（`induction` 小节增挂 `induction-coach`），2 个标签页：例 1 化简求值与弦化切（5 个诱导公式在单位圆逐项变换，第（2）（3）问对应角一键定位）、例 2 角的变换（整体角 θ，选项 A/B/C/D 探索互余、互补、3π/2−θ 关系）；配套题库 `induction-6` ~ `induction-15`（10 题，全部 `重点题型`）。
- 诱导公式推导动画：`InductionFormula.vue`（`induction` 小节原有 `induction-formula`）已升级为完整推导：7 种终边关系（α+2kπ、π+α、−α、π−α、π/2−α、π/2+α、2π−α），同时显示 P、P′ 的坐标投影与对称轴/对称中心/旋转 90° 辅助线（修复了原 π/2+α 无辅助线的问题），每个模式有 4 步推导与三组公式结论，6 段语音按公式一至公式六逐段讲解；正文「诱导公式」新增「诱导公式的推导（单位圆）」小节，用坐标变换 $(x,y)\\to(\\pm x,\\pm y)$、$(y,x)$、$(-y,x)$ 完整推出公式一至六。
- 数学三角函数基础补充题库 `exercisesTrigBasics.ts` 共 29 题（由 `math/index.ts` 合并进 `allExercises`），全部带 `重点题型` 标签；其中原卷第 21、23 题含不同知识点小问，按知识点拆成单题分别放入 `angle-radian` 与 `trig-concept`。

### 已接入语音的数学精讲

- `math/anim/AngleRadianCoach.vue` → `public/audio/angle-radian-coach/{sector,angles}`（各 5 段）
- `math/anim/TrigConceptCoach.vue` → `public/audio/trig-concept-coach/{homogeneous,unit-circle,sum-product}`（各 5 段）
- `math/anim/InductionCoach.vue` → `public/audio/induction-coach/{simplify,angle-transform}`（各 5 段）
- `math/anim/TrigGraphCoach.vue` → `public/audio/trig-graph/{range,mono,sym,parity,graph,compare,substitute}`（各 5 段）
- `math/anim/TrigIdentityCoach.vue` → `public/audio/trig-identity-coach/{sumdiff,double,auxiliary,angle}`（各 5 段）
- `math/anim/InductionFormula.vue` → `public/audio/induction-formula/overview`（6 段：公式一至公式六的单位圆推导）
- 数学讲稿中的角写“阿尔法/贝塔”，π 写“派”，√ 写“根号”，不要把 `m`、`f`、`g` 等字母留在正文中（TTS 易误读为“米/克”等）；生成后需重新生成对应 MP3 并核对路径。
- 语音全局规则与生成脚本见根目录 `AGENTS.md` 的「精讲例题语音讲解」。

---

## 整卷 / 单元过关 / 思维导图 / 状态

- 数学必修第一册：**5 章 29 节**，558 道题（小节练习 508 + 单元过关 50；其中第一至四章新增 88 道重点题型 + 16 道章末综合），28 个动画组件（55 个动画 key）；m5 单元过关使用固定覆盖全章 7 节的 100 分 / 75 分钟专项卷（`M5_UNIT_PAPER_IDS`，覆盖任意角与弧度制、三角函数概念、诱导公式、图像与性质、三角恒等变换、y=Asin(ωx+φ)、图像与性质综合及其例题难度）。
- 数学精讲专题：**7 个**（集合含参、基本不等式应用、函数性质综合、指对比较大小、三角函数综合、零点/恒成立/含参讨论、轴对称/中心对称/平移）；另有第一至四章 22 个小节的通用例题精讲（每节 4 道例题，共 88 道，由 `CoreCoach.vue` 渲染）。
- 多问综合大题：数学 45 道（原 37 道 + 第一至四章章末每章 2 道，每题 2~4 问，含分步详解）。
- 数学公式：正文使用 KaTeX 渲染，支持 `$...$` 行内与 `$$...$$` 块级公式。
- 数学动画：**28 个**（函数浏览器、韦恩图、单位圆、抛物线、不等式数轴、判别式、单调性、奇偶性、指对对比、弧度制、复合函数、区间包含、定义域、指数运算律、对数运算律、三角函数符号、二分法、对称与平移、诱导公式、三角恒等变换公式推导（7 标签页）、三角函数图像性质精讲、三角恒等变换精讲、任意角与弧度制精讲、三角函数概念精讲、诱导公式精讲、y=Asin(ωx+φ)精讲、三角函数综合精讲、第一至四章通用例题精讲）。
- 数学函数图像动画统一使用等比例坐标与近方形绘图区，支持缩放（+/−、滚轮/触控板）、拖动平移和“适应图像”，可重置。
- 函数图像在桌面与移动端都保持横纵单位等长，避免把陡峭的函数画得平缓；触屏上横向拖动平移，纵向滑动仍用于滚动页面。
- 函数浏览器（`FunctionExplorer.vue`）：支持二次、指数、对数、幂、对勾、正弦、余弦、正切，最后为 `y=Asin(ωx+φ)`（带虚线 `y=sin x` 基准；`trig-transform` 与 `trig-comprehensive` 小节使用该模式，原独立 `TrigTransform.vue` 已并入）；按小节通过动画 key + `props.initialMode` 默认选中对应函数（`function-explorer`、`-power`、`-exp`、`-log`、`-hook`、`-sine`、`-asin`），`LessonView` 的动画 key 含小节 id 以保证切换小节时重新初始化。
- 函数浏览器性质：零点、顶点、对称中心、对称轴、极值点、周期、单调区间、渐近线、定点、y 轴交点等全部**默认隐藏**，由图形下方“.features”按钮逐个开关；打开后显示对应点/虚线/单调区间背景带（绿增橙减）/周期括号，并在“.props”面板列出坐标、含 `k` 的通解、周期与单调区间（周期函数附 `（k∈Z）`，多区间用 `∪` 连接）；重合点合并显示（如“零点/对称中心”）。退化情形（`a = 0`、`A = 0`、`k ≤ 0`）给出文字提示。浅色主题覆盖见 `anim/math.css` 函数浏览器段。
- 函数图像统一标注坐标刻度、关键点坐标和关键线方程；鼠标悬停关键点/线时显示坐标或方程。
- 三角函数关键点、对称轴、渐近线的横坐标用 π 表示（如 π/2、3π/4）；三角函数图像的 x 轴刻度按 π/2 间隔标注。
- 弧度角显示尽量转换为 π 的分数形式；单位圆、弧度制、诱导公式和 φ 参数标签均按 π 显示，无法化简时才退回小数。
- 对勾函数极值与二次函数无理根保留根号（如 √2、3√2/2、(−2+√5)/2），不强制转小数。
- 思维导图：高中数学章节 5 张 + 小节 29 张。
- 单元过关：有 2 道以上综合题的章节使用数学 60 分/45 分钟小整卷；否则回退到 10 题短测；按 80% 通过；m5 专项例外见上。
- 整卷限时训练：高中数学 **19 题 / 120 分钟**，满分 150，拔高题占比更高：单选 8×5 + 多选 3×6 + 填空 3×5 + 解答 5 题共 77 分；整卷按 60% 达标；多选漏选给一半分，综合大题交卷后自评并计入总分。
- 数学补充题约定：用户额外提供的三角函数基础题放入 `exercisesTrigBasics.ts`，其他补充题按需新建同类文件；题目标签与拆题规则见根目录 `AGENTS.md`。

---

## 浅色主题专属覆盖

- 函数图像网格线弱化为浅灰，不再形成明显深色格子。
- 函数浏览器浅色覆盖见 `anim/math.css` 函数浏览器段。

---

## Backlog（数学专属）

- [x] 给数学补内容、导图与动画（必修第一册 5 章 29 节，403 道题，26 个动画组件）。
- [x] 函数图像坐标刻度、关键点/线标注、悬停提示、等比例坐标、拖动平移与自适应聚焦。
- [x] 三角函数 π 表示、对勾函数/二次函数根号保留。

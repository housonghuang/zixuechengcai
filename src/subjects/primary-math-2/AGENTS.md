# 小学数学六年级下（g6s2）AGENTS.md

本文件适用于 `src/subjects/primary-math-2/` 下的人教版（2024 审定）小学数学六年级下册内容。修改本学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`primary-math-2`
- 显示名称：数学
- 年级学期：`g6s2`（六年级下）
- 教材：人教版（2024 审定）小学数学六年级下册
- 命题参考：小学没有统一小升初考试，例题与重点题型参考教育发达地区统考及名校期中期末题，重点参考**深圳市南山区**、**广州市天河区**期末检测及区内名校题（改编，不逐字照搬）。

---

## 目录结构

```
src/subjects/primary-math-2/
├─ index.ts                     # 人教版小学六下：章节 + 动画/题库注册
├─ content.ts                   # 汇总 6 个单元章节（contentCh1 ~ contentCh6）
├─ contentCh1.ts ~ contentCh6.ts # 6 个单元、31 节扩写正文（知识梳理/典型题型/易错/常考/典型例题/📌）
├─ exercises.ts                 # 负数/百分数二/圆柱圆锥题库
├─ exercisesMore.ts             # 比例/鸽巢/整理复习题库
├─ exercisesHard.ts             # 提高题
├─ exercisesComprehensive.ts / exercisesComprehensiveMore.ts  # 综合应用与多问解答
├─ exercisesCoach.ts            # 31 个小节配套重点题型聚合（124 题）
├─ exercisesCoachP1.ts ~ exercisesCoachP6.ts # 按单元拆分的重点题型（每节 4 题）
├─ exercisesCh3Extra.ts         # 第三单元教材同步补充重点题（19 题）
├─ unitExercises.ts             # 6 个单元各 10 题
├─ mindmaps.ts / lessonMindmaps.ts / tags.ts
└─ anim/                        # 15 个专用动画组件 + 通用例题精讲 PrimaryCoach（每页内嵌 CoachFigure）
   ├─ PrimaryCoach.vue          # 通用例题精讲（自测作答 / 动态示意图 / 分步解析 / 方法提炼 / 倍速播放）
   ├─ CoachFigure.vue           # 例题精讲页内嵌动态 SVG 示意图（31 小节分类映射，随步骤/播放变化，支持滑块）
   ├─ coachVisuals.ts           # 138 页精讲动态示意图配置（负数/百分数/圆柱圆锥/比例/鸽巢/统计/数学思考/综合实践）
   ├─ useLabLoop.ts             # 六下交互动画统一 rAF 循环（倍速缩放、暂停/重置/卸载清理）
   ├─ ReviewLab.vue             # 整理与复习实验室（统计与概率、数学思考、综合与实践；3 个动画 key）
   ├─ CylinderConeLab.vue       # 圆柱与圆锥统一动态演示外壳（7 个标签页，按小节传入 initialTab）
   ├─ CylinderNet.vue           # 圆柱侧面展开图（沿高 / 斜着 / 不规则剪开，rAF + 倍速）
   ├─ CylinderSurface.vue       # 圆柱表面积展开推导（侧面长方形+两个底面圆、三种情境，rAF + 倍速）
   ├─ CylinderVolume.vue        # 圆柱体积割补法推导（扇形柱切拼近似长方体，rAF + 倍速）
   ├─ ConeSurface.vue           # 圆锥表面积展开推导（侧面扇形+底面圆、S=πrl+πr²，rAF + 倍速）
   ├─ ConeVolume.vue            # 圆锥体积等底等高实验推导（倒水 3 次装满，rAF + 倍速）
   ├─ primary-math2.css         # 小学数学六下浅色主题/动画专属覆盖
   ├─ coachKit.ts               # 精讲数据类型与选项工具
   ├─ coachData.ts              # 精讲数据聚合（coachTabs / coachLessonIds）
   ├─ coachDataP1.ts ~ coachDataP6.ts # 6 个单元 31 个小节精讲数据（共 138 页，每节 4~7 页）
   └─ ...                       # PercentBusiness / CylinderCone / ProportionLab / ScaleDrawing / GearMath
```

---

## 内容与教材口径

- 小学数学严格按 2024 审定教材目录编排，不再包含旧教材的“比”“扇形统计图”“数与形”单元。
- 下册单元：负数、百分数（二）（折扣/成数/税率/利率）、圆柱与圆锥、比例（正反比例、比例尺、放大缩小）、鸽巢问题、整理和复习。
- 每节结构遵循通用模板：思维导图 + 正文（含易错/考点）+ 练习；多数小节配动画。
- **题型与例题去重规则（重要）**：31 个小节统一使用单一段落 `### 典型题型与典型例题`——前半部分是各题型的识别特征与方法（不再写 `示例：`），后半部分是对应完整题干与解答；不要再保留独立的 `### 典型题型与方法` 与 `### 典型例题` 两段，避免同类题型重复。新增素材/新题型一律优先加入 `anim/coachDataP*.ts` 的 `例题精讲` 标签页（或 `exercises*.ts` 配套练习），不要往正文追加重复的典型例题段落；单元测试会检查每节包含 `### 典型题型与典型例题` 且不含 `示例：`。
- 小学数学不显示学科符号键盘。
- 正文使用 Unicode 数学符号（× ÷ ≈ ≠ ² ³ ℃ π 等），不使用 LaTeX/KaTeX；可保留 Markdown 表格和分数写法。

---

## 通用例题精讲与标准对齐

- 通用例题精讲 `PrimaryCoach.vue`：`primary-math-2/index.ts` 为 31 个小节分别注册 `<lessonId>-coach`（`props: { lessonId, title: '例题精讲' }`，不配语音）。数据按单元拆在 `coachDataP1.ts` ~ `coachDataP6.ts`，每节 4~7 个标签页共 138 页（第三单元在原有 4 页基础上新增 14 页：圆柱认识 1、圆柱表面积 3、圆柱体积 3、圆锥认识 2、圆锥体积 2、圆柱圆锥复习 3）；每页含单选自测（错误提示）、**内嵌 `CoachFigure.vue` 动态 SVG 示意图**（由 `coachVisuals.ts` 配置驱动，覆盖 31 个小节 138 页，随步骤/播放进度变化并支持滑块调节）、4 步分步解析、4 行 SVG 示意图、答案解析与方法提炼；自动分步播放支持 `0.2× / 0.5× / 1× / 2×` 倍速（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），可点步骤/上一步/下一步/重置，暂停/切换标签/切换小节/卸载清理 rAF。
- **动画对齐要求（与七上/七下数学一致）**：每个小节至少 1 个专属交互动画；能用动画理解的内容必须提供可操作演示；新增或修改内容时不得退回为只有静态步骤卡。`ReviewLab.vue` 覆盖整理与复习 3 节（`review-stats` 统计与概率：条形/折线/扇形统计图、极端值对平均数的影响；`review-thinking` 数学思考：找规律 n²、周期问题摩天轮、观察物体；`review-practice` 综合与实践：绿色出行、五日游预算、邮票邮集、杠杆平衡），支持播放/暂停/重置与四档倍速；`ProportionLab.vue` 新增「比例的基本性质」「解比例」标签并注册 `proportion-property`、`proportion-solve`；复习课 `review-number` / `review-geometry` / `review-apply` 增挂多角度动画。
- 31 个小节正文均已扩写（`contentCh1.ts` ~ `contentCh6.ts`，后由 `content.ts` 汇总导出 `chapters`）：补充知识梳理、合并去重后的 `### 典型题型与典型例题`、易错与名校统考常考及 `> 📌 例题精讲` 指引，正文均超过 1200 字；原 `典型题型与方法` 中的 `示例：` 与 `典型例题` 重复内容已全部合并去重。第三单元的教材新素材不再重复堆进正文，而是作为真实交互页加入本单元 `例题精讲` 标签页（`coachDataP3.ts`）与补充练习（`exercisesCh3Extra.ts`）。
- 配套重点题型：`exercisesCoachP1.ts` ~ `exercisesCoachP6.ts` 为 31 个小节各新增 4 题（`<lessonId>-c1` 单选、`-c2` 多选、`-c3` 填空、`-c4` 开放解答，共 124 题，全部带 `重点题型` 标签；`-c4` 不设 `autoGradable`），由 `exercisesCoach.ts` 聚合并合并进学科题库。
- 题目来源全部标注为改编类，主要包括 `深圳南山区期末检测改编`、`广州天河区期末检测改编`、`名校期末改编/名校期末检测改编`、`小升初常考/小升初统考改编`、`期末统考改编`（部分带年份，如 `广州天河区 2019 六下期末检测改编`、`深圳南山区 2025-2026 学年六下期末检测改编`）；已实际参考的真题情境包括：南山区 2025-2026 六下期末圆柱三视图与圆锥纸杯倒水、机器人半马缩短 1/6、摩天轮高度图像、立体图形补搭；天河区 2019 六下期末圆锥沙堆铺路、比例尺正方形面积、按比例分荔枝、照片页数反比例、成活率、方程解原价、旋转平移与阴影面积等。
- 浅色主题专属覆盖：本科学期专属样式集中在 `anim/primary-math2.css`（`theme-light.css` 只保留公共外壳与通用播放器样式）；`anim/primary-math2.css` 中补充 `.player.primary-coach` 段落（`.lc-diagram-body`、`.lc-panel-on`、`.lc-progress`、`.lc-step-readout`、`.cc-case-detail` 等）。
- 圆柱与圆锥统一动态演示 `CylinderConeLab.vue`：一个组件内含 7 个标签页——圆柱的认识、圆柱侧面展开图、圆柱的表面积、圆柱的体积、圆锥的认识、圆锥的表面积、圆锥的体积；`index.ts` 用同一组件注册 `cylinder-know`、`cylinder-surface`、`cylinder-volume`、`cone-know`、`cone-volume` 五个 key，并通过 `initialTab` 让对应小节进入时默认选中当前章节的标签页（`pm2-cylinder-know`→圆柱的认识、`pm2-cylinder-surface`→圆柱的表面积、`pm2-cylinder-volume`→圆柱的体积、`pm2-cone-know`→圆锥的认识、`pm2-cone-volume`→圆锥的体积、复习/复习几何→圆柱的认识）。
  - `CylinderCone.vue`（认识）：保留圆柱/圆锥认识与滑块演示，嵌入统一组件时传入 `hide-tabs` 隐藏内部小标签；
  - `CylinderNet.vue`（圆柱侧面展开图标签）：三种剪法标签（沿高 / 斜着 / 不规则剪开）、r、h 滑块、「一键展开」和「底面周长 = 高（正方形）」快捷按钮，不规则剪开后演示平移拼成长方形；
  - `CylinderSurface.vue`（圆柱的表面积标签，key `cylinder-surface`）：沿高展开侧面成长方形并移出上下两个底面圆，支持有盖 / 无盖 / 通风管三种情境，推导 `S表 = 2πrh + 2πr²` 等；
  - `CylinderVolume.vue`（圆柱的体积标签，key `cylinder-volume`）：把底面平均分成 8 / 16 / 24 份扇形柱，沿高切开后割补拼成近似长方体，推导 `V = Sh = πr²h` 并说明表面积增加 `2rh`；
  - `ConeSurface.vue`（圆锥的表面积标签，嵌入圆锥认识等标签后可切换）：沿母线展开圆锥侧面为扇形并移出底面圆，演示扇形半径 = 母线 l、弧长 = 2πr，推导 `S侧 = πrl`、`S表 = πrl + πr²`；
  - `ConeVolume.vue`（圆锥的体积标签，key `cone-volume`）：等底等高圆锥容器向圆柱容器倒水 3 次的实验动画，推导 `V锥 = 1/3 Sh = 1/3 πr²h`。
  - 展开推导 4 个动画均接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`（`0.2× / 0.5× / 1× / 2×`）；浅色覆盖在 `anim/primary-math2.css`（含 `.player.cylinder-cone-lab` 外壳）；单元测试 `tests/unit/primary-math-2-anim.test.ts`、`tests/unit/primary-math-2-derivations.test.ts`。
- 第三单元教材同步补充练习 `exercisesCh3Extra.ts`（19 题，全部带 `重点题型`，`source: '同步练习改编'`）：覆盖笔筒纸板展开、保温杯装饰带与表面积、木料切割、高增加表面积变化、瓷器内壁绘制、倒置法瓶子容积、牛奶瓶、鸡蛋排水法、水龙头浪费水、斜切圆柱、圆锥侧面扇形、沿高切圆锥、正方体削最大圆锥、等体积等高底面积、沙堆铺路、铅锤溢水、半径与高扩大倍数、3 个盒子叠放等情境。

---

## 状态 / 题库 / 整卷 / 单元过关

- 小学数学（人教版 2024 审定六年级下册）：**6 个单元，31 节**，519 道题（练习 459 + 单元过关 60，含 143 道重点题型、37 道综合应用/多问解答，另含 93 道提高题与 19 道第三单元同步补充题），**15 个动画组件**（负数、百分数二、圆柱圆锥统一组件 `CylinderConeLab`、比例 `ProportionLab`（5 标签）、比例尺/缩放、自行车、鸽巢、整理与复习 `ReviewLab`、通用例题精讲 `PrimaryCoach`、圆柱侧面展开 `CylinderNet`、4 个公式推导动画、`CoachFigure`），**23 个专属动画 key + 31 个精讲入口 = 54 个动画入口**；每个小节至少 1 个专属交互动画；6 张章节导图 + 31 张小节导图；内部 id 为 `primary-math-2`。
- 动画：8 个原有基础/应用实验台（负数、百分数二、圆柱圆锥、比例、比例尺/缩放、自行车、鸽巢、`ReviewLab`）+ `CylinderConeLab` 7 个标签页（`CylinderCone`、`CylinderNet`、`CylinderSurface`、`CylinderVolume`、`ConeSurface`、`ConeVolume`）+ 4 个公式推导组件 + `PrimaryCoach`（内嵌 `CoachFigure` 动态图）；`tests/unit/primary-math-2-review-anim.test.ts`、`primary-math-2-anim.test.ts`、`primary-math-2-coach.test.ts` 覆盖注册、交互、倍速/rAF 清理与 138 页精讲动态图。
- 单元过关：小学数学全部使用 10 题短测（不升级章节整卷），按 80% 通过，成绩按百分制记录。
- 整卷限时训练：小学数学 **24 题 / 60 分钟**，满分 100：填空 8×2 + 选择 6×3 + 计算 6×6 + 解决问题 4 题共 30 分；整卷按 60% 达标；多选漏选给一半分，综合大题交卷后自评并计入总分。
- 思维导图：小学数学下册章节 6 张 + 小节 31 张。

---

## Backlog（小学六下专属）

- [x] 小学数学（人教版 2024 六下）：6 个单元 31 节、376 题、7 个动画组件、6 张章节导图。
- [x] 对齐高一上数学（三角函数图像与性质/三角恒等变换）精讲标准：31 个小节正文扩写（知识梳理/典型题型/典型例题/📌）、通用 `PrimaryCoach` 124 页精讲、124 道重点题型（参考深圳南山区与广州天河区统考及名校题改编）、浅色主题覆盖、单元测试。
- [x] 「圆柱的认识」新增圆柱侧面展开图动画 `CylinderNet`（沿高 / 斜着 / 不规则三种剪法、正方形特例、平移拼接、倍速、浅色主题覆盖与单元测试）。
- [x] 第三单元补充 4 个公式推导动画（圆柱表面积展开、圆柱体积割补、圆锥表面积扇形、圆锥体积等底等高实验）与 19 道教材同步补充重点题，扩写相关小节正文。
- [x] 将圆柱/圆锥认识与表面积/体积推导合并到统一组件 `CylinderConeLab`（7 个标签页、按小节默认选中当前标签），新增教材素材例题加入 `coachDataP3.ts`（14 页交互精讲），正文不再重复堆叠同类典型题。

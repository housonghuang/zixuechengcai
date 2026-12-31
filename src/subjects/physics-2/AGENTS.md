# 物理（高一下）AGENTS.md

本文件适用于 `src/subjects/physics-2/` 下的高中物理必修第二册、必修第三册内容。修改该学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`physics-2`
- 年级学期：`g1s2`（高一下）
- 教材：人教版物理必修第二册、必修第三册（2019 版）
- 高考命题：广东省高考物理使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷，兼顾各地模拟题与名校期中期末常考题型。
- 对应入口：`src/subject-entries/g1s2-physics.ts`

---

## 目录结构

```
src/subjects/physics-2/
├─ index.ts                    # 学科元信息 + 章节 + 88 个动画/精讲 key 注册
├─ content.ts                  # 合并必修第二册（4 章 22 节）与必修第三册（5 章 22 节）正文
├─ contentEm.ts                # 必修第三册 5 章 22 节正文（p9-p13）
├─ emCoachData.ts              # 必修第三册 22 节 × 3 页精讲数据（66 个标签页）
├─ emExercises.ts              # 必修第三册练习（每节 10 题 + 每章 2 道多问综合）
├─ emUnitExercises.ts          # 必修第三册单元过关（每章 10 题）
├─ emMindmaps.ts               # 必修第三册章节导图（5 张）
├─ emLessonMindmaps.ts         # 必修第三册小节导图（22 张）
├─ emTags.ts                   # 必修第三册知识点标签
├─ emExerciseKit.ts            # 必修第三册题库构造辅助函数
├─ exercises.ts                # 基础题库（每节 4 题，难度 1）
├─ exercisesMore.ts            # 中档题库（每节 2 题，难度 2）
├─ exercisesHard.ts            # 拔高题（每节 1 题）+ 每章 2 道多问综合题
├─ exercisesCoach.ts           # 精讲例题配套题（33 题，全部带「重点题型」）
├─ exercisesCoachMore.ts       # 精讲扩充配套题（36 题，覆盖新增常考题型，全部带「重点题型」）
├─ exercisesExtra.ts           # 多选题与实验填空题（补齐整卷题型配比）
├─ unitExercises.ts            # 单元过关（每章 10 题：6 单选 + 2 多选 + 2 多问解答）
├─ tags.ts                     # 知识点标签（按小节继承）
├─ mindmaps.ts                 # 章节导图（4 张）
├─ lessonMindmaps.ts           # 小节导图（22 张）
└─ anim/
   ├─ physics2.css             # 动画/精讲通用样式与浅色主题覆盖（.p2-*）
   ├─ CoachPanel.vue           # 精讲例题通用面板（自测/提交/解析/自动分步播放+倍速/方法提炼 + SVG 插图插槽）
   ├─ ProjectileLab.vue        # 抛体运动动态演示（5 个模式，均可播放/暂停/重置/倍速）
   ├─ CircularLab.vue          # 圆周运动动态演示（5 个模式，均可播放/暂停/重置/倍速）
   ├─ GravitationLab.vue       # 万有引力与航天动态演示（6 个模式，均可播放/暂停/重置/倍速）
   ├─ EnergyLab.vue            # 机械能动态演示（6 个模式，均可播放/暂停/重置/倍速）
   ├─ ProjectileCoach.vue      # 抛体运动例题精讲（15 个标签页）
   ├─ CircularCoach.vue        # 圆周运动例题精讲（16 个标签页）
   ├─ GravitationCoach.vue     # 万有引力与航天例题精讲（18 个标签页）
   └─ EnergyCoach.vue          # 机械能例题精讲（19 个标签页）
```

---

## 章节与 lessonId

| chapterId | lessonId |
|---|---|
| `p5` 第五章 抛体运动 | `curve-motion`、`motion-composition`、`projectile-experiment`、`projectile-motion`、`projectile-comprehensive` |
| `p6` 第六章 圆周运动 | `circular-motion`、`centripetal-force`、`centripetal-acceleration`、`circular-applications`、`circular-comprehensive` |
| `p7` 第七章 万有引力与宇宙航行 | `planet-motion`、`gravitation`、`gravitation-achievements`、`spaceflight`、`relativity`、`gravitation-comprehensive` |
| `p8` 第八章 机械能守恒定律 | `work-power`、`gravitational-potential`、`kinetic-energy`、`mechanical-energy`、`mechanical-energy-experiment`、`energy-comprehensive` |
| `p9` 第九章 静电场及其应用 | `charge-conservation`、`coulomb-law`、`electric-field`、`electrostatic-applications` |
| `p10` 第十章 静电场中的能量 | `electric-potential-energy`、`potential-difference`、`capacitor`、`charged-particle-field` |
| `p11` 第十一章 电路及其应用 | `electric-current`、`resistance-law`、`series-parallel`、`resistance-measurement`、`multimeter` |
| `p12` 第十二章 电能 能量守恒定律 | `circuit-energy`、`closed-circuit-ohm`、`battery-experiment`、`energy-sustainability` |
| `p13` 第十三章 电磁感应与电磁波初步 | `magnetic-field`、`magnetic-flux`、`em-induction-intro`、`em-waves-intro`、`energy-quantization` |

- 每章最后一节为专题综合课，紧接该章最后一节教材内容之后（与高一上物理第四章专题的编排方式一致）。
- 必修第三册（p9-p13）22 节每节挂 `<lessonId>-demo`（`EmLab`）与 `<lessonId>-coach`（`EmCoach`），均通过 `props.lessonId` 取 3 个视角/标签页；小节 `anims` 显式列出这两个 key。

---

## 内容与题库规范

- 使用 Unicode 符号：`v₀`、`m/s²`、`Δx`、`θ`、`μ`、`ω`、`√`，不引入 LaTeX。
- 区分矢量与标量，涉及方向时写明（如“竖直向下”“指向圆心”）。
- 公式注明适用条件（匀变速直线运动、平抛、匀速圆周运动、万有引力提供向心力等）。
- `g` 默认 9.8 m/s²；题目指定取 10 时按题目。
- 计算题先写公式，再代入数据，最后带单位；多问解答题题干与答案均含 `（1）` 小问。
- 重点、易错、高考考点用 `> ⚠️` / `> 🎯` 标出，典型例题用 `> 📌` 指引到下方精讲。
- 题目来源只写“高考常考”“模拟题改编”“名校期中常考”等，不出现学校名称或具体考试名称。
- 每个小节正文、导图、标签、练习、动画五件套齐全；每章有章节导图、章节标签和 10 道单元过关题。
- 全部 559 道题（必修二小节练习 239 + 单元过关 40；必修三练习 230 + 单元过关 50）id 全局唯一；精讲配套题与多问综合题带 `重点题型` 标签。
- 整卷沿用物理规格 17 题 / 90 分钟 / 100 分（单选 8×4 + 多选 4×6 + 实验 2×10 + 计算 3×8），单元过关为 60 分 / 30 分钟小整卷（6 单选 + 2 多选 + 2 多问计算）。

---

## 动画与例题精讲

### 动态演示（22 个 key，4 个组件）

- `ProjectileLab.vue`：`curve-motion-demo`（合力与速度夹角）、`motion-composition-demo`（小船渡河最短时间/最短位移）、`projectile-experiment-demo`（频闪描迹与 Δy = gT²）、`projectile-motion-demo`（平抛）、`projectile-incline-demo`（落回斜面/垂直撞斜面切换）；5 个模式全部可播放、暂停、重置并切换倍速。
- `CircularLab.vue`：`circular-motion-demo`（参量与旋转动画）、`centripetal-force-demo`（圆锥摆）、`centripetal-acceleration-demo`（a 与 v 垂直，旋转动画）、`circular-applications-demo`（拱桥/凹桥/火车转弯/竖直面绳杆）、`circular-critical-demo`（转盘与圆筒临界）；5 个模式全部可播放、暂停、重置并切换倍速。
- `GravitationLab.vue`：`planet-motion-demo`（开普勒第二定律行星变速动画）、`gravitation-demo`（F = Gm₁m₂/r²）、`gravitation-achievements-demo`（M 与 ρ 随 r、T 变化）、`spaceflight-demo`（v、T 随轨道半径变化）、`relativity-demo`（尺缩与钟慢）、`gravitation-binary-demo`（双星半径与周期）；6 个模式全部可播放、暂停、重置并切换倍速。
- `EnergyLab.vue`：`work-power-demo`（W = Fl cosα）、`gravitational-potential-demo`（E_p = mgh）、`kinetic-energy-demo`（粗糙面滑行动能定理）、`mechanical-energy-demo`（机械能守恒）、`mechanical-energy-experiment-demo`（gh 与 ½v² 误差对比）、`energy-relation-demo`（传送带相对位移、Q、ΔE电）；6 个模式全部可播放、暂停、重置并切换倍速。

### 例题精讲（22 个 key，4 个组件，共 68 个常考题型标签页）

- `ProjectileCoach.vue`（15 页）：曲线运动轨迹与受力、速率变化与轨迹判断、小船渡河、绳联物体速度分解、合运动性质判断、平抛实验求初速度、频闪照片与抛出点判断、平抛基本规律与偏角、平抛落地速度与位移、斜抛运动射高与射程、平抛落回斜面、平抛垂直撞斜面、平抛临界（球网）、平抛轨迹图像、类平抛运动（光滑斜面）；key 为 `projectile-coach-curve / compose / experiment / basic / comprehensive`。
- `CircularCoach.vue`（16 页）：传动装置比较、圆周运动参量计算、自行车传动与钟表、圆锥摆向心力来源、水平转盘的向心力、圆锥筒内壁的向心力、向心加速度与传动、向心加速度图像、竖直面轻杆模型、拱形桥临界、火车转弯规定速度、凹形桥与超失重、圆筒内壁临界、圆周与平抛结合、转盘连接体临界、竖直圆综合（轻绳+能量）；key 为 `circular-coach-transmission / force / accel / life / comprehensive`。
- `GravitationCoach.vue`（18 页）：开普勒第三定律、面积定律与近日远日点、黄金代换与高空重力加速度、割补法求万有引力、重力与地球自转、黄金代换比质量、天体质量与密度、环绕法求天体密度、卫星运行参量比较、宇宙速度与第一宇宙速度、同步卫星与赤道物体、卫星变轨、相对论长度收缩、时间延缓与质能方程、双星模型、双星轨道半径与周期、卫星追及问题、近地卫星/同步卫星/赤道物体比较；key 为 `gravitation-coach-kepler / law / mass / space / relativity / comprehensive`。
- `EnergyCoach.vue`（19 页）：恒力做功与总功、摩擦力做功与摩擦生热、机车恒定功率启动、机车恒定加速度启动、弹性势能、重力做功与重力势能变化、重力势能图像、动能定理多过程、变力做功与 F-x 图像、曲线运动中的动能定理、连接体机械能守恒、单体机械能守恒（圆弧轨道）、弹簧系统机械能守恒、验证机械能守恒实验、实验数据处理与误差、摆球与光电门方案、传送带能量、板块模型摩擦生热、多过程能量守恒与弹簧；key 为 `energy-coach-work / potential / kinetic / conservation / experiment / comprehensive`。
- 每个小节挂 2~5 个标签页（不再只有 1 道例题），每个标签页均有自测选项、答案解析、可点击的分步解析、方法提炼与 SVG 受力/过程示意图；`CoachPanel.vue` 支持自动分步播放、上一步/下一步、重置与统一倍速（`PlaybackSpeedControl.vue` + `scalePlaybackDelta()`），切换标签页或卸载时清理 rAF；不配语音讲解（遵循新增例题默认不配语音的规则）。

---

## 整卷 / 单元过关 / 思维导图 / 当前状态

- 物理（高一下）：**9 章 44 节**（必修第二册 4 章 22 节 + 必修第三册 5 章 22 节），559 道题（练习 469 + 单元过关 90），88 个动画 key（必修二 44 个 + 必修三 22 个 `EmLab` 演示台 + 22 个 `EmCoach` 精讲，10 个组件，精讲共 134 个常考题型标签页）。
- 章节导图 9 张 + 小节导图 44 张。
- 单元过关：每章 10 题，含 2 道多问综合题，使用物理 60 分 / 30 分钟小整卷；整卷按物理 17 题 / 90 分钟 / 100 分生成。
- 已接入播放倍速：`ProjectileLab.vue`、`CircularLab.vue`、`GravitationLab.vue`、`EnergyLab.vue`（全部模式）与 `CoachPanel.vue`（全部精讲标签页的分步自动播放）均接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`，支持 `0.2× / 0.5× / 1× / 2×`，切换倍速立即生效。
- 浅色主题：`anim/physics2.css` 提供 `.app-root.theme-light .p2-*` 与 `.p2e-*` 覆盖；新增自定义类名需同步补覆盖。
- 必修第三册测试：`tests/unit/physics-2-em.test.ts`。

---

## Backlog（高一下物理专属）

- [x] 完成必修第二册 4 章 22 节正文、导图、标签。
- [x] 完成必修第三册 5 章 22 节正文、导图、标签、练习与单元过关（`EmLab` / `EmCoach` / `EmFigure`，`p2e-` 样式）。
- [x] 基础/中档/拔高/精讲/补充题库、每章 10 题单元过关与整卷组卷验证。
- [x] 4 个动态演示组件与 4 个例题精讲组件（32 个常考题型标签页）。
- [x] 必修第三册 22 节互动演示台与 66 个精讲标签页。
- [ ] 按需补充更多高考真题改编与语音讲解。

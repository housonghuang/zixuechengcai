# 物理（高一下）AGENTS.md

本文件适用于 `src/subjects/physics-2/` 下的高中物理必修第二册内容。修改该学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`physics-2`
- 年级学期：`g1s2`（高一下）
- 教材：人教版物理必修第二册（2019 版）
- 高考命题：广东省高考物理使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷，兼顾各地模拟题与名校期中期末常考题型。
- 对应入口：`src/subject-entries/g1s2-physics.ts`

---

## 目录结构

```
src/subjects/physics-2/
├─ index.ts                    # 学科元信息 + 章节 + 44 个动画/精讲 key 注册
├─ content.ts                  # 4 章 22 节正文（知识点总结、易错、高考常考、典型例题指引）
├─ exercises.ts                # 基础题库（每节 4 题，难度 1）
├─ exercisesMore.ts            # 中档题库（每节 2 题，难度 2）
├─ exercisesHard.ts            # 拔高题（每节 1 题）+ 每章 2 道多问综合题
├─ exercisesCoach.ts           # 精讲例题配套题（33 题，全部带「重点题型」）
├─ exercisesExtra.ts           # 多选题与实验填空题（补齐整卷题型配比）
├─ unitExercises.ts            # 单元过关（每章 10 题：6 单选 + 2 多选 + 2 多问解答）
├─ tags.ts                     # 知识点标签（按小节继承）
├─ mindmaps.ts                 # 章节导图（4 张）
├─ lessonMindmaps.ts           # 小节导图（22 张）
└─ anim/
   ├─ physics2.css             # 动画/精讲通用样式与浅色主题覆盖（.p2-*）
   ├─ CoachPanel.vue           # 精讲例题通用面板（自测/提交/解析/分步/方法提炼 + SVG 插图插槽）
   ├─ ProjectileLab.vue        # 抛体运动动态演示（5 个模式）
   ├─ CircularLab.vue          # 圆周运动动态演示（5 个模式）
   ├─ GravitationLab.vue       # 万有引力与航天动态演示（6 个模式）
   ├─ EnergyLab.vue            # 机械能动态演示（6 个模式）
   ├─ ProjectileCoach.vue      # 抛体运动例题精讲（8 个标签页）
   ├─ CircularCoach.vue        # 圆周运动例题精讲（8 个标签页）
   ├─ GravitationCoach.vue     # 万有引力与航天例题精讲（8 个标签页）
   └─ EnergyCoach.vue          # 机械能例题精讲（8 个标签页）
```

---

## 章节与 lessonId

| chapterId | lessonId |
|---|---|
| `p5` 第五章 抛体运动 | `curve-motion`、`motion-composition`、`projectile-experiment`、`projectile-motion`、`projectile-comprehensive` |
| `p6` 第六章 圆周运动 | `circular-motion`、`centripetal-force`、`centripetal-acceleration`、`circular-applications`、`circular-comprehensive` |
| `p7` 第七章 万有引力与宇宙航行 | `planet-motion`、`gravitation`、`gravitation-achievements`、`spaceflight`、`relativity`、`gravitation-comprehensive` |
| `p8` 第八章 机械能守恒定律 | `work-power`、`gravitational-potential`、`kinetic-energy`、`mechanical-energy`、`mechanical-energy-experiment`、`energy-comprehensive` |

- 每章最后一节为专题综合课，紧接该章最后一节教材内容之后（与高一上物理第四章专题的编排方式一致）。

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
- 全部 243 道题（小节练习 203 + 单元过关 40）id 全局唯一；精讲配套题与多问综合题带 `重点题型` 标签。
- 整卷沿用物理规格 17 题 / 90 分钟 / 100 分（单选 8×4 + 多选 4×6 + 实验 2×10 + 计算 3×8），单元过关为 60 分 / 30 分钟小整卷（6 单选 + 2 多选 + 2 多问计算）。

---

## 动画与例题精讲

### 动态演示（22 个 key，4 个组件）

- `ProjectileLab.vue`：`curve-motion-demo`（合力与速度夹角）、`motion-composition-demo`（小船渡河最短时间/最短位移）、`projectile-experiment-demo`（频闪描迹与 Δy = gT²）、`projectile-motion-demo`（平抛播放动画，接入 `PlaybackSpeedControl` + `scalePlaybackDelta`）、`projectile-incline-demo`（落回斜面/垂直撞斜面切换）。
- `CircularLab.vue`：`circular-motion-demo`（参量与旋转动画）、`centripetal-force-demo`（圆锥摆）、`centripetal-acceleration-demo`（a 与 v 垂直，旋转动画）、`circular-applications-demo`（拱桥/凹桥/火车转弯/竖直面绳杆）、`circular-critical-demo`（转盘与圆筒临界）。
- `GravitationLab.vue`：`planet-motion-demo`（开普勒第二定律行星变速动画，接入倍速）、`gravitation-demo`（F = Gm₁m₂/r²）、`gravitation-achievements-demo`（M 与 ρ 随 r、T 变化）、`spaceflight-demo`（v、T 随轨道半径变化）、`relativity-demo`（尺缩与钟慢）、`gravitation-binary-demo`（双星半径与周期）。
- `EnergyLab.vue`：`work-power-demo`（W = Fl cosα）、`gravitational-potential-demo`（E_p = mgh）、`kinetic-energy-demo`（粗糙面滑行动能定理）、`mechanical-energy-demo`（机械能守恒）、`mechanical-energy-experiment-demo`（gh 与 ½v² 误差对比）、`energy-relation-demo`（传送带相对位移、Q、ΔE电）。

### 例题精讲（22 个 key，4 个组件，共 32 个常考题型标签页）

- `ProjectileCoach.vue`：曲线运动轨迹与受力、小船渡河、绳联物体速度分解、平抛实验求初速度、平抛基本规律与偏角、平抛落回斜面、平抛临界（球网）、平抛轨迹图像；key 为 `projectile-coach-curve / compose / experiment / basic / comprehensive`（通过 `initialTab` + `only` 按小节显示对应标签页）。
- `CircularCoach.vue`：传动装置比较、圆周运动参量计算、圆锥摆向心力来源、向心加速度与传动、竖直面轻杆模型、圆筒内壁临界、拱形桥临界、圆周与平抛结合；key 为 `circular-coach-transmission / force / accel / life / comprehensive`。
- `GravitationCoach.vue`：开普勒第三定律、黄金代换与高空重力加速度、黄金代换比质量、天体质量与密度、卫星运行参量比较、同步卫星与赤道物体、双星模型、相对论长度收缩；key 为 `gravitation-coach-kepler / law / mass / space / relativity / comprehensive`。
- `EnergyCoach.vue`：恒力做功与总功、机车启动、弹性势能、动能定理多过程、曲线运动中的动能定理、连接体机械能守恒、验证机械能守恒实验、传送带能量；key 为 `energy-coach-work / potential / kinetic / conservation / experiment / comprehensive`。
- 每个标签页均有自测选项、答案解析、可点击的分步解析、方法提炼与 SVG 受力/过程示意图；不配语音讲解（遵循新增例题默认不配语音的规则）。

---

## 整卷 / 单元过关 / 思维导图 / 当前状态

- 物理（高一下）：**4 章 22 节**，243 道题（小节练习 203 + 单元过关 40），44 个动画 key（22 个动态演示 + 22 个精讲注册 key，8 个组件）。
- 章节导图 4 张 + 小节导图 22 张。
- 单元过关：每章 10 题，含 2 道多问综合题，使用物理 60 分 / 30 分钟小整卷；整卷按物理 17 题 / 90 分钟 / 100 分生成。
- 已接入播放倍速：`ProjectileLab.vue`、`CircularLab.vue`、`GravitationLab.vue`（连续播放模式均接入 `PlaybackSpeedControl.vue` + `scalePlaybackDelta()`）。
- 浅色主题：`anim/physics2.css` 提供 `.app-root.theme-light .p2-*` 覆盖；新增自定义类名需同步补覆盖。

---

## Backlog（高一下物理专属）

- [x] 完成必修第二册 4 章 22 节正文、导图、标签。
- [x] 基础/中档/拔高/精讲/补充题库、每章 10 题单元过关与整卷组卷验证。
- [x] 4 个动态演示组件与 4 个例题精讲组件（32 个常考题型标签页）。
- [ ] 按需补充更多高考真题改编与语音讲解。

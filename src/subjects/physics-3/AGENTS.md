# 高二上物理（选择性必修第一册）AGENTS.md

本文件适用于 `src/subjects/physics-3/` 下的高中物理选择性必修第一册内容。修改该学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`physics-3`
- 年级学期：`g2s1`（高二上）
- 教材：人教版高中物理选择性必修第一册
- 高考命题：广东省高考物理使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。
- 对应入口：`src/subject-entries/g2s1-physics.ts`
- 物理正文与题目用 Unicode 符号（`Δ`、`λ`、`θ`、`μ`、`√`、`×` 等），不使用 LaTeX。

---

## 目录结构

```
src/subjects/physics-3/
├─ index.ts                    # 学科元信息 + 章节 + 动画/题库注册
├─ contentCh1.ts               # 第一章 动量守恒定律（7 节）
├─ contentCh2.ts               # 第二章 机械振动（7 节）
├─ contentCh3.ts               # 第三章 机械波（6 节）
├─ contentCh4.ts               # 第四章 光（7 节）
├─ content.ts                  # 合并四章正文
├─ exercises.ts                # 基础题（每节 4 题，难度 1）
├─ exercisesMore.ts            # 中档题（每节 2 题；实验节各加 1 题填空）
├─ exercisesHard.ts            # 拔高题（每节 1 题 + 每章多问综合题）
├─ exercisesCoach.ts           # 精讲配套题（每节 3 题，重点题型）
├─ unitExercises.ts            # 每章 10 道单元过关题
├─ exerciseKit.ts              # 题库构造辅助函数
├─ mindmaps.ts                 # 章节导图（4 张）
├─ lessonMindmaps.ts           # 小节导图（27 张）
├─ tags.ts                     # 知识点标签
└─ anim/                       # 动画与精讲
   ├─ physics3.css             # 演示台/精讲/示意图样式与浅色主题覆盖
   ├─ coachKit.ts              # 精讲标签页数据结构与构造函数
   ├─ coachDataCh1.ts          # 第一章 7 节 × 3 页精讲数据
   ├─ coachDataCh2.ts          # 第二章 7 节 × 3 页精讲数据
   ├─ coachDataCh3.ts          # 第三章 6 节 × 3 页精讲数据
   ├─ coachDataCh4.ts          # 第四章 7 节 × 3 页精讲数据
   ├─ coachData.ts             # 合并 27 节共 81 页精讲数据
   ├─ CoachFigure.vue          # 随步骤/滑块变化的动态 SVG 示意图
   ├─ Physics3Coach.vue        # 通用例题精讲（自测、分步播放、倍速控制）
   ├─ Physics3Lab.vue          # 互动演示台（多视角切换、参数滑块、播放/倍速）
   └─ CoachPanel.vue           # 通用精讲面板（保留组件）
```

---

## 章节与 lessonId

| chapterId | 章节 | lessonId |
|---|---|---|
| `p10` | 第一章 动量守恒定律 | `momentum`、`impulse-momentum`、`momentum-conservation`、`momentum-experiment`、`collisions`、`recoil-rocket`、`momentum-energy`（专题：动量与能量综合应用） |
| `p11` | 第二章 机械振动 | `shm-basics`、`shm-description`、`shm-force-energy`、`pendulum`、`pendulum-experiment`、`forced-resonance`、`oscillation-comprehensive`（专题：机械振动综合应用） |
| `p12` | 第三章 机械波 | `wave-formation`、`wave-description`、`wave-phenomena`、`wave-interference`、`doppler`、`wave-comprehensive`（专题：机械波综合应用） |
| `p13` | 第四章 光 | `refraction`、`total-reflection`、`light-interference`、`double-slit-experiment`、`light-diffraction`、`polarization-laser`、`optics-comprehensive`（专题：几何光学与光的波动性综合） |

---

## 内容与题库规模

- 4 章 27 节，共 321 题：练习 281 题（基础 108 + 中档 57 + 拔高 35 + 重点题型 81） + 单元过关 40 题（每章 10 题：6 单选 + 2 多选 + 2 多问综合）。
- 每节正文均包含知识梳理、合并后的 `### 典型题型与典型例题`、`> ⚠️ 易错`、`> 📌 典型例题`、`> 🎯 高考常考`。
- 整卷：17 题 / 90 分钟（单选 8×4 + 多选 4×6 + 实验 2×10 + 计算 3×8）；单元过关小整卷：10 题 / 60 分 / 30 分钟。
- 实验题自动从 `PHYSICS_EXPERIMENT_LESSONS` 的 `momentum-experiment`、`pendulum-experiment`、`double-slit-experiment` 中抽题。

---

## 动画与精讲约定

- 每节挂 2 个动画 key：`<lessonId>-demo`（互动演示台 `Physics3Lab`）与 `<lessonId>-coach`（例题精讲 `Physics3Coach`），共 54 个动画 key。
- 两个组件均通过 `props.lessonId` 从 `coachTabs` 取出本节 3 个标签页/视角；`Physics3Coach` 支持自测判对错（含多选）、标签页切换、上一步/下一步、自动分步播放与 `0.2× / 0.5× / 1× / 2×` 倍速；`Physics3Lab` 支持视角切换、参数滑块、播放/暂停/重置与倍速。
- rAF 统一用 `scalePlaybackDelta()`，切换小节/标签或卸载时清理；按钮复用 `.p3-btn`，倍速控件复用 `PlaybackSpeedControl.vue`。
- `CoachFigure.vue` 按 `visual.kind + visual.mode` 渲染示意图：
  - `momentum`：`p-vector` / `delta-p` / `impulse` / `buffer` / `two-body` / `elastic` / `inelastic` / `human-boat` / `experiment` / `rocket` / `bullet` / `spring-blocks` / `board` / `arc-cart`
  - `oscillation`：`spring-shm` / `xt-graph` / `energy` / `pendulum` / `g-exp` / `t2-l` / `resonance` / `vertical-spring`
  - `wave`：`wave-sine` / `wave-pairs` / `wave-refract` / `wave-diffract` / `wave-interfere` / `doppler`
  - `optics`：`refraction` / `tir` / `double-slit` / `thin-film` / `diffraction-slit` / `polarization` / `dispersion`
- 样式类前缀统一为 `p3-`，深色默认与 `.app-root.theme-light` 浅色覆盖都写在 `anim/physics3.css`，不往 `src/theme-light.css` 追加学科专属规则。
- 测试：`tests/unit/physics-3-content.test.ts`、`tests/unit/physics-3-coach.test.ts`、`tests/unit/physics-3-anim.test.ts`。

---

## 当前状态

- 4 章 27 节，321 题（练习 281 + 单元过关 40，含 17 道拔高多问综合题、81 道重点题型），54 个动画 key（27 个互动演示台 + 27 个例题精讲，共 81 页精讲），4 张章节导图 + 27 张小节导图；内部 id `physics-3`，入口 `src/subject-entries/g2s1-physics.ts`。

# 高二下物理（选择性必修第二册、第三册）AGENTS.md

本文件适用于 `src/subjects/physics-4/` 下的高中物理选择性必修第二册、第三册内容。修改该学科前请先阅读本文件；跨学科通用规则见根目录 `AGENTS.md`。

- 学科内部 id：`physics-4`
- 年级学期：`g2s2`（高二下）
- 教材：人教版高中物理选择性必修第二册、选择性必修第三册
- 高考命题：广东省高考物理使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。
- 对应入口：`src/subject-entries/g2s2-physics.ts`
- 物理正文与题目用 Unicode 符号（`Δ`、`λ`、`θ`、`μ`、`√`、`×` 等），不使用 LaTeX。

---

## 目录结构

```
src/subjects/physics-4/
├─ index.ts                    # 学科元信息 + 章节 + 82 个动画/精讲 key 注册
├─ content.ts                  # 合并选必二、选必三正文
├─ contentS2.ts                # 选择性必修第二册 5 章 19 节（s1-s5）
├─ contentS3.ts                # 选择性必修第三册 5 章 22 节（t1-t5）
├─ coachDataS2.ts              # 选必二 19 节 × 3 页精讲数据（57 个标签页）
├─ coachDataS3.ts              # 选必三 22 节 × 3 页精讲数据（66 个标签页）
├─ exercisesS2.ts              # 选必二练习（每节 10 题 + 每章 2 道多问综合，共 200 题）
├─ exercisesS3.ts              # 选必三练习（每节 10 题 + 每章 2 道多问综合 + 油膜法实验 1 道填空，共 231 题）
├─ unitExercisesS2.ts          # 选必二单元过关（每章 10 题，共 50 题）
├─ unitExercisesS3.ts          # 选必三单元过关（每章 10 题，共 50 题）
├─ unitExercises.ts            # 合并 s1-s5、t1-t5 单元过关
├─ mindmapsS2.ts / mindmapsS3.ts          # 章节导图（各 5 张）
├─ lessonMindmapsS2.ts / lessonMindmapsS3.ts  # 小节导图（19 + 22 张）
├─ tagsS2.ts / tagsS3.ts       # 知识点标签
├─ exerciseKit.ts              # 题库构造辅助函数
└─ anim/
   ├─ physics4.css             # 演示台/精讲/示意图样式与浅色主题覆盖（.p4-*）
   ├─ coachKit.ts              # 精讲标签页数据结构（kind: 'em' | 'thermal'）
   ├─ coachData.ts             # 合并 41 节共 123 页精讲数据
   ├─ CoachFigure.vue          # 随步骤/滑块变化的动态 SVG 示意图
   ├─ Physics4Coach.vue        # 通用例题精讲（自测、分步播放、倍速控制）
   └─ Physics4Lab.vue          # 互动演示台（多视角切换、参数滑块、播放/倍速）
```

---

## 章节与 lessonId

| chapterId | 章节 | lessonId |
|---|---|---|
| `s1` | 第一章 安培力与洛伦兹力 | `ampere-force`、`lorentz-force`、`charged-particle-magnetic`、`magnetic-applications` |
| `s2` | 第二章 电磁感应 | `lentz-law`、`faraday-law`、`self-induction`、`eddy-current` |
| `s3` | 第三章 交变电流 | `ac-generation`、`ac-description`、`transformer`、`power-transmission` |
| `s4` | 第四章 电磁振荡与电磁波 | `em-oscillation`、`em-wave`、`radio-wave`、`em-spectrum` |
| `s5` | 第五章 传感器 | `sensor-basics`、`sensor-components`、`sensor-automation` |
| `t1` | 第一章 分子动理论 | `molecular-theory`、`oil-film-experiment`、`molecular-velocity`、`molecular-energy` |
| `t2` | 第二章 气体、固体和液体 | `temperature-scale`、`gas-isothermal`、`gas-laws`、`solid`、`liquid` |
| `t3` | 第三章 热力学定律 | `internal-energy-change`、`thermodynamic-second-law`、`thermo-energy-conservation` |
| `t4` | 第四章 原子结构和波粒二象性 | `blackbody-radiation`、`photoelectric-effect`、`atomic-structure`、`hydrogen-atom`、`matter-wave` |
| `t5` | 第五章 原子核 | `nucleus-composition`、`radioactive-decay`、`binding-energy`、`fission-fusion`、`elementary-particles` |

---

## 内容与题库规模

- 10 章 41 节（选必二 5 章 19 节 + 选必三 5 章 22 节），共 531 题：练习 431 题（选必二 200 + 选必三 231）+ 单元过关 100 题（每章 10 题：6 单选 + 2 多选 + 2 多问综合），含 164 道重点题型、20 道章末多问综合题。
- 每节正文均包含知识梳理、合并后的 `### 典型题型与典型例题`、`> ⚠️ 易错`、`> 📌 典型例题`、`> 🎯 高考常考`。
- 整卷：17 题 / 90 分钟（物理规格，单选 8×4 + 多选 4×6 + 实验 2×10 + 计算 3×8）；单元过关小整卷：10 题 / 60 分 / 30 分钟。
- 实验题自动从 `PHYSICS_EXPERIMENT_LESSONS` 的 `oil-film-experiment` 等中抽题；选必三 `oil-film-experiment` 额外带 1 道 d2 填空（`oil-film-experiment-8`）以保证整卷实验题配比。

---

## 动画与精讲约定

- 每节挂 2 个动画 key：`<lessonId>-demo`（互动演示台 `Physics4Lab`）与 `<lessonId>-coach`（例题精讲 `Physics4Coach`），共 82 个动画 key。
- 两个组件均通过 `props.lessonId` 从 `coachTabs` 取出本节 3 个标签页/视角；`Physics4Coach` 支持自测判对错（含多选）、标签页切换、上一步/下一步、自动分步播放与 `0.2× / 0.5× / 1× / 2×` 倍速；`Physics4Lab` 支持视角切换、参数滑块、播放/暂停/重置与倍速。
- rAF 统一用 `scalePlaybackDelta()`，切换小节/标签或卸载时清理；倍速控件复用 `PlaybackSpeedControl.vue`。
- `CoachFigure.vue` 按 `visual.kind + visual.mode` 渲染示意图：
  - `em`：`ampere` / `lorentz` / `circle-magnetic` / `mass-spec` / `cyclotron` / `lentz` / `faraday` / `self-induction` / `eddy` / `ac-gen` / `ac-graph` / `transformer` / `transmission` / `em-oscillation` / `em-wave` / `radio` / `em-spectrum` / `sensor` / `sensor-auto`
  - `thermal`：`molecular` / `oil-film` / `velocity-dist` / `internal-energy` / `thermometer` / `isothermal` / `gas-laws` / `solid` / `liquid` / `work-heat` / `second-law` / `energy-thermo` / `blackbody` / `photoelectric` / `atomic-structure` / `hydrogen-atom` / `matter-wave` / `nucleus` / `decay` / `binding-energy` / `fission-fusion` / `elementary`
- 样式类前缀统一为 `p4-`，深色默认与 `.app-root.theme-light` 浅色覆盖都写在 `anim/physics4.css`，不往 `src/theme-light.css` 追加学科专属规则。
- 测试：`tests/unit/physics-4-content.test.ts`、`tests/unit/physics-4-anim.test.ts`。

---

## 当前状态

- 10 章 41 节，531 题（练习 431 + 单元过关 100，含 164 道重点题型），82 个动画 key（41 个互动演示台 + 41 个例题精讲，共 123 页精讲），10 张章节导图 + 41 张小节导图；内部 id `physics-4`，入口 `src/subject-entries/g2s2-physics.ts`。

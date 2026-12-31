# 化学（高二上）AGENTS.md

本文件适用于 `src/subjects/chemistry-3/` 下的高中化学选择性必修第一册内容。修改前请先阅读根目录 `AGENTS.md` 与 `src/subjects/chemistry/AGENTS.md`（铁三角标准）。

- 学科内部 id：`chemistry-3`
- 学科显示名称：化学
- 年级学期：`g2s1`（高二上）
- 教材：人教版化学选择性必修第一册（化学反应原理）
- 高考命题：广东省高考化学使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。
- 入口：`src/subject-entries/g2s1-chemistry.ts`

## 目录结构

```
src/subjects/chemistry-3/
├─ index.ts            # Subject 注册、动画注册、章节/练习题合并
├─ kit.ts              # 精简题库/精讲构建工具（与 chemistry-4 共用）
├─ content.ts          # 汇总 contentCh1 ~ contentCh4
├─ contentCh1.ts ~ contentCh4.ts  # 4 章 14 节正文
├─ banksCh1.ts ~ banksCh4.ts      # 每节 LessonBank + 每章 unit/comp 题
├─ exercises.ts        # 展开为带唯一 id 的练习题、单元过关与综合题
├─ tags.ts             # 知识点标签（按小节/章节继承）
├─ mindmaps.ts         # 章节导图与小节导图
└─ anim/
   ├─ coachData.ts     # 14 节 × 4 页 = 56 页精讲数据
   ├─ labData.ts       # 14 节实验台配置（energy/rate/solution/cell）
   ├─ Chem3Lab.vue     # 通用交互实验台（rAF + PlaybackSpeedControl + 倍速）
   └─ chemistry3.css   # 深色默认与 .app-root.theme-light 浅色覆盖
```

## 章节与 lessonId

| chapterId | lessonId | 标题 |
|---|---|---|
| `c1` | `reaction-heat` | 反应热与焓变 |
| `c1` | `thermochemical` | 热化学方程式 |
| `c1` | `hess-law` | 盖斯定律与反应热的计算 |
| `c2` | `reaction-rate` | 化学反应速率 |
| `c2` | `chemical-equilibrium` | 化学平衡状态与平衡常数 |
| `c2` | `equilibrium-shift` | 化学平衡的移动 |
| `c2` | `industrial-synthesis` | 化学反应的方向与工业合成氨 |
| `c3` | `ionization-balance` | 电离平衡 |
| `c3` | `water-ph` | 水的电离和溶液的 pH |
| `c3` | `salt-hydrolysis` | 盐类的水解 |
| `c3` | `precipitation-balance` | 沉淀溶解平衡 |
| `c4` | `primary-cell` | 原电池 |
| `c4` | `electrolysis` | 电解池 |
| `c4` | `metal-protection` | 金属的腐蚀与防护 |

## 内容与题目约定

- 每节正文 ≥ 1200 字，包含编号知识点、对比/总结、`### 典型题型与典型例题`、`> ⚠️ 易错`、`> 🎯 高考常考`、`> 📌 例题精讲`；化学式用 Unicode 上下标，不使用 LaTeX。
- `LessonBank`：`b` 基础 6 题 + `c` 精讲配套 4 题（带 `重点题型`）+ `h` 1 道可自动判分填空/解答 → 每节 11 题。
- 每章 `unit` 8 题（4 单选 + 2 填空 + 2 可自动判分解答）+ `comp` 2 道多问综合（`O()`，`autoGradable: false`，带 `重点题型`）。
- 每节 4 页精讲（`ChemCoach` 复用化学通用组件，数据由 `buildCoachMap` 生成）。
- 每节至少 1 个专属交互实验台 `<lessonId>-lab`，另有 `<lessonId>-coach`；动画用 `defineAsyncComponent` 懒加载。
- 支持播放的动画必须使用 `PlaybackSpeedControl` 与 `scalePlaybackDelta()`，卸载/切换时清理 rAF。

## 当前状态

- 4 章 14 节，共 14 × 11 + 4 × 10 = 194 题（练习 154 + 单元过关 32 + 综合 8）。
- 14 个实验台动画 + 14 个精讲入口（56 页）。
- 整卷：选择 → 非选择，15 题，75 分钟；单元过关 2 个分区，30 分钟。
- 测试：`tests/unit/chemistry-3-content.test.ts`。

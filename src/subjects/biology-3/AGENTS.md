# 生物（高二上）AGENTS.md

本文件适用于 `src/subjects/biology-3/` 下的高中生物选择性必修第一册内容。修改前请先阅读根目录 `AGENTS.md` 与 `src/subjects/biology/AGENTS.md`（铁三角标准）。

- 学科内部 id：`biology-3`
- 学科显示名称：生物
- 年级学期：`g2s1`（高二上）
- 教材：人教版生物选择性必修第一册《稳态与调节》
- 高考命题：广东省高考生物使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。
- 入口：`src/subject-entries/g2s1-biology.ts`

## 目录结构

```
src/subjects/biology-3/
├─ index.ts            # Subject 注册、动画注册、章节/练习题合并
├─ kit.ts              # 精简题库/精讲构建工具（与 biology-4 共用）
├─ content.ts          # 汇总 contentCh1 ~ contentCh5
├─ contentCh1.ts ~ contentCh5.ts  # 5 章 18 节正文
├─ banksCh1.ts ~ banksCh5.ts      # 每节 LessonBank + 每章 unit/comp 题
├─ exercises.ts        # 展开为带唯一 id 的练习题、单元过关与综合题
├─ tags.ts             # 知识点标签（按小节/章节继承）
├─ mindmaps.ts         # 章节导图与小节导图
└─ anim/
   ├─ coachData.ts     # 18 节 × 4 页 = 72 页精讲数据
   ├─ labData.ts       # 18 节实验台配置（energy/rate/solution/cell）
   ├─ Bio3Lab.vue      # 通用交互实验台（rAF + PlaybackSpeedControl + 倍速）
   └─ biology3.css     # 深色默认与 .app-root.theme-light 浅色覆盖
```

## 章节与 lessonId

| chapterId | lessonId | 标题 |
|---|---|---|
| `b1` | `cell-environment` | 细胞生活的环境 |
| `b1` | `homeostasis` | 内环境的稳态 |
| `b2` | `nervous-basis` | 神经调节的结构基础 |
| `b2` | `reflex-arc` | 神经调节的基本方式 |
| `b2` | `nerve-impulse` | 神经冲动的产生和传导 |
| `b2` | `nervous-hierarchy` | 神经系统的分级调节 |
| `b2` | `brain-functions` | 人脑的高级功能 |
| `b3` | `hormones-endocrine` | 激素与内分泌系统 |
| `b3` | `hormone-regulation` | 激素调节的过程 |
| `b3` | `humoral-nervous` | 体液调节与神经调节的关系 |
| `b4` | `immune-system` | 免疫系统的组成和功能 |
| `b4` | `specific-immunity` | 特异性免疫 |
| `b4` | `immune-disorders` | 免疫失调 |
| `b4` | `immune-application` | 免疫学的应用 |
| `b5` | `auxin` | 植物生长素 |
| `b5` | `other-hormones` | 其他植物激素 |
| `b5` | `growth-regulators` | 植物生长调节剂的应用 |
| `b5` | `environmental-signals` | 环境因素参与调节植物的生命活动 |

## 内容与题目约定

- 每节正文 ≥ 1200 字，包含编号知识点、对比/总结、`### 典型题型与典型例题`、`> ⚠️ 易错`、`> 🎯 高考常考`、`> 📌 例题精讲`；生物学术语用 Unicode 上下标（CO₂、K⁺、Ca²⁺、葡萄糖等），不使用 LaTeX。
- `LessonBank`：`b` 4 基础 + `e` 2 中档 + `c` 4 精讲配套（带 `重点题型`）+ `h` 1 道可自动判分填空/解答 → 每节 11 题。
- 每章 `unit` 8 题（4 单选 + 2 填空 + 2 可自动判分解答）+ `comp` 2 道多问综合（`O()`，`autoGradable: false`，带 `重点题型`）。
- 每节 4 页精讲（复用 `biology-2/anim/BioCoach.vue`，通过 `tabs` 传入 `buildCoachMap` 生成的数据，`variant: 'bio3-coach'`）。
- 每节至少 1 个专属交互实验台 `<lessonId>-lab`，另有 `<lessonId>-coach`；动画用 `defineAsyncComponent` 懒加载。
- 支持播放的动画必须使用 `PlaybackSpeedControl` 与 `scalePlaybackDelta()`，卸载/切换时清理 rAF。

## 当前状态

- 5 章 18 节，共 18 × 11 + 5 × 10 = 248 题（练习 198 + 单元过关 40 + 综合 10）。
- 18 个实验台动画 + 18 个精讲入口（72 页）。
- 整卷：单选 → 非选择，16 题，75 分钟；单元过关 2 个分区，30 分钟。
- 测试：`tests/unit/biology-3-content.test.ts`。

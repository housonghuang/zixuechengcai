# 生物（高二下）AGENTS.md

本文件适用于 `src/subjects/biology-4/` 下的高中生物选择性必修第二册、第三册内容。修改前请先阅读根目录 `AGENTS.md` 与 `src/subjects/biology/AGENTS.md`（铁三角标准）。

- 学科内部 id：`biology-4`
- 学科显示名称：生物
- 年级学期：`g2s2`（高二下）
- 教材：人教版生物选择性必修第二册《生物与环境》、选择性必修第三册《生物技术与工程》
- 高考命题：广东省高考生物使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。
- 入口：`src/subject-entries/g2s2-biology.ts`
- 题库/精讲构建工具复用 `src/subjects/biology-3/kit.ts`。

## 目录结构

```
src/subjects/biology-4/
├─ index.ts            # Subject 注册、动画注册、章节/练习题合并
├─ content.ts          # 汇总 8 章正文
├─ contentS1.ts ~ contentS4.ts    # 选择性必修二：e1 种群、e2 群落、e3 生态系统、e4 人与环境
├─ contentS5.ts ~ contentS8.ts    # 选择性必修三：t1 发酵工程、t2 细胞工程、t3 基因工程、t4 安全性与伦理
├─ banksS1.ts ~ banksS8.ts        # 每节 LessonBank（b 4 + e 2 + c 4 + h 1）+ 每章 unit/comp 题
├─ exercises.ts        # 展开为带唯一 id 的练习题、单元过关与综合题
├─ tags.ts             # 知识点标签
├─ mindmaps.ts         # 章节导图与小节导图
└─ anim/
   ├─ coachData.ts     # 27 节 × 4 页 = 108 页精讲数据
   ├─ labData.ts       # 27 节实验台配置（energy/rate/solution/cell）
   ├─ Bio4Lab.vue      # 通用交互实验台（rAF + PlaybackSpeedControl + 倍速）
   └─ biology4.css     # 深色默认与 .app-root.theme-light 浅色覆盖
```

## 章节与 lessonId

| chapterId | lessonId | 标题 |
|---|---|---|
| `e1` | `population-features` | 种群的数量特征 |
| `e1` | `population-dynamics` | 种群数量的变化 |
| `e1` | `population-factors` | 影响种群数量变化的因素 |
| `e2` | `community-structure` | 群落的结构 |
| `e2` | `community-types` | 群落的主要类型 |
| `e2` | `community-succession` | 群落的演替 |
| `e3` | `ecosystem-structure` | 生态系统的结构 |
| `e3` | `energy-flow` | 生态系统的能量流动 |
| `e3` | `matter-cycle` | 生态系统的物质循环 |
| `e3` | `information-transfer` | 生态系统的信息传递 |
| `e3` | `ecosystem-stability` | 生态系统的稳定性 |
| `e4` | `human-impact` | 人类活动对生态环境的影响 |
| `e4` | `biodiversity` | 生物多样性及其保护 |
| `e4` | `ecological-engineering` | 生态工程 |
| `t1` | `traditional-fermentation` | 传统发酵技术的应用 |
| `t1` | `microbe-culture` | 微生物的培养技术及应用 |
| `t1` | `fermentation-engineering` | 发酵工程及其应用 |
| `t2` | `plant-cell-engineering` | 植物细胞工程 |
| `t2` | `animal-cell-engineering` | 动物细胞工程 |
| `t2` | `embryo-engineering` | 胚胎工程 |
| `t3` | `recombinant-tools` | 重组DNA技术的基本工具 |
| `t3` | `gene-engineering-steps` | 基因工程的基本操作程序 |
| `t3` | `gene-engineering-apps` | 基因工程的应用 |
| `t3` | `protein-engineering` | 蛋白质工程的原理和应用 |
| `t4` | `gmo-safety` | 转基因产品的安全性 |
| `t4` | `reproductive-cloning` | 关注生殖性克隆人 |
| `t4` | `bioweapon-ban` | 禁止生物武器 |

## 内容与题目约定

- 每节正文 ≥ 1200 字，包含编号知识点、对比表格、`### 典型题型与典型例题`、`> ⚠️ 易错`、`> 🎯 高考常考`、`> 📌 例题精讲`；生物学术语用 Unicode 上下标，不使用 LaTeX。
- `LessonBank`：`b` 4 基础 + `e` 2 中档 + `c` 4 精讲配套（带 `重点题型`）+ `h` 1 道可自动判分填空/解答 → 每节 11 题。
- 每章 `unit` 8 题（4 单选 + 2 填空 + 2 可自动判分解答）+ `comp` 2 道多问综合（`O()`，`autoGradable: false`，带 `重点题型`）。
- 每节 4 页精讲（复用 `biology-2/anim/BioCoach.vue`，通过 `tabs` 传入 `buildCoachMap` 生成的数据，`variant: 'bio4-coach'`）。
- 每节至少 1 个专属交互实验台 `<lessonId>-lab`，另有 `<lessonId>-coach`；动画用 `defineAsyncComponent` 懒加载。
- 支持播放的动画必须使用 `PlaybackSpeedControl` 与 `scalePlaybackDelta()`，卸载/切换时清理 rAF；浅色覆盖在 `biology4.css`。

## 当前状态

- 8 章 27 节，共 27 × 11 + 8 × 10 = 377 题（练习 297 + 单元过关 64 + 综合 16）。
- 27 个实验台动画 + 27 个精讲入口（108 页）。
- 整卷：单选 → 非选择，16 题，75 分钟；单元过关 2 个分区，30 分钟。
- 测试：`tests/unit/biology-4-content.test.ts`。

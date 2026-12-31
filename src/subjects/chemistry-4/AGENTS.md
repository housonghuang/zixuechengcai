# 化学（高二下）AGENTS.md

本文件适用于 `src/subjects/chemistry-4/` 下的高中化学选择性必修第二册、第三册内容。修改前请先阅读根目录 `AGENTS.md` 与 `src/subjects/chemistry/AGENTS.md`（铁三角标准）。

- 学科内部 id：`chemistry-4`
- 学科显示名称：化学
- 年级学期：`g2s2`（高二下）
- 教材：人教版化学选择性必修第二册《物质结构与性质》、选择性必修第三册《有机化学基础》
- 高考命题：广东省高考化学使用广东卷；编写、改编高考题型与“高考常考”时优先参考广东卷。
- 入口：`src/subject-entries/g2s2-chemistry.ts`
- 题库/精讲构建工具复用 `src/subjects/chemistry-3/kit.ts`。

## 目录结构

```
src/subjects/chemistry-4/
├─ index.ts            # Subject 注册、动画注册、章节/练习题合并
├─ content.ts          # 汇总 8 章正文
├─ contentSelect2.ts   # 选择性必修二：s1 原子结构、s2 分子结构、s3 晶体结构
├─ contentOrg.ts       # 选择性必修三：s4 有机结构研究方法、s5 烃、s6 烃的衍生物
├─ contentBio.ts       # 选择性必修三：s7 生物大分子、s8 合成高分子
├─ banksS1.ts ~ banksS8.ts  # 每节 LessonBank（b 4 + e 2 + c 4 + h 1）+ 每章 unit/comp 题
├─ exercises.ts        # 展开为带唯一 id 的练习题、单元过关与综合题
├─ tags.ts             # 知识点标签
├─ mindmaps.ts         # 章节导图与小节导图
└─ anim/
   ├─ coachData.ts     # 19 节 × 4 页 = 76 页精讲数据
   ├─ labData.ts       # 19 节实验台配置（atom/bond/crystal/organic）
   ├─ Chem4Lab.vue     # 通用交互实验台（rAF + PlaybackSpeedControl + 倍速）
   └─ chemistry4.css   # 深色默认与 .app-root.theme-light 浅色覆盖
```

## 章节与 lessonId

| chapterId | lessonId | 标题 |
|---|---|---|
| `s1` | `atomic-structure` | 原子结构 |
| `s1` | `periodic-properties` | 原子结构与元素的性质 |
| `s2` | `covalent-bond` | 共价键 |
| `s2` | `molecular-shape` | 分子的空间结构 |
| `s2` | `molecular-properties` | 分子结构与物质的性质 |
| `s3` | `crystal-basics` | 物质的聚集状态与晶体的常识 |
| `s3` | `molecular-covalent-crystal` | 分子晶体与共价晶体 |
| `s3` | `metal-ionic-crystal` | 金属晶体、离子晶体与配合物 |
| `s4` | `organic-structure` | 有机化合物的结构特点 |
| `s4` | `organic-research` | 研究有机化合物的一般方法 |
| `s5` | `alkanes` | 烷烃 |
| `s5` | `alkenes-alkynes` | 烯烃与炔烃 |
| `s5` | `aromatic-hydrocarbons` | 芳香烃 |
| `s6` | `haloalkanes` | 卤代烃 |
| `s6` | `alcohols-phenols` | 醇与酚 |
| `s6` | `aldehydes-ketones` | 醛与酮 |
| `s6` | `carboxylic-acids` | 羧酸、羧酸衍生物与有机合成 |
| `s7` | `biomacromolecules` | 糖类、蛋白质与核酸 |
| `s8` | `synthetic-polymers` | 合成高分子 |

## 内容与题目约定

- 每节正文 ≥ 1200 字，包含编号知识点、对比表格、`### 典型题型与典型例题`、`> ⚠️ 易错`、`> 🎯 高考常考`、`> 📌 例题精讲`；化学式用 Unicode 上下标，不使用 LaTeX。
- `LessonBank`：`b` 4 基础 + `e` 2 中档 + `c` 4 精讲配套（带 `重点题型`）+ `h` 1 道可自动判分填空/解答 → 每节 11 题。
- 每章 `unit` 8 题（4 单选 + 2 填空 + 2 可自动判分解答）+ `comp` 2 道多问综合（`O()`，`autoGradable: false`，带 `重点题型`）。
- 每节 4 页精讲（`ChemCoach`），另有 `<lessonId>-lab` 专属交互实验台，共 38 个动画 key。
- 支持播放的动画使用 `PlaybackSpeedControl` 与 `scalePlaybackDelta()`，卸载/切换时清理 rAF；浅色覆盖在新版 `chemistry4.css`。

## 当前状态

- 8 章 19 节，共 19 × 11 + 8 × 10 = 289 题（练习 209 + 单元过关 64 + 综合 16）。
- 19 个实验台动画 + 19 个精讲入口（76 页）。
- 整卷：选择 → 非选择，15 题，75 分钟；单元过关 2 个分区，30 分钟。
- 测试：`tests/unit/chemistry-4-content.test.ts`。

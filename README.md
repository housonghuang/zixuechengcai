# 自学成才（zixuechengcai）

面向小学、初中到高中的**多学科可视化学习资料站**：Vue 3 + Vite + TypeScript + PWA，动画使用 SVG / CSS 实现 2D 演示。

- 线上地址：https://housonghuang.github.io/zixuechengcai/
- 纯静态部署，无账号、无后端，学习数据保存在本机浏览器
- 支持 iPad / iPhone / 安卓 / 桌面安装为 PWA，弱网和离线可打开已缓存内容

## 内容规模

| 学科 | 章节 | 小节 | 题量 | 动画 |
|---|---:|---:|---:|---:|
| 数学（高中必修第一册） | 5 章 | 28 节 | 347 题 | 20 个 |
| 数学（小学六年级上册，人教版 2024） | 9 个单元/实践 | 31 节 | 308 题 | 12 个 |
| 数学（小学六年级下册，人教版 2024） | 6 个单元 | 31 节 | 376 题 | 7 个 |
| 数学（初中七年级上册 / 初一上册，人教版 2024） | 6 章 | 34 节 | 316 题 | 25 个 |
| 物理（必修第一册） | 4 章 | 22 节 | 317 题 | 15 个 |
| 化学（必修第一册 + 附录） | 4 章 + 附录 | 21 节 | 215 题 | 18 个 |
| 生物（必修第一册） | 6 章 | 19 节 | 306 题 | 16 个 |
| **合计** | **40 章/单元 + 附录** | **186 节** | **2185 题** | **113 个** |

- 高中数学另有 **7 个精讲专题**：集合含参、基本不等式应用、函数性质综合、指对比较大小、三角函数综合、零点/恒成立/含参讨论、轴对称/中心对称/平移。
- 小学数学按 **人教版（2024 审定）六年级上、下册** 编排；上下册各单元复习配有应用题和多问综合题。
- 初中数学按 **人教版（2024）七年级上册（初一上册）** 编排：有理数、有理数的运算、代数式、整式的加减、一元一次方程、几何图形初步，共 6 章 34 节，含 18 道多问综合题（每章 3 道）。
- 多问综合大题：物理 28 道、化学 12 道、数学 32 道、生物 18 道、初中数学 18 道，含分步详解。
- 思维导图：高中数学 5 张章节图 + 28 张小节图，小学 9 + 31 张与 6 + 31 张，初中数学 6 + 34 张，物理 4 + 21 张，化学 4 + 17 张，生物 6 + 19 张。

### 学科内容

- **数学（高中）**：集合与常用逻辑用语、一元二次函数/方程/不等式、函数的概念与性质、指数函数与对数函数、三角函数。
- **数学（小学六年级上）**：用数对和方向距离确定位置、分数乘除法与分数小数混合运算、负数、圆和扇形、百分数（折扣、利率、达标线）、鸽巢问题。
- **数学（初中七年级上 / 初一上册）**：有理数、有理数的运算、代数式、整式的加减、一元一次方程、几何图形初步；正文使用 KaTeX，题库按基础 / 中档 / 拔高 / 多问综合分层。
- **物理**：运动的描述、匀变速直线运动、相互作用、牛顿运动定律；牛顿第二定律配完整精讲与带图像、受力图、动画的例题解析，并设「专题：牛顿第二定律的应用」（两类动力学问题、超重失重、整体法台秤、最省力与多过程滑轨）。
- **化学**：物质及其变化、钠和氯、铁金属材料、物质结构 元素周期律，另有实验与查阅附录。
- **生物**：人教版必修第一册《分子与细胞》：走近细胞、组成细胞的分子、细胞的基本结构、细胞的物质输入和输出、细胞的能量供应和利用、细胞的生命历程。

## 功能

- **章节学习**：学科 → 章节 → 小节，正文、思维导图、动画和练习集中在同一页。
- **公式与导图**：正文 Markdown 使用 `marked` 渲染，数学公式用 KaTeX；思维导图使用 markmap。
- **113 个动画**：
  - 高中数学函数图像统一使用**等比例坐标**，支持滚轮/触控板缩放、拖动平移和“适应图像”；
  - 函数浏览器按所在小节自动选中对应函数（幂函数、指数、对数、对勾、正弦型等），零点/顶点/对称中心/对称轴/周期/单调区间/渐近线等性质默认隐藏，点击按钮后才在图上和性质面板中显示；
  - 小学数学包含数对定位、分数面积模型、负数数轴、圆与扇形、折扣利率、鸽巢问题等交互动画；
  - 初中数学包含 6 个交互组件（25 个动画入口）：数轴实验室（数轴/相反数/绝对值/比较大小/动点）、有理数运算实验室（加减/乘除/乘方/混合运算/科学记数法）、代数式实验室（列代数式/求值/找规律）、整式加减实验室（单项式/同类项/去括号/化简求值）、一元一次方程实验室（方程/等式性质/解方程/实际问题）、几何图形实验室（立体图形/线段/角平分线/余角补角）；
  - 三角函数按 π 分数标注，二次函数无理根、对勾函数极值保留根号；周期函数的单调区间与通解用含 `k` 的通式表示；
  - 物理实验、化学微观过程与颜色变化均有对应动画；牛顿第二定律新增“例题精讲”交互：力和运动方向实验室、2023 全国甲卷 F-a 图像解码（斜率/截距/探针）、2024 湖南卷剪线瞬时受力动画、轻绳与弹簧模型对比，图像、受力图、动画与分步解析联动；
  - 物理「专题：牛顿第二定律的应用」新增“例题精讲”交互：电梯 a-t 图像与超重/失重动画、台秤斜面烧线整体法动画、拉篮运动与最省力 F-β 曲线、物流滑轨多过程动画，均配答案解析、分步演示与方法提炼；
  - 生物包含生命系统层次、细胞结构探索、细胞膜流动镶嵌模型、跨膜运输、酶催化、ATP 循环、细胞呼吸、光合作用、有丝分裂、细胞分化与衰老等 16 个组件（19 个小节各配动画）。
- **练习与判分**：单选、多选、判断、填空、解答；选择题和可判分填空自动判分，综合大题交卷后自评；随堂练习支持难度筛选、换一批、更多题、**重点题**（仅显示带「重点题型」标签的题）和错题重做；牛顿第二定律中与精讲例题同类的题目（力与运动关系、F-a 图像、剪线瞬时、轻绳与弹簧模型）已标注「重点题型」标签。
- **符号键盘**：化学、物理、数学分别提供对应学科的符号输入栏，可插入上下标、箭头、根号等。
- **错题本**：答错自动收录，支持筛选、标记掌握、重做、导出/导入 JSON 备份。
- **单元过关**：综合题足够的章节使用 60 分章节小卷，否则回退到 10 题短测；成绩按百分制记录。
- **整卷限时训练**：
  - 物理 17 题 / 90 分钟，化学 15 题 / 75 分钟，生物 16 题 / 75 分钟，数学 19 题 / 120 分钟，初中数学 22 题 / 120 分钟（满分 100：单选 10 + 填空 6 + 解答 6）；
  - 多选漏选给一半分，综合大题交卷后自评计入总分；初中数学解答题交卷后对照参考答案自评计入总分。
- **知识点体系**：每题继承小节标签，可按知识点搜索；知识点总览页可按章节列出题量和薄弱点，直接跳到错题本。
- **全局搜索**：搜索题干、解析和知识点标签。
- **主题与阅读**：
  - 深色 / 浅色 / **跟随系统**（默认跟随系统）；
  - 字号调节、本节目录、回到顶部；
  - 移动端侧栏改为目录抽屉，点击小节后自动收起并定位到正文；
  - 窄屏“最近学习”默认只显示 1 条，点“更多”展开。
- **版本更新**：侧栏“检查更新”主动检查 Service Worker 新版本，发现更新后自动刷新。
- **PWA**：可安装到主屏幕，缓存应用外壳和已访问资源，弱网/离线可用。

## 快速开始

环境建议：Node.js 22.12+（CI 使用 Node 24）。

```bash
npm install
npm run dev        # 本地开发，默认 http://127.0.0.1:5173
npm run build      # 生产构建，产物在 dist/
npm run preview    # 预览生产构建
```

Windows PowerShell 如果提示脚本被禁止，使用 `npm.cmd` 代替 `npm`：

```powershell
npm.cmd install
npm.cmd run dev
```

### 常用脚本

```bash
npm run typecheck   # vue-tsc 类型检查（可选，不阻塞构建）
npm run test        # 运行全部单元测试
npm run test:watch  # 监听模式
npm run test:coverage            # 全部测试 + 覆盖率门槛
npm run test:changed             # 只跑与改动文件相关的测试
npm run check:changed-coverage   # 检查暂存改动中的逻辑文件覆盖率
```

## 测试与覆盖率

- 测试框架：**Vitest 5 + jsdom + @vitest/coverage-v8**，配置见 `vitest.config.ts`。
- 测试目录：`tests/unit/**/*.test.ts`，目前 16 个测试文件、136 个用例。
- 覆盖率范围为**逻辑代码**：
  - `src/core/**/*.ts`（排除纯类型 `src/core/types.ts`）；
  - `src/subjects/math/anim/graphTicks.ts`、`graphLayout.ts`、`useEqualAxes.ts`。
- 语句、分支、函数、行覆盖率门槛均为 **80%**；当前逻辑代码覆盖率约 **99%**。
- `.husky/pre-commit` 会在每次提交前自动运行：
  1. `npm run test:coverage`：全部测试 + 全局覆盖率门槛；
  2. `npm run check:changed-coverage`：本次暂存的逻辑文件四项覆盖率均需 ≥ 80%。
- CI 在构建前也会运行 `npm run test:coverage`，覆盖率不达标不会部署。

Vue 视图/组件、学科内容与题库数据、路由装配和构建脚本不计入覆盖率统计。

## 技术栈

| 模块 | 方案 |
|---|---|
| 框架 | Vue 3 + Vite + TypeScript |
| 路由 | Vue Router，**hash 模式** |
| 样式 | 原生 CSS（scoped），深色/浅色双主题 |
| 内容渲染 | `marked` + `marked-katex-extension` + KaTeX |
| 思维导图 | markmap（`markmap-lib` + `markmap-view`） |
| 动画 | SVG + CSS + `requestAnimationFrame`，仅 2D |
| PWA | `vite-plugin-pwa`，`registerType: 'prompt'` |
| 测试 | Vitest + jsdom + V8 coverage |
| 部署 | GitHub Pages + GitHub Actions |

## 目录结构

```text
src/
├─ core/                        # 与学科无关的公共层
│  ├─ types.ts                  # Subject / Chapter / Lesson / Exercise 等类型
│  ├─ grades.ts                 # 年级定义
│  ├─ registry.ts               # 学科注册表
│  ├─ paper.ts                  # 整卷 / 单元卷组卷逻辑
│  ├─ storage/                  # localStorage：错题本、最近学习、主题、成绩、偏好
│  ├─ components/               # AnimHost、ExerciseList、MindMap、SymbolPad
│  └─ views/                    # 首页、学科页、章节页、小节页、整卷、错题本等
├─ subjects/
│  ├─ math/                     # 高中数学内容、题库、动画
│  ├─ primary-math/            # 人教版小学六年级上册数学
│  ├─ primary-math-2/          # 人教版小学六年级下册数学
│  ├─ junior-math/             # 人教版初中七年级上册（初一上册）数学
│  ├─ physics/                 # 物理内容、题库、动画
│  ├─ chemistry/               # 化学内容、题库、动画
│  └─ biology/                 # 生物（必修第一册）内容、题库、动画
├─ router/index.ts
├─ App.vue                      # 布局、侧栏、主题、更新提示
├─ style.css
└─ theme-light.css
tests/unit/                     # 单元测试
scripts/check-changed-coverage.mjs
vitest.config.ts
```

设计原则：`core` 不依赖具体学科；`subjects/*` 只提供数据与动画组件，新增学科不影响已有学科。

## 路由

```text
/                                        首页 / 年级选择
/:gradeId                                指定年级首页
/:gradeId/:subjectId                     学科页
/:gradeId/:subjectId/paper               整卷限时训练
/:gradeId/:subjectId/knowledge           知识点总览
/:gradeId/:subjectId/:chapterId          章节页
/:gradeId/:subjectId/:chapterId/unit     章节单元过关
/:gradeId/:subjectId/:chapterId/:lessonId  小节页

/wrongbook                               错题本
/search?q=...                            搜索
/help                                    使用说明
```

使用 hash 路由，静态托管不需要服务器重写规则。

## 新增学科

1. 新建 `src/subjects/<学科>/`，至少包含 `index.ts`，可另建 `anim/`。
2. 按 `Subject` 类型提供 `id / name / short / icon / color / description / chapters`；章节用 `gradeId` 指定年级（缺省为高一上）。
3. 在 `src/core/registry.ts` 的 `subjects` 数组中登记，并在 `src/subjects/<学科>/index.ts` 中注册练习与动画。

首页、侧边栏、章节路由会自动出现新学科。

## 新增动画

### 复用已有播放器

如果只是新增化学电子转移等数据，在对应学科的 `reactions.ts` 中加数据，然后在学科 `index.ts` 的 `anims` 中注册：

```ts
anims: {
  'zn-cu': { component: ReactionPlayer, props: { reaction: reactions.znCu } }
}
```

最后在小节的 `anims` 数组里引用：

```ts
{ id: 'example', title: '示例小节', body: '……', anims: ['zn-cu'] }
```

### 新建动画组件

1. 在 `src/subjects/<学科>/anim/` 新建 `.vue`；
2. 用 `defineAsyncComponent` 懒加载：

```ts
const MyAnim = defineAsyncComponent(() => import('./anim/MyAnim.vue'))

anims: {
  'my-anim': { component: MyAnim, props: { /* 可选 */ } }
}
```

3. 在小节中写 `anims: ['my-anim']`。

动画组件按需加载和代码分割，不增加首屏体积。函数图像类动画应复用 `graphLayout.ts`、`useEqualAxes.ts`、`graphTicks.ts`，保持横纵坐标等比例。

## 数据存储与隐私

- 没有账号、没有服务器备份，所有数据保存在当前设备当前浏览器的 `localStorage`。
- 主要键名统一使用 `zixue:v1:` 前缀，例如：
  - `zixue:v1:wrongbook`：错题本
  - `zixue:v1:recent`：最近学习
  - `zixue:v1:theme`：主题
  - `zixue:v1:unit-results`：单元过关成绩
  - `zixue:v1:grade` / `zixue:v1:subject`：上次年级 / 学科
- 清除浏览器“网站数据”、换设备、换浏览器或换网址都会丢失数据。
- 建议定期在错题本页导出 JSON 备份。
- 当前判题完全在前端，答案随 JS 下发，不适合承载正式考试或敏感成绩。

## 部署

推送 `main` 后，GitHub Actions 会自动执行：

1. `npm ci`
2. `npm run test:coverage`
3. `npm run build`
4. 上传 `dist/` 并部署到 GitHub Pages

本地构建产物在 `dist/`，Vite `base` 为 `./`，适配 GitHub Pages 子路径。

> 开发约定：每次改动先做本地 commit；是否推送到 GitHub 需先与维护者确认。推送前请确保 pre-commit 测试和覆盖率检查通过。

## 安装到主屏幕

- **iPad / iPhone**：Safari 打开 → 分享 → “添加到主屏幕”。
- **安卓**：Chrome / Edge 菜单 → “安装应用”或“添加到主屏幕”。
- **Windows / Mac**：Chrome / Edge 地址栏安装图标 → “安装 自学成才”。

安装后可全屏使用；页面顶部出现“发现新版本”时可点“立即刷新”，或使用侧栏“检查更新”。

## License

Apache License 2.0，见 [LICENSE](./LICENSE)。

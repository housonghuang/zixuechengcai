# 自学成才（zixuechengcai）

面向高中的**多学科**可视化学习资料站：**Vue 3 + Vite + Vue Router + PWA**，动画用 SVG/CSS（2D）。

当前含 **化学（必修第一册，完整）**、**数学（示例）**、**物理（占位）** 三个学科模块。

## 快速开始

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # 产物在 dist/
npm run preview  # 预览生产构建
```

> Windows PowerShell 若提示脚本被禁止，用 `npm.cmd` 代替 `npm`。

## 架构：核心层 + 学科模块

```
src/
├─ core/                      # 与学科无关的“外壳”
│  ├─ types.ts                # Subject / Chapter / Lesson / AnimDef
│  ├─ registry.ts             # 学科注册表（唯一需要手动登记的地方）
│  ├─ components/
│  │  └─ AnimHost.vue         # 按「学科 + 动画 id」分发组件
│  └─ views/                  # 首页 / 学科页 / 章节页 / 小节页
├─ subjects/                  # 每个学科一个独立模块
│  ├─ chemistry/
│  │  ├─ index.ts             # 学科元信息 + 章节 + 动画注册表
│  │  ├─ content.ts           # 章节与小节（Markdown）
│  │  ├─ reactions.ts         # 化学专用数据
│  │  ├─ types.ts             # 化学专用类型
│  │  └─ anim/                # 化学动画组件
│  ├─ math/
│  │  ├─ index.ts
│  │  └─ anim/ParabolaPlot.vue
│  └─ physics/
│     └─ index.ts
├─ router/
├─ App.vue
└─ style.css
```

**设计原则**：`core` 不知道任何具体学科；`subjects/*` 只提供数据和动画组件。新增学科不会影响已有学科。

## 路由

```
/                              学科选择
/:subjectId                    学科首页（章节列表）
/:subjectId/:chapterId         章节页（小节列表）
/:subjectId/:chapterId/:lessonId   小节页（正文 + 动画）
```

使用 **hash 模式**，静态托管无需服务器重写规则。

## 新增一个学科（3 步）

### 1. 建模块目录

```
src/subjects/biology/
├─ index.ts
└─ anim/            # 可选
```

### 2. 写 `index.ts`

```ts
import type { Subject } from '../../core/types'

export const biology: Subject = {
  id: 'biology',
  name: '生物',
  short: '生',
  icon: '🧬',
  color: '#22c55e',
  description: '细胞、遗传、生态……',
  chapters: [
    {
      id: 'cell',
      title: '第一章 细胞',
      summary: '细胞的结构与功能',
      lessons: [
        { id: 'intro', title: '细胞学说', body: '## 细胞学说\n\n……' }
      ]
    }
  ]
}
```

### 3. 在 `src/core/registry.ts` 登记

```ts
import { biology } from '../subjects/biology'
export const subjects: Subject[] = [chemistry, math, physics, biology]
```

完成。侧边栏、首页、路由会自动出现新学科。

## 新增一个动画

动画分两类：

### A. 复用已有引擎（只改数据）

以化学电子转移为例，在 `subjects/chemistry/reactions.ts` 加数据：

```ts
znCu: {
  id: 'zn-cu',
  title: 'Zn + Cu²⁺',
  equation: 'Zn + Cu²⁺ = Zn²⁺ + Cu',
  species: [
    { id:'zn', label:'Zn', labelAfter:'Zn²⁺', valence:0, valenceAfter:2,
      color:'#94a3b8', colorAfter:'#16a34a', x:160, y:150, r:46 },
    { id:'cu', label:'Cu²⁺', labelAfter:'Cu', valence:2, valenceAfter:0,
      color:'#60a5fa', colorAfter:'#b45309', x:480, y:150, r:46 },
  ],
  transfers: [{ from:'zn', to:'cu', count:2 }],
  oxidation: 'Zn − 2e⁻ = Zn²⁺',
  reduction: 'Cu²⁺ + 2e⁻ = Cu',
}
```

然后在 `subjects/chemistry/index.ts` 的 `anims` 里注册：

```ts
anims: {
  // ...
  'zn-cu': { component: ReactionPlayer, props: { reaction: reactions.znCu } }
}
```

最后在小节里写 `anims: ['zn-cu']`。

### B. 写新的学科动画组件

1. 在 `subjects/<学科>/anim/` 新建 `.vue`；
2. 在 `index.ts` 里用 `defineAsyncComponent` 懒加载并登记：

```ts
const MyAnim = defineAsyncComponent(() => import('./anim/MyAnim.vue'))

anims: {
  'my-anim': { component: MyAnim, props: { /* 可选 */ } }
}
```

3. 小节 `anims` 引用即可。

> 动画组件彼此懒加载、代码分割，新增学科/动画不会增加首屏体积。

## 部署（Cloudflare Pages）

1. 推到 GitHub；
2. Cloudflare Pages → 连接仓库；
3. 构建命令 `npm run build`，输出目录 `dist`；
4. 得到 `xxx.pages.dev`。

也可用 Vercel / Netlify / 腾讯云 EdgeOne Pages。

## iPad 使用

1. Safari 打开部署后的网址；
2. 分享 → **添加到主屏幕**，即变成全屏「App」；
3. PWA 已配置 Service Worker，可离线访问。

> 想要自定义安装图标，在 `public/` 放 `pwa-192x192.png`、`pwa-512x512.png`，并在 `vite.config.ts` 的 `manifest.icons` 中登记。

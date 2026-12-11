import { defineAsyncComponent } from 'vue'
import type { Subject } from '../../core/types'

const ParabolaPlot = defineAsyncComponent(() => import('./anim/ParabolaPlot.vue'))

export const math: Subject = {
  id: 'math',
  name: '数学',
  short: '数',
  icon: '📐',
  color: '#a855f7',
  description: '函数、几何、概率……（框架已就绪，内容持续补充）',
  chapters: [
    {
      id: 'functions',
      title: '第一章 函数',
      summary: '从一次函数到二次函数，理解图像与系数的关系。',
      lessons: [
        {
          id: 'parabola',
          title: '二次函数图像',
          body: `## 二次函数 y = ax² + bx + c

- **a** 决定开口方向与开口大小：a > 0 开口向上，a < 0 开口向下
- **对称轴**：x = −b / (2a)
- **顶点**：在对称轴处取得最值

> 拖动下方滑块，观察图像如何变化。
`,
          anims: ['parabola']
        }
      ]
    }
  ],
  anims: {
    parabola: {
      component: ParabolaPlot
    }
  }
}

import type { Subject } from '../../core/types'

export const physics: Subject = {
  id: 'physics',
  name: '物理',
  short: '物',
  icon: '🧲',
  color: '#10b981',
  description: '运动、力、电学……（框架已就绪，内容持续补充）',
  chapters: [
    {
      id: 'motion',
      title: '第一章 运动的描述',
      summary: '质点、参考系、位移与速度，是运动学的地基。',
      lessons: [
        {
          id: 'intro',
          title: '质点与参考系',
          body: `## 质点与参考系

- **质点**：忽略物体大小和形状的理想模型，当物体的大小、形状对研究问题影响可忽略时使用。
- **参考系**：描述运动时选作参照的物体，选择不同参考系，运动描述可能不同。

### 判断能否看作质点
- 研究地球公转 → 可以（大小相对轨道可忽略）
- 研究地球自转 → 不可以

> 本学科模块已接入统一架构，后续可继续添加受力分析、运动图像等动画组件。
`
        }
      ]
    }
  ]
}

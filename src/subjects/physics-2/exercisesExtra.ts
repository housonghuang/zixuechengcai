import type { Exercise } from '../../core/types'

/** 高一下物理补充题库：多选题与实验填空题（用于整卷题型配比） */
export const exercisesExtra: Record<string, Exercise[]> = {
  'curve-motion': [
    {
      id: 'curve-motion-8',
      type: 'multiple',
      stem: '关于曲线运动，下列说法正确的是：',
      options: [
        '曲线运动的速度方向沿轨迹的切线方向',
        '曲线运动一定是变速运动',
        '物体做曲线运动时，所受合力方向与速度方向不在同一直线上',
        '曲线运动的加速度一定随时间变化'
      ],
      answer: 'ABC',
      analysis: '曲线运动速度沿切线方向、时刻改变，一定是变速运动，A、B 正确；做曲线运动的条件是合力与速度不共线，C 正确；平抛运动是匀变速曲线运动，加速度不变，D 错误。',
      difficulty: 2,
      tags: ['曲线运动', '轨迹与合力']
    }
  ],
  'projectile-experiment': [
    {
      id: 'projectile-experiment-8',
      type: 'fill',
      stem: '某同学用频闪照相研究平抛运动，频闪周期 T = 0.1 s，测得相邻像点水平间距均为 0.20 m，竖直相邻像点间距之差为 0.10 m，g 取 10 m/s²，则小球平抛的初速度为____m/s。',
      answer: '2',
      analysis: '竖直方向 Δy = gT² = 10×0.1² = 0.10 m，与测量值一致，说明 T = 0.1 s；水平方向 v₀ = x/T = 0.20/0.1 = 2 m/s。',
      difficulty: 2,
      tags: ['频闪照片', '初速度测量']
    }
  ],
  'projectile-motion': [
    {
      id: 'projectile-motion-8',
      type: 'multiple',
      stem: '关于平抛运动，下列说法正确的是：',
      options: [
        '平抛运动是匀变速曲线运动',
        '平抛运动的飞行时间只由下落高度决定',
        '平抛运动中任意相等时间内速度变化量相同',
        '平抛运动的水平射程只由初速度决定'
      ],
      answer: 'ABC',
      analysis: '平抛运动只受重力，加速度恒为 g，是匀变速曲线运动，A 正确；t = √(2h/g) 只由高度决定，B 正确；Δv = gΔt，相等时间内速度变化量相同，C 正确；水平射程 x = v₀√(2h/g) 由初速度和高度共同决定，D 错误。',
      difficulty: 2,
      tags: ['平抛运动', '速度偏角']
    }
  ],
  'circular-applications': [
    {
      id: 'circular-applications-8',
      type: 'multiple',
      stem: '关于生活中的圆周运动，下列说法正确的是：',
      options: [
        '火车以规定速度转弯时，轮缘对内外轨均无侧向挤压',
        '汽车通过拱形桥最高点时处于失重状态',
        '汽车通过凹形桥最低点时处于超重状态',
        '小球在轻杆作用下通过竖直圆最高点的最小速度为零'
      ],
      answer: 'ABCD',
      analysis: '火车以规定速度 v₀ = √(gr tanθ) 转弯时重力与支持力的合力提供向心力，无侧向挤压，A 正确；拱形桥最高点 N < mg，失重，B 正确；凹形桥最低点 N > mg，超重，C 正确；轻杆可提供支持力，最高点最小速度为零，D 正确。',
      difficulty: 2,
      tags: ['火车转弯', '拱形桥', '轻杆模型']
    }
  ],
  gravitation: [
    {
      id: 'gravitation-8',
      type: 'multiple',
      stem: '关于万有引力定律和重力，下列说法正确的是：',
      options: [
        '万有引力定律适用于质点间的相互作用',
        '对质量分布均匀的球体，r 为两球心间距离',
        '忽略地球自转时，地球表面物体的重力等于万有引力',
        '考虑地球自转时，赤道上物体的重力大于两极处物体的重力'
      ],
      answer: 'ABC',
      analysis: '万有引力定律适用于质点，均匀球体可等效为球心处的质点，r 为球心距，A、B 正确；忽略自转时 mg = GMm/R²，C 正确；考虑自转时赤道上部分万有引力提供向心力，重力最小，两极重力最大，D 错误。',
      difficulty: 3,
      tags: ['万有引力定律', '重力与自转']
    }
  ],
  'mechanical-energy-experiment': [
    {
      id: 'mechanical-energy-experiment-8',
      type: 'fill',
      stem: '在“验证机械能守恒定律”实验中，打点周期 T = 0.02 s，纸带上某点 P 的相邻两点间距分别为 3.90 cm 和 4.30 cm，则 P 点的瞬时速度为____m/s。',
      answer: '2.05',
      analysis: 'v_P = (0.0390 + 0.0430)/(2×0.02) = 0.082/0.04 = 2.05 m/s。',
      difficulty: 2,
      tags: ['瞬时速度', '打点计时器']
    }
  ],
  'work-power': [
    {
      id: 'work-power-8',
      type: 'multiple',
      stem: '关于功和功率，下列说法正确的是：',
      options: [
        '力对物体做负功，表示物体克服该力做功',
        '滑动摩擦力可以对物体做正功',
        '功率是描述力做功快慢的物理量',
        '由 P = Fv 可知，力一定时速度越大功率越大'
      ],
      answer: 'ABCD',
      analysis: '做负功即物体克服该力做功，A 正确；滑动摩擦力方向可与位移同向（如传送带上加速的物块），做正功，B 正确；功率描述做功快慢，C 正确；P = Fv cosα，力与速度同向时速度越大功率越大，D 正确。',
      difficulty: 2,
      tags: ['正功与负功', '功率']
    }
  ],
  'mechanical-energy': [
    {
      id: 'mechanical-energy-8',
      type: 'multiple',
      stem: '关于机械能守恒，下列说法正确的是：',
      options: [
        '只有重力做功时，物体的机械能守恒',
        '系统内只有重力和弹力做功时，系统机械能守恒',
        '轻绳连接的两个物体组成的系统，机械能可以守恒',
        '物体做匀速直线运动时，机械能一定守恒'
      ],
      answer: 'ABC',
      analysis: '只有重力或系统内弹力做功时机械能守恒，A、B 正确；轻绳连接体中绳拉力为内力，系统机械能可以守恒，C 正确；物体匀速上升时动能不变、重力势能增加，机械能增加，D 错误。',
      difficulty: 2,
      tags: ['机械能守恒条件', '连接体机械能守恒']
    }
  ]
}

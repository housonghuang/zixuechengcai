import type { Exercise } from '../../core/types'

/** 高一下数学精讲例题配套题（重点题型） */
export const exercisesCoach: Record<string, Exercise[]> = {
  'vector-dot': [
    {
      id: 'vec-coach-1',
      type: 'single',
      stem: '已知 |a| = 2，|b| = 3，a·b = 3，则 a 与 b 的夹角为：',
      options: ['A. 30°', 'B. 60°', 'C. 120°', 'D. 150°'],
      answer: 'B',
      analysis: 'cosθ = a·b/(|a||b|) = 3/(2×3) = 1/2，又 θ∈[0, π]，所以 θ = 60°。',
      tags: ['重点题型']
    },
    {
      id: 'vec-coach-2',
      type: 'multiple',
      stem: '已知 |a| = 1，|b| = 2，a 与 b 的夹角为 60°，则：',
      options: ['A. a·b = 1', 'B. |a + b| = √7', 'C. (a − b)·a = 0', 'D. a 在 b 方向上的投影数量为 1/2'],
      answer: 'ABD',
      analysis: 'a·b = 1×2×1/2 = 1，A 对；|a+b|² = 1 + 2 + 4 = 7，|a+b| = √7，B 对；(a−b)·a = |a|² − a·b = 1 − 1 = 0，C 对；投影数量 = |a|cos60° = 1/2，D 对。'
    },
    {
      id: 'vec-coach-3',
      type: 'fill',
      stem: '已知向量 a = (2, 1)，b = (1, k)，若 a⊥b，则 k = ____。',
      answer: '−2',
      accept: ['−2', '-2'],
      analysis: 'a⊥b ⇔ a·b = 2×1 + 1×k = 0，解得 k = −2。',
      tags: ['重点题型']
    },
    {
      id: 'vec-coach-4',
      type: 'short',
      stem: '已知 |a| = 2，|b| = 1，a 与 b 的夹角为 120°。\n（1）求 a·b；\n（2）求 |a − b|。',
      answer: '（1）−1；（2）√7。',
      analysis: '（1）a·b = |a||b|cos120° = 2×1×(−1/2) = −1。\n（2）|a−b|² = |a|² − 2a·b + |b|² = 4 − 2×(−1) + 1 = 7，所以 |a−b| = √7。',
      tags: ['重点题型']
    },
    {
      id: 'vec-coach-5',
      type: 'fill',
      stem: '已知 a = (3, 1)，b = (1, 2)，则 a 在 b 方向上的投影数量为____。',
      answer: '√5',
      accept: ['√5', '2.236'],
      analysis: 'a·b = 3×1 + 1×2 = 5，|b| = √(1+4) = √5，投影数量 = a·b/|b| = 5/√5 = √5。',
      tags: ['重点题型']
    }
  ],
  'triangle-laws': [
    {
      id: 'tri-coach-1',
      type: 'single',
      stem: '在 △ABC 中，a = 2，b = 3，C = 120°，则 c 等于：',
      options: ['A. √7', 'B. √19', 'C. 7', 'D. 19'],
      answer: 'B',
      analysis: 'c² = a² + b² − 2ab cosC = 4 + 9 − 2×2×3×(−1/2) = 19，所以 c = √19。',
      tags: ['重点题型']
    },
    {
      id: 'tri-coach-2',
      type: 'single',
      stem: '在 △ABC 中，A = 45°，B = 60°，a = 2，则 b 等于：',
      options: ['A. √6', 'B. √3', 'C. 2√3', 'D. 3√2/2'],
      answer: 'A',
      analysis: '由正弦定理 b = a sinB/sinA = 2×(√3/2)/(√2/2) = √6。',
      tags: ['重点题型']
    },
    {
      id: 'tri-coach-3',
      type: 'multiple',
      stem: '在 △ABC 中，下列结论正确的是：',
      options: [
        'A. 若 a² + b² < c²，则 C 为钝角',
        'B. 若 sinA = sinB，则 A = B',
        'C. S = 1/2 ab sinC',
        'D. a/sinA = b/sinB = c/sinC'
      ],
      answer: 'ABCD',
      analysis: 'A 对：由余弦定理 cosC = (a²+b²−c²)/(2ab) < 0，C 为钝角；B 对：三角形中 sinA=sinB ⇒ A=B 或 A+B=π（舍）；C、D 分别是面积公式与正弦定理。'
    },
    {
      id: 'tri-coach-4',
      type: 'fill',
      stem: '在 △ABC 中，a = 3，b = 4，C = 30°，则 △ABC 的面积为____。',
      answer: '3',
      analysis: 'S = 1/2 ab sinC = 1/2×3×4×1/2 = 3。',
      tags: ['重点题型']
    },
    {
      id: 'tri-coach-5',
      type: 'short',
      stem: '在 △ABC 中，a = 4，b = 5，c = 6。\n（1）求 cosA；\n（2）求 △ABC 的面积（结果保留根号）。',
      answer: '（1）3/4；（2）15√7/4。',
      analysis: '（1）由余弦定理 cosA = (b² + c² − a²)/(2bc) = (25 + 36 − 16)/(2×5×6) = 45/60 = 3/4。\n（2）sinA = √(1 − 9/16) = √7/4，S = 1/2 bc sinA = 1/2×5×6×√7/4 = 15√7/4。',
      tags: ['重点题型']
    }
  ],
  'solid-metric': [
    {
      id: 'solid-coach-1',
      type: 'single',
      stem: '棱长为 a 的正方体外接球的半径为：',
      options: ['A. a/2', 'B. √2 a/2', 'C. √3 a/2', 'D. √3 a'],
      answer: 'C',
      analysis: '正方体体对角线等于外接球直径：2R = √3 a，所以 R = √3 a/2。',
      tags: ['重点题型']
    },
    {
      id: 'solid-coach-2',
      type: 'single',
      stem: '底面边长为 2、高为 3 的正四棱锥的体积是：',
      options: ['A. 4', 'B. 6', 'C. 12', 'D. 16'],
      answer: 'A',
      analysis: '底面积 S = 2² = 4，V = 1/3 Sh = 1/3×4×3 = 4。',
      tags: ['重点题型']
    },
    {
      id: 'solid-coach-3',
      type: 'fill',
      stem: '半径为 2 的球的体积为____。',
      answer: '32π/3',
      accept: ['32π/3', '(32/3)π', '32/3π'],
      analysis: 'V = 4/3 πR³ = 4/3 π×8 = 32π/3。',
      tags: ['重点题型']
    },
    {
      id: 'solid-coach-4',
      type: 'multiple',
      stem: '关于空间中的垂直关系，下列说法正确的是：',
      options: [
        'A. 若直线垂直于平面内两条相交直线，则该直线垂直于该平面',
        'B. 若平面 α⊥平面 β，直线 a⊂α 且 a 垂直于 α、β 的交线，则 a⊥β',
        'C. 若直线垂直于平面，则它垂直于平面内所有直线',
        'D. 垂直于同一平面的两条直线互相平行'
      ],
      answer: 'ABCD',
      analysis: 'A 是线面垂直判定定理；B 是面面垂直性质定理；C、D 是线面垂直的性质。'
    },
    {
      id: 'solid-coach-5',
      type: 'short',
      stem: '长方体 ABCD-A₁B₁C₁D₁ 的长、宽、高分别为 3、4、5。\n（1）求长方体的体积；\n（2）求其外接球的表面积。',
      answer: '（1）60；（2）50π。',
      analysis: '（1）V = 3×4×5 = 60。\n（2）长方体体对角线长 = √(3²+4²+5²) = √50 = 5√2，即外接球直径 2R = 5√2，R = 5√2/2。球表面积 S = 4πR² = 4π×(50/4) = 50π。',
      tags: ['重点题型']
    }
  ],
  'sample-summary': [
    {
      id: 'sp-coach-1',
      type: 'single',
      stem: '某校高一年级有 600 人，按性别分层抽样抽取 60 人，其中男生 36 人，则高一年级男生人数约为：',
      options: ['A. 240', 'B. 300', 'C. 360', 'D. 400'],
      answer: 'C',
      analysis: '样本中男生占 36/60 = 3/5，估计总体男生约 600×3/5 = 360 人。',
      tags: ['重点题型']
    },
    {
      id: 'sp-coach-2',
      type: 'fill',
      stem: '数据 2, 4, 6, 8, 10 的方差为____。',
      answer: '8',
      analysis: '平均数 = 6，方差 = [(−4)²+(−2)²+0²+2²+4²]/5 = (16+4+0+4+16)/5 = 8。',
      tags: ['重点题型']
    },
    {
      id: 'sp-coach-3',
      type: 'single',
      stem: '样本容量为 100，某组频率为 0.3，则该组频数为：',
      options: ['A. 3', 'B. 30', 'C. 70', 'D. 0.3'],
      answer: 'B',
      analysis: '频数 = 频率×样本容量 = 0.3×100 = 30。',
      tags: ['重点题型']
    },
    {
      id: 'sp-coach-4',
      type: 'short',
      stem: '一组数据 3, 5, 7, 9, 11。\n（1）求平均数与中位数；\n（2）求方差。',
      answer: '（1）平均数 7，中位数 7；（2）方差 8。',
      analysis: '（1）平均数 = (3+5+7+9+11)/5 = 7，中位数 = 7。\n（2）方差 = [(3−7)²+(5−7)²+0²+2²+4²]/5 = (16+4+0+4+16)/5 = 8。',
      tags: ['重点题型']
    },
    {
      id: 'sp-coach-5',
      type: 'fill',
      stem: '数据 1, 3, 5, 7, 9, 11 的第 75 百分位数为____。',
      answer: '9',
      analysis: '6×75% = 4.5 不是整数，取第 5 个数据为 9。',
      tags: ['重点题型']
    }
  ],
  'classical-prob': [
    {
      id: 'pr-coach-1',
      type: 'single',
      stem: '同时掷两枚质地均匀的骰子，点数之和为 5 的概率是：',
      options: ['A. 1/9', 'B. 1/12', 'C. 1/6', 'D. 5/36'],
      answer: 'A',
      analysis: '和为 5 的有 (1,4)、(2,3)、(3,2)、(4,1) 共 4 种，概率为 4/36 = 1/9。',
      tags: ['重点题型']
    },
    {
      id: 'pr-coach-2',
      type: 'single',
      stem: '从甲、乙、丙三人中任选两人参加活动，甲被选中的概率是：',
      options: ['A. 1/3', 'B. 1/2', 'C. 2/3', 'D. 1'],
      answer: 'C',
      analysis: '所有等可能结果为甲乙、甲丙、乙丙共 3 种，含甲的有 2 种，概率为 2/3。',
      tags: ['重点题型']
    },
    {
      id: 'pr-coach-3',
      type: 'multiple',
      stem: '关于互斥事件与独立事件，下列说法正确的是：',
      options: [
        'A. 互斥事件一定不能同时发生',
        'B. 若 A、B 独立，则 P(AB) = P(A)P(B)',
        'C. 若 A、B 互斥且 P(A)>0，P(B)>0，则 A、B 不独立',
        'D. 独立事件的对立事件仍相互独立'
      ],
      answer: 'ABCD',
      analysis: 'A 是互斥定义；B 是独立定义；C 中 P(AB)=0≠P(A)P(B)；D 是独立事件的性质。'
    },
    {
      id: 'pr-coach-4',
      type: 'fill',
      stem: '甲、乙独立投篮命中率分别为 0.7 和 0.6，则两人都命中的概率为____。',
      answer: '0.42',
      accept: ['0.42', '21/50'],
      analysis: 'P(AB) = 0.7×0.6 = 0.42。',
      tags: ['重点题型']
    },
    {
      id: 'pr-coach-5',
      type: 'short',
      stem: '袋中有 2 个红球、1 个白球，不放回地依次摸出 2 个球。\n（1）求两次都摸到红球的概率；\n（2）求第二次摸到红球的概率。',
      answer: '（1）1/3；（2）2/3。',
      analysis: '（1）第一次摸到红球概率 2/3，第二次再摸到红球概率 1/2，所以都摸到红球概率 = 2/3×1/2 = 1/3。\n（2）第二次摸到红球分两类：红红 2/3×1/2 = 1/3，白红 1/3×1 = 1/3，合计 2/3（也可由对称性直接得到）。',
      tags: ['重点题型']
    }
  ]
}

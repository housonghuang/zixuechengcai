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
  ],
  'vector-concept': [
    {
      id: 'vc-coach-1',
      type: 'single',
      stem: '下列说法正确的是：',
      options: [
        'A. 零向量没有方向',
        'B. 单位向量都相等',
        'C. 平行向量一定相等',
        'D. 向量 AB 与 BA 互为相反向量'
      ],
      answer: 'D',
      analysis: '零向量方向任意，A 错；单位向量方向不一定相同，B 错；平行向量方向可以相反，不一定相等，C 错；AB 与 BA 模相等方向相反，互为相反向量，D 对。',
      tags: ['重点题型']
    },
    {
      id: 'vc-coach-2',
      type: 'fill',
      stem: '已知 |a| = 2，则 |−3a| = ____。',
      answer: '6',
      analysis: '|−3a| = |−3||a| = 3×2 = 6。',
      tags: ['重点题型']
    }
  ],
  'vector-linear': [
    {
      id: 'vc-coach-3',
      type: 'single',
      stem: '在四边形 ABCD 中，化简 AB + BC + CD 的结果是：',
      options: ['A. AD', 'B. DA', 'C. AC', 'D. BD'],
      answer: 'A',
      analysis: '由向量加法的三角形法则，AB+BC = AC，AC+CD = AD。',
      tags: ['重点题型']
    },
    {
      id: 'vc-coach-4',
      type: 'fill',
      stem: '设 e₁、e₂ 不共线，若 a = 2e₁ − e₂ 与 b = e₁ + λe₂ 共线，则 λ = ____。',
      answer: '−1/2',
      accept: ['−1/2', '-1/2', '-0.5', '−0.5'],
      analysis: 'a∥b 且 e₁、e₂ 不共线，对应系数成比例：1/2 = λ/(−1)，解得 λ = −1/2。',
      tags: ['重点题型']
    }
  ],
  'vector-basis': [
    {
      id: 'vc-coach-5',
      type: 'single',
      stem: '设 e₁、e₂ 不共线，若 x e₁ + y e₂ = 0，则：',
      options: ['A. x = y = 0', 'B. x = 0，y 任意', 'C. x = y', 'D. x + y = 0'],
      answer: 'A',
      analysis: '由平面向量基本定理，基底不共线时零向量的表示唯一，因此 x = y = 0。',
      tags: ['重点题型']
    },
    {
      id: 'vc-coach-6',
      type: 'fill',
      stem: '已知 A(1, 2)，B(4, 5)，若 AB = λ(1, 1)，则 λ = ____。',
      answer: '3',
      analysis: 'AB = (4−1, 5−2) = (3, 3) = 3(1, 1)，所以 λ = 3。',
      tags: ['重点题型']
    }
  ],
  'vector-coordinate': [
    {
      id: 'vc-coach-7',
      type: 'single',
      stem: '已知 a = (1, 2)，b = (2, −1)，则 a·b 等于：',
      options: ['A. 0', 'B. 4', 'C. −4', 'D. 5'],
      answer: 'A',
      analysis: 'a·b = 1×2 + 2×(−1) = 0，所以 a⊥b。',
      tags: ['重点题型']
    },
    {
      id: 'vc-coach-8',
      type: 'fill',
      stem: '已知 a = (x, 1)，b = (2, 3)，若 a∥b，则 x = ____。',
      answer: '2/3',
      accept: ['2/3', '0.67'],
      analysis: 'a∥b ⇔ x₁y₂ − x₂y₁ = 0，即 3x − 2 = 0，x = 2/3。',
      tags: ['重点题型']
    }
  ],
  'complex-concept': [
    {
      id: 'cplx-coach-1',
      type: 'single',
      stem: '若复数 z = (a² − 1) + (a + 1)i（a∈R）为纯虚数，则 a 等于：',
      options: ['A. 1', 'B. −1', 'C. ±1', 'D. 0'],
      answer: 'A',
      analysis: '纯虚数需实部 a²−1=0 且虚部 a+1≠0，解得 a=1。',
      tags: ['重点题型']
    },
    {
      id: 'cplx-coach-2',
      type: 'fill',
      stem: '复数 z = 3 − 4i 的共轭复数的虚部为____。',
      answer: '4',
      analysis: 'z̄ = 3 + 4i，其虚部为 4。',
      tags: ['重点题型']
    }
  ],
  'complex-ops': [
    {
      id: 'cplx-coach-3',
      type: 'single',
      stem: '(1 − i)² 等于：',
      options: ['A. −2i', 'B. 2i', 'C. 2', 'D. −2'],
      answer: 'A',
      analysis: '(1−i)² = 1 − 2i + i² = 1 − 2i − 1 = −2i。',
      tags: ['重点题型']
    },
    {
      id: 'cplx-coach-4',
      type: 'fill',
      stem: '已知复数 z = 2 + i，则 z·z̄ = ____。',
      answer: '5',
      analysis: 'z·z̄ = |z|² = 2² + 1² = 5。',
      tags: ['重点题型']
    }
  ],
  'complex-trig': [
    {
      id: 'cplx-coach-5',
      type: 'single',
      stem: '复数 z = cos(π/3) + i sin(π/3) 的模为：',
      options: ['A. 1', 'B. 1/2', 'C. √3/2', 'D. 2'],
      answer: 'A',
      analysis: '三角形式 z = r(cosθ + i sinθ) 的模为 r = 1。',
      tags: ['重点题型']
    },
    {
      id: 'cplx-coach-6',
      type: 'fill',
      stem: '(cos(π/4) + i sin(π/4))⁴ = ____。',
      answer: '−1',
      accept: ['−1', '-1'],
      analysis: '由棣莫弗定理，原式 = cos(4×π/4) + i sin(4×π/4) = cosπ + i sinπ = −1。',
      tags: ['重点题型']
    }
  ],
  'solid-shape': [
    {
      id: 'solid-coach-6',
      type: 'single',
      stem: '以直角三角形的一条直角边所在直线为轴旋转一周，所得几何体是：',
      options: ['A. 圆柱', 'B. 圆锥', 'C. 圆台', 'D. 球'],
      answer: 'B',
      analysis: '直角三角形绕一条直角边旋转一周形成圆锥。',
      tags: ['重点题型']
    },
    {
      id: 'solid-coach-7',
      type: 'fill',
      stem: '一个棱柱共有 12 条棱，则它的面数为____。',
      answer: '6',
      analysis: '设底面为 n 边形，棱柱有 3n 条棱，3n=12 得 n=4，是四棱柱，面数为 n+2=6。',
      tags: ['重点题型']
    }
  ],
  'solid-intuitive': [
    {
      id: 'solid-coach-8',
      type: 'single',
      stem: '用斜二测画法画直观图时，平行于 x 轴的线段长度：',
      options: ['A. 不变', 'B. 减半', 'C. 加倍', 'D. 变为 √2 倍'],
      answer: 'A',
      analysis: '斜二测画法中，平行于 x 轴的线段长度不变，平行于 y 轴的线段长度减半。',
      tags: ['重点题型']
    },
    {
      id: 'solid-coach-9',
      type: 'fill',
      stem: '一个平面图形的面积为 12，用斜二测画法画出的直观图面积为____。',
      answer: '3√2',
      accept: ['3√2', '3根号2', '4.24'],
      analysis: 'S直观图 = (√2/4)×12 = 3√2。',
      tags: ['重点题型']
    }
  ],
  'space-relation': [
    {
      id: 'solid-coach-10',
      type: 'single',
      stem: '空间中两条不重合的直线的位置关系有：',
      options: ['A. 只有平行和相交', 'B. 平行、相交或异面', 'C. 只有平行和异面', 'D. 只有相交和异面'],
      answer: 'B',
      analysis: '空间中两条直线的位置关系有平行、相交、异面三种。',
      tags: ['重点题型']
    },
    {
      id: 'solid-coach-11',
      type: 'fill',
      stem: '在正方体 ABCD-A₁B₁C₁D₁ 中，与棱 AB 平行的棱（不含 AB）共有____条。',
      answer: '3',
      analysis: '与 AB 平行的棱是 CD、A₁B₁、C₁D₁，共 3 条。',
      tags: ['重点题型']
    }
  ],
  'space-parallel': [
    {
      id: 'solid-coach-12',
      type: 'single',
      stem: '若直线 a∥平面 α，直线 b⊂α，则直线 a 与 b 的位置关系是：',
      options: ['A. 一定平行', 'B. 一定异面', 'C. 平行或异面', 'D. 相交'],
      answer: 'C',
      analysis: 'a 与 b 不可能相交；可以平行，也可以异面。',
      tags: ['重点题型']
    },
    {
      id: 'solid-coach-13',
      type: 'fill',
      stem: '在正方体 ABCD-A₁B₁C₁D₁ 中，与平面 ABCD 平行的棱共有____条。',
      answer: '4',
      analysis: '上底面的 4 条棱 A₁B₁、B₁C₁、C₁D₁、D₁A₁ 都与平面 ABCD 平行。',
      tags: ['重点题型']
    }
  ],
  sampling: [
    {
      id: 'sp-coach-6',
      type: 'single',
      stem: '某校高一 600 人、高二 500 人、高三 400 人，用分层抽样抽取 150 人，高一应抽取：',
      options: ['A. 40 人', 'B. 50 人', 'C. 60 人', 'D. 70 人'],
      answer: 'C',
      analysis: '总人数 1500，抽样比 150/1500 = 1/10，高一抽 600×1/10 = 60 人。',
      tags: ['重点题型']
    },
    {
      id: 'sp-coach-7',
      type: 'fill',
      stem: '总体含 400 个个体，用简单随机抽样抽取 50 个，则每个个体被抽到的概率为____。',
      answer: '1/8',
      accept: ['1/8', '0.125', '12.5%'],
      analysis: '每个个体被抽到的概率均为 50/400 = 1/8。',
      tags: ['重点题型']
    }
  ],
  'sample-distribution': [
    {
      id: 'sp-coach-8',
      type: 'single',
      stem: '频率分布直方图中，纵轴表示：',
      options: ['A. 频率', 'B. 频数', 'C. 频率/组距', 'D. 组距'],
      answer: 'C',
      analysis: '纵轴表示频率/组距，小矩形面积 = 组距×频率/组距 = 频率。',
      tags: ['重点题型']
    },
    {
      id: 'sp-coach-9',
      type: 'fill',
      stem: '数据 2, 3, 5, 7, 8 的第 80 百分位数为____。',
      answer: '7.5',
      accept: ['7.5', '15/2'],
      analysis: '5×80% = 4 为整数，取第 4、5 个数据的平均数：(7+8)/2 = 7.5。',
      tags: ['重点题型']
    }
  ],
  'stats-case': [
    {
      id: 'sp-coach-10',
      type: 'single',
      stem: '关于用样本估计总体，下列说法正确的是：',
      options: [
        'A. 样本容量越大，估计通常越可靠',
        'B. 样本可以随意选取',
        'C. 样本平均数一定等于总体平均数',
        'D. 样本频率就是总体概率'
      ],
      answer: 'A',
      analysis: '在抽样合理的前提下，样本容量越大，样本越能代表总体，估计通常越可靠；样本应随机抽取，估计值不一定等于真实值。',
      tags: ['重点题型']
    },
    {
      id: 'sp-coach-11',
      type: 'fill',
      stem: '某校有 1000 名学生，随机抽取 100 人，其中近视 35 人，估计全校近视人数约为____。',
      answer: '350',
      analysis: '样本近视率 = 35/100 = 0.35，估计全校约 1000×0.35 = 350 人。',
      tags: ['重点题型']
    }
  ],
  'random-event': [
    {
      id: 'rnd-coach-1',
      type: 'single',
      stem: '从 1, 2, 3, 4 中任取一个数，事件“取到的数大于 4”是：',
      options: ['A. 必然事件', 'B. 不可能事件', 'C. 随机事件', 'D. 基本事件'],
      answer: 'B',
      analysis: '1~4 中没有大于 4 的数，该事件不可能发生，是不可能事件。',
      tags: ['重点题型']
    },
    {
      id: 'rnd-coach-2',
      type: 'fill',
      stem: '已知 P(A) = 0.35，则 P(Ā) = ____。',
      answer: '0.65',
      accept: ['0.65', '13/20'],
      analysis: '对立事件概率 P(Ā) = 1 − P(A) = 1 − 0.35 = 0.65。',
      tags: ['重点题型']
    }
  ],
  'frequency-prob': [
    {
      id: 'freq-coach-1',
      type: 'single',
      stem: '抛一枚硬币 200 次，正面朝上 102 次，则正面朝上的频率为：',
      options: ['A. 0.51', 'B. 0.5', 'C. 102', 'D. 0.49'],
      answer: 'A',
      analysis: '频率 = 频数/试验次数 = 102/200 = 0.51。',
      tags: ['重点题型']
    },
    {
      id: 'freq-coach-2',
      type: 'fill',
      stem: '用 1~10 的随机整数模拟命中率为 0.8 的投篮，规定____表示命中（写成“a~b”）。',
      answer: '1~8',
      accept: ['1~8', '1-8', '1至8', '1到8'],
      analysis: '1~10 中 1~8 占 80%，所以规定 1~8 表示命中，9、10 表示未命中。',
      tags: ['重点题型']
    }
  ],
  independence: [
    {
      id: 'pr-coach-6',
      type: 'single',
      stem: '甲、乙两人独立解同一道题，解出的概率分别为 0.6 和 0.5，则至少一人解出的概率为：',
      options: ['A. 0.3', 'B. 0.5', 'C. 0.8', 'D. 0.9'],
      answer: 'C',
      analysis: '两人都没解出的概率 = (1−0.6)(1−0.5) = 0.4×0.5 = 0.2，所以至少一人解出的概率 = 1 − 0.2 = 0.8。',
      tags: ['重点题型']
    },
    {
      id: 'pr-coach-7',
      type: 'fill',
      stem: '已知事件 A、B 相互独立，P(A) = 0.4，P(B) = 0.5，则 P(A∪B) = ____。',
      answer: '0.7',
      accept: ['0.7', '7/10'],
      analysis: 'P(AB) = 0.4×0.5 = 0.2，P(A∪B) = 0.4 + 0.5 − 0.2 = 0.7。',
      tags: ['重点题型']
    }
  ]
}

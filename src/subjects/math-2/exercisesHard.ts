import type { Exercise } from '../../core/types'

/** 高一下数学拔高题：每节 2 题（难度 3），用于整卷与进阶训练 */
export const exercisesHard: Record<string, Exercise[]> = {
  'vector-concept': [
    {
      id: 'vec-concept-h1',
      type: 'single',
      stem: '下列说法正确的是：',
      options: [
        'A. 若 |a| = |b|，则 a = ±b',
        'B. 若 a∥b 且 b∥c，则 a∥c',
        'C. 任意两个单位向量的模相等',
        'D. 相反向量的模不一定相等'
      ],
      answer: 'C',
      analysis: 'A 错：模相等方向不一定相同或相反；B 错：当 b = 0 时 a、c 不一定平行；C 对：单位向量模都是 1；D 错：相反向量模相等。'
    },
    {
      id: 'vec-concept-h2',
      type: 'multiple',
      stem: '下列结论正确的是：',
      options: [
        'A. 相等向量的方向相同、模相等',
        'B. 共线向量所在直线一定重合',
        'C. 零向量与任意向量平行',
        'D. 向量不能比较大小，但向量的模可以比较大小'
      ],
      answer: 'ACD',
      analysis: '相等向量定义即模相等、方向相同，A 对；共线向量所在直线可能平行，B 错；规定零向量与任意向量平行，C 对；向量不能比较大小而模可以，D 对。'
    }
  ],
  'vector-linear': [
    {
      id: 'vec-linear-h1',
      type: 'single',
      stem: '在 △ABC 中，M 为 BC 的中点，G 为 △ABC 的重心，则向量 AG 等于：',
      options: ['A. 1/2 AM', 'B. 2/3 AM', 'C. 3/4 AM', 'D. 1/3 AM'],
      answer: 'B',
      analysis: '重心分中线之比为 2:1，AG : GM = 2:1，所以 AG = 2/3 AM。'
    },
    {
      id: 'vec-linear-h2',
      type: 'fill',
      stem: '设 e₁、e₂ 不共线，若 a = e₁ + 2e₂，b = 2e₁ + λe₂ 且 a∥b，则 λ = ____。',
      answer: '4',
      analysis: 'a∥b 且 e₁、e₂ 不共线，对应系数成比例：2/1 = λ/2，得 λ = 4。'
    }
  ],
  'vector-dot': [
    {
      id: 'vec-dot-h1',
      type: 'single',
      stem: '已知 |a| = 1，|b| = 2，a·b = 1，则 |a + 2b| 等于：',
      options: ['A. √21', 'B. 5', 'C. √17', 'D. 3'],
      answer: 'A',
      analysis: '|a + 2b|² = |a|² + 4a·b + 4|b|² = 1 + 4 + 16 = 21，所以 |a + 2b| = √21。'
    },
    {
      id: 'vec-dot-h2',
      type: 'multiple',
      stem: '已知 a、b 为非零向量，则下列结论正确的是：',
      options: [
        'A. a·b > 0 ⇔ a 与 b 的夹角为锐角',
        'B. (a + b)·(a − b) = 0 ⇔ |a| = |b|',
        'C. |a·b| ≤ |a||b|',
        'D. a·b = |a||b| ⇔ a 与 b 同向'
      ],
      answer: 'BCD',
      analysis: 'A 错：a·b > 0 时夹角为锐角或 0°，需排除同向；B 对：(a+b)·(a−b)=|a|²−|b|²；C 对：由 cosθ∈[−1,1] 得；D 对：cosθ=1 时同向。'
    }
  ],
  'vector-basis': [
    {
      id: 'vec-basis-h1',
      type: 'single',
      stem: '设 e₁、e₂ 不共线，a = e₁ + e₂，b = 2e₁ − e₂，则 2a − b 等于：',
      options: ['A. 3e₂', 'B. 3e₁', 'C. −e₂', 'D. 4e₁ − 3e₂'],
      answer: 'A',
      analysis: '2a − b = 2(e₁+e₂) − (2e₁−e₂) = 2e₁ + 2e₂ − 2e₁ + e₂ = 3e₂。'
    },
    {
      id: 'vec-basis-h2',
      type: 'fill',
      stem: '取基底 e₁ = (1, 1)，e₂ = (1, −1)，若向量 (4, 2) = x e₁ + y e₂，则 x、y 分别为____（写成“x,y”）。',
      answer: '3,1',
      accept: ['3,1', '3，1', 'x=3,y=1', 'x=3，y=1'],
      analysis: '由 (4,2) = x(1,1) + y(1,−1) = (x+y, x−y)，得 x+y=4，x−y=2，解得 x=3，y=1。'
    }
  ],
  'vector-coordinate': [
    {
      id: 'vec-coord-h1',
      type: 'single',
      stem: '已知 a = (1, 2)，b = (x, −1)，且 a⊥b，则 x 等于：',
      options: ['A. 1/2', 'B. 2', 'C. −2', 'D. −1/2'],
      answer: 'B',
      analysis: 'a⊥b ⇔ a·b = x + 2×(−1) = 0，解得 x = 2。'
    },
    {
      id: 'vec-coord-h2',
      type: 'fill',
      stem: '与向量 a = (3, 4) 同向的单位向量的坐标为____。',
      answer: '(3/5,4/5)',
      accept: ['(3/5,4/5)', '(3/5，4/5)', '（3/5，4/5）', '3/5,4/5', '(0.6,0.8)'],
      analysis: '|a| = 5，同向单位向量为 a/|a| = (3/5, 4/5)。'
    }
  ],
  'triangle-laws': [
    {
      id: 'tri-law-h1',
      type: 'single',
      stem: '在 △ABC 中，a = 3，b = 4，C = 60°，则 c 等于：',
      options: ['A. √13', 'B. 7', 'C. √7', 'D. 5'],
      answer: 'A',
      analysis: '由余弦定理 c² = a² + b² − 2ab cosC = 9 + 16 − 2×3×4×1/2 = 13，所以 c = √13。'
    },
    {
      id: 'tri-law-h2',
      type: 'fill',
      stem: '在 △ABC 中，A = 30°，B = 45°，b = 2，则 a = ____。',
      answer: '√2',
      analysis: '由正弦定理 a/sinA = b/sinB，得 a = b sinA / sinB = 2×(1/2)/(√2/2) = √2。'
    }
  ],
  'triangle-application': [
    {
      id: 'tri-app-h1',
      type: 'single',
      stem: '在高 200 m 的山顶测得山脚某点的俯角为 30°，则该点到山顶的水平距离为：',
      options: ['A. 100 m', 'B. 200√3 m', 'C. 200 m', 'D. 400 m'],
      answer: 'B',
      analysis: '水平距离 d 满足 tan30° = 200/d，所以 d = 200/tan30° = 200√3 m。'
    },
    {
      id: 'tri-app-h2',
      type: 'fill',
      stem: '在 △ABC 中，AB = 5，AC = 3，BC = 4，则 △ABC 的面积为____。',
      answer: '6',
      analysis: '因为 3² + 4² = 5²，所以 ∠C = 90°，面积 S = 1/2×3×4 = 6。'
    }
  ],

  'complex-concept': [
    {
      id: 'cplx-concept-h1',
      type: 'single',
      stem: '若复数 z = (m² − 1) + (m − 1)i 是纯虚数，则实数 m 等于：',
      options: ['A. 1', 'B. −1', 'C. ±1', 'D. 0'],
      answer: 'B',
      analysis: '纯虚数要求实部为 0 且虚部不为 0：m² − 1 = 0 且 m − 1 ≠ 0，所以 m = −1。'
    },
    {
      id: 'cplx-concept-h2',
      type: 'multiple',
      stem: '设 z = a + bi（a, b∈R），则下列结论正确的是：',
      options: [
        'A. 若 z 为实数，则 b = 0',
        'B. 若 b ≠ 0，则 z 为虚数',
        'C. z 为纯虚数 ⇔ a = 0',
        'D. |z|² = z·z̄'
      ],
      answer: 'ABD',
      analysis: 'C 错：a = 0 且 b ≠ 0 才是纯虚数；A、B 是实数与虚数的定义；D 对：z·z̄ = a² + b² = |z|²。'
    }
  ],
  'complex-ops': [
    {
      id: 'cplx-ops-h1',
      type: 'single',
      stem: '复数 (1 + 2i)/(1 − i) 等于：',
      options: ['A. −1/2 + 3/2 i', 'B. 1/2 + 3/2 i', 'C. −1/2 − 3/2 i', 'D. 3/2 + 1/2 i'],
      answer: 'A',
      analysis: '分子分母同乘 1 + i：(1+2i)(1+i)/2 = (1 + 3i + 2i²)/2 = (−1 + 3i)/2 = −1/2 + 3/2 i。'
    },
    {
      id: 'cplx-ops-h2',
      type: 'fill',
      stem: '虚数单位 i 的 2025 次方 i²⁰²⁵ = ____。',
      answer: 'i',
      analysis: '2025 = 4×506 + 1，i 的幂以 4 为周期，所以 i²⁰²⁵ = i¹ = i。'
    }
  ],
  'complex-trig': [
    {
      id: 'cplx-trig-h1',
      type: 'single',
      stem: '复数 z = 1 + i 的三角形式是：',
      options: [
        'A. √2(cos π/4 + i sin π/4)',
        'B. 2(cos π/4 + i sin π/4)',
        'C. √2(cos π/2 + i sin π/2)',
        'D. √2(cos 3π/4 + i sin 3π/4)'
      ],
      answer: 'A',
      analysis: 'r = |1+i| = √2，cosθ = 1/√2，sinθ = 1/√2，取 θ = π/4，所以 z = √2(cos π/4 + i sin π/4)。'
    },
    {
      id: 'cplx-trig-h2',
      type: 'fill',
      stem: '若 z = cos(π/3) + i sin(π/3)，则 z⁶ = ____。',
      answer: '1',
      analysis: '由棣莫弗定理，z⁶ = cos(6×π/3) + i sin(6×π/3) = cos2π + i sin2π = 1。'
    }
  ],

  'solid-shape': [
    {
      id: 'solid-shape-h1',
      type: 'single',
      stem: '以矩形的一边所在直线为轴，其余三边旋转一周形成的曲面所围成的几何体是：',
      options: ['A. 圆柱', 'B. 圆锥', 'C. 圆台', 'D. 球'],
      answer: 'A',
      analysis: '矩形绕一边旋转一周形成的旋转体是圆柱。'
    },
    {
      id: 'solid-shape-h2',
      type: 'fill',
      stem: '棱长为 2 的正方体的体对角线长为____。',
      answer: '2√3',
      analysis: '正方体体对角线长为棱长的 √3 倍，即 2√3。'
    }
  ],
  'solid-intuitive': [
    {
      id: 'solid-intuitive-h1',
      type: 'single',
      stem: '用斜二测画法画边长为 2 的正方形，所得直观图的面积是：',
      options: ['A. 4', 'B. √2', 'C. 2√2', 'D. 8'],
      answer: 'B',
      analysis: '直观图面积 = 原图面积×√2/4 = 4×√2/4 = √2。'
    },
    {
      id: 'solid-intuitive-h2',
      type: 'fill',
      stem: '一个平面图形的面积为 8，用斜二测画法画出的直观图面积为____。',
      answer: '2√2',
      analysis: 'S直观图 = (√2/4)×S原图 = (√2/4)×8 = 2√2。'
    }
  ],
  'solid-metric': [
    {
      id: 'solid-metric-h1',
      type: 'single',
      stem: '半径为 3 的球的体积是：',
      options: ['A. 12π', 'B. 36π', 'C. 108π', 'D. 9π'],
      answer: 'B',
      analysis: 'V = 4/3 π R³ = 4/3 π×27 = 36π。'
    },
    {
      id: 'solid-metric-h2',
      type: 'fill',
      stem: '圆锥的底面半径为 3，母线长为 5，则它的体积为____。',
      answer: '12π',
      analysis: '高 h = √(5²−3²) = 4，V = 1/3 π r² h = 1/3 π×9×4 = 12π。'
    }
  ],
  'space-relation': [
    {
      id: 'space-rel-h1',
      type: 'single',
      stem: '空间中三条直线两两相交，最多可以确定平面的个数是：',
      options: ['A. 1', 'B. 2', 'C. 3', 'D. 无数'],
      answer: 'C',
      analysis: '当三条直线交于同一点且不共面时，每两条确定一个平面，共确定 3 个平面；否则只能确定 1 个。'
    },
    {
      id: 'space-rel-h2',
      type: 'fill',
      stem: '在正方体 ABCD-A₁B₁C₁D₁ 中，与棱 AB 异面的棱共有____条。',
      answer: '4',
      analysis: '正方体共 12 条棱，与 AB 相交的有 4 条，与 AB 平行的有 3 条，其余 12−1−4−3 = 4 条与 AB 异面。'
    }
  ],
  'space-parallel': [
    {
      id: 'space-parallel-h1',
      type: 'single',
      stem: '已知平面 α∥平面 β，直线 a⊂α，直线 b⊂β，则直线 a 与 b 的位置关系是：',
      options: ['A. 一定平行', 'B. 一定异面', 'C. 平行或异面', 'D. 相交'],
      answer: 'C',
      analysis: 'a、b 分别在两个平行平面内，不可能相交；可能平行，也可能异面。'
    },
    {
      id: 'space-parallel-h2',
      type: 'fill',
      stem: '在正方体 ABCD-A₁B₁C₁D₁ 中，与平面 ABCD 平行的棱共有____条。',
      answer: '4',
      analysis: '上底面的四条棱 A₁B₁、B₁C₁、C₁D₁、D₁A₁ 都与平面 ABCD 平行，共 4 条。'
    }
  ],
  'space-perpendicular': [
    {
      id: 'space-perp-h1',
      type: 'single',
      stem: '在正方体 ABCD-A₁B₁C₁D₁ 中，直线 AB₁ 与平面 ABCD 所成的角为：',
      options: ['A. 30°', 'B. 45°', 'C. 60°', 'D. 90°'],
      answer: 'B',
      analysis: 'AB₁ 在平面 ABCD 内的射影为 AB，∠B₁AB 即为所求角，tan∠B₁AB = BB₁/AB = 1，所以为 45°。'
    },
    {
      id: 'space-perp-h2',
      type: 'fill',
      stem: '棱长为 1 的正方体 ABCD-A₁B₁C₁D₁ 中，点 A 到平面 A₁BD 的距离为____。',
      answer: '√3/3',
      accept: ['√3/3', '1/√3', '√3/3'],
      analysis: '以 A 为原点建系，平面 A₁BD 的方程为 x+y+z=1，点 A 到该平面的距离为 |0+0+0−1|/√(1²+1²+1²) = √3/3。'
    }
  ],

  sampling: [
    {
      id: 'sampling-h1',
      type: 'single',
      stem: '某校高一、高二、高三年级人数之比为 3:4:5，用分层随机抽样抽取容量为 60 的样本，则高三年级应抽取的人数为：',
      options: ['A. 15', 'B. 20', 'C. 25', 'D. 30'],
      answer: 'C',
      analysis: '高三年级占 5/(3+4+5) = 5/12，应抽取 60×5/12 = 25 人。'
    },
    {
      id: 'sampling-h2',
      type: 'fill',
      stem: '总体含 500 个个体，用简单随机抽样抽取 20 个，则每个个体被抽到的概率为____（用分数表示）。',
      answer: '1/25',
      accept: ['1/25', '0.04', '4%', '20/500'],
      analysis: '每个个体被抽到的概率均为 20/500 = 1/25。'
    }
  ],
  'sample-distribution': [
    {
      id: 'sample-dist-h1',
      type: 'single',
      stem: '数据 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 的第 75 百分位数是：',
      options: ['A. 7.5', 'B. 8', 'C. 7', 'D. 9'],
      answer: 'B',
      analysis: '10×75% = 7.5 不是整数，取第 8 个数据，即 8。'
    },
    {
      id: 'sample-dist-h2',
      type: 'fill',
      stem: '频率分布直方图中，某组的频率/组距为 0.02，组距为 10，则该组的频率为____。',
      answer: '0.2',
      accept: ['0.2', '1/5', '20%'],
      analysis: '频率 = 频率/组距×组距 = 0.02×10 = 0.2。'
    }
  ],
  'sample-summary': [
    {
      id: 'sample-summary-h1',
      type: 'single',
      stem: '数据 1, 2, 3, 4, 5 的方差是：',
      options: ['A. 1', 'B. 2', 'C. 3', 'D. 10'],
      answer: 'B',
      analysis: '平均数为 3，方差 = [(1−3)²+(2−3)²+0²+1²+2²]/5 = 10/5 = 2。'
    },
    {
      id: 'sample-summary-h2',
      type: 'fill',
      stem: '若数据 x₁, x₂, …, xₙ 的方差为 2，则数据 2x₁+1, 2x₂+1, …, 2xₙ+1 的方差为____。',
      answer: '8',
      analysis: '加 1 不改变方差，乘 2 后方差变为原来的 2² = 4 倍，即 8。'
    }
  ],
  'stats-case': [
    {
      id: 'stats-case-h1',
      type: 'single',
      stem: '某班 50 名学生，男生 30 人平均身高 170 cm，女生 20 人平均身高 160 cm，则全班平均身高为：',
      options: ['A. 164 cm', 'B. 166 cm', 'C. 165 cm', 'D. 168 cm'],
      answer: 'B',
      analysis: '加权平均：(30×170 + 20×160)/50 = (5100 + 3200)/50 = 166 cm。'
    },
    {
      id: 'stats-case-h2',
      type: 'fill',
      stem: '分层随机抽样中，各层抽取的个体数之比应与各层个体数之比____（填“相同”或“无关”）。',
      answer: '相同',
      analysis: '分层随机抽样按比例分配样本量，各层抽取比例相同。'
    }
  ],

  'random-event': [
    {
      id: 'rnd-event-h1',
      type: 'single',
      stem: '从 1, 2, 3, 4 中任取两个不同的数，事件 A 为“至少有一个偶数”，则 A 的对立事件为：',
      options: ['A. 两个都是偶数', 'B. 两个都是奇数', 'C. 恰有一个偶数', 'D. 没有偶数或有一个偶数'],
      answer: 'B',
      analysis: '“至少有一个偶数”的对立事件是“没有偶数”，即两个都是奇数。'
    },
    {
      id: 'rnd-event-h2',
      type: 'fill',
      stem: '掷两枚质地均匀的骰子，事件“点数之和大于 12”的概率为____。',
      answer: '0',
      analysis: '两枚骰子点数之和最大为 12，不可能大于 12，是不可能事件，概率为 0。'
    }
  ],
  'classical-prob': [
    {
      id: 'classical-prob-h1',
      type: 'single',
      stem: '同时掷两枚质地均匀的骰子，点数之和为 7 的概率是：',
      options: ['A. 1/6', 'B. 1/12', 'C. 5/36', 'D. 1/9'],
      answer: 'A',
      analysis: '共有 36 个等可能结果，和为 7 的有 6 个，概率为 6/36 = 1/6。'
    },
    {
      id: 'classical-prob-h2',
      type: 'fill',
      stem: '从 1, 2, 3, 4, 5 中任取两个不同的数，其和为偶数的概率为____。',
      answer: '2/5',
      accept: ['2/5', '0.4'],
      analysis: '总取法 10 种；和为偶数需两数同奇偶：3 个奇数取 2 有 3 种，2 个偶数取 2 有 1 种，共 4 种，概率 4/10 = 2/5。'
    }
  ],
  independence: [
    {
      id: 'independence-h1',
      type: 'single',
      stem: '甲、乙两人独立射击，命中率分别为 0.6 和 0.5，则恰有一人命中的概率为：',
      options: ['A. 0.3', 'B. 0.5', 'C. 0.8', 'D. 0.2'],
      answer: 'B',
      analysis: '恰有一人命中 = 甲中乙不中 + 甲不中乙中 = 0.6×0.5 + 0.4×0.5 = 0.3 + 0.2 = 0.5。'
    },
    {
      id: 'independence-h2',
      type: 'fill',
      stem: '三人独立破译同一密码，破译概率分别为 1/2、1/3、1/4，则密码被破译的概率为____。',
      answer: '3/4',
      accept: ['3/4', '0.75'],
      analysis: '密码未被破译的概率 = (1−1/2)(1−1/3)(1−1/4) = 1/2×2/3×3/4 = 1/4，故被破译的概率为 1 − 1/4 = 3/4。'
    }
  ],
  'frequency-prob': [
    {
      id: 'freq-prob-h1',
      type: 'single',
      stem: '抛一枚图钉，“钉尖朝上”的概率约为 0.4，则抛 1000 次，钉尖朝上的次数约为：',
      options: ['A. 40', 'B. 400', 'C. 600', 'D. 1000'],
      answer: 'B',
      analysis: '用频率估计次数：1000×0.4 = 400。'
    },
    {
      id: 'freq-prob-h2',
      type: 'fill',
      stem: '用 1~4 的随机整数模拟抛一枚均匀硬币，规定 1、2 表示正面，则一次模拟中出现正面对应的随机数是____。',
      answer: '1,2',
      accept: ['1,2', '1、2', '1，2'],
      analysis: '正面朝上的概率为 1/2，1~4 中 1、2 占一半，故用 1、2 表示正面。'
    }
  ]
}

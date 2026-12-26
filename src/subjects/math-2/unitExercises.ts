import type { Exercise } from '../../core/types'

/** 高一下数学单元过关题：每章 10 题 */
export const unitExercises: Record<string, Exercise[]> = {
  m6: [
    {
      id: 'u-m6-1',
      type: 'single',
      difficulty: 1,
      stem: '在四边形 ABCD 中，向量 AB + BC + CD 等于：',
      options: ['A. AD', 'B. DA', 'C. AC', 'D. 0'],
      answer: 'A',
      analysis: '由向量加法的三角形法则，AB+BC+CD = AC+CD = AD。'
    },
    {
      id: 'u-m6-2',
      type: 'single',
      difficulty: 1,
      stem: '已知 |a| = 2，|b| = 1，a 与 b 的夹角为 60°，则 a·b 等于：',
      options: ['A. 1', 'B. 2', 'C. √3', 'D. 1/2'],
      answer: 'A',
      analysis: 'a·b = |a||b|cos60° = 2×1×1/2 = 1。'
    },
    {
      id: 'u-m6-3',
      type: 'single',
      difficulty: 2,
      stem: '已知 a = (1, 2)，b = (2, −3)，则 a·b 等于：',
      options: ['A. −4', 'B. 4', 'C. 8', 'D. −8'],
      answer: 'A',
      analysis: 'a·b = 1×2 + 2×(−3) = 2 − 6 = −4。'
    },
    {
      id: 'u-m6-4',
      type: 'single',
      difficulty: 2,
      stem: '在 △ABC 中，a = 2，b = 3，C = 60°，则 c 等于：',
      options: ['A. √7', 'B. 7', 'C. √5', 'D. 5'],
      answer: 'A',
      analysis: 'c² = a² + b² − 2ab cosC = 4 + 9 − 2×2×3×1/2 = 7，所以 c = √7。'
    },
    {
      id: 'u-m6-5',
      type: 'multiple',
      difficulty: 2,
      stem: '已知 a = (1, 2)，b = (−2, 1)，则下列结论正确的是：',
      options: ['A. a⊥b', 'B. |a| = |b|', 'C. a∥b', 'D. a + b = (−1, 3)'],
      answer: 'ABD',
      analysis: 'a·b = −2 + 2 = 0，A 对；|a| = |b| = √5，B 对；平行需 1×1 − 2×(−2) = 5 ≠ 0，C 错；a+b = (−1, 3)，D 对。'
    },
    {
      id: 'u-m6-6',
      type: 'multiple',
      difficulty: 2,
      stem: '关于解三角形，下列说法正确的是：',
      options: [
        'A. 正弦定理 a/sinA = 2R（R 为外接圆半径）',
        'B. 正弦定理可直接求已知两边及其夹角的三角形',
        'C. 余弦定理可用于判断三角形形状',
        'D. 三角形面积 S = 1/2 ab sinC'
      ],
      answer: 'ACD',
      analysis: 'B 错：已知两边及其夹角应使用余弦定理求第三边；A、C、D 正确。'
    },
    {
      id: 'u-m6-7',
      type: 'fill',
      difficulty: 2,
      stem: '若 a = (2, 4)，b = (1, x)，且 a∥b，则 x = ____。',
      answer: '2',
      analysis: 'a∥b 则 2x − 4×1 = 0，解得 x = 2。'
    },
    {
      id: 'u-m6-8',
      type: 'fill',
      difficulty: 2,
      stem: '在 △ABC 中，A = 60°，b = 2，c = 3，则 △ABC 的面积为____。',
      answer: '3√3/2',
      accept: ['3√3/2', '(3√3)/2', '1.5√3'],
      analysis: 'S = 1/2 bc sinA = 1/2×2×3×√3/2 = 3√3/2。'
    },
    {
      id: 'u-m6-9',
      type: 'short',
      difficulty: 3,
      stem: '已知 |a| = 2，|b| = 1，a·b = 1。\n（1）求 |a + b|；\n（2）求 a 与 b 的夹角。',
      answer: '（1）√7；（2）60°（或 π/3）。',
      analysis: '（1）|a+b|² = |a|² + 2a·b + |b|² = 4 + 2 + 1 = 7，所以 |a+b| = √7。\n（2）设 a 与 b 的夹角为 θ，则 cosθ = a·b/(|a||b|) = 1/(2×1) = 1/2，又 θ∈[0, π]，所以 θ = 60°。',
      tags: ['重点题型']
    },
    {
      id: 'u-m6-10',
      type: 'short',
      difficulty: 3,
      stem: '在 △ABC 中，a = √3，b = 1，A = 60°。\n（1）求角 B；\n（2）求边 c。',
      answer: '（1）B = 30°；（2）c = 2。',
      analysis: '（1）由正弦定理 sinB = b sinA / a = 1×(√3/2)/√3 = 1/2。因为 a > b，所以 A > B，故 B = 30°。\n（2）C = 180° − 60° − 30° = 90°，所以 c 为斜边，c = √(a² + b²) = √(3 + 1) = 2。',
      tags: ['重点题型']
    }
  ],
  m7: [
    {
      id: 'u-m7-1',
      type: 'single',
      difficulty: 1,
      stem: '虚数单位 i 满足 i² = −1，则 i³ 等于：',
      options: ['A. i', 'B. −i', 'C. 1', 'D. −1'],
      answer: 'B',
      analysis: 'i³ = i²·i = −i。'
    },
    {
      id: 'u-m7-2',
      type: 'single',
      difficulty: 1,
      stem: '复数 (1 + i)(1 − i) 等于：',
      options: ['A. 0', 'B. 2', 'C. 2i', 'D. −2'],
      answer: 'B',
      analysis: '由平方差公式 (1+i)(1−i) = 1 − i² = 1 + 1 = 2。'
    },
    {
      id: 'u-m7-3',
      type: 'single',
      difficulty: 2,
      stem: '复数 z = 2 − 3i 的共轭复数是：',
      options: ['A. −2 − 3i', 'B. −2 + 3i', 'C. 2 + 3i', 'D. 3 − 2i'],
      answer: 'C',
      analysis: '实部不变、虚部变为相反数，z̄ = 2 + 3i。'
    },
    {
      id: 'u-m7-4',
      type: 'single',
      difficulty: 2,
      stem: '复数 z = 3 + 4i 的模 |z| 等于：',
      options: ['A. 5', 'B. 7', 'C. √7', 'D. 25'],
      answer: 'A',
      analysis: '|z| = √(3² + 4²) = √25 = 5。'
    },
    {
      id: 'u-m7-5',
      type: 'multiple',
      difficulty: 2,
      stem: '关于复数，下列说法正确的是：',
      options: [
        'A. 实数集是复数集的子集',
        'B. 若 a + bi = c + di（a,b,c,d∈R），则 a = c 且 b = d',
        'C. 任意复数都有共轭复数',
        'D. 任意两个复数都可以比较大小'
      ],
      answer: 'ABC',
      analysis: 'D 错：只有实数可以比较大小，复数不能比较大小；A、B、C 正确。'
    },
    {
      id: 'u-m7-6',
      type: 'multiple',
      difficulty: 2,
      stem: '对于复数 z = 1 + i，下列结论正确的是：',
      options: ['A. |z| = √2', 'B. z̄ = 1 − i', 'C. z² = 2i', 'D. z 在复平面内对应的点在第一象限'],
      answer: 'ABCD',
      analysis: '|z| = √(1+1) = √2；共轭为 1−i；z² = 1 + 2i + i² = 2i；对应点 (1,1) 在第一象限。'
    },
    {
      id: 'u-m7-7',
      type: 'fill',
      difficulty: 2,
      stem: '若复数 z = (m − 1) + 2i（m∈R）是纯虚数，则 m = ____。',
      answer: '1',
      analysis: '纯虚数要求实部为 0 且虚部不为 0，虚部为 2≠0，由 m − 1 = 0 得 m = 1。'
    },
    {
      id: 'u-m7-8',
      type: 'fill',
      difficulty: 2,
      stem: '复数 (1 + i)² = ____。',
      answer: '2i',
      accept: ['2i', '2i'],
      analysis: '(1+i)² = 1 + 2i + i² = 2i。'
    },
    {
      id: 'u-m7-9',
      type: 'short',
      difficulty: 3,
      stem: '已知复数 z = (1 + 3i)/(1 + i)。\n（1）化简 z 为代数形式；\n（2）求 |z|。',
      answer: '（1）z = 2 + i；（2）|z| = √5。',
      analysis: '（1）分子分母同乘 1 − i：z = (1+3i)(1−i)/(1+1) = (1 − i + 3i − 3i²)/2 = (4 + 2i)/2 = 2 + i。\n（2）|z| = √(2² + 1²) = √5。',
      tags: ['重点题型']
    },
    {
      id: 'u-m7-10',
      type: 'short',
      difficulty: 3,
      stem: '已知复数 z 满足 z(1 + i) = 2 − 2i。\n（1）求 z；\n（2）求 z 的共轭复数及 z 在复平面内对应的点坐标。',
      answer: '（1）z = −2i；（2）z̄ = 2i，对应点为 (0, −2)。',
      analysis: '（1）z = (2−2i)/(1+i) = (2−2i)(1−i)/2 = (2 − 2i − 2i + 2i²)/2 = (−4i)/2 = −2i。\n（2）z = −2i 的共轭复数 z̄ = 2i；z 对应复平面内的点 (0, −2)。',
      tags: ['重点题型']
    }
  ],
  m8: [
    {
      id: 'u-m8-1',
      type: 'single',
      difficulty: 1,
      stem: '棱长为 2 的正方体的体积是：',
      options: ['A. 4', 'B. 6', 'C. 8', 'D. 12'],
      answer: 'C',
      analysis: 'V = a³ = 2³ = 8。'
    },
    {
      id: 'u-m8-2',
      type: 'single',
      difficulty: 1,
      stem: '半径为 2 的球的表面积是：',
      options: ['A. 4π', 'B. 8π', 'C. 16π', 'D. 32π/3'],
      answer: 'C',
      analysis: 'S = 4πR² = 4π×4 = 16π。'
    },
    {
      id: 'u-m8-3',
      type: 'single',
      difficulty: 2,
      stem: '用斜二测画法画直观图时，平行于 y 轴（或 y′ 轴）的线段长度：',
      options: ['A. 不变', 'B. 变为原来的 1/2', 'C. 变为原来的 2 倍', 'D. 变为原来的 √2/2'],
      answer: 'B',
      analysis: '斜二测画法中，平行于 y 轴的线段长度变为原来的 1/2。'
    },
    {
      id: 'u-m8-4',
      type: 'single',
      difficulty: 2,
      stem: '一条直线与一个平面垂直的判定定理是：',
      options: [
        'A. 垂直于平面内一条直线',
        'B. 垂直于平面内两条平行直线',
        'C. 垂直于平面内两条相交直线',
        'D. 平行于平面内一条直线'
      ],
      answer: 'C',
      analysis: '线面垂直的判定定理：若一条直线垂直于平面内两条相交直线，则该直线与此平面垂直。'
    },
    {
      id: 'u-m8-5',
      type: 'multiple',
      difficulty: 2,
      stem: '下列关于基本立体图形的说法正确的是：',
      options: [
        'A. 棱柱的侧棱互相平行',
        'B. 棱台的上、下底面相似',
        'C. 球是旋转体',
        'D. 棱锥的底面一定是三角形'
      ],
      answer: 'ABC',
      analysis: 'D 错：棱锥的底面可以是任意多边形；A、B、C 正确。'
    },
    {
      id: 'u-m8-6',
      type: 'multiple',
      difficulty: 2,
      stem: '关于空间中的平行与垂直，下列说法正确的是：',
      options: [
        'A. 若直线 a∥平面 α，则 a 平行于平面 α 内的无数条直线',
        'B. 若直线 a⊥平面 α，则 a 垂直于平面 α 内的所有直线',
        'C. 平行于同一平面的两条直线一定平行',
        'D. 垂直于同一平面的两条直线平行'
      ],
      answer: 'ABD',
      analysis: 'C 错：平行于同一平面的两条直线可能平行、相交或异面；A、B、D 正确。'
    },
    {
      id: 'u-m8-7',
      type: 'fill',
      difficulty: 2,
      stem: '底面半径为 1、高为 3 的圆柱的体积为____。',
      answer: '3π',
      analysis: 'V = πr²h = π×1²×3 = 3π。'
    },
    {
      id: 'u-m8-8',
      type: 'fill',
      difficulty: 2,
      stem: '棱长为 1 的正方体中，体对角线的长为____。',
      answer: '√3',
      analysis: '体对角线长为 √(1²+1²+1²) = √3。'
    },
    {
      id: 'u-m8-9',
      type: 'short',
      difficulty: 3,
      stem: '在棱长为 2 的正方体 ABCD-A₁B₁C₁D₁ 中：\n（1）求异面直线 AB 与 A₁D₁ 所成的角；\n（2）求直线 A₁B 与平面 ABCD 所成的角。',
      answer: '（1）90°；（2）45°。',
      analysis: '（1）因为 A₁D₁∥AD，所以 AB 与 A₁D₁ 所成的角等于 AB 与 AD 所成的角，即 90°。\n（2）A₁B 在平面 ABCD 内的射影为 AB，∠A₁BA 即为直线 A₁B 与平面 ABCD 所成的角。在 Rt△A₁AB 中，tan∠A₁BA = AA₁/AB = 2/2 = 1，所以该角为 45°。',
      tags: ['重点题型']
    },
    {
      id: 'u-m8-10',
      type: 'short',
      difficulty: 3,
      stem: '已知圆锥的底面半径为 3，母线长为 5。\n（1）求圆锥的高；\n（2）求圆锥的体积与侧面积。',
      answer: '（1）高为 4；（2）体积为 12π，侧面积为 15π。',
      analysis: '（1）高 h = √(l² − r²) = √(25 − 9) = 4。\n（2）V = 1/3 πr²h = 1/3 π×9×4 = 12π；侧面积 S侧 = πrl = π×3×5 = 15π。',
      tags: ['重点题型']
    }
  ],
  m9: [
    {
      id: 'u-m9-1',
      type: 'single',
      difficulty: 1,
      stem: '简单随机抽样的特点是：',
      options: [
        'A. 每个个体被抽到的机会相等，且不放回',
        'B. 每个个体被抽到的机会相等，且有放回',
        'C. 按比例分配样本',
        'D. 只抽取总体中较大的个体'
      ],
      answer: 'A',
      analysis: '简单随机抽样要求总体中每个个体被抽到的机会相等，通常采用不放回抽样。'
    },
    {
      id: 'u-m9-2',
      type: 'single',
      difficulty: 1,
      stem: '样本数据 2, 4, 6, 8, 10 的平均数是：',
      options: ['A. 5', 'B. 6', 'C. 7', 'D. 8'],
      answer: 'B',
      analysis: '(2+4+6+8+10)/5 = 30/5 = 6。'
    },
    {
      id: 'u-m9-3',
      type: 'single',
      difficulty: 2,
      stem: '数据 1, 2, 2, 3, 4 的众数是：',
      options: ['A. 1', 'B. 2', 'C. 3', 'D. 4'],
      answer: 'B',
      analysis: '出现次数最多的数据是 2，所以众数为 2。'
    },
    {
      id: 'u-m9-4',
      type: 'single',
      difficulty: 2,
      stem: '某组数据的频率为 0.25，样本容量为 40，则该组的频数为：',
      options: ['A. 5', 'B. 10', 'C. 15', 'D. 20'],
      answer: 'B',
      analysis: '频数 = 频率×样本容量 = 0.25×40 = 10。'
    },
    {
      id: 'u-m9-5',
      type: 'multiple',
      difficulty: 2,
      stem: '关于频率分布直方图，下列说法正确的是：',
      options: [
        'A. 各小矩形面积之和为 1',
        'B. 纵轴表示“频率/组距”',
        'C. 每个小矩形的面积表示相应组的频率',
        'D. 纵轴表示“频率”'
      ],
      answer: 'ABC',
      analysis: '直方图的纵轴是频率/组距，小矩形面积 = 组距×(频率/组距) = 频率，所有小矩形面积和为 1。'
    },
    {
      id: 'u-m9-6',
      type: 'multiple',
      difficulty: 2,
      stem: '关于数字特征，下列说法正确的是：',
      options: [
        'A. 平均数容易受极端值影响',
        'B. 方差越大，数据波动越大',
        'C. 标准差是方差的平方',
        'D. 每个数据都加 2，方差不变'
      ],
      answer: 'ABD',
      analysis: 'C 错：标准差是方差的算术平方根；A、B、D 正确。'
    },
    {
      id: 'u-m9-7',
      type: 'fill',
      difficulty: 2,
      stem: '数据 3, 4, 5, 6, 7 的方差为____。',
      answer: '2',
      analysis: '平均数为 5，方差 = [(−2)²+(−1)²+0²+1²+2²]/5 = 10/5 = 2。'
    },
    {
      id: 'u-m9-8',
      type: 'fill',
      difficulty: 2,
      stem: '数据 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 的第 50 百分位数（中位数）为____。',
      answer: '5.5',
      accept: ['5.5', '11/2'],
      analysis: '10×50% = 5 为整数，取第 5、6 个数据的平均数：(5+6)/2 = 5.5。'
    },
    {
      id: 'u-m9-9',
      type: 'short',
      difficulty: 3,
      stem: '某班共有 50 名学生，其中男生 20 人，平均身高 170 cm；女生 30 人，平均身高 160 cm。\n（1）求全班学生的平均身高；\n（2）若有 1 名男生转学离开，平均身高如何变化？（只需说明变高还是变低）',
      answer: '（1）164 cm；（2）平均身高升高。',
      analysis: '（1）全班平均身高 = (20×170 + 30×160)/50 = (3400 + 4800)/50 = 8200/50 = 164 cm。\n（2）男生平均身高 170 cm 高于全班平均 164 cm，去掉 1 名男生会使总平均身高升高。',
      tags: ['重点题型']
    },
    {
      id: 'u-m9-10',
      type: 'short',
      difficulty: 3,
      stem: '已知一组样本数据为 1, 2, 3, 4, 5。\n（1）求这组数据的平均数；\n（2）求这组数据的方差与标准差。',
      answer: '（1）3；（2）方差为 2，标准差为 √2。',
      analysis: '（1）平均数 = (1+2+3+4+5)/5 = 3。\n（2）方差 s² = [(1−3)²+(2−3)²+0²+1²+2²]/5 = (4+1+0+1+4)/5 = 2；标准差 s = √2。',
      tags: ['重点题型']
    }
  ],
  m10: [
    {
      id: 'u-m10-1',
      type: 'single',
      difficulty: 1,
      stem: '必然事件的概率是：',
      options: ['A. 0', 'B. 1/2', 'C. 1', 'D. 不确定'],
      answer: 'C',
      analysis: '必然事件一定发生，概率为 1。'
    },
    {
      id: 'u-m10-2',
      type: 'single',
      difficulty: 1,
      stem: '若事件 A 与 B 互斥，则：',
      options: ['A. P(A∪B) = P(A) + P(B)', 'B. P(AB) = P(A)P(B)', 'C. A 与 B 对立', 'D. P(A) + P(B) = 1'],
      answer: 'A',
      analysis: '互斥事件满足概率加法公式 P(A∪B) = P(A) + P(B)。'
    },
    {
      id: 'u-m10-3',
      type: 'single',
      difficulty: 2,
      stem: '掷一枚质地均匀的骰子，出现点数为 3 的概率是：',
      options: ['A. 1/2', 'B. 1/3', 'C. 1/6', 'D. 1'],
      answer: 'C',
      analysis: '共有 6 个等可能结果，点数为 3 只有 1 个，概率为 1/6。'
    },
    {
      id: 'u-m10-4',
      type: 'single',
      difficulty: 2,
      stem: '若 P(A) = 0.4，则 P(Ā) 等于：',
      options: ['A. 0.4', 'B. 0.6', 'C. 0.16', 'D. 0.8'],
      answer: 'B',
      analysis: 'P(Ā) = 1 − P(A) = 1 − 0.4 = 0.6。'
    },
    {
      id: 'u-m10-5',
      type: 'multiple',
      difficulty: 2,
      stem: '关于互斥事件与相互独立事件，下列说法正确的是：',
      options: [
        'A. 互斥事件不一定是对立事件',
        'B. 对立事件一定是互斥事件',
        'C. 相互独立的事件可以同时发生',
        'D. 互斥事件一定相互独立'
      ],
      answer: 'ABC',
      analysis: 'D 错：当 P(A)>0、P(B)>0 时，互斥事件不能同时发生，P(AB)=0≠P(A)P(B)，故不独立。'
    },
    {
      id: 'u-m10-6',
      type: 'multiple',
      difficulty: 2,
      stem: '同时掷两枚质地均匀的骰子，下列结论正确的是：',
      options: [
        'A. 点数之和为 2 的概率是 1/36',
        'B. 点数之和为 7 的概率是 1/6',
        'C. 点数之和为 12 的概率是 1/36',
        'D. 点数之和为奇数与为偶数的概率相等'
      ],
      answer: 'ABCD',
      analysis: '共有 36 个等可能结果。和为 2 仅 (1,1)，1/36；和为 7 有 6 种，1/6；和为 12 仅 (6,6)，1/36；和为奇数、偶数各有 18 种，概率均为 1/2。'
    },
    {
      id: 'u-m10-7',
      type: 'fill',
      difficulty: 2,
      stem: '从 1~10 这 10 个整数中任取一个，取到 3 的倍数的概率为____。',
      answer: '3/10',
      accept: ['3/10', '0.3'],
      analysis: '3 的倍数有 3、6、9 共 3 个，概率为 3/10。'
    },
    {
      id: 'u-m10-8',
      type: 'fill',
      difficulty: 2,
      stem: '已知事件 A、B 相互独立，P(A) = 0.5，P(B) = 0.4，则 P(AB) = ____。',
      answer: '0.2',
      accept: ['0.2', '1/5'],
      analysis: 'P(AB) = P(A)P(B) = 0.5×0.4 = 0.2。'
    },
    {
      id: 'u-m10-9',
      type: 'short',
      difficulty: 3,
      stem: '甲、乙两人独立解同一道题，甲解出的概率为 1/2，乙解出的概率为 1/3。\n（1）求两人都解出这道题的概率；\n（2）求至少有一人解出这道题的概率。',
      answer: '（1）1/6；（2）2/3。',
      analysis: '设 A 为“甲解出”，B 为“乙解出”，A、B 独立。\n（1）P(AB) = P(A)P(B) = 1/2×1/3 = 1/6。\n（2）两人都未解出的概率 P(ĀB̄) = 1/2×2/3 = 1/3，所以至少一人解出的概率为 1 − 1/3 = 2/3。',
      tags: ['重点题型']
    },
    {
      id: 'u-m10-10',
      type: 'short',
      difficulty: 3,
      stem: '袋中有 3 个红球和 2 个白球，从中任取 2 个球。\n（1）求取出的 2 个球都是红球的概率；\n（2）求至少取出 1 个红球的概率。',
      answer: '（1）3/10；（2）9/10。',
      analysis: '从 5 个球中任取 2 个共有 C(5,2) = 10 个等可能结果。\n（1）都是红球的结果有 C(3,2) = 3 个，概率为 3/10。\n（2）都是白球的结果有 C(2,2) = 1 个，概率为 1/10，所以至少取出 1 个红球的概率为 1 − 1/10 = 9/10。',
      tags: ['重点题型']
    }
  ]
}

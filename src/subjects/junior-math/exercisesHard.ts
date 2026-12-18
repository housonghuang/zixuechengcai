import type { Exercise } from '../../core/types'

/** 初一上册数学拔高题库（每小节 1 题，难度 3） */
export const exercisesHard: Record<string, Exercise[]> = {
  'jm-positive-negative': [
    { id: 'jm-positive-negative-h1', type: 'fill', stem: '若某地海拔为 −30 米，另一地海拔为 −80 米，则两地海拔相差____米。', answer: '50', analysis: '两地海拔相差 −30 − (−80) = 50（米），海拔差为非负数。', difficulty: 3 }
  ],
  'jm-rational': [
    { id: 'jm-rational-h1', type: 'single', stem: '下列说法正确的是：', options: ['有理数分为正有理数和负有理数', '0 是最小的有理数', '不存在最大的有理数', '一个有理数不是整数就是负数'], answer: 'C', analysis: '有理数还包括 0，A 错；没有最小的有理数也没有最大的有理数，B 错 C 对；有理数包括整数和分数，D 错。', difficulty: 3 }
  ],
  'jm-number-line': [
    { id: 'jm-number-line-h1', type: 'single', stem: '数轴上点 A、B 表示的数分别是 −2 和 4，若点 C 到 A、B 两点的距离相等，则点 C 表示的数是：', options: ['1', '2', '3', '0'], answer: 'A', analysis: '点 C 是 AB 的中点，表示的数为 (−2 + 4) ÷ 2 = 1。', difficulty: 3 }
  ],
  'jm-opposite-absolute': [
    { id: 'jm-opposite-absolute-h1', type: 'single', stem: '若 |a| = −a，则 a 的取值范围是：', options: ['a > 0', 'a ≥ 0', 'a < 0', 'a ≤ 0'], answer: 'D', analysis: '当 a ≤ 0 时，|a| = −a；当 a = 0 时也成立。', difficulty: 3 }
  ],
  'jm-compare': [
    { id: 'jm-compare-h1', type: 'fill', stem: '绝对值小于 4 的所有整数的和是____。', answer: '0', analysis: '绝对值小于 4 的整数为 −3，−2，−1，0，1，2，3，互为相反数的数成对抵消，和为 0。', difficulty: 3 }
  ],
  'jm-topic-number-line': [
    { id: 'jm-topic-number-line-h1', type: 'fill', stem: '数轴上表示 x 的点到表示 −2 和 3 的点的距离之和的最小值是____。', answer: '5', analysis: '当 x 在 −2 与 3 之间（含端点）时，距离之和最小，等于两点间的距离 |3 − (−2)| = 5。', difficulty: 3 }
  ],
  'jm-add-sub': [
    { id: 'jm-add-sub-h1', type: 'fill', stem: '若 |a| = 3，|b| = 2，且 a < b，则 a + b = ____。', answer: '-1或-5', accept: ['−1或−5', '-5或-1', '−5或−1', '-1,-5'], analysis: '由 a < b 知 a = −3，b = 2 或 −2，所以 a + b = −1 或 −5。', difficulty: 3 }
  ],
  'jm-mul-div': [
    { id: 'jm-mul-div-h1', type: 'single', stem: '若 ab < 0 且 a + b > 0，则下列结论一定正确的是：', options: ['a > 0，b > 0', 'a < 0，b < 0', 'a、b 异号且正数的绝对值较大', 'a、b 异号且负数的绝对值较大'], answer: 'C', analysis: 'ab < 0 说明 a、b 异号；a + b > 0 说明和的符号取绝对值较大的加数的符号，即正数的绝对值较大，所以一定正确的是 C。', difficulty: 3 }
  ],
  'jm-power': [
    { id: 'jm-power-h1', type: 'fill', stem: '若 |x + 2| + (y − 3)² = 0，则 x^y = ____。', answer: '-8', accept: ['−8'], analysis: '绝对值和平方都是非负数，和为 0 时各自为 0，所以 x = −2，y = 3，x^y = (−2)³ = −8。', difficulty: 3 }
  ],
  'jm-mixed-ops': [
    { id: 'jm-mixed-ops-h1', type: 'fill', stem: '定义一种新运算：a ※ b = a × b − a − b，则 (−2) ※ 3 = ____。', answer: '-7', accept: ['−7'], analysis: '(−2) ※ 3 = (−2)×3 − (−2) − 3 = −6 + 2 − 3 = −7。', difficulty: 3 }
  ],
  'jm-scientific': [
    { id: 'jm-scientific-h1', type: 'single', stem: '某市常住人口约为 1.24 × 10⁷ 人，则这个近似数精确到：', options: ['百万位', '十万位', '万位', '千位'], answer: 'B', analysis: '1.24 × 10⁷ = 12400000，末位数字 4 在十万位，所以精确到十万位。', difficulty: 3 }
  ],
  'jm-topic-ops': [
    { id: 'jm-topic-ops-h1', type: 'fill', stem: '计算：2¹ + 2² + 2³ + … + 2²⁰²⁴ 的个位数字是____。', answer: '0', analysis: '2ⁿ 的个位按 2，4，8，6 循环，每 4 项之和的个位为 2+4+8+6 = 20 的个位 0；2024 是 4 的倍数，所以总和的个位是 0。', difficulty: 3 }
  ],
  'jm-algebraic-expr': [
    { id: 'jm-algebraic-expr-h1', type: 'single', stem: '某商品打七折后售价为 a 元，则原价是：', options: ['0.7a 元', '10a/7 元', '7a/10 元', '3a/10 元'], answer: 'B', analysis: '设原价为 x 元，则 0.7x = a，解得 x = a ÷ 0.7 = 10a/7。', difficulty: 3 }
  ],
  'jm-algebraic-value': [
    { id: 'jm-algebraic-value-h1', type: 'fill', stem: '当 x = 1/2 时，代数式 (1 − 2x)² − 1 的值是____。', answer: '-1', accept: ['−1'], analysis: '1 − 2x = 1 − 2×1/2 = 0，所以原式 = 0 − 1 = −1。', difficulty: 3 }
  ],
  'jm-topic-algebra': [
    { id: 'jm-topic-algebra-h1', type: 'fill', stem: '第 1 个图形有 5 个圆点，之后每个图形比前一个多 3 个圆点，则第 n 个图形有____个圆点。', answer: '3n+2', accept: ['3n + 2', '3×n+2'], analysis: '第 n 个图形有 5 + 3(n − 1) = 3n + 2 个圆点。', difficulty: 3 }
  ],
  'jm-monomial': [
    { id: 'jm-monomial-h1', type: 'fill', stem: '若 (a − 2)x²y^|a| 是关于 x、y 的五次单项式，则 a = ____。', answer: '±3', accept: ['3 或 -3', '3或-3', '3或−3', '−3或3'], analysis: '由次数为 5 得 2 + |a| = 5，|a| = 3，a = ±3；此时系数 a − 2 均不为 0。', difficulty: 3 }
  ],
  'jm-like-terms': [
    { id: 'jm-like-terms-h1', type: 'fill', stem: '若 3x²y³ 与 −2xᵐyⁿ 的和为 x²y³，则 m + n = ____。', answer: '5', analysis: '两项是同类项，所以 m = 2，n = 3，m + n = 5。', difficulty: 3 }
  ],
  'jm-bracket': [
    { id: 'jm-bracket-h1', type: 'fill', stem: '化简：5a² − [3a − 2(a − 1) + 2a²] = ____。', answer: '3a²−a−2', accept: ['3a²-a-2', '3a^2-a-2', '3a2-a-2'], analysis: '先去小括号：5a² − [3a − 2a + 2 + 2a²] = 5a² − [a + 2 + 2a²] = 3a² − a − 2。', difficulty: 3 }
  ],
  'jm-topic-poly': [
    { id: 'jm-topic-poly-h1', type: 'fill', stem: '已知 A = 3x² − 2xy + 1，B = −x² + xy − 2，则 A + 3B = ____。', answer: 'xy−5', accept: ['xy-5'], analysis: 'A + 3B = 3x² − 2xy + 1 + 3(−x² + xy − 2) = 3x² − 2xy + 1 − 3x² + 3xy − 6 = xy − 5。', difficulty: 3 }
  ],
  'jm-equation-concept': [
    { id: 'jm-equation-concept-h1', type: 'single', stem: '若关于 x 的方程 2x^(m − 1) + 3 = 5 是一元一次方程，则 m 的值是：', options: ['1', '2', '3', '0'], answer: 'B', analysis: '一元一次方程未知数的次数为 1，所以 m − 1 = 1，m = 2。', difficulty: 3 }
  ],
  'jm-equation-property': [
    { id: 'jm-equation-property-h1', type: 'fill', stem: '若 a = b（a ≠ 0），则关于 x 的方程 ax + b = 0 的解是 x = ____。', answer: '-1', accept: ['−1'], analysis: '因为 a = b 且 a ≠ 0，方程化为 ax + a = 0，即 a(x + 1) = 0，所以 x = −1。', difficulty: 3 }
  ],
  'jm-solve-merge': [
    { id: 'jm-solve-merge-h1', type: 'fill', stem: '若关于 x 的方程 3x + 2a = 1 与 2x − 3 = 5 的解相同，则 a = ____。', answer: '-11/2', accept: ['−11/2', '-5.5', '−5.5'], analysis: '解 2x − 3 = 5 得 x = 4，代入 3x + 2a = 1 得 12 + 2a = 1，所以 a = −11/2。', difficulty: 3 }
  ],
  'jm-solve-bracket': [
    { id: 'jm-solve-bracket-h1', type: 'fill', stem: '若方程 2(x − a) = 3x + 1 的解是 x = 3，则 a = ____。', answer: '-2', accept: ['−2'], analysis: '把 x = 3 代入得 2(3 − a) = 10，即 3 − a = 5，所以 a = −2。', difficulty: 3 }
  ],
  'jm-solve-denominator': [
    { id: 'jm-solve-denominator-h1', type: 'single', stem: '若关于 x 的方程 (2x − 1)/3 = (x + a)/2 的解是 x = 5，则 a 的值是：', options: ['1', '−1', '2', '−2'], answer: 'A', analysis: '把 x = 5 代入得 (10 − 1)/3 = (5 + a)/2，即 3 = (5 + a)/2，所以 a = 1。', difficulty: 3 }
  ],
  'jm-word-basic': [
    { id: 'jm-word-basic-h1', type: 'single', stem: '某工程甲单独做 12 天完成，乙单独做 24 天完成。甲先做 3 天后，两人合作完成剩下的工程，还需：', options: ['5 天', '6 天', '7 天', '8 天'], answer: 'B', analysis: '甲 3 天完成 3/12 = 1/4，剩下 3/4；两人合作效率为 1/12 + 1/24 = 1/8，还需 (3/4) ÷ (1/8) = 6 天。', difficulty: 3 }
  ],
  'jm-word-sales': [
    { id: 'jm-word-sales-h1', type: 'single', stem: '某商品按标价的九折出售可获利 20%，若按标价的八折出售，则：', options: ['获利约 6.7%', '获利 10%', '获利 20%', '亏损'], answer: 'A', analysis: '设标价为 100 元，则九折售价 90 元，进价为 90 ÷ 1.2 = 75 元；八折售价 80 元，利润率为 (80 − 75) ÷ 75 ≈ 6.7%。', difficulty: 3 }
  ],
  'jm-topic-equation': [
    { id: 'jm-topic-equation-h1', type: 'fill', stem: '一列火车匀速通过一座长 800 米的大桥，从车头上桥到车尾离桥共用 60 秒，整列火车完全在桥上的时间为 40 秒，则火车的长度为____米。', answer: '160', analysis: '设火车速度为 v 米/秒，车长为 L 米，则 800 + L = 60v，800 − L = 40v，两式相加得 1600 = 100v，v = 16；代入得 L = 60×16 − 800 = 160 米。', difficulty: 3 }
  ],
  'jm-solid-plane': [
    { id: 'jm-solid-plane-h1', type: 'single', stem: '一个正方体的六个面上分别标有数字 1~6，且相对面上的数字之和为 7，则与“1”相对的面上的数字是：', options: ['2', '4', '5', '6'], answer: 'D', analysis: '相对面上的数字之和为 7，所以与 1 相对的面上的数字是 6。', difficulty: 3 }
  ],
  'jm-point-line-body': [
    { id: 'jm-point-line-body-h1', type: 'fill', stem: '将一个长为 4、宽为 3 的长方形绕它的一条长边所在直线旋转一周，所得圆柱的侧面积是____（结果保留 π）。', answer: '24π', analysis: '绕长边旋转时，底面半径为 3，高为 4，侧面积 = 2πrh = 2π×3×4 = 24π。', difficulty: 3 }
  ],
  'jm-line-segment': [
    { id: 'jm-line-segment-h1', type: 'single', stem: '已知线段 AB = 8，点 C 在直线 AB 上，且 AC = 3BC，则 BC 的长是：', options: ['1', '2', '1 或 4', '2 或 4'], answer: 'D', analysis: '点 C 在线段 AB 上时，AC + BC = 8 且 AC = 3BC，得 BC = 2；点 C 在 AB 的延长线上时，AC = AB + BC = 8 + BC = 3BC，得 BC = 4。', difficulty: 3 }
  ],
  'jm-angle': [
    { id: 'jm-angle-h1', type: 'fill', stem: '从 2 点 15 分到 2 点 45 分，钟表的分针转过的角度是____。', answer: '180°', accept: ['180度', '180'], analysis: '经过 30 分钟，分针每分钟转过 6°，共转过 30 × 6° = 180°。', difficulty: 3 }
  ],
  'jm-angle-compare': [
    { id: 'jm-angle-compare-h1', type: 'single', stem: '已知 ∠AOB = 100°，OC 平分 ∠AOB，OD 在 ∠BOC 内部且 ∠BOD = 20°，则 ∠COD 的度数是：', options: ['20°', '30°', '40°', '50°'], answer: 'B', analysis: '∠BOC = 100° ÷ 2 = 50°，所以 ∠COD = ∠BOC − ∠BOD = 50° − 20° = 30°。', difficulty: 3 }
  ],
  'jm-complement': [
    { id: 'jm-complement-h1', type: 'fill', stem: '一个角的余角比它的补角的 1/3 少 10°，则这个角的度数是____。', answer: '60°', accept: ['60度', '60'], analysis: '设这个角为 x°，则 90 − x = (180 − x)/3 − 10，两边乘 3 得 270 − 3x = 180 − x − 30，解得 x = 60。', difficulty: 3 }
  ],
  'jm-topic-geometry': [
    { id: 'jm-topic-geometry-h1', type: 'fill', stem: '点 P 从点 A 出发沿线段 AB 向点 B 运动，速度为每秒 1 个单位长度，AB = 12，点 M 是 AP 的中点，点 N 是 PB 的中点，则 MN = ____。', answer: '6', analysis: '设 AP = t，则 PB = 12 − t，MP = t/2，PN = (12 − t)/2，所以 MN = MP + PN = t/2 + (12 − t)/2 = 6，与 t 无关。', difficulty: 3 }
  ]
}

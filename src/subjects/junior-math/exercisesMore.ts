import type { Exercise } from '../../core/types'

/** 初一上册数学中档题库（每小节至少 2 题：单选 + 填空） */
export const exercisesMore: Record<string, Exercise[]> = {
  'jm-positive-negative': [
    { id: 'jm-positive-negative-m1', type: 'single', stem: '下列说法正确的是：', options: ['0 是正数', '−a 一定是负数', '向东走 3 米记作 +3 米，则向西走 2 米记作 −2 米', '海拔 −50 米表示高于海平面 50 米'], answer: 'C', analysis: '0 不是正数；−a 的正负取决于 a；海拔 −50 米表示低于海平面 50 米；所以 C 正确。', difficulty: 2 },
    { id: 'jm-positive-negative-m2', type: 'fill', stem: '某天最高气温 6 ℃，最低气温 −2 ℃，这一天温差为____℃。', answer: '8', analysis: '温差 = 最高气温 − 最低气温 = 6 − (−2) = 8 ℃。', difficulty: 2 },
    { id: 'jm-positive-negative-m3', type: 'multiple', stem: '下列关于正负数的说法，正确的有：', options: ['0 既不是正数也不是负数', '带负号的数一定是负数', '正数前面的正号可以省略', '一个数不是正数就是负数'], answer: 'AC', analysis: '−(−2) = 2 是正数，B 错；0 既不是正数也不是负数，D 错；A、C 正确。', difficulty: 2 }
  ],
  'jm-rational': [
    { id: 'jm-rational-m1', type: 'single', stem: '下列说法正确的是：', options: ['整数包括正整数和负整数', '0 是最小的整数', '负分数一定是有理数', '有理数都是整数'], answer: 'C', analysis: '整数还包括 0；没有最小的整数；有理数包括整数和分数；负分数属于分数，是有理数。', difficulty: 2 },
    { id: 'jm-rational-m2', type: 'fill', stem: '在 −3.5，0，22/7，−10，π 中，有理数有____个。', answer: '4', analysis: 'π 是无限不循环小数，不是有理数；其余 4 个数都是有理数。', difficulty: 2 },
    { id: 'jm-rational-m3', type: 'judge', stem: '无限小数都是有理数。', answer: '错', analysis: '无限循环小数是有理数，但无限不循环小数（如 π）不是有理数。', difficulty: 2 }
  ],
  'jm-number-line': [
    { id: 'jm-number-line-m1', type: 'single', stem: '数轴上到原点距离为 3 的点表示的数是：', options: ['3', '−3', '±3', '6'], answer: 'C', analysis: '到原点距离为 3 的点在原点左右各有一个，表示的数是 3 和 −3。', difficulty: 2 },
    { id: 'jm-number-line-m2', type: 'fill', stem: '在数轴上，把表示 −1 的点向右移动 4 个单位长度，所得点表示的数是____。', answer: '3', analysis: '向右移动用加法：−1 + 4 = 3。', difficulty: 1 },
    { id: 'jm-number-line-m3', type: 'judge', stem: '数轴上表示 −3 的点在原点的左边，到原点的距离是 3 个单位长度。', answer: '对', analysis: '负数在原点左边，绝对值表示到原点的距离。', difficulty: 1 }
  ],
  'jm-opposite-absolute': [
    { id: 'jm-opposite-absolute-m1', type: 'single', stem: '若 a、b 互为相反数，则下列结论正确的是：', options: ['ab = 1', 'a + b = 0', 'a − b = 0', 'a = |b|'], answer: 'B', analysis: '互为相反数的两个数之和为 0；0 的相反数是 0，此时 a = |b| 也不一定成立。', difficulty: 2 },
    { id: 'jm-opposite-absolute-m2', type: 'fill', stem: '绝对值不大于 3 的整数有____个。', answer: '7', analysis: '绝对值不大于 3 的整数有 −3，−2，−1，0，1，2，3，共 7 个。', difficulty: 2 },
    { id: 'jm-opposite-absolute-m3', type: 'fill', stem: '化简：−|−5| = ____。', answer: '-5', accept: ['−5'], analysis: '|−5| = 5，所以 −|−5| = −5。', difficulty: 2 }
  ],
  'jm-compare': [
    { id: 'jm-compare-m1', type: 'single', stem: '下列比较大小正确的是：', options: ['−3 > −2', '−(−2) < −|−3|', '0 < −1', '−1/2 > −2/3'], answer: 'D', analysis: '−1/2 = −0.5，−2/3 ≈ −0.67，所以 −1/2 > −2/3；其余选项均错误。', difficulty: 2 },
    { id: 'jm-compare-m2', type: 'fill', stem: '写出一个比 −3 大且比 −1 小的整数：____。', answer: '-2', accept: ['−2'], analysis: '在 −3 与 −1 之间的整数只有 −2。', difficulty: 2 },
    { id: 'jm-compare-m3', type: 'judge', stem: '−|−2| > −(−2)。', answer: '错', analysis: '−|−2| = −2，−(−2) = 2，−2 < 2。', difficulty: 2 }
  ],
  'jm-topic-number-line': [
    { id: 'jm-topic-number-line-m1', type: 'single', stem: '数轴上表示 x 和 −1 的两点之间的距离可以表示为：', options: ['x − 1', 'x + 1', '|x + 1|', '|x − 1|'], answer: 'C', analysis: '数轴上表示 a、b 的两点距离为 |a − b|，所以距离为 |x − (−1)| = |x + 1|。', difficulty: 2 },
    { id: 'jm-topic-number-line-m2', type: 'fill', stem: '点 A 表示 −4，点 B 表示 2，点 P 表示的数是 x，若 PA = PB，则 x = ____。', answer: '-1', accept: ['−1'], analysis: 'P 是 AB 的中点，x = (−4 + 2) ÷ 2 = −1。', difficulty: 2 },
    { id: 'jm-topic-number-line-m3', type: 'fill', stem: '数轴上点 M 从 −3 出发，以每秒 2 个单位长度向右运动，t 秒后点 M 表示的数是____。', answer: '-3+2t', accept: ['−3+2t', '2t-3', '2t−3'], analysis: '向右运动用加法，t 秒移动 2t 个单位长度，表示的数为 −3 + 2t。', difficulty: 2 }
  ],
  'jm-add-sub': [
    { id: 'jm-add-sub-m1', type: 'single', stem: '计算 (−2.4) + (−3.6) 的结果是：', options: ['−6', '6', '−1.2', '1.2'], answer: 'A', analysis: '同号两数相加，取相同的符号，并把绝对值相加：−(2.4 + 3.6) = −6。', difficulty: 1 },
    { id: 'jm-add-sub-m2', type: 'fill', stem: '计算：−7 + 11 − 15 + 6 = ____。', answer: '-5', accept: ['−5'], analysis: '−7 + 11 = 4，4 − 15 = −11，−11 + 6 = −5。', difficulty: 2 },
    { id: 'jm-add-sub-m3', type: 'multiple', stem: '下列计算结果为 0 的是：', options: ['(−5) + (+5)', '(−3) − (−3)', '(−2) × 0', '(−4) ÷ (−4)'], answer: 'ABC', analysis: '(−4) ÷ (−4) = 1，其余三项的结果均为 0。', difficulty: 2 }
  ],
  'jm-mul-div': [
    { id: 'jm-mul-div-m1', type: 'single', stem: '计算 (−2) × (−3) × (−4) 的结果是：', options: ['24', '−24', '12', '−12'], answer: 'B', analysis: '负因数有 3 个，积为负，绝对值为 2×3×4 = 24，所以结果为 −24。', difficulty: 2 },
    { id: 'jm-mul-div-m2', type: 'fill', stem: '计算：(−3/4) ÷ (−3/2) = ____。', answer: '1/2', accept: ['0.5'], analysis: '(−3/4) × (−2/3) = 1/2。', difficulty: 2 },
    { id: 'jm-mul-div-m3', type: 'judge', stem: '几个不等于 0 的数相乘，负因数有偶数个时积为正。', answer: '对', analysis: '多个非零有理数相乘，积的符号由负因数的个数决定。', difficulty: 1 }
  ],
  'jm-power': [
    { id: 'jm-power-m1', type: 'single', stem: '计算 (−1)²⁰²⁵ 的结果是：', options: ['2025', '−2025', '1', '−1'], answer: 'D', analysis: '−1 的奇次幂是 −1，2025 是奇数。', difficulty: 1 },
    { id: 'jm-power-m2', type: 'fill', stem: '计算：(−2)³ ÷ 4 = ____。', answer: '-2', accept: ['−2'], analysis: '(−2)³ = −8，−8 ÷ 4 = −2。', difficulty: 2 },
    { id: 'jm-power-m3', type: 'judge', stem: '−1²⁰²⁴ = 1。', answer: '错', analysis: '−1²⁰²⁴ 表示 1²⁰²⁴ 的相反数，结果是 −1。', difficulty: 2 }
  ],
  'jm-mixed-ops': [
    { id: 'jm-mixed-ops-m1', type: 'single', stem: '计算 (−2)² − 3 × (−1) 的结果是：', options: ['1', '7', '−1', '−7'], answer: 'B', analysis: '(−2)² = 4，3 × (−1) = −3，所以原式 = 4 − (−3) = 7。', difficulty: 2 },
    { id: 'jm-mixed-ops-m2', type: 'fill', stem: '计算：−6 ÷ (−2) + (−3)² × (1/3) = ____。', answer: '6', analysis: '−6 ÷ (−2) = 3，(−3)² × 1/3 = 9 × 1/3 = 3，所以原式 = 3 + 3 = 6。', difficulty: 2 },
    { id: 'jm-mixed-ops-m3', type: 'judge', stem: '计算 (−2)³ ÷ (−4) 的结果是 −2。', answer: '错', analysis: '(−2)³ = −8，−8 ÷ (−4) = 2，不是 −2。', difficulty: 2 }
  ],
  'jm-scientific': [
    { id: 'jm-scientific-m1', type: 'single', stem: '6.05 × 10⁴ 的原数是：', options: ['605', '6050', '60500', '605000'], answer: 'C', analysis: '把 6.05 的小数点向右移动 4 位，得 60500。', difficulty: 1 },
    { id: 'jm-scientific-m2', type: 'fill', stem: '近似数 1.30 × 10⁵ 精确到____位（填“千”或“万”）。', answer: '千', accept: ['千位'], analysis: '1.30 × 10⁵ = 130000，末位数字 0 在千位，所以精确到千位。', difficulty: 3 },
    { id: 'jm-scientific-m3', type: 'judge', stem: '近似数 3.14 精确到百分位。', answer: '对', analysis: '3.14 的末位数字 4 在百分位，所以精确到百分位。', difficulty: 1 }
  ],
  'jm-topic-ops': [
    { id: 'jm-topic-ops-m1', type: 'single', stem: '计算 (−2)²⁰²⁴ + (−2)²⁰²⁵ 的结果是：', options: ['2²⁰²⁴', '−2²⁰²⁴', '2²⁰²⁵', '−2'], answer: 'B', analysis: '(−2)²⁰²⁵ = −2²⁰²⁵ = −2×2²⁰²⁴，所以原式 = 2²⁰²⁴ − 2×2²⁰²⁴ = −2²⁰²⁴。', difficulty: 3 },
    { id: 'jm-topic-ops-m2', type: 'fill', stem: '计算：1 − 2 + 3 − 4 + … + 99 − 100 + 101 = ____。', answer: '51', analysis: '前 100 项每两项一组得 −50，再加上 101，得 51。', difficulty: 2 },
    { id: 'jm-topic-ops-m3', type: 'judge', stem: '1/[n(n+1)] = 1/n − 1/(n+1)。', answer: '对', analysis: '通分验证：1/n − 1/(n+1) = (n+1−n)/[n(n+1)] = 1/[n(n+1)]。', difficulty: 2 }
  ],
  'jm-algebraic-expr': [
    { id: 'jm-algebraic-expr-m1', type: 'single', stem: '某商品原价 m 元，先提价 10%，再降价 10%，则现价是：', options: ['m 元', '0.99m 元', '1.1m 元', '0.9m 元'], answer: 'B', analysis: '提价后为 1.1m 元，再降价 10% 得 1.1m × 0.9 = 0.99m 元。', difficulty: 2 },
    { id: 'jm-algebraic-expr-m2', type: 'fill', stem: '边长为 a 的正方形的周长是____。', answer: '4a', analysis: '正方形有四条相等的边，周长为 4a。', difficulty: 1 },
    { id: 'jm-algebraic-expr-m3', type: 'judge', stem: '带分数 1½ 与字母 a 相乘，可以写成 1½a。', answer: '错', analysis: '带分数与字母相乘时，应把带分数化成假分数，写成 3a/2。', difficulty: 2 }
  ],
  'jm-algebraic-value': [
    { id: 'jm-algebraic-value-m1', type: 'single', stem: '当 a = −2，b = 1/2 时，代数式 a² − 2ab 的值是：', options: ['6', '2', '−2', '4'], answer: 'A', analysis: '(−2)² − 2×(−2)×(1/2) = 4 + 2 = 6。', difficulty: 2 },
    { id: 'jm-algebraic-value-m2', type: 'fill', stem: '若 x² − 2x = 4，则 2x² − 4x − 3 = ____。', answer: '5', analysis: '2x² − 4x − 3 = 2(x² − 2x) − 3 = 2×4 − 3 = 5。', difficulty: 2 },
    { id: 'jm-algebraic-value-m3', type: 'judge', stem: '代数式 x² + 1 的值一定是正数。', answer: '对', analysis: 'x² ≥ 0，所以 x² + 1 ≥ 1 > 0。', difficulty: 2 }
  ],
  'jm-topic-algebra': [
    { id: 'jm-topic-algebra-m1', type: 'single', stem: '按规律排列的一列数：1/2，2/5，3/10，4/17，…，第 n 个数是：', options: ['n/(n² + 1)', 'n/(n² − 1)', 'n/(2n − 1)', '(n + 1)/(n² + 1)'], answer: 'A', analysis: '分母依次为 1²+1，2²+1，3²+1，4²+1，…，分子为 n，所以第 n 个数是 n/(n²+1)。', difficulty: 3 },
    { id: 'jm-topic-algebra-m2', type: 'fill', stem: '一组图案按“○○△□”循环排列，第 2025 个图案是____。', answer: '○', accept: ['○', '圆', '圆圈'], analysis: '2025 ÷ 4 = 506……1，余 1 表示循环节中的第 1 个图案，即 ○。', difficulty: 2 },
    { id: 'jm-topic-algebra-m3', type: 'judge', stem: '已知 a + b = 5，则 3a + 3b + 2 = 17。', answer: '对', analysis: '3a + 3b + 2 = 3(a + b) + 2 = 15 + 2 = 17。', difficulty: 1 }
  ],
  'jm-monomial': [
    { id: 'jm-monomial-m1', type: 'single', stem: '下列式子中，是单项式的是：', options: ['x/2', '1/x', 'x + 1', '(x + y)/2'], answer: 'A', analysis: 'x/2 是数与字母的商，可写成 (1/2)x，是单项式；其余均不是单项式。', difficulty: 2 },
    { id: 'jm-monomial-m2', type: 'fill', stem: '多项式 3x²y − 2xy + 5 的次数是____，常数项是____。', answer: '3,5', accept: ['3，5', '3, 5'], analysis: '最高次项 3x²y 的次数为 3，常数项是 5。', difficulty: 2 },
    { id: 'jm-monomial-m3', type: 'judge', stem: '单项式 −x²y³ 的次数是 5。', answer: '对', analysis: '所有字母的指数之和为 2 + 3 = 5。', difficulty: 1 }
  ],
  'jm-like-terms': [
    { id: 'jm-like-terms-m1', type: 'single', stem: '若 3xᵐy² 与 −2x³yⁿ 是同类项，则 m、n 的值分别是：', options: ['3，2', '2，3', '3，3', '2，2'], answer: 'A', analysis: '同类项要求相同字母的指数相同，所以 m = 3，n = 2。', difficulty: 2 },
    { id: 'jm-like-terms-m2', type: 'fill', stem: '若 2a²bⁿ 与 −3aᵐb 的和仍是单项式，则 m + n = ____。', answer: '3', analysis: '两项能合并说明它们是同类项，所以 m = 2，n = 1，m + n = 3。', difficulty: 2 },
    { id: 'jm-like-terms-m3', type: 'judge', stem: '同类项与系数无关。', answer: '对', analysis: '判断同类项只看字母和相同字母的指数，与系数无关。', difficulty: 1 }
  ],
  'jm-bracket': [
    { id: 'jm-bracket-m1', type: 'single', stem: '化简 −2(3x − 4) 的结果是：', options: ['−6x − 8', '−6x + 8', '6x + 8', '−6x + 4'], answer: 'B', analysis: '利用分配律：−2×3x + (−2)×(−4) = −6x + 8。', difficulty: 1 },
    { id: 'jm-bracket-m2', type: 'fill', stem: '化简：2(a² − 3a) − (a² − 2a + 3) = ____。', answer: 'a²−4a−3', accept: ['a²-4a-3', 'a^2-4a-3', 'a2-4a-3'], analysis: '去括号得 2a² − 6a − a² + 2a − 3，合并得 a² − 4a − 3。', difficulty: 2 },
    { id: 'jm-bracket-m3', type: 'judge', stem: '两个多项式相减时，应把减式整体加括号。', answer: '对', analysis: '减去一个多项式，要把这个多项式整体括起来再按去括号法则化简。', difficulty: 1 }
  ],
  'jm-topic-poly': [
    { id: 'jm-topic-poly-m1', type: 'single', stem: '已知 A = 2x² − 3x + 1，B = −x² + 4x − 2，则 2A − B 的结果是：', options: ['5x² − 10x + 4', '3x² − 2x', '5x² + 2x', '3x² − 10x + 4'], answer: 'A', analysis: '2A − B = 2(2x² − 3x + 1) − (−x² + 4x − 2) = 4x² − 6x + 2 + x² − 4x + 2 = 5x² − 10x + 4。', difficulty: 2 },
    { id: 'jm-topic-poly-m2', type: 'fill', stem: '若 (2x² + ax − y + 1) − (2x² − 3x + 2) 的值与 x 的取值无关，则 a = ____。', answer: '-3', accept: ['−3'], analysis: '化简得 (a + 3)x − y − 1，与 x 无关则 a + 3 = 0，所以 a = −3。', difficulty: 3 },
    { id: 'jm-topic-poly-m3', type: 'judge', stem: '化简求值时，先化简再代入可以减小计算量。', answer: '对', analysis: '先化简能减少代入后的运算步骤，降低出错率。', difficulty: 1 }
  ],
  'jm-equation-concept': [
    { id: 'jm-equation-concept-m1', type: 'single', stem: '若关于 x 的方程 (a − 1)x^|a| + 2 = 0 是一元一次方程，则 a 的值是：', options: ['1', '−1', '±1', '2'], answer: 'B', analysis: '由题意得 |a| = 1 且 a − 1 ≠ 0，所以 a = −1。', difficulty: 3 },
    { id: 'jm-equation-concept-m2', type: 'fill', stem: '若 x = −1 是方程 2x + m = 3 的解，则 m = ____。', answer: '5', analysis: '代入得 −2 + m = 3，解得 m = 5。', difficulty: 1 },
    { id: 'jm-equation-concept-m3', type: 'judge', stem: '方程 2x + y = 5 是一元一次方程。', answer: '错', analysis: '该方程含有两个未知数，不是一元一次方程。', difficulty: 1 }
  ],
  'jm-equation-property': [
    { id: 'jm-equation-property-m1', type: 'single', stem: '下列变形正确的是：', options: ['由 a = b 得 a/2 = b/3', '由 a = b 得 a/c = b/c', '由 2x = 4 得 x = 1/2', '由 a = b 得 a − 3 = b − 3'], answer: 'D', analysis: 'A 中两边除以的数不同；B 中 c 可能为 0；C 中 x 应为 2；D 符合等式性质 1。', difficulty: 2 },
    { id: 'jm-equation-property-m2', type: 'fill', stem: '由等式 3x − 2 = 5 的两边同时____，可得到 3x = 7。', answer: '加2', accept: ['加 2', '加上2', '加上 2', '+2', '两边加2', '两边同加2'], analysis: '根据等式性质 1，两边同时加 2，得 3x = 7。', difficulty: 1 },
    { id: 'jm-equation-property-m3', type: 'judge', stem: '等式两边同时加同一个式子，结果仍相等。', answer: '对', analysis: '等式性质 1 对数和式子都成立。', difficulty: 1 }
  ],
  'jm-solve-merge': [
    { id: 'jm-solve-merge-m1', type: 'single', stem: '方程 4x − 3 = 2x + 5 的解是：', options: ['x = 1', 'x = 2', 'x = 4', 'x = −4'], answer: 'C', analysis: '移项得 4x − 2x = 5 + 3，合并得 2x = 8，所以 x = 4。', difficulty: 2 },
    { id: 'jm-solve-merge-m2', type: 'fill', stem: '方程 2x − 7 = 5x + 2 的解是 x = ____。', answer: '-3', accept: ['−3'], analysis: '移项得 2x − 5x = 2 + 7，合并得 −3x = 9，所以 x = −3。', difficulty: 2 },
    { id: 'jm-solve-merge-m3', type: 'judge', stem: '方程 3x + 1 = 7 移项得 3x = 7 + 1。', answer: '错', analysis: '移项要变号，1 移到右边变为 −1，应为 3x = 7 − 1。', difficulty: 2 }
  ],
  'jm-solve-bracket': [
    { id: 'jm-solve-bracket-m1', type: 'single', stem: '方程 3x − 2(x − 1) = 4 的解是：', options: ['x = 2', 'x = 6', 'x = −2', 'x = 1'], answer: 'A', analysis: '去括号得 3x − 2x + 2 = 4，合并得 x + 2 = 4，所以 x = 2。', difficulty: 2 },
    { id: 'jm-solve-bracket-m2', type: 'fill', stem: '方程 3[2(x − 1) − 4] = 6 的解是 x = ____。', answer: '4', analysis: '两边同除以 3 得 2(x − 1) − 4 = 2，即 2(x − 1) = 6，x − 1 = 3，所以 x = 4。', difficulty: 2 },
    { id: 'jm-solve-bracket-m3', type: 'judge', stem: '方程 2(x − 1) = 3x 去括号得 2x − 2 = 3x。', answer: '对', analysis: '利用分配律去括号得 2x − 2 = 3x。', difficulty: 1 }
  ],
  'jm-solve-denominator': [
    { id: 'jm-solve-denominator-m1', type: 'single', stem: '方程 (x − 1)/2 = (x + 2)/3 的解是：', options: ['x = 5', 'x = 7', 'x = −7', 'x = 1'], answer: 'B', analysis: '两边同乘 6 得 3(x − 1) = 2(x + 2)，去括号得 3x − 3 = 2x + 4，所以 x = 7。', difficulty: 2 },
    { id: 'jm-solve-denominator-m2', type: 'fill', stem: '方程 (3x − 1)/4 − 1 = (x + 1)/2 的解是 x = ____。', answer: '7', analysis: '两边同乘 4 得 (3x − 1) − 4 = 2(x + 1)，即 3x − 5 = 2x + 2，所以 x = 7。', difficulty: 2 },
    { id: 'jm-solve-denominator-m3', type: 'judge', stem: '方程 (x − 1)/2 − (x + 2)/3 = 1 去分母得 3(x − 1) − 2(x + 2) = 6。', answer: '对', analysis: '两边同乘 6，每一项都乘，得 3(x − 1) − 2(x + 2) = 6。', difficulty: 2 }
  ],
  'jm-word-basic': [
    { id: 'jm-word-basic-m1', type: 'single', stem: '某数的 3 倍比它大 8，设这个数为 x，则下列方程正确的是：', options: ['3x − x = 8', '3x + x = 8', '3x = 8', 'x − 3x = 8'], answer: 'A', analysis: '某数的 3 倍是 3x，比它大 8 即 3x − x = 8。', difficulty: 1 },
    { id: 'jm-word-basic-m2', type: 'fill', stem: '某车间有 22 名工人，每人每天可生产 1200 个螺钉或 2000 个螺母，1 个螺钉需要配 2 个螺母。设安排 x 人生产螺钉，则可列方程____。', answer: '2×1200x=2000(22−x)', accept: ['2400x=2000(22−x)', '2×1200x=2000(22-x)', '2400x=2000(22-x)'], analysis: 'x 人生产螺钉 1200x 个，(22 − x) 人生产螺母 2000(22 − x) 个，螺母数是螺钉数的 2 倍，列方程 2×1200x = 2000(22 − x)。', difficulty: 2 },
    { id: 'jm-word-basic-m3', type: 'judge', stem: '相遇问题中，两人路程之和等于总路程。', answer: '对', analysis: '相向而行相遇时，两人所走路程之和等于两地之间的距离。', difficulty: 1 }
  ],
  'jm-word-sales': [
    { id: 'jm-word-sales-m1', type: 'single', stem: '某商品进价为 a 元，按标价的八折出售，仍可获利 20%，则标价为：', options: ['1.2a 元', '1.5a 元', '1.4a 元', '1.44a 元'], answer: 'B', analysis: '设标价为 x 元，则 0.8x − a = 0.2a，解得 x = 1.5a。', difficulty: 2 },
    { id: 'jm-word-sales-m2', type: 'fill', stem: '某商店将进价 200 元的商品按标价打八折出售，利润为 40 元，则标价为____元。', answer: '300', analysis: '设标价为 x 元，则 0.8x − 200 = 40，解得 x = 300。', difficulty: 2 },
    { id: 'jm-word-sales-m3', type: 'judge', stem: '打八折就是按标价的 80% 出售。', answer: '对', analysis: '打几折就是按标价的十分之几出售，八折即 80%。', difficulty: 1 }
  ],
  'jm-topic-equation': [
    { id: 'jm-topic-equation-m1', type: 'single', stem: '若方程 2x + a = 5 的解与方程 3x − 1 = 8 的解相同，则 a 的值是：', options: ['−1', '1', '2', '−2'], answer: 'A', analysis: '解 3x − 1 = 8 得 x = 3，代入 2x + a = 5 得 6 + a = 5，所以 a = −1。', difficulty: 2 },
    { id: 'jm-topic-equation-m2', type: 'fill', stem: '一艘船在静水中的速度为 20 千米/时，水流速度为 4 千米/时，则它顺水航行 2 小时的路程为____千米。', answer: '48', analysis: '顺水速度 = 20 + 4 = 24 千米/时，路程 = 24 × 2 = 48 千米。', difficulty: 2 },
    { id: 'jm-topic-equation-m3', type: 'judge', stem: '一个两位数的十位数字为 a，个位数字为 b，则这个两位数是 10a + b。', answer: '对', analysis: '十位上的 a 表示 a 个十，个位上的 b 表示 b 个一。', difficulty: 1 }
  ],
  'jm-solid-plane': [
    { id: 'jm-solid-plane-m1', type: 'single', stem: '下列图形中，属于立体图形的是：', options: ['圆', '三角形', '圆锥', '长方形'], answer: 'C', analysis: '圆锥各部分不都在同一平面内，是立体图形；其余都是平面图形。', difficulty: 1 },
    { id: 'jm-solid-plane-m2', type: 'fill', stem: '在正方体的展开图中，同一行或同一列中相隔一个面的两个面是____面（填“相对”或“相邻”）。', answer: '相对', analysis: '正方体展开图遵循“隔一相对”的规律。', difficulty: 2 },
    { id: 'jm-solid-plane-m3', type: 'judge', stem: '圆锥有 2 个面，其中侧面是一个曲面。', answer: '对', analysis: '圆锥由 1 个底面（平面）和 1 个侧面（曲面）组成。', difficulty: 2 }
  ],
  'jm-point-line-body': [
    { id: 'jm-point-line-body-m1', type: 'single', stem: '直角三角形绕它的一条直角边所在直线旋转一周，得到的几何体是：', options: ['圆柱', '圆锥', '球', '三棱锥'], answer: 'B', analysis: '直角三角形绕一条直角边旋转一周，得到圆锥。', difficulty: 1 },
    { id: 'jm-point-line-body-m2', type: 'fill', stem: '半圆绕它的直径所在直线旋转一周，得到的几何体是____。', answer: '球', accept: ['球体'], analysis: '半圆绕直径旋转一周形成球体。', difficulty: 1 },
    { id: 'jm-point-line-body-m3', type: 'judge', stem: '四棱锥有 5 个面、8 条棱、5 个顶点。', answer: '对', analysis: '四棱锥有 1 个底面和 4 个侧面共 5 个面，8 条棱，5 个顶点。', difficulty: 2 }
  ],
  'jm-line-segment': [
    { id: 'jm-line-segment-m1', type: 'single', stem: '已知线段 AB = 6，点 C 是 AB 的中点，点 D 在 AB 上且 CD = 1，则 AD 的长是：', options: ['2', '4', '2 或 4', '3'], answer: 'C', analysis: 'AC = 3，点 D 可能在 C 左侧或右侧，AD = 3 − 1 = 2 或 3 + 1 = 4。', difficulty: 3 },
    { id: 'jm-line-segment-m2', type: 'fill', stem: '已知线段 AB = 12，点 C 在直线 AB 上，BC = 4，点 M 是 AB 的中点，则 MC = ____。', answer: '2或10', accept: ['2或10', '10或2', '2,10', '10,2'], analysis: 'AM = 6。点 C 在线段 AB 上时 AC = 8，MC = 8 − 6 = 2；点 C 在 AB 的延长线上时 AC = 16，MC = 16 − 6 = 10。', difficulty: 3 },
    { id: 'jm-line-segment-m3', type: 'judge', stem: '射线 AB 和射线 BA 是同一条射线。', answer: '错', analysis: '射线 AB 的端点是 A，射线 BA 的端点是 B，方向也不同，不是同一条射线。', difficulty: 2 }
  ],
  'jm-angle': [
    { id: 'jm-angle-m1', type: 'single', stem: '钟表 3 点 30 分时，时针与分针的夹角是：', options: ['75°', '90°', '30°', '60°'], answer: 'A', analysis: '3 点 30 分时分针指向 6，时针在 3 和 4 之间且走了半格（15°），时针与分针夹角为 90° − 15° = 75°。', difficulty: 3 },
    { id: 'jm-angle-m2', type: 'fill', stem: '一个角是它的余角的 2 倍，则这个角的度数是____。', answer: '60°', accept: ['60度', '60'], analysis: '设这个角为 x°，则 x = 2(90 − x)，解得 x = 60。', difficulty: 2 },
    { id: 'jm-angle-m3', type: 'judge', stem: '用三个大写字母表示角时，顶点字母必须写在中间。', answer: '对', analysis: '如 ∠AOB 中 O 是顶点，必须写在中间。', difficulty: 1 }
  ],
  'jm-angle-compare': [
    { id: 'jm-angle-compare-m1', type: 'single', stem: '已知 ∠AOC = 50°，∠COB = 30°，且 OC 在 ∠AOB 内部，则 ∠AOB 的度数是：', options: ['20°', '80°', '50°', '30°'], answer: 'B', analysis: '∠AOB = ∠AOC + ∠COB = 50° + 30° = 80°。', difficulty: 1 },
    { id: 'jm-angle-compare-m2', type: 'fill', stem: '计算：15°20′ × 3 = ____。', answer: '46°', accept: ["46°0'", '46度'], analysis: '15°20′ × 3 = 45°60′ = 46°。', difficulty: 2 },
    { id: 'jm-angle-compare-m3', type: 'judge', stem: '若 OC 是 ∠AOB 的平分线，则 ∠AOB = 2∠AOC。', answer: '对', analysis: '角平分线把角分成两个相等的角，∠AOC = ∠BOC = ∠AOB/2。', difficulty: 1 }
  ],
  'jm-complement': [
    { id: 'jm-complement-m1', type: 'single', stem: '一个角的补角是它的余角的 3 倍，则这个角的度数是：', options: ['30°', '45°', '60°', '90°'], answer: 'B', analysis: '设这个角为 x°，则 180 − x = 3(90 − x)，解得 x = 45。', difficulty: 2 },
    { id: 'jm-complement-m2', type: 'fill', stem: '若 ∠α = 25°36′，则 ∠α 的余角是____。', answer: '64°24′', accept: ["64°24'", '64度24分'], analysis: '90° − 25°36′ = 89°60′ − 25°36′ = 64°24′。', difficulty: 2 },
    { id: 'jm-complement-m3', type: 'judge', stem: '若 ∠1 + ∠2 = 90°，则 ∠1 与 ∠2 互为余角。', answer: '对', analysis: '和为 90° 的两个角互为余角。', difficulty: 1 }
  ],
  'jm-topic-geometry': [
    { id: 'jm-topic-geometry-m1', type: 'single', stem: '已知线段 AB = 10，点 C 是 AB 的中点，点 D 是 AC 的中点，则 BD =：', options: ['2.5', '5', '7.5', '8'], answer: 'C', analysis: 'AC = 5，AD = 2.5，所以 BD = AB − AD = 10 − 2.5 = 7.5。', difficulty: 2 },
    { id: 'jm-topic-geometry-m2', type: 'fill', stem: '已知 ∠AOB = 120°，OC 平分 ∠AOB，则 ∠AOC = ____。', answer: '60°', accept: ['60度', '60'], analysis: '角平分线把角分成两个相等的角，∠AOC = 120° ÷ 2 = 60°。', difficulty: 1 },
    { id: 'jm-topic-geometry-m3', type: 'judge', stem: '点 P 在线段 MN 上，若 MP = 3，PN = 5，则 MN = 8。', answer: '对', analysis: '点 P 在线段 MN 上时，MN = MP + PN = 8。', difficulty: 1 }
  ]
}

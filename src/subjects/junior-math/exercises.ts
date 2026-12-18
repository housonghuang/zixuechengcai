import type { Exercise } from '../../core/types'

/** 初一上册数学基础题库（每小节 3 题：单选、填空、判断） */
export const exercises: Record<string, Exercise[]> = {
  'jm-positive-negative': [
    { id: 'jm-positive-negative-1', type: 'single', stem: '如果收入 50 元记作 +50 元，那么支出 20 元记作：', options: ['+20 元', '−20 元', '+30 元', '−30 元'], answer: 'B', analysis: '收入与支出是一对相反意义的量，收入记为正，支出记为负。', difficulty: 1 },
    { id: 'jm-positive-negative-2', type: 'fill', stem: '如果零上 8 ℃ 记作 +8 ℃，那么零下 5 ℃ 记作____℃。', answer: '-5', accept: ['−5', '-5℃', '−5℃'], analysis: '零上与零下意义相反，零上为正，则零下为负。', difficulty: 1 },
    { id: 'jm-positive-negative-3', type: 'judge', stem: '0 既不是正数，也不是负数。', answer: '对', analysis: '0 是正数和负数的分界，既不是正数也不是负数。', difficulty: 1 }
  ],
  'jm-rational': [
    { id: 'jm-rational-1', type: 'single', stem: '下列各数中，是负整数的是：', options: ['−3.5', '0', '−7', '1/2'], answer: 'C', analysis: '−7 是负整数；−3.5 是负分数，0 是整数但不是负数，1/2 是正分数。', difficulty: 1 },
    { id: 'jm-rational-2', type: 'fill', stem: '在 −6，0，3.14，−2/3，2024 中，正分数有____个。', answer: '1', analysis: '3.14 是有限小数，可化为分数，是正分数；2024 是正整数，−2/3 是负分数，共 1 个正分数。', difficulty: 2 },
    { id: 'jm-rational-3', type: 'judge', stem: '整数和分数统称为有理数。', answer: '对', analysis: '这是有理数的定义。', difficulty: 1 }
  ],
  'jm-number-line': [
    { id: 'jm-number-line-1', type: 'single', stem: '数轴的三要素是：', options: ['原点、正方向、单位长度', '原点、箭头、刻度', '直线、原点、正方向', '正方向、单位长度、刻度'], answer: 'A', analysis: '规定了原点、正方向和单位长度的直线叫做数轴，三者缺一不可。', difficulty: 1 },
    { id: 'jm-number-line-2', type: 'fill', stem: '在数轴上，表示 −2 的点在原点的____侧（填“左”或“右”）。', answer: '左', analysis: '负数在原点左侧，正数在原点右侧。', difficulty: 1 },
    { id: 'jm-number-line-3', type: 'judge', stem: '数轴上右边的点表示的数总比左边的点表示的数大。', answer: '对', analysis: '这是用数轴比较有理数大小的依据。', difficulty: 1 }
  ],
  'jm-opposite-absolute': [
    { id: 'jm-opposite-absolute-1', type: 'single', stem: '−5 的相反数是：', options: ['5', '−5', '1/5', '−1/5'], answer: 'A', analysis: '只有符号不同的两个数互为相反数，−5 的相反数是 5。', difficulty: 1 },
    { id: 'jm-opposite-absolute-2', type: 'fill', stem: '若 |x| = 3，则 x = ____。', answer: '±3', accept: ['3 或 -3', '3或-3', '-3 或 3', '−3或3', '3或−3'], analysis: '绝对值等于 3 的数在数轴上到原点的距离为 3，有两个：3 和 −3。', difficulty: 2 },
    { id: 'jm-opposite-absolute-3', type: 'judge', stem: '一个数的绝对值一定是正数。', answer: '错', analysis: '0 的绝对值是 0，0 不是正数，所以绝对值是非负数。', difficulty: 1 }
  ],
  'jm-compare': [
    { id: 'jm-compare-1', type: 'single', stem: '下列各数中最小的是：', options: ['−2', '−3', '0', '1'], answer: 'B', analysis: '两个负数比较，绝对值大的反而小，|−3|>|−2|，所以 −3 最小。', difficulty: 1 },
    { id: 'jm-compare-2', type: 'fill', stem: '比较大小：−3/4 ____ −4/5（填“>”或“<”）。', answer: '>', analysis: '3/4 = 15/20，4/5 = 16/20，因为 15/20 < 16/20，所以 −3/4 > −4/5。', difficulty: 2 },
    { id: 'jm-compare-3', type: 'judge', stem: '两个负数比较大小，绝对值大的反而小。', answer: '对', analysis: '这是两个负数比较大小的法则。', difficulty: 1 }
  ],
  'jm-topic-number-line': [
    { id: 'jm-topic-number-line-1', type: 'single', stem: '数轴上表示 −1 和 4 的两点之间的距离是：', options: ['3', '4', '5', '6'], answer: 'C', analysis: '两点距离为 |4 − (−1)| = 5。', difficulty: 1 },
    { id: 'jm-topic-number-line-2', type: 'fill', stem: '数轴上点 A 表示 −3，点 B 表示 5，则线段 AB 的中点表示的数是____。', answer: '1', analysis: '中点表示的数为 (−3 + 5) ÷ 2 = 1。', difficulty: 2 },
    { id: 'jm-topic-number-line-3', type: 'judge', stem: '点 P 从数轴上表示 −2 的点出发，向右移动 5 个单位长度后表示的数是 3。', answer: '对', analysis: '向右移动用加法：−2 + 5 = 3。', difficulty: 1 }
  ],
  'jm-add-sub': [
    { id: 'jm-add-sub-1', type: 'single', stem: '计算 (−7) + 3 的结果是：', options: ['−10', '−4', '4', '10'], answer: 'B', analysis: '异号两数相加，取绝对值较大的加数的符号，并用较大的绝对值减去较小的绝对值：−(7 − 3) = −4。', difficulty: 1 },
    { id: 'jm-add-sub-2', type: 'fill', stem: '计算：−5 − (−8) = ____。', answer: '3', analysis: '减去一个数等于加上它的相反数：−5 + 8 = 3。', difficulty: 1 },
    { id: 'jm-add-sub-3', type: 'judge', stem: '减去一个数，等于加上这个数的相反数。', answer: '对', analysis: '这是有理数的减法法则。', difficulty: 1 }
  ],
  'jm-mul-div': [
    { id: 'jm-mul-div-1', type: 'single', stem: '计算 (−3) × (−4) 的结果是：', options: ['−12', '−7', '7', '12'], answer: 'D', analysis: '两数相乘，同号得正，并把绝对值相乘：3 × 4 = 12。', difficulty: 1 },
    { id: 'jm-mul-div-2', type: 'fill', stem: '计算：(−12) ÷ (−3/4) = ____。', answer: '16', analysis: '除以一个数等于乘它的倒数：(−12) × (−4/3) = 16。', difficulty: 2 },
    { id: 'jm-mul-div-3', type: 'judge', stem: '0 的倒数是 0。', answer: '错', analysis: '0 与任何数相乘都得 0，不可能得 1，所以 0 没有倒数。', difficulty: 1 }
  ],
  'jm-power': [
    { id: 'jm-power-1', type: 'single', stem: '计算 (−2)³ 的结果是：', options: ['8', '−8', '6', '−6'], answer: 'B', analysis: '负数的奇次幂是负数：(−2)³ = −8。', difficulty: 1 },
    { id: 'jm-power-2', type: 'fill', stem: '计算：−3² + (−3)² = ____。', answer: '0', analysis: '−3² = −9，(−3)² = 9，所以和为 0。', difficulty: 2 },
    { id: 'jm-power-3', type: 'judge', stem: '(−2)⁴ 与 −2⁴ 的结果相等。', answer: '错', analysis: '(−2)⁴ = 16，−2⁴ = −16，两者互为相反数。', difficulty: 2 }
  ],
  'jm-mixed-ops': [
    { id: 'jm-mixed-ops-1', type: 'single', stem: '计算 −1²⁰²⁴ + (−1)²⁰²⁵ 的结果是：', options: ['0', '2', '−2', '1'], answer: 'C', analysis: '−1²⁰²⁴ = −1，(−1)²⁰²⁵ = −1，所以原式 = −2。', difficulty: 2 },
    { id: 'jm-mixed-ops-2', type: 'fill', stem: '计算：(−24) × (1/3 − 1/4 + 1/6) = ____。', answer: '-6', accept: ['−6'], analysis: '利用分配律：−24×1/3 + 24×1/4 − 24×1/6 = −8 + 6 − 4 = −6。', difficulty: 2 },
    { id: 'jm-mixed-ops-3', type: 'judge', stem: '有理数混合运算中，同级运算应从左到右依次进行。', answer: '对', analysis: '混合运算的顺序：先乘方，再乘除，最后加减；同级从左到右。', difficulty: 1 }
  ],
  'jm-scientific': [
    { id: 'jm-scientific-1', type: 'single', stem: '52000000 用科学记数法表示为：', options: ['5.2 × 10⁷', '52 × 10⁶', '5.2 × 10⁶', '0.52 × 10⁸'], answer: 'A', analysis: '52000000 的整数位数是 8，n = 8 − 1 = 7，表示为 5.2 × 10⁷。', difficulty: 1 },
    { id: 'jm-scientific-2', type: 'fill', stem: '用科学记数法表示：−3600 = ____。', answer: '-3.6×10³', accept: ['−3.6×10³', '-3.6×10^3', '−3.6×10^3', '-3.6×103', '−3.6×103'], analysis: '3600 的整数位数是 4，n = 3，−3600 = −3.6 × 10³。', difficulty: 1 },
    { id: 'jm-scientific-3', type: 'judge', stem: '近似数 2.4 万精确到千位。', answer: '对', analysis: '2.4 万 = 24000，数字 4 在千位，所以精确到千位。', difficulty: 2 }
  ],
  'jm-topic-ops': [
    { id: 'jm-topic-ops-1', type: 'single', stem: '计算 1 − 2 + 3 − 4 + … + 99 − 100 的结果是：', options: ['−50', '50', '−100', '0'], answer: 'A', analysis: '每两项一组：(1−2)+(3−4)+…+(99−100) = −1×50 = −50。', difficulty: 2 },
    { id: 'jm-topic-ops-2', type: 'fill', stem: '计算：1/(1×2) + 1/(2×3) + … + 1/(99×100) = ____。', answer: '99/100', analysis: '裂项相消：原式 = (1 − 1/2) + (1/2 − 1/3) + … + (1/99 − 1/100) = 1 − 1/100 = 99/100。', difficulty: 2 },
    { id: 'jm-topic-ops-3', type: 'judge', stem: '2²⁰²⁴ 的个位数字是 6。', answer: '对', analysis: '2 的正整数次幂个位按 2,4,8,6 循环，周期为 4，2024 ÷ 4 余 0，个位是 6。', difficulty: 3 }
  ],
  'jm-algebraic-expr': [
    { id: 'jm-algebraic-expr-1', type: 'single', stem: '比 x 的 3 倍大 2 的数是：', options: ['3x + 2', '3(x + 2)', '3x − 2', 'x/3 + 2'], answer: 'A', analysis: 'x 的 3 倍是 3x，再大 2 即 3x + 2。', difficulty: 1 },
    { id: 'jm-algebraic-expr-2', type: 'fill', stem: '一个两位数，十位数字是 a，个位数字是 b，这个两位数可表示为____。', answer: '10a+b', accept: ['10a + b', '10×a+b'], analysis: '十位上的 a 表示 a 个十，个位上的 b 表示 b 个一，所以是 10a + b。', difficulty: 1 },
    { id: 'jm-algebraic-expr-3', type: 'judge', stem: '字母与数字相乘时，乘号通常省略，数字写在字母前面。', answer: '对', analysis: '这是代数式的书写规范，如 3×a 写作 3a。', difficulty: 1 }
  ],
  'jm-algebraic-value': [
    { id: 'jm-algebraic-value-1', type: 'single', stem: '当 x = −2 时，代数式 x² + 1 的值是：', options: ['−3', '3', '5', '−5'], answer: 'C', analysis: '(−2)² + 1 = 4 + 1 = 5。', difficulty: 1 },
    { id: 'jm-algebraic-value-2', type: 'fill', stem: '已知 x² + x = 3，则 2x² + 2x − 5 = ____。', answer: '1', analysis: '整体代入：2(x² + x) − 5 = 2×3 − 5 = 1。', difficulty: 2 },
    { id: 'jm-algebraic-value-3', type: 'judge', stem: '当 a = −1 时，代数式 a² + 2a 的值是 −1。', answer: '对', analysis: '(−1)² + 2×(−1) = 1 − 2 = −1。', difficulty: 1 }
  ],
  'jm-topic-algebra': [
    { id: 'jm-topic-algebra-1', type: 'single', stem: '按规律排列的一列数 2，5，8，11，…，第 n 个数是：', options: ['3n − 1', '3n + 1', '3n − 2', '2n + 1'], answer: 'A', analysis: '相邻两项相差 3，第 n 个数设为 3n + b，n=1 时为 2，得 b = −1，即 3n − 1。', difficulty: 2 },
    { id: 'jm-topic-algebra-2', type: 'fill', stem: '用火柴棒按规律摆正方形，第 1 个用 4 根，第 2 个用 7 根，第 3 个用 10 根，则第 n 个图形用____根火柴棒。', answer: '3n+1', accept: ['3n + 1', '3×n+1'], analysis: '每增加一个正方形多用 3 根，第 n 个用 4 + 3(n − 1) = 3n + 1 根。', difficulty: 2 },
    { id: 'jm-topic-algebra-3', type: 'judge', stem: '观察一列数 1，4，9，16，…，第 n 个数是 n²。', answer: '对', analysis: '1=1²，4=2²，9=3²，16=4²，第 n 个数是 n²。', difficulty: 1 }
  ],
  'jm-monomial': [
    { id: 'jm-monomial-1', type: 'single', stem: '单项式 −3x²y 的系数和次数分别是：', options: ['−3，3', '−3，2', '3，3', '−3，4'], answer: 'A', analysis: '系数是数字因数 −3；次数是所有字母指数之和 2 + 1 = 3。', difficulty: 1 },
    { id: 'jm-monomial-2', type: 'fill', stem: '单项式 πr² 的系数是____，次数是____。', answer: 'π,2', accept: ['π，2', 'π, 2'], analysis: 'π 是常数，作为系数；字母 r 的指数是 2，所以次数是 2。', difficulty: 2 },
    { id: 'jm-monomial-3', type: 'judge', stem: '多项式 2x² − 3x + 5 是二次三项式。', answer: '对', analysis: '最高次项 2x² 的次数是 2，共有三项，所以是二次三项式。', difficulty: 1 }
  ],
  'jm-like-terms': [
    { id: 'jm-like-terms-1', type: 'single', stem: '下列各组单项式中，是同类项的是：', options: ['2ab 与 2abc', '3x²y 与 −5yx²', '2a 与 2b', '3x² 与 2x³'], answer: 'B', analysis: '3x²y 与 −5yx² 所含字母相同，且相同字母的指数也相同，是同类项。', difficulty: 1 },
    { id: 'jm-like-terms-2', type: 'fill', stem: '合并同类项：4a² − 3a + 2 − a² + 5a − 7 = ____。', answer: '3a²+2a−5', accept: ['3a²+2a-5', '3a^2+2a-5', '3a2+2a-5'], analysis: '(4−1)a² + (−3+5)a + (2−7) = 3a² + 2a − 5。', difficulty: 2 },
    { id: 'jm-like-terms-3', type: 'judge', stem: '2a + 3b 可以合并为 5ab。', answer: '错', analysis: '2a 与 3b 所含字母不同，不是同类项，不能合并。', difficulty: 1 }
  ],
  'jm-bracket': [
    { id: 'jm-bracket-1', type: 'single', stem: '去括号：−(2x − 3) 的结果是：', options: ['−2x − 3', '−2x + 3', '2x − 3', '2x + 3'], answer: 'B', analysis: '括号前是负号，去括号后括号内各项都变号：−2x + 3。', difficulty: 1 },
    { id: 'jm-bracket-2', type: 'fill', stem: '化简：3(x² − 2x) − (x² − 4x − 1) = ____。', answer: '2x²−2x+1', accept: ['2x²-2x+1', '2x^2-2x+1', '2x2-2x+1'], analysis: '去括号得 3x² − 6x − x² + 4x + 1，合并得 2x² − 2x + 1。', difficulty: 2 },
    { id: 'jm-bracket-3', type: 'judge', stem: '括号前是负号时，去括号后括号内各项都要变号。', answer: '对', analysis: '这是去括号法则。', difficulty: 1 }
  ],
  'jm-topic-poly': [
    { id: 'jm-topic-poly-1', type: 'single', stem: '若多项式 (x² + ax − 2y + 3) − (bx² − 2x + 5) 的值与 x 的取值无关，则 a、b 的值分别是：', options: ['a = −2，b = 1', 'a = 2，b = 1', 'a = −2，b = −1', 'a = 2，b = −1'], answer: 'A', analysis: '化简得 (1 − b)x² + (a + 2)x − 2y − 2。与 x 无关，则 1 − b = 0 且 a + 2 = 0，得 b = 1，a = −2。', difficulty: 3 },
    { id: 'jm-topic-poly-2', type: 'fill', stem: '已知 A + B = 5x² − 3x + 2，B = x² + 2x − 1，则 A − B = ____。', answer: '3x²−7x+4', accept: ['3x²-7x+4', '3x^2-7x+4', '3x2-7x+4'], analysis: 'A = (5x² − 3x + 2) − (x² + 2x − 1) = 4x² − 5x + 3，所以 A − B = (4x² − 5x + 3) − (x² + 2x − 1) = 3x² − 7x + 4。', difficulty: 3 },
    { id: 'jm-topic-poly-3', type: 'judge', stem: '化简求值时，应先把代数式化简，再代入字母的值计算。', answer: '对', analysis: '先化简可以减小计算量并降低出错率。', difficulty: 1 }
  ],
  'jm-equation-concept': [
    { id: 'jm-equation-concept-1', type: 'single', stem: '下列方程中是一元一次方程的是：', options: ['x² + 1 = 0', 'x + y = 3', '2x + 3 = 7', '1/x = 2'], answer: 'C', analysis: '2x + 3 = 7 只含一个未知数，未知数次数为 1，且两边都是整式。', difficulty: 1 },
    { id: 'jm-equation-concept-2', type: 'fill', stem: '若 x = 2 是方程 3x − a = 5 的解，则 a = ____。', answer: '1', analysis: '把 x = 2 代入得 6 − a = 5，解得 a = 1。', difficulty: 2 },
    { id: 'jm-equation-concept-3', type: 'judge', stem: '含有未知数的式子叫做方程。', answer: '错', analysis: '方程必须同时满足两个条件：是等式，且含有未知数。', difficulty: 1 }
  ],
  'jm-equation-property': [
    { id: 'jm-equation-property-1', type: 'single', stem: '由等式 a = b 不能得到的是：', options: ['a + 3 = b + 3', 'a − c = b − c', 'ac = bc', 'a/c = b/c'], answer: 'D', analysis: '等式两边同除以的数不能为 0，而 c 可能等于 0，所以 D 不一定成立。', difficulty: 2 },
    { id: 'jm-equation-property-2', type: 'fill', stem: '若 −1/3 x = 2，则 x = ____。', answer: '-6', accept: ['−6'], analysis: '两边同乘 −3，得 x = −6。', difficulty: 1 },
    { id: 'jm-equation-property-3', type: 'judge', stem: '等式两边同时乘同一个数，结果仍相等。', answer: '对', analysis: '这是等式的性质 2。', difficulty: 1 }
  ],
  'jm-solve-merge': [
    { id: 'jm-solve-merge-1', type: 'single', stem: '方程 2x + 5 = 3x − 1 的解是：', options: ['x = 4', 'x = −6', 'x = 6', 'x = −4'], answer: 'C', analysis: '移项得 2x − 3x = −1 − 5，合并得 −x = −6，所以 x = 6。', difficulty: 2 },
    { id: 'jm-solve-merge-2', type: 'fill', stem: '方程 5x − 2x = 9 的解是 x = ____。', answer: '3', analysis: '合并同类项得 3x = 9，系数化为 1 得 x = 3。', difficulty: 1 },
    { id: 'jm-solve-merge-3', type: 'judge', stem: '移项时，移动的项要改变符号，没有移动的项不变号。', answer: '对', analysis: '这是移项的注意事项。', difficulty: 1 }
  ],
  'jm-solve-bracket': [
    { id: 'jm-solve-bracket-1', type: 'single', stem: '方程 2(x − 1) − 3(2x + 1) = 5 的解是：', options: ['x = 5/2', 'x = −5/2', 'x = −2', 'x = 2'], answer: 'B', analysis: '去括号得 2x − 2 − 6x − 3 = 5，合并得 −4x − 5 = 5，移项得 −4x = 10，所以 x = −5/2。', difficulty: 2 },
    { id: 'jm-solve-bracket-2', type: 'fill', stem: '方程 2(x − 1) = 6 的解是 x = ____。', answer: '4', analysis: '两边同除以 2 得 x − 1 = 3，所以 x = 4。', difficulty: 1 },
    { id: 'jm-solve-bracket-3', type: 'judge', stem: '去括号解方程时，括号前的数字因数要乘括号内的每一项。', answer: '对', analysis: '利用分配律去括号，不能漏乘任何一项。', difficulty: 1 }
  ],
  'jm-solve-denominator': [
    { id: 'jm-solve-denominator-1', type: 'single', stem: '解方程 (x + 1)/2 − (2x − 1)/3 = 1，去分母后正确的是：', options: ['3(x + 1) − 2(2x − 1) = 1', '3(x + 1) − 2(2x − 1) = 6', '2(x + 1) − 3(2x − 1) = 6', '3(x + 1) − (2x − 1) = 6'], answer: 'B', analysis: '两边同乘 6，每一项都乘：3(x + 1) − 2(2x − 1) = 6。', difficulty: 2 },
    { id: 'jm-solve-denominator-2', type: 'fill', stem: '方程 (2x − 1)/3 = 1 − (x + 2)/6 的解是 x = ____。', answer: '6/5', accept: ['1.2'], analysis: '两边同乘 6 得 2(2x − 1) = 6 − (x + 2)，去括号得 4x − 2 = 4 − x，移项合并得 5x = 6，所以 x = 6/5。', difficulty: 2 },
    { id: 'jm-solve-denominator-3', type: 'judge', stem: '去分母时，方程两边不含分母的项也要乘各分母的最小公倍数。', answer: '对', analysis: '依据等式性质 2，方程两边的每一项都要乘。', difficulty: 1 }
  ],
  'jm-word-basic': [
    { id: 'jm-word-basic-1', type: 'single', stem: '一项工程甲单独做 10 天完成，乙单独做 15 天完成，两人合作完成这项工程需要：', options: ['5 天', '6 天', '7 天', '8 天'], answer: 'B', analysis: '设合作 x 天完成，则 x/10 + x/15 = 1，解得 x = 6。', difficulty: 2 },
    { id: 'jm-word-basic-2', type: 'fill', stem: '一项工程甲单独做 10 天完成，乙单独做 15 天完成，两人合作 x 天完成，则可列方程____。', answer: 'x/10+x/15=1', accept: ['x/10 + x/15 = 1'], analysis: '把总工作量看作 1，甲的效率为 1/10，乙的效率为 1/15，合作 x 天完成，列方程 x/10 + x/15 = 1。', difficulty: 2 },
    { id: 'jm-word-basic-3', type: 'judge', stem: '工程问题中，通常把总工作量看作 1。', answer: '对', analysis: '这是工程问题常用的设法。', difficulty: 1 }
  ],
  'jm-word-sales': [
    { id: 'jm-word-sales-1', type: 'single', stem: '某商品进价 120 元，标价 200 元，打八折销售，则利润是：', options: ['40 元', '60 元', '80 元', '160 元'], answer: 'A', analysis: '售价 = 200 × 0.8 = 160 元，利润 = 160 − 120 = 40 元。', difficulty: 2 },
    { id: 'jm-word-sales-2', type: 'fill', stem: '两种上网收费方式：A 方式月租 30 元，每小时 1 元；B 方式无月租，每小时 2 元。设上网 x 小时两种方式费用相同，则可列方程____。', answer: '30+x=2x', accept: ['30 + x = 2x'], analysis: 'A 方式费用为 30 + x 元，B 方式费用为 2x 元，费用相同列方程 30 + x = 2x。', difficulty: 2 },
    { id: 'jm-word-sales-3', type: 'judge', stem: '商品的利润率是利润与进价的比值。', answer: '对', analysis: '利润率 = 利润 ÷ 进价 × 100%。', difficulty: 1 }
  ],
  'jm-topic-equation': [
    { id: 'jm-topic-equation-1', type: 'single', stem: '关于 x 的方程 (m − 2)x^(|m| − 1) + 3 = 0 是一元一次方程，则 m 的值是：', options: ['2', '−2', '±2', '1'], answer: 'B', analysis: '由一元一次方程定义得 |m| − 1 = 1 且 m − 2 ≠ 0，解得 m = −2。', difficulty: 3 },
    { id: 'jm-topic-equation-2', type: 'fill', stem: '甲、乙两人相距 18 千米，甲以 4 千米/时的速度步行，乙以 6 千米/时的速度骑车，两人同时相向而行，____小时后相遇。', answer: '1.8', accept: ['9/5'], analysis: '设 x 小时后相遇，则 4x + 6x = 18，解得 x = 1.8。', difficulty: 2 },
    { id: 'jm-topic-equation-3', type: 'judge', stem: '若两个方程的解相同，可以把已知方程的解代入另一个方程求参数。', answer: '对', analysis: '同解方程问题的常用方法：先解已知方程，再代入含参数的方程。', difficulty: 1 }
  ],
  'jm-solid-plane': [
    { id: 'jm-solid-plane-1', type: 'single', stem: '下列几何体中，侧面展开图是扇形的是：', options: ['圆柱', '圆锥', '正方体', '三棱柱'], answer: 'B', analysis: '圆锥的侧面展开图是扇形；圆柱的侧面展开图是长方形。', difficulty: 1 },
    { id: 'jm-solid-plane-2', type: 'fill', stem: '正方体的展开图共有____种。', answer: '11', analysis: '正方体的展开图共有 11 种。', difficulty: 2 },
    { id: 'jm-solid-plane-3', type: 'judge', stem: '圆柱的侧面展开图是长方形。', answer: '对', analysis: '沿圆柱的一条高剪开侧面，展开后是长方形。', difficulty: 1 }
  ],
  'jm-point-line-body': [
    { id: 'jm-point-line-body-1', type: 'single', stem: '将长方形绕它的一边所在直线旋转一周，得到的几何体是：', options: ['圆锥', '圆柱', '球', '棱柱'], answer: 'B', analysis: '长方形绕它的一边旋转一周得到圆柱。', difficulty: 1 },
    { id: 'jm-point-line-body-2', type: 'fill', stem: '三棱柱有____个面，____条棱，____个顶点。', answer: '5,9,6', accept: ['5，9，6', '5, 9, 6'], analysis: '三棱柱有 2 个底面和 3 个侧面共 5 个面，9 条棱，6 个顶点。', difficulty: 2 },
    { id: 'jm-point-line-body-3', type: 'judge', stem: '点动成线，线动成面，面动成体。', answer: '对', analysis: '这是点、线、面、体之间的动态关系。', difficulty: 1 }
  ],
  'jm-line-segment': [
    { id: 'jm-line-segment-1', type: 'single', stem: '下列说法正确的是：', options: ['直线有两个端点', '射线可以度量长度', '两点之间线段最短', '两点确定两条直线'], answer: 'C', analysis: '直线没有端点，射线不能度量；两点确定一条直线；两点之间线段最短。', difficulty: 1 },
    { id: 'jm-line-segment-2', type: 'fill', stem: '已知线段 AB = 10，点 C 是 AB 的中点，点 D 是 AC 的中点，则 DB = ____。', answer: '7.5', accept: ['15/2'], analysis: 'AC = 5，AD = 2.5，所以 DB = AB − AD = 10 − 2.5 = 7.5。', difficulty: 2 },
    { id: 'jm-line-segment-3', type: 'judge', stem: '连接两点间的线段的长度，叫做这两点间的距离。', answer: '对', analysis: '这是两点间距离的定义。', difficulty: 1 }
  ],
  'jm-angle': [
    { id: 'jm-angle-1', type: 'single', stem: '下列换算正确的是：', options: ['30.5° = 30°5′', '30.5° = 30°30′', '45°36′ = 45.36°', '1° = 100′'], answer: 'B', analysis: '0.5° = 0.5 × 60′ = 30′，所以 30.5° = 30°30′；1° = 60′。', difficulty: 2 },
    { id: 'jm-angle-2', type: 'fill', stem: '计算：32°15′ + 48°50′ = ____。', answer: '81°5′', accept: ["81°5'", '81度5分'], analysis: '32°15′ + 48°50′ = 80°65′，65′ = 1°5′，所以结果为 81°5′。', difficulty: 2 },
    { id: 'jm-angle-3', type: 'judge', stem: '平角是一条直线。', answer: '错', analysis: '平角是一个角，度数为 180°，它的两边成一条直线，但平角不是直线。', difficulty: 1 }
  ],
  'jm-angle-compare': [
    { id: 'jm-angle-compare-1', type: 'single', stem: '已知 ∠AOB = 80°，OC 在 ∠AOB 内部，∠AOC = 30°，OD 平分 ∠BOC，则 ∠BOD 的度数是：', options: ['25°', '30°', '50°', '55°'], answer: 'A', analysis: '∠BOC = 80° − 30° = 50°，OD 平分 ∠BOC，所以 ∠BOD = 25°。', difficulty: 2 },
    { id: 'jm-angle-compare-2', type: 'fill', stem: '计算：90° − 37°28′ = ____。', answer: '52°32′', accept: ["52°32'", '52度32分'], analysis: '90° = 89°60′，89°60′ − 37°28′ = 52°32′。', difficulty: 2 },
    { id: 'jm-angle-compare-3', type: 'judge', stem: '从一个角的顶点出发，把这个角分成两个相等的角的射线叫做这个角的平分线。', answer: '对', analysis: '这是角平分线的定义。', difficulty: 1 }
  ],
  'jm-complement': [
    { id: 'jm-complement-1', type: 'single', stem: '一个角的补角比它的余角大：', options: ['45°', '90°', '180°', '不能确定'], answer: 'B', analysis: '补角为 180° − α，余角为 90° − α，相差 90°。', difficulty: 1 },
    { id: 'jm-complement-2', type: 'fill', stem: '若 ∠1 与 ∠2 互余，∠2 与 ∠3 互补，∠1 = 30°，则 ∠3 = ____。', answer: '120°', accept: ['120度', '120'], analysis: '∠2 = 90° − 30° = 60°，∠3 = 180° − 60° = 120°。', difficulty: 2 },
    { id: 'jm-complement-3', type: 'judge', stem: '同角或等角的余角相等。', answer: '对', analysis: '这是余角的性质。', difficulty: 1 }
  ],
  'jm-topic-geometry': [
    { id: 'jm-topic-geometry-1', type: 'single', stem: '已知点 C 在直线 AB 上，AB = 8，BC = 3，则 AC 的长是：', options: ['5', '11', '5 或 11', '8 或 11'], answer: 'C', analysis: '点 C 在线段 AB 上时 AC = 8 − 3 = 5；点 C 在 AB 的延长线上时 AC = 8 + 3 = 11，所以 AC = 5 或 11。', difficulty: 3 },
    { id: 'jm-topic-geometry-2', type: 'fill', stem: '已知 ∠AOB = 90°，∠BOC = 30°，则 ∠AOC 的度数为____。', answer: '60°或120°', accept: ['60°或120°', '120°或60°', '60°,120°', '60°或 120°', '120°或 60°'], analysis: 'OC 在 ∠AOB 内部时 ∠AOC = 90° − 30° = 60°；OC 在 ∠AOB 外部时 ∠AOC = 90° + 30° = 120°。', difficulty: 3 },
    { id: 'jm-topic-geometry-3', type: 'judge', stem: '点 C 在线段 AB 的延长线上时，AC = AB + BC。', answer: '对', analysis: '点 C 在 AB 的延长线上时，B 在 A、C 之间，所以 AC = AB + BC。', difficulty: 1 }
  ]
}

import type { Exercise } from '../../core/types'

/** 初一上册数学单元过关题（每章 10 题：4 单选 + 2 填空 + 1 判断 + 3 多问解答） */
export const unitExercises: Record<string, Exercise[]> = {
  jm1: [
    { id: 'jm1-u1', type: 'single', stem: '−2 的相反数是：', options: ['2', '−2', '1/2', '−1/2'], answer: 'A', analysis: '只有符号不同的两个数互为相反数，−2 的相反数是 2。', difficulty: 1 },
    { id: 'jm1-u2', type: 'single', stem: '在 −1，0，2，−3 中，最小的数是：', options: ['−1', '0', '2', '−3'], answer: 'D', analysis: '两个负数比较，绝对值大的反而小，|−3| > |−1|，所以 −3 最小。', difficulty: 1 },
    { id: 'jm1-u3', type: 'single', stem: '下列说法正确的是：', options: ['0 是最小的正数', '−|−2| = 2', '数轴上原点左边的点表示负数', '有理数都是整数'], answer: 'C', analysis: '0 不是正数；−|−2| = −2；有理数包括分数；数轴上原点左边的点表示负数，C 正确。', difficulty: 2 },
    { id: 'jm1-u4', type: 'single', stem: '若 a 与 −3 互为相反数，则 |a| =：', options: ['−3', '3', '1/3', '0'], answer: 'B', analysis: 'a = 3，所以 |a| = 3。', difficulty: 2 },
    { id: 'jm1-u5', type: 'fill', stem: '如果向北走 5 米记作 +5 米，那么向南走 8 米记作____米。', answer: '-8', accept: ['−8'], analysis: '向北与向南是相反意义的量，向北为正，则向南为负。', difficulty: 1 },
    { id: 'jm1-u6', type: 'fill', stem: '数轴上表示 −2 的点与表示 3 的点之间的距离是____。', answer: '5', analysis: '两点间的距离为 |3 − (−2)| = 5。', difficulty: 2 },
    { id: 'jm1-u7', type: 'judge', stem: '绝对值最小的有理数是 0。', answer: '对', analysis: '任何有理数的绝对值都大于或等于 0，0 的绝对值是 0，是最小的。', difficulty: 1 },
    {
      id: 'jm1-u8',
      type: 'short',
      stem: '已知 |x − 2| = 5。\n（1）求 x 的值；\n（2）若 x < 2，求 x² 的值。',
      answer: '（1）x = 7 或 x = −3；\n（2）x² = 9。',
      analysis: '（1）由 |x − 2| = 5 得 x − 2 = 5 或 x − 2 = −5，解得 x = 7 或 x = −3。\n（2）因为 x < 2，所以 x = −3，x² = (−3)² = 9。',
      difficulty: 3
    },
    {
      id: 'jm1-u9',
      type: 'short',
      stem: '已知点 A 在数轴上表示 −4，点 B 表示 2。\n（1）求线段 AB 的中点表示的数；\n（2）点 P 从点 A 出发，以每秒 3 个单位长度向右运动，用含 t 的式子表示 t 秒后点 P 表示的数；\n（3）当点 P 与点 B 重合时，求 t 的值。',
      answer: '（1）−1；\n（2）−4 + 3t；\n（3）t = 2。',
      analysis: '（1）中点表示的数为 (−4 + 2) ÷ 2 = −1。\n（2）向右运动用加法，t 秒后点 P 表示的数为 −4 + 3t。\n（3）由 −4 + 3t = 2 得 3t = 6，所以 t = 2。',
      difficulty: 3
    },
    {
      id: 'jm1-u10',
      type: 'short',
      stem: '已知 a、b 互为相反数，c、d 互为倒数，|m| = 3。\n（1）求 a + b 与 cd 的值；\n（2）求 m 的值；\n（3）求 (a + b)/3 − cd + m 的所有可能值。',
      answer: '（1）a + b = 0，cd = 1；\n（2）m = 3 或 m = −3；\n（3）2 或 −4。',
      analysis: '（1）互为相反数的两数之和为 0，互为倒数的两数之积为 1，所以 a + b = 0，cd = 1。\n（2）绝对值等于 3 的数是 ±3，所以 m = 3 或 m = −3。\n（3）原式 = 0 − 1 + m = m − 1。当 m = 3 时，值为 2；当 m = −3 时，值为 −4。',
      difficulty: 3
    }
  ],
  jm2: [
    { id: 'jm2-u1', type: 'single', stem: '计算 (−6) + (−4) 的结果是：', options: ['−10', '10', '−2', '2'], answer: 'A', analysis: '同号两数相加，取相同的符号，并把绝对值相加：−(6 + 4) = −10。', difficulty: 1 },
    { id: 'jm2-u2', type: 'single', stem: '计算 (−2) × 3 的结果是：', options: ['6', '−6', '−5', '5'], answer: 'B', analysis: '异号两数相乘得负，并把绝对值相乘，结果为 −6。', difficulty: 1 },
    { id: 'jm2-u3', type: 'single', stem: '计算 (−2)⁴ 的结果是：', options: ['−16', '16', '8', '−8'], answer: 'B', analysis: '负数的偶次幂为正：(−2)⁴ = 16。', difficulty: 2 },
    { id: 'jm2-u4', type: 'single', stem: '下列各数中，最小的是：', options: ['−(−3)', '−|−2|', '(−1)²', '0'], answer: 'B', analysis: '−(−3) = 3，−|−2| = −2，(−1)² = 1，其中 −2 最小。', difficulty: 2 },
    { id: 'jm2-u5', type: 'fill', stem: '计算：−8 ÷ (−2) = ____。', answer: '4', analysis: '同号相除得正，8 ÷ 2 = 4。', difficulty: 1 },
    { id: 'jm2-u6', type: 'fill', stem: '用科学记数法表示：4050000 = ____。', answer: '4.05×10⁶', accept: ['4.05×10^6', '4.05×106'], analysis: '4050000 的整数位数是 7，n = 6，表示为 4.05 × 10⁶。', difficulty: 2 },
    { id: 'jm2-u7', type: 'judge', stem: '两个负数相乘，积为正数。', answer: '对', analysis: '两数相乘，同号得正。', difficulty: 1 },
    {
      id: 'jm2-u8',
      type: 'short',
      stem: '计算：\n（1）−2² + (−3)² ÷ 3；\n（2）(−1/2 + 2/3 − 1/4) × (−12)；\n（3）−1²⁰²⁵ + |−2| − (−3) × 2。',
      answer: '（1）−1；\n（2）1；\n（3）7。',
      analysis: '（1）原式 = −4 + 9 ÷ 3 = −4 + 3 = −1。\n（2）先算括号内：−1/2 + 2/3 − 1/4 = (−6 + 8 − 3)/12 = −1/12，所以原式 = (−1/12) × (−12) = 1。\n（3）原式 = −1 + 2 − (−6) = −1 + 2 + 6 = 7。',
      difficulty: 3
    },
    {
      id: 'jm2-u9',
      type: 'short',
      stem: '某粮食仓库一周内进出粮食的吨数记录如下（运进为正，运出为负，单位：吨）：+25，−18，+30，−22，−15，+40，−20。\n（1）一周后仓库里的粮食比原来增加了多少吨？\n（2）这一周共运进粮食多少吨？\n（3）若每吨粮食的装卸费为 12 元，求这一周的装卸费总额。',
      answer: '（1）增加了 20 吨；\n（2）共运进 95 吨；\n（3）装卸费总额为 2040 元。',
      analysis: '（1）25 − 18 + 30 − 22 − 15 + 40 − 20 = 20（吨），所以增加了 20 吨。\n（2）运进的记录为正：25 + 30 + 40 = 95（吨）。\n（3）总装卸量为 25 + 18 + 30 + 22 + 15 + 40 + 20 = 170（吨），装卸费为 170 × 12 = 2040（元）。',
      difficulty: 3
    },
    {
      id: 'jm2-u10',
      type: 'short',
      stem: '观察下列算式：2¹ = 2，2² = 4，2³ = 8，2⁴ = 16，2⁵ = 32，2⁶ = 64，…\n（1）根据规律，写出 2⁷ 的个位数字；\n（2）2²⁰²⁶ 的个位数字是多少？\n（3）2¹ + 2² + 2³ + … + 2²⁰²⁶ 的个位数字是多少？',
      answer: '（1）8；\n（2）4；\n（3）6。',
      analysis: '（1）2⁷ = 128，个位数字是 8。\n（2）2 的正整数次幂的个位数字按 2，4，8，6 循环，周期为 4。2026 ÷ 4 = 506……2，余 2 对应循环中的第 2 个数字，所以个位数字是 4。\n（3）2026 = 4 × 506 + 2，每连续 4 项的个位数字之和为 2 + 4 + 8 + 6 = 20，个位为 0；前 506 组的个位数字之和的个位为 0，再加上 2¹ + 2² 的个位 2 + 4 = 6，所以总和的个位数字是 6。',
      difficulty: 3
    }
  ],
  jm3: [
    { id: 'jm3-u1', type: 'single', stem: '比 a 的 2 倍小 3 的数是：', options: ['2a − 3', '2(a − 3)', '2a + 3', '3 − 2a'], answer: 'A', analysis: 'a 的 2 倍是 2a，小 3 即 2a − 3。', difficulty: 1 },
    { id: 'jm3-u2', type: 'single', stem: '当 x = 3 时，代数式 2x − 1 的值是：', options: ['5', '6', '4', '3'], answer: 'A', analysis: '代入得 2×3 − 1 = 5。', difficulty: 1 },
    { id: 'jm3-u3', type: 'single', stem: '某商品原价为 a 元，先降价 10%，再提价 10%，则现价是：', options: ['a 元', '0.99a 元', '1.01a 元', '0.9a 元'], answer: 'B', analysis: '降价后为 0.9a 元，再提价 10% 得 0.9a × 1.1 = 0.99a 元。', difficulty: 2 },
    { id: 'jm3-u4', type: 'single', stem: '按规律排列的一列数 2，4，6，8，…，第 n 个数是：', options: ['n', '2n', '2n − 1', '2n + 2'], answer: 'B', analysis: '这列数是正偶数，第 n 个数是 2n。', difficulty: 2 },
    { id: 'jm3-u5', type: 'fill', stem: '一个两位数，十位数字是 x，个位数字比十位数字大 3，则这个两位数是____。', answer: '11x+3', accept: ['11x + 3', '10x+x+3', '10x+(x+3)'], analysis: '个位数字是 x + 3，这个两位数为 10x + (x + 3) = 11x + 3。', difficulty: 2 },
    { id: 'jm3-u6', type: 'fill', stem: '已知 a + b = 3，则 2a + 2b − 5 = ____。', answer: '1', analysis: '整体代入：2(a + b) − 5 = 2×3 − 5 = 1。', difficulty: 2 },
    { id: 'jm3-u7', type: 'judge', stem: '当 a = −2 时，代数式 a² 的值是 −4。', answer: '错', analysis: '(−2)² = 4，不是 −4。', difficulty: 1 },
    {
      id: 'jm3-u8',
      type: 'short',
      stem: '用火柴棒按规律摆出三角形图案：第 1 个图案用 3 根火柴棒，第 2 个图案用 5 根，第 3 个图案用 7 根，……\n（1）第 5 个图案需要多少根火柴棒？\n（2）用含 n 的代数式表示第 n 个图案所需火柴棒的根数；\n（3）若某个图案用了 101 根火柴棒，则它是第几个图案？',
      answer: '（1）11 根；\n（2）2n + 1 根；\n（3）第 50 个图案。',
      analysis: '（1）每增加一个图案多用 2 根，第 5 个图案用 3 + 2×4 = 11（根）。\n（2）第 n 个图案用 3 + 2(n − 1) = 2n + 1（根）。\n（3）由 2n + 1 = 101 得 2n = 100，n = 50，所以是第 50 个图案。',
      difficulty: 3
    },
    {
      id: 'jm3-u9',
      type: 'short',
      stem: '某市按以下标准收取水费：每户每月用水不超过 20 吨的部分，每吨 2.5 元；超过 20 吨的部分，每吨 3.5 元。\n（1）设某户一个月用水 x 吨（x > 20），用代数式表示该户这个月应缴水费；\n（2）小明家本月用水 26 吨，应缴水费多少元？\n（3）小红家本月缴水费 85 元，求小红家本月用水多少吨。',
      answer: '（1）(3.5x − 20) 元；\n（2）应缴 71 元；\n（3）用水 30 吨。',
      analysis: '（1）不超过 20 吨部分水费为 20 × 2.5 = 50（元），超过部分为 3.5(x − 20) 元，合计 50 + 3.5(x − 20) = 3.5x − 20（元）。\n（2）当 x = 26 时，3.5 × 26 − 20 = 91 − 20 = 71（元）。\n（3）若用水不超过 20 吨，水费最多 50 元；85 > 50，说明用水超过 20 吨。由 3.5x − 20 = 85 得 3.5x = 105，x = 30，所以用水 30 吨。',
      difficulty: 3
    },
    {
      id: 'jm3-u10',
      type: 'short',
      stem: '已知代数式 x² + 2x 的值为 5。\n（1）求 3x² + 6x − 7 的值；\n（2）求 (x² + 2x)² − 2(x² + 2x) + 1 的值；\n（3）若 x² + 2x + y = 8，求 y 的值。',
      answer: '（1）8；\n（2）16；\n（3）y = 3。',
      analysis: '（1）3x² + 6x − 7 = 3(x² + 2x) − 7 = 3×5 − 7 = 8。\n（2）把 x² + 2x = 5 整体代入：5² − 2×5 + 1 = 25 − 10 + 1 = 16。\n（3）由 x² + 2x + y = 8 得 5 + y = 8，所以 y = 3。',
      difficulty: 3
    }
  ],
  jm4: [
    { id: 'jm4-u1', type: 'single', stem: '单项式 −5x³ 的系数是：', options: ['5', '−5', '3', '−3'], answer: 'B', analysis: '单项式的数字因数是系数，包含符号，所以系数是 −5。', difficulty: 1 },
    { id: 'jm4-u2', type: 'single', stem: '下列各组式子中，是同类项的是：', options: ['3x 与 3y', '2a²b 与 −a²b', 'x² 与 2x', '4 与 4a'], answer: 'B', analysis: '2a²b 与 −a²b 所含字母相同，相同字母的指数也相同，是同类项。', difficulty: 1 },
    { id: 'jm4-u3', type: 'single', stem: '多项式 2x³ − x² + 3x − 1 的次数是：', options: ['2', '3', '4', '1'], answer: 'B', analysis: '最高次项 2x³ 的次数是 3，所以多项式的次数是 3。', difficulty: 2 },
    { id: 'jm4-u4', type: 'single', stem: '化简 (3a − 2b) − (a − 3b) 的结果是：', options: ['2a + b', '2a − 5b', '4a − 5b', '2a + 5b'], answer: 'A', analysis: '去括号得 3a − 2b − a + 3b = 2a + b。', difficulty: 2 },
    { id: 'jm4-u5', type: 'fill', stem: '单项式 3a²b 的次数是____。', answer: '3', analysis: '所有字母的指数之和为 2 + 1 = 3。', difficulty: 1 },
    { id: 'jm4-u6', type: 'fill', stem: '若 2xᵐy 与 −3x²yⁿ 是同类项，则 m + n = ____。', answer: '3', analysis: '由同类项定义得 m = 2，n = 1，所以 m + n = 3。', difficulty: 2 },
    { id: 'jm4-u7', type: 'judge', stem: '多项式 x² − 2x + 1 的常数项是 1。', answer: '对', analysis: '不含字母的项是常数项，即 1。', difficulty: 1 },
    {
      id: 'jm4-u8',
      type: 'short',
      stem: '已知代数式 2(x² − xy) − 3(x² − 2xy) + x²。\n（1）化简该代数式；\n（2）当 x = −2，y = 1 时，求原式的值；\n（3）当 x = 0，y 取任意数时，求原式的值。',
      answer: '（1）4xy；\n（2）−8；\n（3）0。',
      analysis: '（1）原式 = 2x² − 2xy − 3x² + 6xy + x² = 4xy。\n（2）当 x = −2，y = 1 时，原式 = 4×(−2)×1 = −8。\n（3）当 x = 0 时，4xy = 4×0×y = 0，与 y 的取值无关。',
      difficulty: 3
    },
    {
      id: 'jm4-u9',
      type: 'short',
      stem: '已知 A = 3x² − 2x + 1，B = 2x² + x − 3。\n（1）求 A + B；\n（2）求 A − 2B；\n（3）当 x = −1 时，求 A − 2B 的值。',
      answer: '（1）A + B = 5x² − x − 2；\n（2）A − 2B = −x² − 4x + 7；\n（3）当 x = −1 时，A − 2B = 10。',
      analysis: '（1）A + B = (3x² − 2x + 1) + (2x² + x − 3) = 5x² − x − 2。\n（2）A − 2B = (3x² − 2x + 1) − 2(2x² + x − 3) = 3x² − 2x + 1 − 4x² − 2x + 6 = −x² − 4x + 7。\n（3）当 x = −1 时，A − 2B = −(−1)² − 4×(−1) + 7 = −1 + 4 + 7 = 10。',
      difficulty: 3
    },
    {
      id: 'jm4-u10',
      type: 'short',
      stem: '某同学计算一个多项式减去 2x² − 3x + 1 时，因粗心把“减去”看成了“加上”，得到的结果是 x² + 2x − 3。\n（1）求这个多项式；\n（2）求正确的计算结果；\n（3）当 x = 2 时，求正确结果的值。',
      answer: '（1）这个多项式是 −x² + 5x − 4；\n（2）正确的计算结果是 −3x² + 8x − 5；\n（3）当 x = 2 时，正确结果的值为 −1。',
      analysis: '（1）设这个多项式为 A，则 A + (2x² − 3x + 1) = x² + 2x − 3，所以 A = (x² + 2x − 3) − (2x² − 3x + 1) = −x² + 5x − 4。\n（2）A − (2x² − 3x + 1) = (−x² + 5x − 4) − (2x² − 3x + 1) = −3x² + 8x − 5。\n（3）当 x = 2 时，原式 = −3×4 + 8×2 − 5 = −12 + 16 − 5 = −1。',
      difficulty: 3
    }
  ],
  jm5: [
    { id: 'jm5-u1', type: 'single', stem: '下列方程中，解为 x = 3 的是：', options: ['2x + 3 = 3', '3x = 6', 'x − 3 = 6', '2x − 1 = 5'], answer: 'D', analysis: '把 x = 3 分别代入，只有 2×3 − 1 = 5 成立。', difficulty: 1 },
    { id: 'jm5-u2', type: 'single', stem: '方程 2x = −6 的解是：', options: ['x = 3', 'x = −3', 'x = −12', 'x = 12'], answer: 'B', analysis: '两边同除以 2，得 x = −3。', difficulty: 1 },
    { id: 'jm5-u3', type: 'single', stem: '若 x = 2 是方程 x + a = 5 的解，则 a 的值是：', options: ['2', '3', '7', '−3'], answer: 'B', analysis: '代入得 2 + a = 5，所以 a = 3。', difficulty: 2 },
    { id: 'jm5-u4', type: 'single', stem: '解方程 3(x − 1) = 2x + 4，去括号后正确的是：', options: ['3x − 1 = 2x + 4', '3x − 3 = 2x + 4', '3x − 3 = 2x − 4', '3x − 1 = 2x − 4'], answer: 'B', analysis: '利用分配律去括号得 3x − 3 = 2x + 4。', difficulty: 2 },
    { id: 'jm5-u5', type: 'fill', stem: '方程 4x − 3 = 5 的解是 x = ____。', answer: '2', analysis: '移项得 4x = 8，所以 x = 2。', difficulty: 1 },
    { id: 'jm5-u6', type: 'fill', stem: '方程 (x + 1)/2 = (x − 1)/3 的解是 x = ____。', answer: '-5', accept: ['−5'], analysis: '两边同乘 6 得 3(x + 1) = 2(x − 1)，即 3x + 3 = 2x − 2，所以 x = −5。', difficulty: 2 },
    { id: 'jm5-u7', type: 'judge', stem: '等式两边同时除以一个数，结果仍相等。', answer: '错', analysis: '等式两边同除以的数不能为 0。', difficulty: 1 },
    {
      id: 'jm5-u8',
      type: 'short',
      stem: '解方程：\n（1）2x − 5 = 3x + 1；\n（2）3(x + 2) − 2(2x − 1) = 4；\n（3）(2x − 1)/3 − (x + 2)/4 = 1。',
      answer: '（1）x = −6；\n（2）x = 4；\n（3）x = 22/5。',
      analysis: '（1）移项得 2x − 3x = 1 + 5，合并得 −x = 6，所以 x = −6。\n（2）去括号得 3x + 6 − 4x + 2 = 4，合并得 −x + 8 = 4，所以 x = 4。\n（3）两边同乘 12 得 4(2x − 1) − 3(x + 2) = 12，去括号得 8x − 4 − 3x − 6 = 12，合并得 5x − 10 = 12，即 5x = 22，所以 x = 22/5。',
      difficulty: 3
    },
    {
      id: 'jm5-u9',
      type: 'short',
      stem: '某班学生去划船，如果每只船坐 4 人，则还有 3 人没有船坐；如果每只船坐 5 人，则恰好空出 2 个座位。\n（1）设一共有 x 只船，用含 x 的式子分别表示两种情况下学生的人数；\n（2）求一共有多少只船、多少名学生；\n（3）若每只船租金为 60 元，求这次划船共需租金多少元？',
      answer: '（1）4x + 3 与 5x − 2；\n（2）一共有 5 只船，23 名学生；\n（3）共需租金 300 元。',
      analysis: '（1）每只船坐 4 人时学生人数为 4x + 3；每只船坐 5 人时学生人数为 5x − 2。\n（2）由 4x + 3 = 5x − 2 得 x = 5，学生人数为 4×5 + 3 = 23（名）。\n（3）租金 = 5 × 60 = 300（元）。',
      difficulty: 3
    },
    {
      id: 'jm5-u10',
      type: 'short',
      stem: '某超市购进一批水果，进价为每千克 6 元，标价为每千克 10 元。\n（1）若按标价的八折销售，每千克可获利多少元？\n（2）若超市希望全部售完后总利润为 1200 元，且按标价的八折销售，需要售出水果多少千克？\n（3）若超市将一部分水果按标价八折销售，另一部分按标价销售，共售出 500 千克，总利润为 1450 元，求按标价销售的水果有多少千克？',
      answer: '（1）每千克获利 2 元；\n（2）需要售出 600 千克；\n（3）按标价销售的水果有 225 千克。',
      analysis: '（1）八折售价为 10 × 0.8 = 8（元），每千克利润为 8 − 6 = 2（元）。\n（2）设需要售出 x 千克，则 2x = 1200，解得 x = 600。\n（3）设按标价销售的水果有 y 千克，则按八折销售的有 (500 − y) 千克。按标价每千克利润为 10 − 6 = 4（元），由题意得 4y + 2(500 − y) = 1450，即 2y + 1000 = 1450，解得 y = 225。',
      difficulty: 3
    }
  ],
  jm6: [
    { id: 'jm6-u1', type: 'single', stem: '下列几何体中，有 6 个面的是：', options: ['圆柱', '圆锥', '球', '正方体'], answer: 'D', analysis: '正方体有 6 个面；圆柱有 3 个面，圆锥有 2 个面，球有 1 个曲面。', difficulty: 1 },
    { id: 'jm6-u2', type: 'single', stem: '下列说法正确的是：', options: ['直线可以度量长度', '射线有两个端点', '两点之间线段最短', '延长射线 AB 到点 C'], answer: 'C', analysis: '直线和射线不能度量；射线只有一个端点；射线本身向一方无限延伸，不能“延长”；两点之间线段最短，C 正确。', difficulty: 1 },
    { id: 'jm6-u3', type: 'single', stem: '一个角的度数是 72°36′，用度表示是：', options: ['72.6°', '72.36°', '72.06°', '72.5°'], answer: 'A', analysis: '36′ = 36 ÷ 60 = 0.6°，所以 72°36′ = 72.6°。', difficulty: 2 },
    { id: 'jm6-u4', type: 'single', stem: '若 ∠α = 40°，则 ∠α 的补角是：', options: ['40°', '50°', '140°', '160°'], answer: 'C', analysis: '补角为 180° − 40° = 140°。', difficulty: 2 },
    { id: 'jm6-u5', type: 'fill', stem: '计算：1° = ____′。', answer: '60', analysis: '度、分、秒是六十进制，1° = 60′。', difficulty: 1 },
    { id: 'jm6-u6', type: 'fill', stem: '已知线段 AB = 8，点 C 是 AB 的中点，则 AC = ____。', answer: '4', analysis: 'AC = 1/2 AB = 4。', difficulty: 2 },
    { id: 'jm6-u7', type: 'judge', stem: '两点确定一条直线。', answer: '对', analysis: '这是直线的基本事实。', difficulty: 1 },
    {
      id: 'jm6-u8',
      type: 'short',
      stem: '已知线段 AB = 16，点 C 在线段 AB 上，且 AC = 3BC。\n（1）求 AC 和 BC 的长；\n（2）若点 D 是线段 AC 的中点，求 BD 的长；\n（3）若点 E 在线段 AB 上，且 CE = 2，求 AE 的长。',
      answer: '（1）AC = 12，BC = 4；\n（2）BD = 10；\n（3）AE = 10 或 AE = 14。',
      analysis: '（1）因为 AC + BC = AB = 16，且 AC = 3BC，所以 4BC = 16，BC = 4，AC = 12。\n（2）因为点 D 是 AC 的中点，所以 AD = 1/2 AC = 6，所以 BD = AB − AD = 16 − 6 = 10。\n（3）点 E 在 C 的左侧时，AE = AC − CE = 12 − 2 = 10；点 E 在 C 的右侧时，AE = AC + CE = 12 + 2 = 14。两者都在线段 AB 上，所以 AE = 10 或 14。',
      difficulty: 3
    },
    {
      id: 'jm6-u9',
      type: 'short',
      stem: '已知 O 是直线 AB 上一点，∠AOC = 40°，OD 平分 ∠AOC。\n（1）求 ∠BOC 的度数；\n（2）求 ∠BOD 的度数；\n（3）若 OE 平分 ∠BOC，求 ∠DOE 的度数。',
      answer: '（1）∠BOC = 140°；\n（2）∠BOD = 160°；\n（3）∠DOE = 90°。',
      analysis: '（1）∠BOC = 180° − ∠AOC = 180° − 40° = 140°。\n（2）因为 OD 平分 ∠AOC，所以 ∠AOD = 1/2 ∠AOC = 20°，所以 ∠BOD = 180° − ∠AOD = 160°。\n（3）因为 OE 平分 ∠BOC，所以 ∠COE = 1/2 ∠BOC = 70°，又 ∠COD = 1/2 ∠AOC = 20°，所以 ∠DOE = ∠COD + ∠COE = 20° + 70° = 90°。',
      difficulty: 3
    },
    {
      id: 'jm6-u10',
      type: 'short',
      stem: '已知 ∠AOB = 80°，OD 平分 ∠AOB，射线 OC 在 ∠AOB 内部且 ∠BOC = 30°。\n（1）求 ∠AOC 的度数；\n（2）求 ∠COD 的度数；\n（3）若射线 OE 在 ∠AOB 内部且 ∠COE = 20°，求 ∠BOE 的度数。',
      answer: '（1）∠AOC = 50°；\n（2）∠COD = 10°；\n（3）∠BOE = 10° 或 50°。',
      analysis: '（1）∠AOC = ∠AOB − ∠BOC = 80° − 30° = 50°。\n（2）因为 OD 平分 ∠AOB，所以 ∠BOD = 1/2 ∠AOB = 40°，所以 ∠COD = ∠BOD − ∠BOC = 40° − 30° = 10°。\n（3）当 OE 在 OC 与 OB 之间时，∠BOE = ∠BOC − ∠COE = 30° − 20° = 10°；当 OE 在 OA 与 OC 之间时，∠BOE = ∠BOC + ∠COE = 30° + 20° = 50°。两种情况 OE 都在 ∠AOB 内部，所以 ∠BOE = 10° 或 50°。',
      difficulty: 3
    }
  ]
}

import type { Exercise } from '../../core/types'
import { single as s, fill as f } from './exerciseKit'

/** 八年级上册数学拔高题库（每小节 1 题，难度 3） */
export const exercisesHard: Record<string, Exercise[]> = {
  'j3-triangle-concept': [
    s('j3-triangle-concept-h1', '一个三角形中，至少有一个内角（　　）。', ['大于 60°', '小于或等于 60°', '等于 60°', '大于 90°'], 'B', '若三个内角都大于 60°，则内角和大于 180°，矛盾，所以至少有一个内角小于或等于 60°。', 3)
  ],
  'j3-triangle-side': [
    f('j3-triangle-side-h1', '一个等腰三角形的周长为 20，腰长为偶数，则它的一条腰长为____。', '6或8', ['6或8', '6 或 8', '6,8', '6、8'], '设腰长为 x，则底为 20 − 2x，由 2x > 20 − 2x 得 x > 5，又 20 − 2x > 0 得 x < 10；x 为偶数，所以 x = 6 或 8，且都能构成三角形。', 3)
  ],
  'j3-triangle-lines': [
    f('j3-triangle-lines-h1', '在 △ABC 中，AD 是 BC 边上的中线，若 △ABD 的面积为 6，则 △ABC 的面积为____。', '12', ['12'], '中线 AD 把 △ABC 分成面积相等的两部分，所以 S△ABC = 2 × 6 = 12。', 3)
  ],
  'j3-triangle-angle': [
    f('j3-triangle-angle-h1', '在 △ABC 中，∠A = 50°，∠B 与 ∠C 的度数之比为 2 : 3，则 ∠C = ____°。', '78', ['78', '78°'], '∠B + ∠C = 180° − 50° = 130°，按 2 : 3 分配，∠C = 130° × 3/5 = 78°。', 3)
  ],
  'j3-triangle-exterior': [
    f('j3-triangle-exterior-h1', '三角形的一个外角是它的一个不相邻内角的 3 倍，另一个不相邻内角为 40°，则这个外角是____°。', '60', ['60', '60°'], '设这个外角为 x，则不相邻内角为 x/3，由外角性质 x = x/3 + 40°，2x/3 = 40°，x = 60°。', 3)
  ],
  'j3-topic-triangle': [
    f('j3-topic-triangle-h1', '在 △ABC 中，∠A = 60°，两外角平分线交于点 P，则 ∠BPC = ____°。', '60', ['60', '60°'], '两外角平分线夹角等于 90° − ½∠A = 90° − 30° = 60°。', 3)
  ],
  'j3-congruent-concept': [
    s('j3-congruent-concept-h1', '若 △ABC≌△DEF，∠A = 55°，∠B = 65°，则 ∠F 的度数是（　　）。', ['55°', '60°', '65°', '70°'], 'B', '全等三角形对应角相等，∠D = ∠A = 55°，∠E = ∠B = 65°，所以 ∠F = 180° − 55° − 65° = 60°。', 3)
  ],
  'j3-congruent-sss': [
    f('j3-congruent-sss-h1', '一个三角形的三边长分别为 5，12，13，另一个三角形的三边长为 5，13，x，若两个三角形全等，则 x = ____。', '12', ['12'], '由 SSS，两个三角形三边分别相等，另一个三角形缺少的一边 x 应为 12。', 3)
  ],
  'j3-congruent-sas': [
    s('j3-congruent-sas-h1', '在 △ABC 和 △ABD 中，AC = AD，∠CAB = ∠DAB，则 △ABC≌△ABD 的依据是（　　）。', ['SSS', 'SAS', 'ASA', 'AAS'], 'B', 'AC = AD，∠CAB = ∠DAB，AB = AB 是公共边，∠CAB 是 AC 与 AB 的夹角，依据 SAS。', 3)
  ],
  'j3-congruent-asa': [
    f('j3-congruent-asa-h1', '在 △ABC 和 △DEF 中，∠A = ∠D，∠B = ∠E，BC = EF = 7，则 DE = ____。', '7', ['7'], '由 AAS 判定两个三角形全等，对应边 DE 与 BC 相等，所以 DE = 7。', 3)
  ],
  'j3-congruent-hl': [
    f('j3-congruent-hl-h1', '在 Rt△ABC 和 Rt△DEF 中，∠C = ∠F = 90°，AB = DE = 10，AC = DF = 6，BC = 8，则 EF = ____。', '8', ['8'], '由 HL 判定 △ABC≌△DEF，对应直角边 BC 与 EF 相等，所以 EF = BC = 8。', 3)
  ],
  'j3-angle-bisector': [
    f('j3-angle-bisector-h1', '点 P 在 ∠AOB 的平分线上，PD⊥OA 于 D，PE⊥OB 于 E，若 PD = 3，则 PE = ____。', '3', ['3'], '角平分线上的点到角两边的距离相等，所以 PE = PD = 3。', 3)
  ],
  'j3-topic-congruent': [
    f('j3-topic-congruent-h1', '在 △ABC 中，AB = 5，AC = 3，AD 是 BC 边上的中线，延长 AD 到 E 使 DE = AD，连接 BE，则 BE = ____。', '3', ['3'], '由 SAS 得 △ADC≌△EDB，所以 BE = AC = 3。', 3)
  ],
  'j3-axis-concept': [
    f('j3-axis-concept-h1', '一个正 n 边形有 8 条对称轴，则 n = ____。', '8', ['8'], '正 n 边形的对称轴条数等于边数 n，所以 n = 8。', 3)
  ],
  'j3-perp-bisector': [
    f('j3-perp-bisector-h1', '在 △ABC 中，AB = AC = 10，BC = 6，AB 的垂直平分线交 AC 于点 D，则 △BCD 的周长为____。', '16', ['16'], '由垂直平分线性质得 DA = DB，所以 △BCD 的周长 = BC + CD + DB = BC + CD + DA = BC + AC = 6 + 10 = 16。', 3)
  ],
  'j3-axis-draw': [
    f('j3-axis-draw-h1', '点 P(a, −3) 与点 Q(2, b) 关于 y 轴对称，则 a + b = ____。', '-5', ['-5', '−5'], '关于 y 轴对称，纵坐标相等、横坐标互为相反数，所以 a = −2，b = −3，a + b = −5。', 3)
  ],
  'j3-isosceles': [
    f('j3-isosceles-h1', '等腰三角形的一个角为 100°，则它的一个底角为____°。', '40', ['40', '40°'], '100° 的角只能是顶角（若为底角则两底角和超过 180°），所以底角 = (180° − 100°) ÷ 2 = 40°。', 3)
  ],
  'j3-equilateral': [
    f('j3-equilateral-h1', '在 Rt△ABC 中，∠C = 90°，∠A = 30°，斜边 AB = 12，则 BC = ____。', '6', ['6'], '在直角三角形中，30° 角所对的直角边等于斜边的一半，所以 BC = ½AB = 6。', 3)
  ],
  'j3-shortest-path': [
    s('j3-shortest-path-h1', '直线 l 同侧有 A、B 两点，作 A 关于 l 的对称点 A′，连接 A′B 交 l 于点 P，若 A′B = 10，则 PA + PB 的最小值为（　　）。', ['5', '10', '15', '20'], 'B', 'PA = PA′，所以 PA + PB = PA′ + PB ≥ A′B = 10，当 P 为 A′B 与 l 的交点时取等号，最小值为 10。', 3)
  ],
  'j3-power-multiply': [
    f('j3-power-multiply-h1', '若 2ᵐ = 3，2ⁿ = 5，则 2ᵐ⁺ⁿ = ____。', '15', ['15'], '逆用同底数幂乘法：2ᵐ⁺ⁿ = 2ᵐ · 2ⁿ = 3 × 5 = 15。', 3)
  ],
  'j3-power-power': [
    f('j3-power-power-h1', '若 3ˣ = 2，则 9ˣ = ____。', '4', ['4'], '9ˣ = (3²)ˣ = (3ˣ)² = 2² = 4。', 3)
  ],
  'j3-poly-multiply': [
    f('j3-poly-multiply-h1', '先化简再求值：(x + 2)(x − 3) − x(x − 1)，当 x = 2 时值为____。', '-6', ['-6', '−6'], '原式 = x² − x − 6 − (x² − x) = −6，与 x 的取值无关，所以当 x = 2 时值为 −6。', 3)
  ],
  'j3-square-diff': [
    f('j3-square-diff-h1', '已知 a + b = 5，a − b = 3，则 a² − b² = ____。', '15', ['15'], 'a² − b² = (a + b)(a − b) = 5 × 3 = 15。', 3)
  ],
  'j3-perfect-square': [
    f('j3-perfect-square-h1', '若 x² + mx + 16 是一个完全平方式，则 m = ____。', '±8', ['±8', '8或-8', '8或−8'], '首尾分别是 x² 与 4²，中间项为 ±2·x·4 = ±8x，所以 m = ±8。', 3)
  ],
  'j3-factor-common': [
    f('j3-factor-common-h1', '已知 a + b = 4，ab = 3，则 a²b + ab² = ____。', '12', ['12'], 'a²b + ab² = ab(a + b) = 3 × 4 = 12。', 3)
  ],
  'j3-factor-formula': [
    f('j3-factor-formula-h1', '若 a − b = 2，a + b = 6，则 a² − b² = ____。', '12', ['12'], 'a² − b² = (a + b)(a − b) = 6 × 2 = 12。', 3)
  ],
  'j3-topic-factor': [
    f('j3-topic-factor-h1', '利用因式分解计算：3.14 × 2025 + 3.14 × 2024 − 3.14 × 4048 = ____。', '3.14', ['3.14'], '原式 = 3.14 × (2025 + 2024 − 4048) = 3.14 × 1 = 3.14。', 3)
  ],
  'j3-fraction-concept': [
    f('j3-fraction-concept-h1', '若分式 (x² − 9)/(x − 3) 的值为 0，则 x = ____。', '-3', ['-3', '−3'], '分子 x² − 9 = 0 得 x = ±3；当 x = 3 时分母 x − 3 = 0，舍去；x = −3 时分母不为 0，所以 x = −3。', 3)
  ],
  'j3-fraction-property': [
    f('j3-fraction-property-h1', '若 x/y = 3/2，则 (x + y)/y = ____。', '5/2', ['5/2', '2.5', '2分之5'], '由 x/y = 3/2 得 x = 3k，y = 2k，所以 (x + y)/y = (5k)/(2k) = 5/2。', 3)
  ],
  'j3-fraction-multiply': [
    f('j3-fraction-multiply-h1', '化简：(x² − 4)/(x + 2) ÷ (x − 2) = ____（x ≠ ±2）。', '1', ['1'], '(x² − 4)/(x + 2) = x − 2，再除以 x − 2 得 1。', 3)
  ],
  'j3-fraction-add': [
    f('j3-fraction-add-h1', '已知 1/a + 1/b = 3，则 (a + b)/(ab) = ____。', '3', ['3'], '1/a + 1/b = (a + b)/(ab) = 3，所以 (a + b)/(ab) = 3。', 3)
  ],
  'j3-integer-exponent': [
    f('j3-integer-exponent-h1', '用科学记数法表示：0.000036 = ____。', '3.6×10⁻⁵', ['3.6×10⁻⁵', '3.6×10^-5', '3.6*10^-5', '3.6×10^(-5)'], '0.000036 = 3.6 × 10⁻⁵，小数点向右移动 5 位。', 3)
  ],
  'j3-fraction-equation': [
    f('j3-fraction-equation-h1', '若分式方程 1/(x − 2) = a/(x² − 4) 有增根 x = 2，则 a = ____。', '4', ['4'], '去分母得 x + 2 = a，增根 x = 2 满足整式方程，代入得 a = 4。', 3)
  ]
}

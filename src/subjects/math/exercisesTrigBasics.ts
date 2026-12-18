import type { Exercise } from '../../core/types'

/**
 * 三角函数基础补充练习：任意角与弧度制、三角函数概念与同角关系、诱导公式。
 * 外部补充题目统一标注“重点题型”；不保留学校、考试等来源信息。
 */
export const exercisesTrigBasics: Record<string, Exercise[]> = {
  'angle-radian': [
    {
      id: 'angle-radian-6',
      type: 'single',
      stem: '已知一个扇形的半径为 2，弧长为 3π/5，则该扇形的圆心角和面积分别为：',
      options: ['3π/5、3π/5', '54°、3π/5', '2π/5、2π/5', '108°、2π/5'],
      answer: 'B',
      analysis:
        '圆心角 α = l/r = (3π/5)/2 = 3π/10 rad = 54°；扇形面积 S = ½lr = ½×(3π/5)×2 = 3π/5。故选 B。',
      difficulty: 1,
      tags: ['重点题型', '扇形弧长与面积', '弧度制']
    },
    {
      id: 'angle-radian-7',
      type: 'multiple',
      stem: '下列结论正确的是：',
      options: [
        '−7π/6 是第二象限角',
        '与 −2024° 角终边相同的最小正角是 136°',
        '终边在直线 y = −x 上的角 α 的取值集合可表示为 {α | α = k·360° − 45°，k∈Z}',
        '若 α 和 β 的终边关于 y 轴对称，则 α 和 β 的关系可以表示为 α + β = (2k + 1)·180°（k∈Z）'
      ],
      answer: 'ABD',
      analysis:
        'A：−7π/6 = −210°，加上 360° 得 150°，终边在第二象限，正确。\nB：−2024° + 6×360° = 136°，在 0°~360° 内且与 −2024° 终边相同，最小正角是 136°，正确。\nC：直线 y = −x 包含两条射线，终边对应 135° 和 −45°（315°）；{α | α = k·360° − 45°，k∈Z} 只表示 −45° 这一条射线，漏掉了 135°，错误。\nD：终边关于 y 轴对称，则 β = 180° − α + 2k·360°，所以 α + β = 180° + 2k·360° = (2k + 1)·180°（k∈Z），正确。故选 ABD。',
      difficulty: 2,
      tags: ['重点题型', '终边相同的角', '象限角', '对称']
    },
    {
      id: 'angle-radian-8',
      type: 'multiple',
      stem: '下列选项正确的是：',
      options: [
        '−150° 是第二象限角',
        'sin600° = −√3/2',
        '若 tanα = 2，则 cos²α − sin²α = 3/5',
        '若一扇形的弧长为 2，圆心角为 60°，则该扇形的面积为 6/π'
      ],
      answer: 'BD',
      analysis:
        'A：−150° + 360° = 210°，是第三象限角，错误。\nB：600° − 360° = 240°，sin600° = sin240° = −√3/2，正确。\nC：tanα = 2 时，cos²α − sin²α = (1 − tan²α)/(1 + tan²α) = (1 − 4)/(1 + 4) = −3/5，错误。\nD：圆心角 60° = π/3 rad，r = l/α = 2/(π/3) = 6/π，S = ½lr = ½×2×6/π = 6/π，正确。故选 BD。',
      difficulty: 2,
      tags: ['重点题型', '象限角', '扇形面积', '同角关系']
    },
    {
      id: 'angle-radian-9',
      type: 'fill',
      stem: '一个半径为 2 dm 的扇形，它的周长是 (4π/3 + 4) dm，则这个扇形所含弓形的面积是____dm²。',
      answer: '4π/3−√3',
      accept: ['4π/3-√3', '4/3π-√3', '4π/3 − √3', '4π/3−√3'],
      analysis:
        '扇形周长 = 弧长 + 2r，所以 l = (4π/3 + 4) − 4 = 4π/3 dm，圆心角 α = l/r = (4π/3)/2 = 2π/3 rad = 120°。扇形面积 S扇 = ½lr = ½×(4π/3)×2 = 4π/3 dm²；三角形面积 S△ = ½r²sinα = ½×2²×sin120° = √3 dm²。弓形面积 = S扇 − S△ = 4π/3 − √3 dm²。',
      difficulty: 2,
      tags: ['重点题型', '扇形面积', '弓形面积']
    },
    {
      id: 'angle-radian-10',
      type: 'fill',
      stem: '时钟走一小时，秒针转过的弧度数为____。',
      answer: '120π',
      accept: ['120π', '120πrad', '120π rad', '120π弧度'],
      analysis:
        '秒针 1 分钟转一圈（2π rad），1 小时 = 60 分钟，共转 60×2π = 120π rad。',
      difficulty: 1,
      tags: ['重点题型', '弧度制', '任意角']
    },
    {
      id: 'angle-radian-11',
      type: 'short',
      stem: '已知 θ 为第二象限角，则 θ/2 为第几象限角？',
      answer: '第一象限或第三象限角。',
      analysis:
        '第二象限角 θ 满足 π/2 + 2kπ < θ < π + 2kπ（k∈Z），所以 π/4 + kπ < θ/2 < π/2 + kπ（k∈Z）。当 k 为偶数时，θ/2 在第一象限；当 k 为奇数时，θ/2 在第三象限。故 θ/2 是第一或第三象限角。',
      difficulty: 2,
      tags: ['重点题型', '象限角', '半角']
    },
    {
      id: 'angle-radian-12',
      type: 'short',
      stem: '已知扇形的周长为 10 cm，面积是 4 cm²，求扇形的圆心角 α（0 < α < 2π）。',
      answer: 'α = 1/2 rad（此时半径 r = 4 cm）。',
      analysis:
        '设扇形半径为 r，弧长为 l，则 2r + l = 10 且 ½lr = 4，即 lr = 8。由 l = αr 得 2r + αr = 10，αr² = 8。消去 r：100α/(2 + α)² = 8，整理得 2α² − 17α + 8 = 0，即 (2α − 1)(α − 8) = 0，解得 α = 1/2 或 α = 8。因为 0 < α < 2π，α = 8 > 2π 舍去，所以 α = 1/2 rad，此时 r = 4 cm，l = 2 cm。',
      difficulty: 2,
      tags: ['重点题型', '扇形弧长与面积', '弧度制']
    }
  ],

  'trig-concept': [
    {
      id: 'trig-concept-7',
      type: 'single',
      stem: '已知 (3sinα − 2cosα)/(2sinα + cosα) = 4/5，则下列错误的是：',
      options: [
        'sinαcosα = 2/5',
        'sin²α − 2sinαcosα + 3 = 3',
        'sin⁴α − cos⁴α = 3/5',
        'sinα + cosα = 3√5/5'
      ],
      answer: 'D',
      analysis:
        '交叉相乘得 5(3sinα − 2cosα) = 4(2sinα + cosα)，即 15sinα − 10cosα = 8sinα + 4cosα，所以 7sinα = 14cosα，tanα = 2。于是 sinα = 2cosα，代入 sin²α + cos²α = 1 得 cos²α = 1/5，sin²α = 4/5，sinαcosα = 2/5（sinα 与 cosα 同号），A 正确。\nB：sin²α − 2sinαcosα + 3 = 4/5 − 4/5 + 3 = 3，正确。\nC：sin⁴α − cos⁴α = (sin²α − cos²α)(sin²α + cos²α) = 4/5 − 1/5 = 3/5，正确。\nD：(sinα + cosα)² = 1 + 2sinαcosα = 1 + 4/5 = 9/5，所以 sinα + cosα = ±3√5/5：α 在第一象限时为 3√5/5，在第三象限时为 −3√5/5，不一定等于 3√5/5，D 错误。故选 D。',
      difficulty: 2,
      tags: ['重点题型', '同角三角函数关系', '齐次式']
    },
    {
      id: 'trig-concept-8',
      type: 'single',
      stem: '已知集合 A = {cos0, sin(2π/3), tan(4π/3)}，B = {0, 1, √3}，则 A∪B 的元素个数为：',
      options: ['2', '4', '5', '6'],
      answer: 'B',
      analysis:
        'cos0 = 1，sin(2π/3) = √3/2，tan(4π/3) = tan(π + π/3) = tan(π/3) = √3，所以 A = {1, √3/2, √3}，B = {0, 1, √3}，A∪B = {0, 1, √3/2, √3}，共 4 个元素。故选 B。',
      difficulty: 2,
      tags: ['重点题型', '特殊角三角函数值', '集合']
    },
    {
      id: 'trig-concept-9',
      type: 'single',
      stem: '已知集合 A = {sin(7π/6), log₃9, ⁵√(−32)}，B = {−2, 1/2, 2}，则 A∩B =：',
      options: ['{−2, 2}', '{1/2, 2}', '{−2, 1/2}', '{−2, 1/2, 2}'],
      answer: 'A',
      analysis:
        'sin(7π/6) = sin(π + π/6) = −sin(π/6) = −1/2；log₃9 = 2；⁵√(−32) = −2。所以 A = {−1/2, 2, −2}，又 B = {−2, 1/2, 2}，因此 A∩B = {−2, 2}。故选 A。',
      difficulty: 2,
      tags: ['重点题型', '特殊角三角函数值', '集合']
    },
    {
      id: 'trig-concept-10',
      type: 'multiple',
      stem: '已知 α∈(0, π)，且 tanα = −3/4，下列判断正确的是：',
      options: ['sinαcosα = −12/25', 'π/2 < α < π', 'sinα − cosα = 7/5', 'cosα = −3/5'],
      answer: 'ABC',
      analysis:
        '因为 α∈(0, π) 且 tanα = −3/4 < 0，所以 α 在第二象限，即 π/2 < α < π，B 正确。此时 sinα > 0，cosα < 0，由 tanα = −3/4 及 sin²α + cos²α = 1 得 sinα = 3/5，cosα = −4/5，所以 sinαcosα = −12/25，A 正确；sinα − cosα = 3/5 − (−4/5) = 7/5，C 正确；cosα = −4/5 ≠ −3/5，D 错误。故选 ABC。',
      difficulty: 2,
      tags: ['重点题型', '同角三角函数关系', '象限符号']
    },
    {
      id: 'trig-concept-11',
      type: 'multiple',
      stem: '下列命题中正确的是：',
      options: [
        '若角 α 是第三象限角，则 2α 的终边可能在第二象限',
        'cos(3π/2 − α) + cos(α − π/2) = 0',
        '若 tanα < 0 且 sinα > 0，则 α 为第二象限角',
        '若角 α 的终边经过点 P(−1, −√3)，则 cosα = −√3/2'
      ],
      answer: 'ABC',
      analysis:
        'A：第三象限角 α∈(π + 2kπ, 3π/2 + 2kπ)，则 2α∈(2π + 4kπ, 3π + 4kπ)，终边在 (0, π) 内，可能在第一或第二象限（例如 α = 240°，2α = 480° = 120° 在第二象限），正确。\nB：cos(3π/2 − α) = −sinα，cos(α − π/2) = cos(π/2 − α) = sinα，两者之和为 0，正确。\nC：tanα < 0 说明 sinα 与 cosα 异号，又 sinα > 0，所以 cosα < 0，α 在第二象限，正确。\nD：P(−1, −√3) 到原点距离 r = 2，cosα = x/r = −1/2，不是 −√3/2，错误。故选 ABC。',
      difficulty: 2,
      tags: ['重点题型', '三角函数概念', '诱导公式', '象限角']
    },
    {
      id: 'trig-concept-12',
      type: 'multiple',
      stem: '给出下列四个选项，其中正确的选项有：',
      options: [
        '若角 α 的终边过点 P(−3, m) 且 cosα = −3/5，则 m = ±4',
        '若 sinθ = 2cosθ，则 tan(π − θ) = −2',
        '若集合 A、B 满足 A∩B = B，则 A ⊆ B',
        '若 x, y∈R，则“x > y > 0”是“1/x < 1/y”的充要条件'
      ],
      answer: 'AB',
      analysis:
        'A：r = √(9 + m²)，cosα = x/r = −3/r = −3/5，得 r = 5，所以 m² = 25 − 9 = 16，m = ±4，正确。\nB：sinθ = 2cosθ 得 tanθ = 2（cosθ ≠ 0），所以 tan(π − θ) = −tanθ = −2，正确。\nC：A∩B = B 等价于 B ⊆ A，不是 A ⊆ B，错误。\nD：x > y > 0 能推出 1/x < 1/y，但反之不成立（如 x = −1，y = 1 时 1/x < 1/y，却不满足 x > y > 0），所以是充分不必要条件，不是充要条件，错误。故选 AB。',
      difficulty: 2,
      tags: ['重点题型', '三角函数定义', '同角关系', '充要条件']
    },
    {
      id: 'trig-concept-13',
      type: 'fill',
      stem: '已知函数 f(x) = log_a(x + 2) − 2（a > 0 且 a ≠ 1）的图象恒过定点 P，若角 α 的终边经过点 P，则 sinα =____。',
      answer: '−2√5/5',
      accept: ['−2√5/5', '-2√5/5', '−2/√5', '-2/√5'],
      analysis:
        '令 x + 2 = 1，得 x = −1，此时 f(x) = log_a1 − 2 = −2，所以定点 P(−1, −2)。点 P 到原点距离 r = √((−1)² + (−2)²) = √5，所以 sinα = y/r = −2/√5 = −2√5/5。',
      difficulty: 2,
      tags: ['重点题型', '三角函数定义', '定点']
    },
    {
      id: 'trig-concept-14',
      type: 'short',
      stem: '若 sinα + cosα = 1/5，且 0 < α < π，求 tanα。',
      answer: 'tanα = −4/3。',
      analysis:
        '两边平方得 1 + 2sinαcosα = 1/25，所以 2sinαcosα = −24/25，sinαcosα = −12/25 < 0。因为 0 < α < π，所以 sinα > 0，从而 cosα < 0，α 在第二象限，sinα − cosα > 0。又 (sinα − cosα)² = 1 − 2sinαcosα = 1 + 24/25 = 49/25，所以 sinα − cosα = 7/5。联立 sinα + cosα = 1/5 得 sinα = 4/5，cosα = −3/5，所以 tanα = sinα/cosα = −4/3。',
      difficulty: 2,
      tags: ['重点题型', '同角三角函数关系', '象限符号']
    },
    {
      id: 'trig-concept-15',
      type: 'short',
      stem: '已知 π < α < 3π/2，sinα = −4/5，求下列各式的值：\n（1）cosα，tanα；\n（2）(2sinαcosα)/(5sin²α + 2cos²α)。',
      answer: '（1）cosα = −3/5，tanα = 4/3；\n（2）12/49。',
      analysis:
        '（1）因为 π < α < 3π/2，所以 α 在第三象限，cosα < 0。由 sin²α + cos²α = 1 得 cosα = −√(1 − 16/25) = −3/5，tanα = sinα/cosα = (−4/5)/(−3/5) = 4/3。\n（2）分子 = 2sinαcosα = 2×(−4/5)×(−3/5) = 24/25；分母 = 5sin²α + 2cos²α = 5×16/25 + 2×9/25 = 98/25。所以原式 = (24/25)/(98/25) = 24/98 = 12/49。也可分子分母同除以 cos²α，化为 2tanα/(5tan²α + 2) = (8/3)/(98/9) = 12/49。',
      difficulty: 2,
      tags: ['重点题型', '同角三角函数关系', '齐次式']
    },
    {
      id: 'trig-concept-16',
      type: 'short',
      stem: '若 sinα = 3/5，α∈(π/2, π)，求 cosα 和 tanα 的值。',
      answer: 'cosα = −4/5，tanα = −3/4。',
      analysis:
        '因为 α∈(π/2, π)，所以 cosα < 0。由 sin²α + cos²α = 1 得 cosα = −√(1 − 9/25) = −4/5，所以 tanα = sinα/cosα = −3/4。',
      difficulty: 1,
      tags: ['重点题型', '同角三角函数关系', '象限符号']
    },
    {
      id: 'trig-concept-17',
      type: 'short',
      stem: '已知 (sinα + cosα)/(sinα − cosα) = 3，求 sin²α − 2sinαcosα + 1 的值。',
      answer: '1。',
      analysis:
        '由 (sinα + cosα)/(sinα − cosα) = 3 得 sinα + cosα = 3sinα − 3cosα，即 4cosα = 2sinα，所以 tanα = 2。将所求式齐次化：sin²α − 2sinαcosα + 1 = (sin²α − 2sinαcosα)/(sin²α + cos²α) + 1 = (tan²α − 2tanα)/(tan²α + 1) + 1 = (4 − 4)/5 + 1 = 1。',
      difficulty: 2,
      tags: ['重点题型', '同角三角函数关系', '齐次式']
    },
    {
      id: 'trig-concept-18',
      type: 'short',
      stem: '已知单位圆 O 与 x 轴正半轴交于点 M，点 A、B 均在单位圆上，其中点 A 在第一象限，A、B 关于 y 轴对称。记 ∠MOA = α，∠MOB = β。\n（1）若 α = π/6，求点 A、B 的坐标；\n（2）若点 A 的坐标为 (4/5, m)，求 tanα − sinβ 的值。',
      answer: '（1）A(√3/2, 1/2)，B(−√3/2, 1/2)；\n（2）3/20。',
      analysis:
        '（1）单位圆上点的坐标为 (cosθ, sinθ)。α = π/6 时，A(cos(π/6), sin(π/6)) = (√3/2, 1/2)。A、B 关于 y 轴对称，所以 B(−√3/2, 1/2)。\n（2）A(4/5, m) 在第一象限的单位圆上，所以 m = √(1 − (4/5)²) = 3/5，即 sinα = 3/5，cosα = 4/5，tanα = 3/4。B 与 A 关于 y 轴对称，B(−4/5, 3/5)。β = ∠MOB 是 0 到 π 内的角，β = π − α，所以 sinβ = sin(π − α) = sinα = 3/5（即 B 的纵坐标）。因此 tanα − sinβ = 3/4 − 3/5 = 3/20。',
      difficulty: 3,
      tags: ['重点题型', '三角函数定义', '单位圆', '对称']
    }
  ],

  induction: [
    {
      id: 'induction-6',
      type: 'single',
      stem: '已知 sin(π + α) = 1/3，则 cos(π/2 + α) =：',
      options: ['−1/3', '1/3', '2√2/3', '−2√2/3'],
      answer: 'B',
      analysis:
        '由 sin(π + α) = −sinα = 1/3 得 sinα = −1/3；所以 cos(π/2 + α) = −sinα = 1/3。故选 B。',
      difficulty: 1,
      tags: ['重点题型', '诱导公式']
    },
    {
      id: 'induction-7',
      type: 'single',
      stem: '已知 sin(α − 3π/4) = 2/3，则 cos(π/4 − α) 的值等于：',
      options: ['−2/3', '2/3', '−√5/3', '√5/3'],
      answer: 'A',
      analysis:
        '设 θ = α − 3π/4，则 sinθ = 2/3。因为 (π/4 − α) + (α − 3π/4) = −π/2，所以 π/4 − α = −π/2 − θ，cos(π/4 − α) = cos(−π/2 − θ) = cos(π/2 + θ) = −sinθ = −2/3。故选 A。',
      difficulty: 2,
      tags: ['重点题型', '诱导公式', '角的变换']
    },
    {
      id: 'induction-8',
      type: 'single',
      stem: '已知 α，β∈R，则“α = π + β”是“cosα + cosβ = 0”的：',
      options: ['充分而不必要条件', '必要而不充分条件', '充分必要条件', '既不充分也不必要条件'],
      answer: 'A',
      analysis:
        '若 α = π + β，则 cosα = cos(π + β) = −cosβ，所以 cosα + cosβ = 0，充分性成立。反之，取 α = β = π/2，满足 cosα + cosβ = 0，但 α ≠ π + β，必要性不成立。因此是充分而不必要条件，选 A。',
      difficulty: 2,
      tags: ['重点题型', '诱导公式', '充分必要条件']
    },
    {
      id: 'induction-9',
      type: 'single',
      stem: '已知 △ABC 的内角 A、B、C 的对边分别为 a、b、c，则“C = π/2”是“sinA = cosB”的：',
      options: ['充分而不必要条件', '必要而不充分条件', '充分必要条件', '既不充分也不必要条件'],
      answer: 'A',
      analysis:
        '若 C = π/2，则 A + B = π/2，所以 sinA = sin(π/2 − B) = cosB，充分性成立。反之，sinA = cosB = sin(π/2 − B)，可能 A = π/2 − B（此时 C = π/2），也可能 A = π/2 + B；例如 B = π/6，A = 2π/3，C = π/6 时，sinA = cosB = √3/2，但 C ≠ π/2，必要性不成立。故选 A。',
      difficulty: 2,
      tags: ['重点题型', '诱导公式', '解三角形', '充分必要条件']
    },
    {
      id: 'induction-10',
      type: 'single',
      stem: '在 △ABC 中，下列关系成立的是：',
      options: [
        'cos((A + B)/2) = cos(C/2)',
        'sin((A + B)/2) = sin(C/2)',
        'cos(A + B) = cosC',
        'sin(A + B) = sinC'
      ],
      answer: 'D',
      analysis:
        '在 △ABC 中，A + B = π − C。所以 cos((A + B)/2) = cos(π/2 − C/2) = sin(C/2)，A 错误；sin((A + B)/2) = sin(π/2 − C/2) = cos(C/2)，B 错误；cos(A + B) = cos(π − C) = −cosC，C 错误；sin(A + B) = sin(π − C) = sinC，D 正确。故选 D。',
      difficulty: 1,
      tags: ['重点题型', '诱导公式', '解三角形']
    },
    {
      id: 'induction-11',
      type: 'multiple',
      stem: '下列结论不正确的有：',
      options: [
        'sin2·cos3 > 0',
        '终边落在直线 y = −x 上的角的集合是 {α | α = kπ ± π/4，k∈Z}',
        '“α = π/6”是“sinα = 1/2”的充分不必要条件',
        '已知点 P(sinα, cosα) 在第四象限，则角 α 的终边在第二象限'
      ],
      answer: 'AB',
      analysis:
        'A：2 rad 是第二象限角，sin2 > 0；3 rad 也是第二象限角，cos3 < 0，所以 sin2·cos3 < 0，A 不正确。\nB：直线 y = −x 上的角的集合为 {α | α = kπ − π/4，k∈Z}；而 {α | α = kπ ± π/4，k∈Z} 表示直线 y = x 与 y = −x 两条直线，B 不正确。\nC：α = π/6 时 sinα = 1/2，但 sinα = 1/2 时 α 不一定是 π/6（如 α = 5π/6），所以是充分不必要条件，C 正确。\nD：P(sinα, cosα) 在第四象限，则 sinα > 0 且 cosα < 0，所以 α 的终边在第二象限，D 正确。题目要求选不正确的，故选 AB。',
      difficulty: 2,
      tags: ['重点题型', '诱导公式', '象限角', '充分必要条件']
    },
    {
      id: 'induction-12',
      type: 'multiple',
      stem: '已知 sin(π/3 − x) = 1/3，且 0 < x < π/2，则以下正确的是：',
      options: [
        'cos(π/3 − x) = −2√2/3',
        'sin(π/6 + x) = 2√2/3',
        'cos(7π/6 + x) = 1/3',
        'sin(2π/3 + x) = 1/3'
      ],
      answer: 'BD',
      analysis:
        '设 θ = π/3 − x。由 0 < x < π/2 得 −π/6 < θ < π/3，又 sinθ = 1/3 > 0，所以 0 < θ < π/3，cosθ = √(1 − 1/9) = 2√2/3。\nA：cos(π/3 − x) = cosθ = 2√2/3，不是 −2√2/3，错误。\nB：π/6 + x = π/2 − θ，所以 sin(π/6 + x) = sin(π/2 − θ) = cosθ = 2√2/3，正确。\nC：7π/6 + x = π + (π/6 + x) = π + (π/2 − θ)，所以 cos(7π/6 + x) = −cos(π/2 − θ) = −sinθ = −1/3，不是 1/3，错误。\nD：2π/3 + x = π − (π/3 − x) = π − θ，所以 sin(2π/3 + x) = sin(π − θ) = sinθ = 1/3，正确。故选 BD。',
      difficulty: 2,
      tags: ['重点题型', '诱导公式', '角的变换']
    },
    {
      id: 'induction-13',
      type: 'fill',
      stem: '已知函数 f(x) = ax³ + bcos(x + π/2)，a、b 为常数，若 f(2) = 3，则 f(−2) =____。',
      answer: '−3',
      accept: ['−3', '-3'],
      analysis:
        'cos(x + π/2) = −sinx，所以 f(x) = ax³ − bsinx，其定义域为 R 且 f(−x) = −ax³ + bsinx = −f(x)，是奇函数，因此 f(−2) = −f(2) = −3。',
      difficulty: 2,
      tags: ['重点题型', '诱导公式', '奇偶性']
    },
    {
      id: 'induction-14',
      type: 'short',
      stem: '已知 f(α) = [sin(π − α)cos(2π − α)tan(π − α)]/[cos(−α − π)sin(π + α)]。\n（1）化简 f(α)；\n（2）若 sinα = 3/5，且 α∈(π/2, π)，求 f(α) 的值；\n（3）若 f(α) = 2，求 sinαcosα 的值。',
      answer: '（1）f(α) = −tanα；\n（2）f(α) = 3/4；\n（3）sinαcosα = −2/5。',
      analysis:
        '（1）sin(π − α) = sinα，cos(2π − α) = cosα，tan(π − α) = −tanα；cos(−α − π) = cos(α + π) = −cosα，sin(π + α) = −sinα。所以 f(α) = [sinα·cosα·(−tanα)]/[−cosα·(−sinα)]，约去 cosα·sinα 得 f(α) = −tanα（sinαcosα ≠ 0）。\n（2）sinα = 3/5，α∈(π/2, π) ⇒ cosα = −4/5 ⇒ tanα = −3/4，所以 f(α) = −tanα = 3/4。\n（3）f(α) = 2 ⇒ −tanα = 2 ⇒ tanα = −2。所以 sinαcosα = (sinαcosα)/(sin²α + cos²α) = tanα/(1 + tan²α) = −2/(1 + 4) = −2/5。',
      difficulty: 3,
      tags: ['重点题型', '诱导公式', '化简求值', '齐次式']
    },
    {
      id: 'induction-15',
      type: 'short',
      stem: '已知 f(α) = [cos(−α)sin(π + α)]/sin(2π + α)。\n（1）化简 f(α)，若点 P(1, √3) 在角 α 的终边上，求 f(α) 的值；\n（2）若 α∈(0, π) 且 f(α) + f(π/2 − α) = −1/5，求 sinα − cosα 的值。',
      answer: '（1）f(α) = −cosα，f(α) = −1/2；\n（2）sinα − cosα = 7/5。',
      analysis:
        '（1）cos(−α) = cosα，sin(π + α) = −sinα，sin(2π + α) = sinα，所以 f(α) = cosα·(−sinα)/sinα = −cosα（sinα ≠ 0）。点 P(1, √3) 到原点距离 r = √(1 + 3) = 2，cosα = x/r = 1/2，所以 f(α) = −1/2。\n（2）f(π/2 − α) = −cos(π/2 − α) = −sinα，所以 f(α) + f(π/2 − α) = −(sinα + cosα) = −1/5，即 sinα + cosα = 1/5。两边平方得 1 + 2sinαcosα = 1/25，所以 2sinαcosα = −24/25。因为 α∈(0, π)，所以 sinα > 0；又 sinαcosα < 0，所以 cosα < 0，从而 sinα − cosα > 0。又 (sinα − cosα)² = 1 − 2sinαcosα = 1 + 24/25 = 49/25，所以 sinα − cosα = 7/5。',
      difficulty: 3,
      tags: ['重点题型', '诱导公式', '化简求值']
    }
  ]
}

import type { Exercise } from '../../core/types'

/**
 * 三角恒等变换：对应例题精讲的配套分层练习。
 * 全部标注“重点题型”；来源仅标注方法或考点，不保留学校、考试信息。
 */
export const exercisesTrigIdentity: Record<string, Exercise[]> = {
  'trig-identity': [
    {
      id: 'trig-identity-1',
      type: 'single',
      stem: 'cos15° 的值为：',
      options: ['(√6−√2)/4', '(√6+√2)/4', '(√2−√3)/4', '(√3−√2)/2'],
      answer: 'B',
      analysis:
        'cos15° = cos(45°−30°) = cos45°cos30° + sin45°sin30° = (√2/2)·(√3/2) + (√2/2)·(1/2) = (√6+√2)/4，选 B。',
      source: '给角求值·两角差公式',
      difficulty: 1,
      tags: ['重点题型', '给角求值', '两角差公式']
    },
    {
      id: 'trig-identity-2',
      type: 'single',
      stem: 'cos75°cos15° + sin75°sin15° 的值为：',
      options: ['1/2', '√3/2', '1', '0'],
      answer: 'A',
      analysis:
        '逆用两角差的余弦公式：cos75°cos15° + sin75°sin15° = cos(75°−15°) = cos60° = 1/2，选 A。',
      source: '公式逆用·给角求值',
      difficulty: 1,
      tags: ['重点题型', '公式逆用', '两角差公式']
    },
    {
      id: 'trig-identity-3',
      type: 'single',
      stem: '已知 sinα = 3/5，且 α∈(π/2, π)，则 sin2α 的值为：',
      options: ['24/25', '−24/25', '7/25', '−7/25'],
      answer: 'B',
      analysis:
        '因为 α∈(π/2, π)，所以 cosα < 0，cosα = −√(1−sin²α) = −√(1−9/25) = −4/5。于是 sin2α = 2sinαcosα = 2×(3/5)×(−4/5) = −24/25，选 B。',
      source: '给值求值·二倍角公式',
      difficulty: 2,
      tags: ['重点题型', '给值求值', '二倍角公式', '象限符号']
    },
    {
      id: 'trig-identity-4',
      type: 'fill',
      stem: '已知 cos2α = 1/3，则 sin²α = ____。',
      answer: '1/3',
      accept: ['1/3', '三分之一'],
      analysis:
        '由降幂公式 sin²α = (1−cos2α)/2，代入 cos2α = 1/3，得 sin²α = (1−1/3)/2 = 1/3。',
      source: '降幂公式',
      difficulty: 1,
      tags: ['重点题型', '降幂公式', '给值求值']
    },
    {
      id: 'trig-identity-5',
      type: 'single',
      stem: '函数 f(x) = √3 sin2x + cos2x 的最小正周期为：',
      options: ['π/2', 'π', '2π', '4π'],
      answer: 'B',
      analysis:
        '由辅助角公式，f(x) = √3 sin2x + cos2x = 2(√3/2 sin2x + 1/2 cos2x) = 2sin(2x + π/6)。这里 ω = 2，所以最小正周期 T = 2π/|ω| = π，选 B。',
      source: '辅助角公式·周期性',
      difficulty: 2,
      tags: ['重点题型', '辅助角公式', '周期性']
    },
    {
      id: 'trig-identity-6',
      type: 'single',
      stem: '函数 f(x) = sin x + cos x 的最大值为：',
      options: ['1', '√2', '√3', '2'],
      answer: 'B',
      analysis:
        'f(x) = sin x + cos x = √2(√2/2 sin x + √2/2 cos x) = √2 sin(x + π/4)，所以最大值为 √2，选 B。',
      source: '辅助角公式·最值',
      difficulty: 1,
      tags: ['重点题型', '辅助角公式', '最值']
    },
    {
      id: 'trig-identity-7',
      type: 'fill',
      stem: '已知 tanα = 2，则 tan2α = ____。',
      answer: '−4/3',
      accept: ['-4/3', '−4/3'],
      analysis:
        '由二倍角的正切公式，tan2α = 2tanα/(1−tan²α) = 2×2/(1−2²) = 4/(−3) = −4/3。注意 tanα = ±1 时 tan2α 不存在，本题 tanα = 2，符合公式使用条件。',
      source: '二倍角公式·给值求值',
      difficulty: 1,
      tags: ['重点题型', '二倍角公式', '给值求值']
    },
    {
      id: 'trig-identity-8',
      type: 'single',
      stem: '已知 α、β 均为锐角，cosα = 3/5，cosβ = 5/13，则 cos(α+β) 的值为：',
      options: ['−33/65', '33/65', '−56/65', '63/65'],
      answer: 'A',
      analysis:
        '因为 α、β 均为锐角，所以 sinα = √(1−9/25) = 4/5，sinβ = √(1−25/169) = 12/13。由两角和的余弦公式，cos(α+β) = cosαcosβ − sinαsinβ = (3/5)(5/13) − (4/5)(12/13) = 15/65 − 48/65 = −33/65，选 A。',
      source: '给值求值·两角和公式',
      difficulty: 2,
      tags: ['重点题型', '给值求值', '两角和公式', '同角关系']
    },
    {
      id: 'trig-identity-9',
      type: 'single',
      stem: '已知 α、β∈(0, π/2)，sinα = √5/5，sinβ = √10/10，则 α+β 的值为：',
      options: ['π/6', 'π/4', 'π/3', '3π/4'],
      answer: 'B',
      analysis:
        '由 α、β∈(0, π/2)，得 cosα = √(1−1/5) = 2√5/5，cosβ = √(1−1/10) = 3√10/10。所以 cos(α+β) = cosαcosβ − sinαsinβ = (2√5/5)(3√10/10) − (√5/5)(√10/10) = (6√50−√50)/50 = 5√50/50 = √2/2。又 α+β∈(0, π)，在该范围内余弦值为 √2/2 的角只有 π/4，所以 α+β = π/4，选 B。',
      source: '给值求角',
      difficulty: 2,
      tags: ['重点题型', '给值求角', '两角和公式', '角的范围']
    },
    {
      id: 'trig-identity-10',
      type: 'multiple',
      stem: '下列等式正确的是：',
      options: [
        'sin15°cos15° = 1/4',
        'cos²22.5° − sin²22.5° = √2/2',
        '1 − 2sin²15° = √3/2',
        '2tan22.5°/(1 + tan²22.5°) = 1'
      ],
      answer: 'ABC',
      analysis:
        'A：sin15°cos15° = (1/2)sin30° = 1/4，正确。\nB：cos²22.5° − sin²22.5° = cos45° = √2/2，正确。\nC：1 − 2sin²15° = cos30° = √3/2，正确。\nD：2tan22.5°/(1 + tan²22.5°) = 2sin22.5°cos22.5° = sin45° = √2/2，不是 1，错误（注意与 tan2α = 2tanα/(1−tan²α) 区分）。故选 ABC。',
      source: '二倍角公式·降幂公式',
      difficulty: 2,
      tags: ['重点题型', '二倍角公式', '降幂公式', '公式辨析']
    },
    {
      id: 'trig-identity-11',
      type: 'multiple',
      stem: '下列函数中，最小正周期为 π 的是：',
      options: ['y = sin 2x', 'y = cos(x + π/3)', 'y = tan 2x', 'y = 2sin x cos x'],
      answer: 'AD',
      analysis:
        'A：y = sin2x，ω = 2，T = 2π/2 = π，符合。\nB：y = cos(x+π/3)，ω = 1，T = 2π，不符合。\nC：y = tan2x，T = π/2，不符合。\nD：y = 2sinxcosx = sin2x，T = π，符合。故选 AD。',
      source: '周期性·二倍角公式',
      difficulty: 2,
      tags: ['重点题型', '周期性', '二倍角公式']
    },
    {
      id: 'trig-identity-12',
      type: 'short',
      stem: '已知函数 f(x) = 2sin x cos x + 2√3 cos²x − √3。\n（1）求 f(x) 的最小正周期；\n（2）求 f(x) 的单调递增区间；\n（3）求 f(x) 在 [0, π/2] 上的值域。',
      answer:
        '（1）T = π；\n（2）单调递增区间为 [−5π/12+kπ, π/12+kπ]（k∈Z）；\n（3）值域为 [−√3, 2]。',
      analysis:
        '先化简：2sinxcosx = sin2x，2√3cos²x − √3 = √3(2cos²x−1) = √3cos2x，所以 f(x) = sin2x + √3cos2x = 2(1/2 sin2x + √3/2 cos2x) = 2sin(2x + π/3)。\n（1）ω = 2，最小正周期 T = 2π/2 = π。\n（2）令 −π/2 + 2kπ ≤ 2x + π/3 ≤ π/2 + 2kπ（k∈Z），得 −5π/6 + 2kπ ≤ 2x ≤ π/6 + 2kπ，即 −5π/12 + kπ ≤ x ≤ π/12 + kπ（k∈Z）。所以单调递增区间为 [−5π/12+kπ, π/12+kπ]（k∈Z）。\n（3）当 x∈[0, π/2] 时，t = 2x + π/3∈[π/3, 4π/3]。当 t∈[π/3, π/2] 时 sin t 递增到 1；当 t∈[π/2, 4π/3] 时 sin t 递减到 −√3/2，所以 sin t∈[−√3/2, 1]，f(x) = 2sin t∈[−√3, 2]。最大值 2 在 x = π/12 处取得，最小值 −√3 在 x = π/2 处取得。',
      source: '辅助角公式·三角函数性质综合',
      difficulty: 3,
      tags: ['重点题型', '辅助角公式', '二倍角公式', '三角函数的性质']
    },
    {
      id: 'trig-identity-13',
      type: 'short',
      stem: '已知 α、β 均为锐角，cosα = 4/5，cos(α+β) = −5/13，求 sinβ 与 cosβ 的值。',
      answer: 'sinβ = 63/65，cosβ = 16/65。',
      analysis:
        '因为 α、β 均为锐角，所以 α+β∈(0, π)。又 cos(α+β) = −5/13 < 0，所以 α+β∈(π/2, π)，sin(α+β) = √(1−25/169) = 12/13。\n因为 α 为锐角，cosα = 4/5，所以 sinα = 3/5。\n配角：β = (α+β) − α，于是\nsinβ = sin[(α+β)−α] = sin(α+β)cosα − cos(α+β)sinα = (12/13)(4/5) − (−5/13)(3/5) = 48/65 + 15/65 = 63/65；\ncosβ = cos[(α+β)−α] = cos(α+β)cosα + sin(α+β)sinα = (−5/13)(4/5) + (12/13)(3/5) = −20/65 + 36/65 = 16/65。\n检验：sin²β + cos²β = (63² + 16²)/65² = (3969 + 256)/4225 = 1，且 sinβ、cosβ 均为正，符合 β 为锐角。',
      source: '配角法·给值求值',
      difficulty: 3,
      tags: ['重点题型', '配角法', '给值求值', '两角和差公式']
    },
    {
      id: 'trig-identity-14',
      type: 'judge',
      stem: '对任意角 α，都有 tan2α = 2tanα/(1−tan²α)。',
      answer: '错',
      analysis:
        '二倍角正切公式成立需要 tanα 与 tan2α 都有意义，且分母 1−tan²α ≠ 0，即 α ≠ π/4 + kπ/2 且 α ≠ π/2 + kπ（k∈Z）。例如 α = π/4 时，2α = π/2，tan2α 不存在，而分母 1−tan²(π/4) = 0，公式无意义。因此不是对任意角 α 都成立，错误。',
      source: '公式成立条件·易错辨析',
      difficulty: 2,
      tags: ['重点题型', '二倍角公式', '易错辨析']
    },
    {
      id: 'trig-identity-15',
      type: 'single',
      stem: '化简：sin²x + sinx·cosx =（　）',
      options: [
        '1/2 + (√2/2)sin(2x − π/4)',
        '1/2 + (√2/2)sin(2x + π/4)',
        '1 + (√2/2)sin(2x − π/4)',
        '1/2 − (√2/2)cos(2x − π/4)'
      ],
      answer: 'A',
      analysis:
        '先降幂、再用二倍角：sin²x = (1−cos2x)/2，sinx·cosx = (1/2)sin2x。所以原式 = 1/2 + (1/2)(sin2x − cos2x) = 1/2 + (√2/2)[(√2/2)sin2x − (√2/2)cos2x] = 1/2 + (√2/2)sin(2x − π/4)，选 A。注意辅助角中 sinφ = −√2/2、cosφ = √2/2，故 φ = −π/4。',
      source: '化简与证明·降幂与辅助角',
      difficulty: 2,
      tags: ['重点题型', '化简与证明', '降幂公式', '辅助角公式']
    },
    {
      id: 'trig-identity-16',
      type: 'single',
      stem: '化简：(1 − cos2α) / sin2α =（　）（sinα·cosα ≠ 0）',
      options: ['tanα', '−tanα', '1/tanα', '−1/tanα'],
      answer: 'A',
      analysis:
        '由二倍角公式，1 − cos2α = 2sin²α，sin2α = 2sinαcosα。所以 (1 − cos2α)/sin2α = (2sin²α)/(2sinαcosα) = sinα/cosα = tanα，选 A。这里需要 sinα·cosα ≠ 0（即 sin2α ≠ 0）才能约分。',
      source: '化简与证明·二倍角与切化弦',
      difficulty: 1,
      tags: ['重点题型', '化简与证明', '二倍角公式', '切化弦']
    },
    {
      id: 'trig-identity-17',
      type: 'short',
      stem: '证明：sin²(α+β) − sin²(α−β) = sin2α·sin2β。',
      answer: '证明见解析（可用平方差公式 + 和差角公式 + 二倍角公式）。',
      analysis:
        '左边用平方差公式：sin²(α+β) − sin²(α−β) = [sin(α+β) + sin(α−β)]·[sin(α+β) − sin(α−β)]。\n用两角和与差的正弦公式展开：sin(α+β) + sin(α−β) = 2sinαcosβ，sin(α+β) − sin(α−β) = 2cosαsinβ。\n所以左边 = (2sinαcosβ)(2cosαsinβ) = 4sinαcosα·sinβcosβ = (2sinαcosα)(2sinβcosβ) = sin2α·sin2β = 右边。\n方法：证明恒等式可结合平方差公式，把和角、差角成对组合，再用二倍角公式统一成 2α、2β。',
      source: '化简与证明·平方差与和差角',
      difficulty: 3,
      tags: ['重点题型', '化简与证明', '两角和差公式', '二倍角公式']
    },
    {
      id: 'trig-identity-18',
      type: 'single',
      stem: '函数 f(x)=sin2x+√3 cos2x 的图象的一条对称轴方程是：',
      options: ['x=π/12', 'x=π/6', 'x=π/4', 'x=π/3'],
      answer: 'A',
      analysis:
        '由辅助角公式，f(x)=2[(1/2)sin2x+(√3/2)cos2x]=2sin(2x+π/3)。令 2x+π/3=π/2+kπ（k∈Z），得 x=π/12+kπ/2。取 k=0 得 x=π/12，选 A。检验：x=π/12 时 2x+π/3=π/2，函数取最大值 2。',
      source: '辅助角公式与对称轴',
      difficulty: 3,
      tags: ['重点题型', '辅助角公式', '对称轴', '化简与证明']
    },
    {
      id: 'trig-identity-19',
      type: 'short',
      stem: '已知函数 f(x)=sin²x + √3 sinx cosx。\n（1）化简并求 f(x) 的最小正周期；\n（2）求 f(x) 的单调递增区间；\n（3）求 f(x) 在区间 [0,π/2] 上的最大值和最小值。',
      answer:
        '（1）f(x)=sin(2x−π/6)+1/2，最小正周期 T=π；\n（2）单调递增区间为 [−π/12+kπ, π/3+kπ]（k∈Z）；\n（3）最大值为 3/2（x=π/3），最小值为 0（x=0）。',
      analysis:
        '（1）由降幂公式 sin²x=(1−cos2x)/2，以及二倍角公式 sinx cosx=(1/2)sin2x，得 f(x)=1/2−(1/2)cos2x+(√3/2)sin2x=1/2+[(√3/2)sin2x−(1/2)cos2x]=1/2+sin(2x−π/6)。所以 ω=2，最小正周期 T=2π/2=π。\n（2）令 −π/2+2kπ≤2x−π/6≤π/2+2kπ（k∈Z），得 −π/3+2kπ≤2x≤2π/3+2kπ，即 −π/12+kπ≤x≤π/3+kπ，单调递增区间为 [−π/12+kπ, π/3+kπ]（k∈Z）。\n（3）当 x∈[0,π/2] 时，t=2x−π/6∈[−π/6,5π/6]，sin t∈[−1/2,1]，所以 f(x)∈[0,3/2]。最大值为 3/2，在 t=π/2 即 x=π/3 时取得；最小值为 0，在 t=−π/6 即 x=0 时取得。',
      source: '降幂辅助角与性质综合',
      difficulty: 3,
      tags: ['重点题型', '降幂公式', '辅助角公式', '周期性', '单调性', '值域与最值']
    },
    {
      id: 'trig-identity-20',
      type: 'single',
      stem: '已知 cosα/(cosα − sinα) = √3，则 tan(α + π/4) =（　）',
      options: ['2√3 + 1', '2√3 − 1', '√3/2', '1 − √3'],
      answer: 'B',
      analysis:
        '将已知式分子、分母同除以 cosα（cosα ≠ 0）：1/(1 − tanα) = √3，所以 1 − tanα = √3/3，tanα = 1 − √3/3。由两角和的正切公式，tan(α + π/4) = (tanα + 1)/(1 − tanα) = (2 − √3/3)/(√3/3) = 2√3 − 1，选 B。',
      source: '弦化切·两角和的正切',
      difficulty: 2,
      tags: ['重点题型', '给值求值', '弦化切', '两角和差公式']
    },
    {
      id: 'trig-identity-21',
      type: 'single',
      stem: '4cos50° − tan40° 的值为（　）',
      options: ['√2', '(√2 + √3)/2', '√3', '2√2 − 1'],
      answer: 'C',
      analysis:
        '因为 50° = 90° − 40°，所以 cos50° = sin40°。原式 = 4sin40° − sin40°/cos40° = (4sin40°cos40° − sin40°)/cos40° = (2sin80° − sin40°)/cos40°。又 2sin80° − sin40° = sin80° + (sin80° − sin40°) = sin80° + 2cos60°sin20° = sin80° + sin20° = 2sin50°cos30° = √3 sin50°，且 sin50° = cos40°，所以原式 = √3 cos40°/cos40° = √3，选 C。',
      source: '给角求值·切化弦与诱导公式',
      difficulty: 3,
      tags: ['重点题型', '给角求值', '切化弦', '二倍角公式']
    },
    {
      id: 'trig-identity-22',
      type: 'multiple',
      stem: '下列计算结果正确的有（　）',
      options: [
        'cos(−15°) = (√6 − √2)/4',
        'sin15°sin30°sin75° = 1/8',
        'cos(α − 35°)cos(25° + α) + sin(α − 35°)sin(25° + α) = −1/2',
        '2sin18°cos36° = 1/2'
      ],
      answer: 'BD',
      analysis:
        'A：cos(−15°) = cos15° = cos(45° − 30°) = (√6 + √2)/4，不是 (√6 − √2)/4，错误（(√6 − √2)/4 是 sin15°）。\nB：sin75° = cos15°，所以 sin15°sin30°sin75° = sin15°cos15°·sin30° = (1/2)sin30°·(1/2) = 1/4·1/2 = 1/8，正确。\nC：逆用两角差的余弦公式，原式 = cos[(α − 35°) − (25° + α)] = cos(−60°) = 1/2，错误。\nD：2sin18°cos36° = (2sin18°cos18°cos36°)/cos18° = (sin36°cos36°)/cos18° = (1/2)sin72°/cos18° = (1/2)cos18°/cos18° = 1/2，正确。故选 BD。',
      source: '公式逆用·二倍角·给角求值',
      difficulty: 2,
      tags: ['重点题型', '给角求值', '公式逆用', '二倍角公式']
    },
    {
      id: 'trig-identity-23',
      type: 'single',
      stem: '若 3sinα − sinβ = √10，α + β = π/2，则 cos2β =（　）',
      options: ['4/5', '−4/5', '3/5', '−3/5'],
      answer: 'A',
      analysis:
        '由 α + β = π/2 得 sinβ = cosα，所以 3sinα − cosα = √10。左边 = √10[(3/√10)sinα − (1/√10)cosα] = √10 sin(α − φ)，其中 cosφ = 3/√10，sinφ = 1/√10。由 sin(α − φ) ≤ 1 且左边等于 √10，得 sin(α − φ) = 1，所以 α − φ = π/2 + 2kπ（k∈Z），sinα = sin(φ + π/2) = cosφ = 3/√10 = 3√10/10。又 β = π/2 − α，所以 cos2β = cos(π − 2α) = −cos2α = −(1 − 2sin²α) = −(1 − 18/10) = 4/5，选 A。',
      source: '辅助角·互余关系·二倍角',
      difficulty: 3,
      tags: ['重点题型', '给值求值', '辅助角公式', '二倍角公式']
    },
    {
      id: 'trig-identity-24',
      type: 'single',
      stem: '已知 α 为第一象限角，β 为第三象限角，tanα + tanβ = 4，tanα·tanβ = √2 + 1，则 sin(α + β) =（　）',
      options: ['−2√2/3', '2√2/3', '−1/3', '1/3'],
      answer: 'A',
      analysis:
        '由两角和的正切公式，tan(α + β) = (tanα + tanβ)/(1 − tanαtanβ) = 4/[1 − (√2 + 1)] = 4/(−√2) = −2√2。因为 α 是第一象限角、β 是第三象限角，可设 α∈(2kπ, 2kπ + π/2)，β∈(2mπ + π, 2mπ + 3π/2)（k,m∈Z），所以 α + β∈(2(k+m)π + π, 2(k+m)π + 2π)。又 tan(α + β) = −2√2 < 0，所以 α + β 在第四象限，即 α + β∈(2(k+m)π + 3π/2, 2(k+m)π + 2π)，从而 sin(α + β) < 0。由 sin(α + β)/cos(α + β) = −2√2 及 sin²(α + β) + cos²(α + β) = 1，解得 sin(α + β) = −2√2/3，选 A。',
      source: '正切公式变形·象限定号',
      difficulty: 3,
      tags: ['重点题型', '给值求值', '两角和差公式', '象限符号']
    },
    {
      id: 'trig-identity-25',
      type: 'short',
      stem: '已知函数 f(x) = (1/2)sinx cosx − (√3/4)(cos²x − sin²x)，x∈R。\n（1）求 f(x) 的最小正周期；\n（2）求 f(x) 在区间 [−π/4, π/4] 上的最大值和最小值。',
      answer: '（1）T = π；\n（2）最大值为 1/4，最小值为 −1/2。',
      analysis:
        '（1）f(x) = (1/4)sin2x − (√3/4)cos2x = (1/2)[(1/2)sin2x − (√3/2)cos2x] = (1/2)sin(2x − π/3)。所以 ω = 2，最小正周期 T = 2π/2 = π。\n（2）当 x∈[−π/4, π/4] 时，t = 2x − π/3∈[−5π/6, π/6]。在 t∈[−5π/6, −π/2] 上 sin t 递减到 −1，在 t∈[−π/2, π/6] 上 sin t 递增到 1/2，所以 sin t∈[−1, 1/2]，f(x) = (1/2)sin t∈[−1/2, 1/4]。最大值为 1/4，在 t = π/6 即 x = π/4 时取得；最小值为 −1/2，在 t = −π/2 即 x = −π/12 时取得。',
      source: '二倍角·降幂·辅助角与区间最值',
      difficulty: 2,
      tags: ['重点题型', '辅助角公式', '二倍角公式', '值域与最值']
    },
    {
      id: 'trig-identity-26',
      type: 'short',
      stem: '已知函数 f(x) = 2sin(x + π/6)cos(x + π/6) + 2√3cos²(x + π/6) − √3。\n（1）求 f(π/6) 的值；\n（2）若锐角 α 满足 f(α) = 2/3，求 sin2α 的值。',
      answer: '（1）f(π/6) = 0；\n（2）sin2α = (2√6 − 1)/6。',
      analysis:
        '（1）f(x) = sin(2x + π/3) + √3cos(2x + π/3) = 2sin(2x + 2π/3)，所以 f(π/6) = 2sin(π/3 + 2π/3) = 2sinπ = 0。\n（2）由 f(α) = 2/3 得 sin(2α + 2π/3) = 1/3。因为 α∈(0, π/2)，所以 2α + 2π/3∈(2π/3, 5π/3)。又 sin(2α + 2π/3) = 1/3 > 0，在 (π, 5π/3) 上正弦为负，所以 2α + 2π/3∈(2π/3, π)，cos(2α + 2π/3) = −√(1 − 1/9) = −2√2/3。\n配角：2α = (2α + 2π/3) − 2π/3，所以 sin2α = sin(2α + 2π/3)cos(2π/3) − cos(2α + 2π/3)sin(2π/3) = (1/3)(−1/2) − (−2√2/3)(√3/2) = −1/6 + √6/3 = (2√6 − 1)/6。',
      source: '诱导·辅助角·配角法给值求值',
      difficulty: 3,
      tags: ['重点题型', '给值求值', '配角法', '辅助角公式', '二倍角公式']
    },
    {
      id: 'trig-identity-27',
      type: 'fill',
      stem: '已知 cos(α − β) = m，tanα·tanβ = 3，则 cos(α + β) = ____。',
      answer: '−m/2',
      accept: ['−m/2', '-m/2'],
      analysis:
        '由 tanα·tanβ = (sinαsinβ)/(cosαcosβ) = 3 得 sinαsinβ = 3cosαcosβ。由 cos(α − β) = cosαcosβ + sinαsinβ = 4cosαcosβ = m，得 cosαcosβ = m/4，sinαsinβ = 3m/4。所以 cos(α + β) = cosαcosβ − sinαsinβ = m/4 − 3m/4 = −m/2。',
      source: '切化弦·整体代换',
      difficulty: 2,
      tags: ['重点题型', '给值求值', '公式逆用', '整体代换']
    },
    {
      id: 'trig-identity-28',
      type: 'single',
      stem: '已知函数 f(x) = 2√3 sin(π/4 + x/2)sin(π/4 − x/2) + sinx，将函数 f(x) 图象上所有点的横坐标缩短为原来的 1/4（纵坐标不变），然后向左平移 φ（φ>0）个单位长度，所得图象关于 y 轴对称，则 φ 的值可以为（　）',
      options: ['π/24', '−π/24', '3π/8', 'π/4'],
      answer: 'A',
      analysis:
        '因为 (π/4 + x/2) + (π/4 − x/2) = π/2，所以 sin(π/4 − x/2) = cos(π/4 + x/2)。于是 f(x) = 2√3 sin(π/4 + x/2)cos(π/4 + x/2) + sinx = √3 sin(π/2 + x) + sinx = √3cosx + sinx = 2sin(x + π/3)。横坐标缩短为原来的 1/4 得 y = 2sin(4x + π/3)；再向左平移 φ 个单位得 y = 2sin[4(x + φ) + π/3] = 2sin(4x + 4φ + π/3)。所得图象关于 y 轴对称，则为偶函数，所以 4φ + π/3 = π/2 + kπ（k∈Z），解得 φ = π/24 + kπ/4（k∈Z）。取 k = 0 得 φ = π/24 > 0，选项中只有 A 符合。',
      source: '恒等变换与图像变换·偶函数',
      difficulty: 3,
      tags: ['重点题型', '三角恒等变换', '图像变换', '偶函数']
    },
    {
      id: 'trig-identity-29',
      type: 'single',
      stem: '已知关于 x 的方程 2sin²x − √3 sin2x + m − 1 = 0 在 (π/2, π) 上有两个不同的实数根，则 m 的取值范围是（　）',
      options: ['(−2, −1)', '(−2, −1]', '[−2, −1)', '(−1, 0)'],
      answer: 'A',
      analysis:
        '由 2sin²x = 1 − cos2x，方程化为 1 − cos2x − √3sin2x + m − 1 = 0，即 m = cos2x + √3sin2x = 2sin(2x + π/6)。设 t = 2x + π/6，当 x∈(π/2, π) 时，t∈(7π/6, 13π/6)，原方程化为 m/2 = sin t 在 (7π/6, 13π/6) 上有两个不同实根。作出 y = sin t 在 t∈(7π/6, 13π/6) 上的图象：t 从 7π/6 到 3π/2 时 sin t 从 −1/2 递减到 −1；从 3π/2 到 13π/6 时 sin t 从 −1 递增到 1/2（在 t = 2π 时为 0）。直线 y = m/2 与图象有两个不同交点时，必须 −1 < m/2 < −1/2，所以 m∈(−2, −1)，选 A。',
      source: '恒等变换·换元·方程根的个数',
      difficulty: 3,
      tags: ['重点题型', '三角恒等变换', '降幂公式', '辅助角公式', '方程根的个数']
    }
  ]
}

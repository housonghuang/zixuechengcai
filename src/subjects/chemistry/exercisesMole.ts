import type { Exercise } from '../../core/types'

/**
 * 物质的量：高考常考配套练习（例题精讲 MoleCoach.vue 同步题）
 * 覆盖换算链、NA 正误判断、微粒结构、电子转移与可逆、浓度与稀释、阿伏加德罗定律、配制误差。
 */
export const exercisesMole: Record<string, Exercise[]> = {
  mol: [
    {
      id: 'mol-12',
      type: 'single',
      stem: '设 NA 为阿伏加德罗常数的值，下列说法正确的是：',
      options: [
        '1 mol Na₂O₂ 中含有的阴离子数为 2NA',
        '标准状况下，22.4 L SO₃ 中含有的分子数为 NA',
        '1 mol 氯气与足量 NaOH 溶液反应，转移电子数为 NA',
        '46 g NO₂ 和 N₂O₄ 的混合气体中含有的原子总数为 2NA'
      ],
      answer: 'C',
      analysis:
        'A 错：Na₂O₂ 的阴离子为 O₂²⁻，1 mol Na₂O₂ 含 1 mol 阴离子（2 mol Na⁺）；B 错：标准状况下 SO₃ 是固体/液体，不能按 22.4 L/mol 计算；C 对：Cl₂ + 2NaOH = NaCl + NaClO + H₂O，1 mol Cl₂ 转移 1 mol 电子；D 错：NO₂、N₂O₄ 最简式均为 NO₂，46 g 相当于 1 mol NO₂，含 3 mol 原子即 3NA。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-13',
      type: 'multiple',
      stem: '设 NA 为阿伏加德罗常数的值，下列说法正确的是：',
      options: [
        '标准状况下，22.4 L H₂O 中含有的分子数为 NA',
        '常温常压下，32 g O₂ 中含有的原子数为 2NA',
        '标准状况下，22.4 L N₂ 和 CO 的混合气体中含有的分子数为 NA',
        '1 L 0.1 mol/L Na₂CO₃ 溶液中含有的 CO₃²⁻ 数为 0.1NA'
      ],
      answer: 'BC',
      analysis:
        'A 错：标准状况下水不是气体；B 对：n(O₂)=32/32=1 mol，含氧原子 2 mol，即 2NA；C 对：标况下任何气体（含混合气体）22.4 L 均为 1 mol；D 错：CO₃²⁻ 水解导致其数目小于 0.1NA。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-14',
      type: 'single',
      stem: '同温同压下，等体积的 CO 和 CO₂ 两种气体，下列说法正确的是：',
      options: [
        '质量之比为 11:7',
        '密度之比为 7:11',
        '原子总数之比为 1:1',
        '分子数之比为 7:11'
      ],
      answer: 'B',
      analysis:
        '同温同压下等体积 → 物质的量相等 → 分子数之比 1:1，D 错；质量比 = 摩尔质量比 = 28:44 = 7:11，A 错；同温同压下密度比 = 摩尔质量比 = 7:11，B 对；原子数之比 = (1×2):(1×3) = 2:3，C 错。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-15',
      type: 'fill',
      stem: '标准状况下，4.48 L CO₂ 和 O₂ 的混合气体中含有的氧原子数为____NA。',
      answer: '0.4',
      analysis:
        '标况下 4.48 L 混合气体总物质的量为 4.48÷22.4=0.2 mol。CO₂ 和 O₂ 的每个分子都含 2 个氧原子，故氧原子共 0.2×2=0.4 mol，即 0.4NA。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-16',
      type: 'single',
      stem: '1 L 0.5 mol/L Al₂(SO₄)₃ 溶液中，SO₄²⁻ 的物质的量浓度为：',
      options: ['0.5 mol/L', '1.0 mol/L', '1.5 mol/L', '3.0 mol/L'],
      answer: 'C',
      analysis:
        '1 mol Al₂(SO₄)₃ 电离出 2 mol Al³⁺ 和 3 mol SO₄²⁻，故 c(SO₄²⁻)=0.5×3=1.5 mol/L，c(Al³⁺)=1.0 mol/L。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'mol-17',
      type: 'fill',
      stem: '将 100 mL 2 mol/L NaCl 溶液加水稀释到 250 mL，所得溶液中 NaCl 的物质的量浓度为____mol/L。',
      answer: '0.8',
      analysis:
        '稀释前后溶质守恒：c₁V₁=c₂V₂，2×100=c₂×250，c₂=0.8 mol/L。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-18',
      type: 'multiple',
      stem: '设 NA 为阿伏加德罗常数的值，下列说法正确的是：',
      options: [
        '1 mol 苯分子中含有的碳碳双键数为 3NA',
        '1 mol 金刚石中含有的 C—C 键数为 2NA',
        '1 mol SiO₂ 中含有的 Si—O 键数为 4NA',
        '1 mol 氦气中含有的原子数为 2NA'
      ],
      answer: 'BC',
      analysis:
        'A 错：苯分子中碳碳键完全相同，不含 C=C 双键，1 mol 苯含 6 mol C—H 键；B 对：金刚石中每个 C 与 4 个 C 成键，每根键由 2 个 C 共用，1 mol C 含 2 mol C—C 键；C 对：每个 Si 与 4 个 O 成键，1 mol SiO₂ 含 4 mol Si—O 键；D 错：He 是单原子分子，1 mol He 含 NA 个原子。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-19',
      type: 'single',
      stem: '设 NA 为阿伏加德罗常数的值，下列反应中转移电子数为 2NA 的是：',
      options: [
        '1 mol Fe 与足量 Cl₂ 完全反应',
        '1 mol Cu 与足量硫粉完全反应',
        '1 mol Fe 与足量稀盐酸完全反应',
        '1 mol Na₂O₂ 与足量水完全反应'
      ],
      answer: 'C',
      analysis:
        'A：Fe→FeCl₃，1 mol Fe 转移 3 mol 电子；B：2Cu + S =Δ= Cu₂S，Cu→+1 价，1 mol Cu 转移 1 mol 电子；C：Fe + 2HCl = FeCl₂ + H₂↑，1 mol Fe 转移 2 mol 电子，正确；D：2Na₂O₂ + 2H₂O = 4NaOH + O₂↑，1 mol Na₂O₂ 转移 1 mol 电子。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-20',
      type: 'single',
      stem: '设 NA 为阿伏加德罗常数的值，下列说法正确的是：',
      options: [
        '1 mol Cl₂ 与足量水反应，转移电子数为 NA',
        '1 L 0.1 mol/L CH₃COOH 溶液中含 CH₃COO⁻ 数为 0.1NA',
        '1 mol N₂ 与足量 H₂ 充分反应，生成 NH₃ 分子数为 2NA',
        '标准状况下，22.4 L CO₂ 中含有的共用电子对数为 4NA'
      ],
      answer: 'D',
      analysis:
        'A 错：Cl₂ + H₂O ⇌ HCl + HClO 可逆，转移电子数小于 NA；B 错：CH₃COOH 是弱电解质，部分电离，CH₃COO⁻ 少于 0.1NA；C 错：N₂ + 3H₂ ⇌ 2NH₃ 可逆，不能完全转化，生成 NH₃ 少于 2NA；D 对：1 个 CO₂ 分子含 2 个 C=O 双键，共 4 对共用电子对，1 mol 含 4NA 对。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-21',
      type: 'fill',
      stem: '标准状况下，CO 和 CO₂ 的混合气体 11.2 L，质量为 18 g，则混合气体中 CO 的物质的量为____mol。',
      answer: '0.25',
      analysis:
        'n(总)=11.2÷22.4=0.5 mol。设 CO 为 x mol，则 CO₂ 为 (0.5−x) mol：28x+44(0.5−x)=18，解得 x=0.25 mol，CO₂ 也为 0.25 mol。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-22',
      type: 'single',
      stem: '同温同压下，等质量的 O₂ 和 O₃ 两种气体，下列说法正确的是：',
      options: [
        '体积之比为 2:3',
        '分子数之比为 2:3',
        '密度之比为 3:2',
        '原子数之比为 1:1'
      ],
      answer: 'D',
      analysis:
        '设质量均为 m，n(O₂)=m/32，n(O₃)=m/48，物质的量之比 = 3:2。同温同压下体积比 = 分子数之比 = 3:2，A、B 错；密度比 = 摩尔质量比 = 32:48 = 2:3，C 错；原子数 = m/32×2 = m/16，m/48×3 = m/16，之比为 1:1，D 对。',
      source: '高考常考',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'mol-23',
      type: 'multiple',
      stem: '配制一定物质的量浓度的溶液时，下列操作会使所配溶液浓度偏高的是：',
      options: [
        '称量后未洗涤烧杯和玻璃棒',
        '定容时俯视刻度线',
        '溶解后未冷却至室温就转移定容',
        '容量瓶中原有少量蒸馏水',
        '定容摇匀后液面低于刻度线，又加水至刻度线'
      ],
      answer: 'BC',
      analysis:
        '依据 c=n/V：A 未洗涤使溶质损失，n 偏小，偏低；B 俯视使加水不足，V 偏小，偏高；C 未冷却时溶液体积偏大，冷却后收缩使 V 偏小，偏高；D 容量瓶有水不影响 n 和 V，无影响；E 摇匀后加水使 V 偏大，偏低。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-24',
      type: 'fill',
      stem: '实验室需配制 500 mL 0.2 mol/L CuSO₄ 溶液，若用 CuSO₄·5H₂O 配制，需称取 CuSO₄·5H₂O 的质量为____g（M(CuSO₄·5H₂O)=250 g/mol）。',
      answer: '25',
      analysis:
        'n(CuSO₄)=0.5 L×0.2 mol/L=0.1 mol，需 CuSO₄·5H₂O 0.1 mol，m=0.1×250=25.0 g。注意结晶水合物溶于水后溶质按无水 CuSO₄ 计量。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-25',
      type: 'single',
      stem: '设 NA 为阿伏加德罗常数的值，下列说法正确的是：',
      options: [
        '1 mol 胶体粒子中含有的分子数为 NA',
        '1 L 1 mol/L NaCl 溶液中含有的 NaCl 分子数为 NA',
        '1 L 1 mol/L NaCl 溶液中含有的 Cl⁻ 数为 NA',
        '1 mol FeCl₃ 完全水解生成的 Fe(OH)₃ 胶体粒子数为 NA'
      ],
      answer: 'C',
      analysis:
        'A 错：胶体粒子是许多分子的集合体，1 mol 胶体粒子所含分子数远大于 NA；B 错：NaCl 完全电离为 Na⁺ 和 Cl⁻，溶液中不存在 NaCl 分子；C 对：n(Cl⁻)=1 L×1 mol/L=1 mol，即 NA 个；D 错：Fe(OH)₃ 胶体粒子是多个 Fe(OH)₃ 的集合体，粒子数远小于 NA。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'mol-26',
      type: 'judge',
      stem: '将 1 mol NaCl 溶于 1 L 水中，所得溶液的物质的量浓度为 1 mol/L。',
      answer: '错',
      analysis:
        '物质的量浓度 c=n/V 中的 V 是溶液体积，不是溶剂水的体积。1 mol NaCl 溶于 1 L 水后溶液体积不等于 1 L，浓度不是 1 mol/L。',
      source: '教材改编',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'mol-27',
      type: 'fill',
      stem: '1.8 g D₂O 中含有的中子数为____NA（M(D₂O)=20 g/mol）。',
      answer: '0.9',
      analysis:
        'n(D₂O)=1.8÷20=0.09 mol；每个 D₂O 含 10 个中子（2 个 D 各 1 个中子，O 含 8 个中子），故中子数为 0.09×10=0.9 mol，即 0.9NA。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ]
}

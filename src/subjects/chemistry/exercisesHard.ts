import type { Exercise } from '../../core/types'

/**
 * 中高难度补充题库：难度 2 = 中档，3 = 拔高。
 * 与基础题、单元过关题一起合并使用。
 */
export const exercisesHard: Record<string, Exercise[]> = {
  ions: [
    {
      id: 'ions-7',
      type: 'single',
      stem:
        '某无色溶液中可能含有 Na⁺、NH₄⁺、Ba²⁺、Cl⁻、CO₃²⁻、SO₄²⁻ 中的若干种。取少量溶液加入足量稀盐酸，产生无色无味气体；再向所得溶液中加入 BaCl₂ 溶液，产生白色沉淀。下列判断正确的是：',
      options: [
        '一定含有 CO₃²⁻ 和 SO₄²⁻',
        '一定只含有 CO₃²⁻',
        '一定含有 Ba²⁺ 和 SO₄²⁻',
        '一定含有 NH₄⁺ 和 Cl⁻'
      ],
      answer: 'A',
      analysis:
        '无色无味气体是 CO₂，说明有 CO₃²⁻；Ba²⁺ 与 CO₃²⁻ 不能共存，故无 Ba²⁺；加盐酸除去 CO₃²⁻ 后再加 BaCl₂ 生成白色沉淀，说明有 SO₄²⁻。NH₄⁺、Cl⁻ 无法确定。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'ions-8',
      type: 'fill',
      stem: '向 NaHSO₄ 溶液中滴加 Ba(OH)₂ 溶液至溶液呈中性，反应的离子方程式为____。',
      answer: '2H⁺ + SO₄²⁻ + Ba²⁺ + 2OH⁻ = BaSO₄↓ + 2H₂O',
      accept: [
        '2H+ + SO4^2- + Ba2+ + 2OH- = BaSO4↓ + 2H2O',
        '2H+ + SO42- + Ba2+ + 2OH- = BaSO4 + 2H2O',
        '2H+ + SO4 2- + Ba2+ + 2OH- = BaSO4 + 2H2O'
      ],
      analysis:
        '2NaHSO₄ + Ba(OH)₂ = BaSO₄↓ + Na₂SO₄ + 2H₂O。Na⁺ 和剩余的 SO₄²⁻ 是旁观离子，净离子方程式为 2H⁺ + SO₄²⁻ + Ba²⁺ + 2OH⁻ = BaSO₄↓ + 2H₂O。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  redox: [
    {
      id: 'redox-7',
      type: 'fill',
      stem: '在反应 KClO₃ + 6HCl = KCl + 3Cl₂↑ + 3H₂O 中，每生成 3 mol Cl₂，转移电子数为____ mol。',
      answer: '5',
      analysis:
        'KClO₃ 中 Cl 由 +5 降到 0，得 5 个电子；5 个 HCl 中 Cl 由 -1 升到 0，失 5 个电子，转移电子总数为 5 mol。',
      source: '高考常考',
      difficulty: 3
    },
    {
      id: 'redox-8',
      type: 'single',
      stem:
        '已知氧化性 Cl₂ > Fe³⁺ > I₂。向 FeI₂ 溶液中通入少量 Cl₂，首先被氧化的是：',
      options: ['Fe²⁺', 'I⁻', '两者同时被氧化', '都不反应'],
      answer: 'B',
      analysis: '还原性 I⁻ > Fe²⁺，少量 Cl₂ 先氧化 I⁻，生成 I₂。',
      source: '高考常考',
      difficulty: 2
    }
  ],

  sodium: [
    {
      id: 'sodium-7',
      type: 'single',
      stem:
        '将 4.6 g Na 投入 100 mL 水中，完全反应后（忽略溶液体积变化），所得 NaOH 溶液的物质的量浓度约为：',
      options: ['1 mol/L', '2 mol/L', '4 mol/L', '0.2 mol/L'],
      answer: 'B',
      analysis:
        'n(Na) = 4.6 g ÷ 23 g/mol = 0.2 mol，生成 0.2 mol NaOH；溶液体积约 0.1 L，c = 0.2 ÷ 0.1 = 2 mol/L。',
      source: '高考常考',
      difficulty: 2
    },
    {
      id: 'sodium-8',
      type: 'fill',
      stem: '2.4 g Mg 在 CO₂ 中完全反应生成 MgO 和 C，转移电子数为____ mol。',
      answer: '0.2',
      analysis:
        'n(Mg) = 0.1 mol，每个 Mg 由 0 价升到 +2 价，失 2 个电子，转移电子总数为 0.2 mol。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  'sodium-amount': [
    {
      id: 'sodium-amount-9',
      type: 'short',
      stem:
        '向 100 mL 0.1 mol/L NaHCO₃ 溶液中加入 50 mL 0.1 mol/L Ca(OH)₂ 溶液，写出反应的离子方程式，并判断哪种物质过量。',
      answer:
        '2HCO₃⁻ + Ca²⁺ + 2OH⁻ = CaCO₃↓ + CO₃²⁻ + 2H₂O；NaHCO₃ 过量。',
      analysis:
        'n(HCO₃⁻)=0.01 mol，n(Ca²⁺)=0.005 mol，n(OH⁻)=0.01 mol。Ca(OH)₂ 少量，按 Ca²⁺ 定 1 份，HCO₃⁻ 与 OH⁻ 各取 2 份，故 NaHCO₃ 过量。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  chlorine: [
    {
      id: 'chlorine-7',
      type: 'single',
      stem: '实验室制取 Cl₂ 时，若没有浓硫酸，可用来干燥 Cl₂ 的是：',
      options: ['碱石灰', '无水 CaCl₂', 'NaOH 固体', 'Na₂CO₃ 固体'],
      answer: 'B',
      analysis: '碱石灰、NaOH、Na₂CO₃ 都能与 Cl₂ 反应，不能用于干燥；无水 CaCl₂ 不与 Cl₂ 反应。',
      source: '高考常考',
      difficulty: 2
    },
    {
      id: 'chlorine-8',
      type: 'short',
      stem: '写出工业上用氯气与石灰乳制取漂白粉的化学方程式，并解释漂白粉久置失效的原因。',
      answer:
        '2Cl₂ + 2Ca(OH)₂ = Ca(ClO)₂ + CaCl₂ + 2H₂O；久置时 Ca(ClO)₂ + CO₂ + H₂O = CaCO₃↓ + 2HClO，HClO 见光分解 2HClO =光照= 2HCl + O₂↑，故失效。',
      analysis: '漂白粉的有效成分是 Ca(ClO)₂，真正起漂白作用的是生成的 HClO。',
      source: '高考真题改编',
      difficulty: 3
    }
  ],

  mol: [
    {
      id: 'mol-7',
      type: 'single',
      stem: '设 NA 为阿伏加德罗常数的值，下列说法正确的是：',
      options: [
        '标准状况下，22.4 L H₂O 含 NA 个水分子',
        '1 mol Na₂O₂ 与水完全反应，转移电子数为 2NA',
        '1 L 1 mol/L NaCl 溶液中含 NA 个 NaCl 分子',
        '常温常压下，16 g O₂ 含 NA 个氧原子'
      ],
      answer: 'D',
      analysis:
        'A 中水不是气体；B 中 1 mol Na₂O₂ 转移 1 mol 电子；C 中 NaCl 完全电离，不存在 NaCl 分子；D 中 16 g O₂ 为 0.5 mol，含 1 mol 氧原子。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'mol-8',
      type: 'fill',
      stem: '将 100 mL 0.1 mol/L Na₂CO₃ 溶液稀释到 500 mL，所得溶液中 Na⁺ 的物质的量浓度为____ mol/L。',
      answer: '0.04',
      analysis:
        'n(Na₂CO₃)=0.1 L×0.1 mol/L=0.01 mol，n(Na⁺)=0.02 mol；稀释后 V=0.5 L，c(Na⁺)=0.02÷0.5=0.04 mol/L。',
      source: '高考常考',
      difficulty: 2
    }
  ],

  'solution-prep': [
    {
      id: 'solution-prep-7',
      type: 'short',
      stem:
        '实验室需要配制 480 mL 0.1 mol/L CuSO₄ 溶液，应选用什么规格的容量瓶？需称取 CuSO₄·5H₂O 多少克？（M(CuSO₄·5H₂O)=250 g/mol）',
      answer:
        '选用 500 mL 容量瓶；n(CuSO₄)=0.5 L×0.1 mol/L=0.05 mol，m=0.05 mol×250 g/mol=12.5 g。',
      analysis: '没有 480 mL 容量瓶，应选大一号的 500 mL，并按 500 mL 计算。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  'iron-triangle': [
    {
      id: 'iron-triangle-7',
      type: 'short',
      stem:
        '将 5.6 g 铁粉加入 200 mL 2 mol/L 稀硝酸中，充分反应后，溶液中主要含哪种铁离子？写出反应的离子方程式。',
      answer: 'Fe³⁺；Fe + 4H⁺ + NO₃⁻ = Fe³⁺ + NO↑ + 2H₂O。',
      analysis:
        'n(Fe)=0.1 mol，n(HNO₃)=0.4 mol，恰好为 1:4，酸足量，铁被氧化为 Fe³⁺。',
      source: '高考真题改编',
      difficulty: 3
    },
    {
      id: 'iron-triangle-8',
      type: 'single',
      stem: '检验某溶液中是否含有 Fe²⁺ 时，正确的操作顺序是：',
      options: [
        '先加 KSCN 溶液，不变色，再加氯水',
        '先加氯水，再加 KSCN 溶液',
        '先加 NaOH 溶液，再加 KSCN',
        '只加 KSCN 溶液'
      ],
      answer: 'A',
      analysis: '先加 KSCN 排除 Fe³⁺ 干扰；不变色说明无 Fe³⁺，再加氯水氧化 Fe²⁺，变红即可证明。',
      source: '高考常考',
      difficulty: 2
    }
  ],

  'iron-acid-base': [
    {
      id: 'iron-acid-base-7',
      type: 'short',
      stem:
        '某溶液中含有 Fe²⁺、Fe³⁺、Cu²⁺，向其中加入过量铁粉，充分反应后过滤。滤液中主要含有的金属离子是____，写出相关离子方程式。',
      answer: 'Fe²⁺；2Fe³⁺ + Fe = 3Fe²⁺，Cu²⁺ + Fe = Fe²⁺ + Cu。',
      analysis: '过量铁粉把 Fe³⁺ 还原为 Fe²⁺，把 Cu²⁺ 置换为 Cu，最终滤液中主要是 Fe²⁺。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  feoh2: [
    {
      id: 'feoh2-7',
      type: 'short',
      stem: '设计实验证明某 Fe(OH)₂ 沉淀已经被部分氧化为 Fe(OH)₃。',
      answer:
        '取少量沉淀，加入足量稀盐酸溶解，将溶液分成两份：一份滴加 KSCN 溶液，若变血红色，说明含 Fe³⁺；另一份滴加酸性 KMnO₄ 溶液，若紫红色褪去，说明含 Fe²⁺。两者都有，证明部分氧化。',
      analysis: 'KSCN 检验 Fe³⁺，酸性 KMnO₄ 褪色检验 Fe²⁺，两种离子同时存在即为部分氧化。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  metals: [
    {
      id: 'metals-7',
      type: 'short',
      stem:
        '将 2.7 g Al 加入 100 mL 2 mol/L NaOH 溶液中，充分反应后，标准状况下生成 H₂ 的体积是多少？',
      answer: '3.36 L。',
      analysis:
        'n(Al)=0.1 mol，n(NaOH)=0.2 mol；2Al + 2NaOH + 2H₂O = 2NaAlO₂ + 3H₂↑。Al 完全反应，n(H₂)=0.15 mol，V=0.15×22.4=3.36 L。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  atom: [
    {
      id: 'atom-7',
      type: 'fill',
      stem: '铜有两种天然同位素 ⁶³Cu 和 ⁶⁵Cu，铜的相对原子质量为 63.5，则 ⁶³Cu 的丰度约为____%。',
      answer: '75',
      analysis: '设 ⁶³Cu 丰度为 x，则 63x + 65(1−x)=63.5，解得 x=0.75，即 75%。',
      source: '高考常考',
      difficulty: 3
    }
  ],

  'periodic-law': [
    {
      id: 'periodic-law-7',
      type: 'single',
      stem: '下列事实中，不能说明金属性 Na > Mg 的是：',
      options: [
        'Na 与水反应比 Mg 剧烈',
        'NaOH 的碱性比 Mg(OH)₂ 强',
        'Na 的原子半径比 Mg 大',
        'Na 的熔点比 Mg 低'
      ],
      answer: 'D',
      analysis: '金属性强弱看与水/酸反应难易、最高价氧化物对应水化物的碱性等；熔点属于物理性质，不能说明。',
      source: '高考常考',
      difficulty: 2
    }
  ],

  bond: [
    {
      id: 'bond-7',
      type: 'single',
      stem: '下列物质中，所有原子都满足最外层 8 电子稳定结构的是：',
      options: ['HCl', 'H₂O', 'NaCl', 'PCl₅'],
      answer: 'C',
      analysis:
        'H 只需 2 个电子；PCl₅ 中 P 最外层有 10 个电子；NaCl 中 Na⁺ 与 Cl⁻ 最外层均为 8 电子。',
      source: '高考常考',
      difficulty: 3
    }
  ]
}

import type { Exercise } from '../../core/types'

/**
 * 补充题库：题型覆盖判断、填空、解答、单选。
 * source 标注为「高考真题改编」的题目为依据经典高考题型改写，并非逐字原题。
 */
export const exercisesExtra: Record<string, Exercise[]> = {
  classification: [
    {
      id: 'classification-4',
      type: 'judge',
      stem: '胶体与溶液的本质区别是能否产生丁达尔效应。',
      answer: '错',
      analysis: '本质区别是分散质粒子直径大小（胶体 1~100 nm）；丁达尔效应只是区分方法。',
      source: '高考常考'
    },
    {
      id: 'classification-5',
      type: 'fill',
      stem: '制备 Fe(OH)₃ 胶体时，应向沸水中滴加____溶液。',
      answer: '饱和FeCl₃',
      accept: ['饱和氯化铁', '饱和FeCl3', '饱和FeCl₃溶液', '饱和氯化铁溶液'],
      analysis: '必须是饱和 FeCl₃ 溶液，滴入沸水后继续煮沸至红褐色，立即停止加热。',
      source: '教材改编'
    },
    {
      id: 'classification-6',
      type: 'single',
      stem: '下列物质中，属于纯净物的是：',
      options: ['盐酸', 'Fe(OH)₃ 胶体', '液氯', '漂白粉'],
      answer: 'C',
      analysis: '液氯是液态 Cl₂，属于纯净物；盐酸、胶体、漂白粉均为混合物。',
      source: '高考常考'
    }
  ],

  ions: [
    {
      id: 'ions-4',
      type: 'judge',
      stem: 'CO₂ 的水溶液能导电，所以 CO₂ 是电解质。',
      answer: '错',
      analysis: 'CO₂ 本身不能电离，导电的是它与水反应生成的 H₂CO₃，CO₂ 属于非电解质。',
      source: '高考常考'
    },
    {
      id: 'ions-5',
      type: 'fill',
      stem: 'NaHCO₃ 在水中的电离方程式为____。',
      answer: 'NaHCO₃ = Na⁺ + HCO₃⁻',
      accept: ['NaHCO3=Na++HCO3-', 'NaHCO3 = Na+ + HCO3-'],
      analysis: 'HCO₃⁻ 是弱酸根，不能继续拆成 H⁺ 和 CO₃²⁻。',
      source: '教材改编'
    },
    {
      id: 'ions-6',
      type: 'short',
      stem: '写出 Ba(OH)₂ 溶液与稀硫酸反应的离子方程式。',
      answer: 'Ba²⁺ + 2OH⁻ + 2H⁺ + SO₄²⁻ = BaSO₄↓ + 2H₂O',
      analysis: 'H⁺ 与 OH⁻ 生成水，Ba²⁺ 与 SO₄²⁻ 生成沉淀，两组离子都参加了反应。',
      source: '高考真题改编'
    }
  ],

  redox: [
    {
      id: 'redox-4',
      type: 'fill',
      stem: '在 2FeCl₃ + Cu = 2FeCl₂ + CuCl₂ 中，转移电子总数为____。',
      answer: '2',
      accept: ['2mol', '2 mol', '2e-', '2e⁻'],
      analysis: 'Cu 由 0 价升到 +2 价，失 2 个电子；Fe³⁺ 共得 2 个电子，转移总数为 2。',
      source: '高考常考'
    },
    {
      id: 'redox-5',
      type: 'judge',
      stem: '氧化剂在反应中被氧化，发生氧化反应。',
      answer: '错',
      analysis: '氧化剂得电子、化合价降低，本身被还原，发生还原反应。',
      source: '高考常考'
    },
    {
      id: 'redox-6',
      type: 'short',
      stem: '用文字描述 Fe + CuSO₄ = FeSO₄ + Cu 中电子转移的方向和数目。',
      answer:
        'Fe 失 2e⁻，化合价由 0 升高到 +2，被氧化；Cu²⁺ 得 2e⁻，化合价由 +2 降低到 0，被还原。',
      analysis: '电子从 Fe 转移给 Cu²⁺，转移总数为 2。',
      source: '高考常考'
    }
  ],

  sodium: [
    {
      id: 'sodium-4',
      type: 'fill',
      stem: 'Na₂O₂ 中氧元素的化合价为____。',
      answer: '-1',
      analysis: 'Na 为 +1 价，根据化合价代数和为零，两个氧共 -2 价，每个氧为 -1 价。',
      source: '高考常考'
    },
    {
      id: 'sodium-5',
      type: 'judge',
      stem: 'Na₂O₂ 与水反应时，Na₂O₂ 既是氧化剂又是还原剂。',
      answer: '对',
      analysis: 'Na₂O₂ 中 -1 价氧既升高到 0 价（生成 O₂），又降低到 -2 价（生成 OH⁻），发生歧化。',
      source: '高考常考'
    },
    {
      id: 'sodium-6',
      type: 'short',
      stem: '写出 NaHCO₃ 受热分解的化学方程式。',
      answer: '2NaHCO₃ =Δ= Na₂CO₃ + H₂O + CO₂↑',
      analysis: 'NaHCO₃ 热稳定性差，受热分解；Na₂CO₃ 受热稳定。',
      source: '高考常考'
    }
  ],

  'sodium-amount': [
    {
      id: 'sodium-amount-1',
      type: 'single',
      stem: '向 NaHCO₃ 溶液中滴加少量 Ca(OH)₂ 溶液，反应的离子方程式为：',
      options: [
        'HCO₃⁻ + Ca²⁺ + OH⁻ = CaCO₃↓ + H₂O',
        '2HCO₃⁻ + Ca²⁺ + 2OH⁻ = CaCO₃↓ + CO₃²⁻ + 2H₂O',
        'HCO₃⁻ + OH⁻ = CO₃²⁻ + H₂O',
        'Ca²⁺ + 2OH⁻ = Ca(OH)₂↓'
      ],
      answer: 'B',
      analysis:
        'Ca(OH)₂ 少量，定为 1 mol，提供 1 mol Ca²⁺ 和 2 mol OH⁻；NaHCO₃ 过量，需要 2 mol HCO₃⁻，生成 CaCO₃ 和 CO₃²⁻。',
      source: '高考常考'
    },
    {
      id: 'sodium-amount-2',
      type: 'single',
      stem: '向 Ca(OH)₂ 溶液中滴加少量 NaHCO₃ 溶液，反应的离子方程式为：',
      options: [
        'HCO₃⁻ + Ca²⁺ + OH⁻ = CaCO₃↓ + H₂O',
        '2HCO₃⁻ + Ca²⁺ + 2OH⁻ = CaCO₃↓ + CO₃²⁻ + 2H₂O',
        'CO₃²⁻ + Ca²⁺ = CaCO₃↓',
        'HCO₃⁻ + OH⁻ = CO₃²⁻ + H₂O'
      ],
      answer: 'A',
      analysis:
        'NaHCO₃ 少量，定为 1 mol，提供 1 mol HCO₃⁻；Ca(OH)₂ 过量，按需提供 1 mol Ca²⁺ 和 1 mol OH⁻，生成 CaCO₃ 和 H₂O。',
      source: '高考常考'
    },
    {
      id: 'sodium-amount-3',
      type: 'fill',
      stem: '向 NaOH 溶液中通入少量 CO₂，反应的离子方程式为____。',
      answer: 'CO₂ + 2OH⁻ = CO₃²⁻ + H₂O',
      accept: ['CO2+2OH-=CO3^2-+H2O', 'CO2 + 2OH- = CO3 2- + H2O'],
      analysis: 'CO₂ 少量时，OH⁻ 过量，生成碳酸盐。',
      source: '高考常考'
    },
    {
      id: 'sodium-amount-4',
      type: 'fill',
      stem: '向 NaOH 溶液中通入过量 CO₂，反应的离子方程式为____。',
      answer: 'CO₂ + OH⁻ = HCO₃⁻',
      accept: ['CO2+OH-=HCO3-', 'CO2 + OH- = HCO3-'],
      analysis: 'CO₂ 过量时，继续与 CO₃²⁻、OH⁻ 反应，最终生成碳酸氢盐。',
      source: '高考常考'
    },
    {
      id: 'sodium-amount-5',
      type: 'judge',
      stem: '向 Na₂CO₃ 溶液中逐滴加入盐酸，立即产生大量气泡。',
      answer: '错',
      analysis:
        '开始盐酸少量，先生成 HCO₃⁻（CO₃²⁻ + H⁺ = HCO₃⁻），继续滴加才产生 CO₂ 气泡。',
      source: '高考常考'
    },
    {
      id: 'sodium-amount-6',
      type: 'single',
      stem: '下列离子方程式书写正确的是：',
      options: [
        '少量 CO₂ 通入 NaOH 溶液：CO₂ + OH⁻ = HCO₃⁻',
        '过量 CO₂ 通入 NaOH 溶液：CO₂ + 2OH⁻ = CO₃²⁻ + H₂O',
        '少量 Ca(OH)₂ 加入 NaHCO₃ 溶液：2HCO₃⁻ + Ca²⁺ + 2OH⁻ = CaCO₃↓ + CO₃²⁻ + 2H₂O',
        '少量盐酸加入 Na₂CO₃ 溶液：CO₃²⁻ + 2H⁺ = H₂O + CO₂↑'
      ],
      answer: 'C',
      analysis:
        'A、B 的少量/过量写反了；D 中盐酸少量应生成 HCO₃⁻，离子方程式为 CO₃²⁻ + H⁺ = HCO₃⁻。',
      source: '高考真题改编'
    },
    {
      id: 'sodium-amount-7',
      type: 'short',
      stem: '用“以少定多”的方法分析：向 NaHCO₃ 溶液中加入少量 Ca(OH)₂，写出离子方程式并说明理由。',
      answer:
        '2HCO₃⁻ + Ca²⁺ + 2OH⁻ = CaCO₃↓ + CO₃²⁻ + 2H₂O。Ca(OH)₂ 少量，定为 1 mol，提供 1 mol Ca²⁺ 和 2 mol OH⁻，需要 2 mol HCO₃⁻ 与之反应，生成 1 mol CaCO₃ 和 1 mol CO₃²⁻。',
      analysis: '少量物质定 1，过量物质按需取用，是解决“量”的问题的核心。',
      source: '高考常考'
    },
    {
      id: 'sodium-amount-8',
      type: 'judge',
      stem: '澄清石灰水通入过量 CO₂ 后变澄清，是因为生成了可溶的 Ca(HCO₃)₂。',
      answer: '对',
      analysis:
        'CaCO₃ + CO₂ + H₂O = Ca(HCO₃)₂，Ca(HCO₃)₂ 可溶，所以浑浊又变澄清。',
      source: '高考常考'
    }
  ],

  chlorine: [
    {
      id: 'chlorine-4',
      type: 'judge',
      stem: '干燥的氯气能使干燥的有色布条褪色。',
      answer: '错',
      analysis: '干燥 Cl₂ 没有漂白性，真正起漂白作用的是 Cl₂ 与水反应生成的 HClO。',
      source: '高考常考'
    },
    {
      id: 'chlorine-5',
      type: 'fill',
      stem: '实验室制取 Cl₂ 时，用____除去混有的 HCl。',
      answer: '饱和食盐水',
      analysis: '饱和食盐水能吸收 HCl，而 Cl₂ 在其中溶解度很小。',
      source: '教材改编'
    },
    {
      id: 'chlorine-6',
      type: 'short',
      stem: '写出 Cl₂ 与 NaOH 溶液反应的离子方程式。',
      answer: 'Cl₂ + 2OH⁻ = Cl⁻ + ClO⁻ + H₂O',
      analysis: 'Cl₂ 发生歧化，一部分被还原为 Cl⁻，一部分被氧化为 ClO⁻。',
      source: '高考真题改编'
    }
  ],

  mol: [
    {
      id: 'mol-4',
      type: 'fill',
      stem: '标准状况下，2 mol O₂ 的体积为____L。',
      answer: '44.8',
      analysis: 'V = n·Vm = 2 mol × 22.4 L/mol = 44.8 L。',
      source: '教材改编'
    },
    {
      id: 'mol-5',
      type: 'judge',
      stem: '1 mol 任何物质都含有 6.02×10²³ 个微粒。',
      answer: '对',
      analysis: '前提是微粒种类明确（分子、原子或离子）。1 mol 任何物质都含阿伏加德罗常数个指定微粒。',
      source: '高考常考'
    },
    {
      id: 'mol-6',
      type: 'single',
      stem: '下列叙述正确的是：',
      options: [
        '标准状况下，1 mol H₂O 的体积约为 22.4 L',
        '1 mol/L NaCl 溶液中含 1 mol NaCl',
        '1 mol O₂ 中含 2 mol 氧原子',
        '22.4 L 任何气体都含 1 mol 分子'
      ],
      answer: 'C',
      analysis:
        'A 中水在标准状况下不是气体；B 中没有给出溶液体积，无法确定物质的量；D 中没有指明标准状况。',
      source: '高考常考'
    }
  ],

  'solution-prep': [
    {
      id: 'solution-prep-4',
      type: 'judge',
      stem: '容量瓶可以直接用来溶解固体。',
      answer: '错',
      analysis: '容量瓶不能加热，也不能作反应或溶解容器，溶解应在烧杯中进行。',
      source: '高考常考'
    },
    {
      id: 'solution-prep-5',
      type: 'fill',
      stem: '定容时俯视刻度线，所配溶液浓度会____（填“偏高”或“偏低”）。',
      answer: '偏高',
      analysis: '俯视时实际加水不足，溶液体积偏小，由 c = n/V 可知浓度偏高。',
      source: '高考常考'
    },
    {
      id: 'solution-prep-6',
      type: 'short',
      stem: '简述配制 100 mL 1.00 mol/L NaCl 溶液的主要步骤。',
      answer: '计算、称量、溶解、冷却、转移、洗涤、定容、摇匀。',
      analysis: '注意溶解后要冷却至室温，转移时用玻璃棒引流，洗涤液一并转入容量瓶。',
      source: '高考常考'
    }
  ],

  'iron-triangle': [
    {
      id: 'iron-triangle-4',
      type: 'fill',
      stem: '铁与稀硝酸反应，铁过量时最终主要生成____（填 Fe²⁺ 或 Fe³⁺）。',
      answer: 'Fe²⁺',
      accept: ['Fe2+', '亚铁离子'],
      analysis: '过量的 Fe 会把生成的 Fe³⁺ 还原为 Fe²⁺。',
      source: '高考真题改编'
    },
    {
      id: 'iron-triangle-5',
      type: 'judge',
      stem: 'Fe₃O₄ 是混合物。',
      answer: '错',
      analysis: 'Fe₃O₄ 是纯净物，可看作 FeO·Fe₂O₃，同时含 +2 和 +3 价铁。',
      source: '高考常考'
    },
    {
      id: 'iron-triangle-6',
      type: 'short',
      stem: '写出铁与少量稀硝酸反应的化学方程式。',
      answer: 'Fe + 4HNO₃(稀) = Fe(NO₃)₃ + NO↑ + 2H₂O',
      accept: [
        'Fe + 4HNO3 = Fe(NO3)3 + NO↑ + 2H2O',
        'Fe+4HNO3=Fe(NO3)3+NO+2H2O',
        'Fe + 4HNO3 = Fe(NO3)3 + NO + 2H2O'
      ],
      analysis: '硝酸过量时生成 Fe³⁺；若铁过量，则进一步生成 Fe²⁺。',
      source: '高考真题改编'
    }
  ],

  'iron-acid-base': [
    {
      id: 'iron-acid-base-4',
      type: 'fill',
      stem: '除去 FeCl₂ 溶液中混有的少量 FeCl₃，应加入____。',
      answer: '铁粉',
      accept: ['Fe', '过量铁粉', '过量Fe'],
      analysis: '铁粉把 Fe³⁺ 还原为 Fe²⁺，且不引入新杂质。',
      source: '高考常考'
    },
    {
      id: 'iron-acid-base-5',
      type: 'judge',
      stem: 'FeCl₃ 溶液与铜反应，说明 Fe³⁺ 的氧化性强于 Cu²⁺。',
      answer: '对',
      analysis: '2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺，氧化剂 Fe³⁺ 的氧化性强于氧化产物 Cu²⁺。',
      source: '高考常考'
    },
    {
      id: 'iron-acid-base-6',
      type: 'short',
      stem: '写出 Fe₂O₃ 与盐酸反应的离子方程式。',
      answer: 'Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O',
      analysis: 'Fe₂O₃ 是氧化物，不能拆；盐酸中的 H⁺ 参加反应。',
      source: '高考常考'
    }
  ],

  feoh2: [
    {
      id: 'feoh2-4',
      type: 'fill',
      stem: 'Fe(OH)₂ 在空气中被氧化，颜色最终变为____。',
      answer: '红褐色',
      accept: ['红褐色沉淀'],
      analysis: '白色 → 灰绿色 → 红褐色，最终生成 Fe(OH)₃。',
      source: '高考常考'
    },
    {
      id: 'feoh2-5',
      type: 'judge',
      stem: '检验 Fe²⁺ 时，可以直接向溶液中加入 KSCN 溶液。',
      answer: '错',
      analysis: 'Fe²⁺ 遇 KSCN 不变色。应先加 KSCN 排除 Fe³⁺，再加氯水氧化后变红。',
      source: '高考常考'
    },
    {
      id: 'feoh2-6',
      type: 'short',
      stem: '写出 Fe(OH)₂ 被氧气氧化的化学方程式。',
      answer: '4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃',
      analysis: 'Fe(OH)₂ 极易被空气中的 O₂ 氧化，制备时必须隔绝氧气。',
      source: '高考常考'
    }
  ],

  metals: [
    {
      id: 'metals-4',
      type: 'fill',
      stem: '合金的熔点一般比成分金属____。',
      answer: '低',
      analysis: '合金一般熔点低于各成分金属，硬度和强度一般大于成分金属。',
      source: '高考常考'
    },
    {
      id: 'metals-5',
      type: 'judge',
      stem: '铝既能与酸反应，也能与强碱反应。',
      answer: '对',
      analysis: '铝具有两性：2Al + 6H⁺ = 2Al³⁺ + 3H₂↑；2Al + 2OH⁻ + 2H₂O = 2AlO₂⁻ + 3H₂↑。',
      source: '高考常考'
    },
    {
      id: 'metals-6',
      type: 'short',
      stem: '写出铝与 Fe₂O₃ 发生铝热反应的化学方程式。',
      answer: '2Al + Fe₂O₃ =高温= 2Fe + Al₂O₃',
      analysis: '铝热反应放出大量热，可用于焊接钢轨、冶炼难熔金属。',
      source: '高考真题改编'
    }
  ],

  atom: [
    {
      id: 'atom-4',
      type: 'fill',
      stem: '核素 ²³Na 的中子数为____。',
      answer: '12',
      analysis: '中子数 = 质量数 - 质子数 = 23 - 11 = 12。',
      source: '教材改编'
    },
    {
      id: 'atom-5',
      type: 'judge',
      stem: '同位素是同一种元素的不同原子。',
      answer: '对',
      analysis: '同位素质子数相同、中子数不同，属于同一种元素的不同核素。',
      source: '高考常考'
    },
    {
      id: 'atom-6',
      type: 'single',
      stem: '下列各组微粒互为同素异形体的是：',
      options: ['O₂ 和 O₃', '¹H 和 ²H', 'H₂O 和 H₂O₂', 'Na 和 Na⁺'],
      answer: 'A',
      analysis: '同素异形体是同种元素形成的不同单质；¹H 和 ²H 是同位素。',
      source: '高考常考'
    }
  ],

  'periodic-law': [
    {
      id: 'periodic-law-4',
      type: 'fill',
      stem: '同周期元素从左到右，原子半径逐渐____。',
      answer: '减小',
      analysis: '核电荷数增大，对核外电子的吸引增强，原子半径减小。',
      source: '教材改编'
    },
    {
      id: 'periodic-law-5',
      type: 'judge',
      stem: '同主族元素从上到下，金属性逐渐减弱。',
      answer: '错',
      analysis: '同主族从上到下金属性逐渐增强，非金属性逐渐减弱。',
      source: '高考常考'
    },
    {
      id: 'periodic-law-6',
      type: 'short',
      stem: '比较 Na⁺、Mg²⁺、Al³⁺ 的半径大小，并说明理由。',
      answer:
        'Na⁺ > Mg²⁺ > Al³⁺。三种离子电子层结构相同，核电荷数越大，对电子的吸引越强，半径越小。',
      analysis: '比较离子半径时先看电子层数，电子层结构相同时再看核电荷数。',
      source: '高考常考'
    }
  ],

  bond: [
    {
      id: 'bond-4',
      type: 'fill',
      stem: 'NaCl 中存在的化学键是____。',
      answer: '离子键',
      analysis: 'NaCl 由 Na⁺ 和 Cl⁻ 通过静电作用结合，属于离子键。',
      source: '教材改编'
    },
    {
      id: 'bond-5',
      type: 'judge',
      stem: '共价化合物中一定不含离子键。',
      answer: '对',
      analysis: '共价化合物只含共价键；含离子键的化合物属于离子化合物。',
      source: '高考常考'
    },
    {
      id: 'bond-6',
      type: 'single',
      stem: '下列物质中，既含离子键又含共价键的是：',
      options: ['NaCl', 'H₂O', 'NaOH', 'HCl'],
      answer: 'C',
      analysis: 'NaOH 中 Na⁺ 与 OH⁻ 之间是离子键，O 与 H 之间是共价键。',
      source: '高考常考'
    }
  ]
}

import type { Exercise } from '../../core/types'

/** 扩充题库：多选、实验、计算与常考题型 */
export const exercisesMore: Record<string, Exercise[]> = {
  classification: [
    {
      id: 'classification-7',
      type: 'multiple',
      stem: '下列分散系中，能产生丁达尔效应的是：',
      options: ['豆浆', '食盐水', 'Fe(OH)₃ 胶体', '泥水'],
      answer: 'AC',
      analysis: '豆浆和 Fe(OH)₃ 胶体属于胶体；食盐水是溶液，泥水是浊液。',
      source: '高考常考',
      difficulty: 2
    },
    {
      id: 'classification-8',
      type: 'single',
      stem: '分离胶体和溶液常用的方法是：',
      options: ['过滤', '渗析', '蒸发', '分液'],
      answer: 'B',
      analysis: '胶体粒子不能透过半透膜，溶液中的小分子/离子可以，故用渗析。',
      difficulty: 2
    }
  ],

  ions: [
    {
      id: 'ions-9',
      type: 'fill',
      stem: '用盐酸除去铁锈（Fe₂O₃）的离子方程式为____。',
      answer: 'Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O',
      accept: ['Fe2O3+6H+=2Fe3++3H2O', 'Fe2O3 + 6H+ = 2Fe3+ + 3H2O'],
      analysis: 'Fe₂O₃ 是氧化物，不能拆；生成 Fe³⁺ 和水。',
      difficulty: 2
    },
    {
      id: 'ions-10',
      type: 'single',
      stem: '下列离子方程式书写正确的是：',
      options: [
        '铁与稀盐酸：2Fe + 6H⁺ = 2Fe³⁺ + 3H₂↑',
        '氢氧化钡与稀硫酸：Ba²⁺ + SO₄²⁻ = BaSO₄↓',
        '碳酸氢钠与盐酸：HCO₃⁻ + H⁺ = H₂O + CO₂↑',
        '碳酸钙与盐酸：CO₃²⁻ + 2H⁺ = CO₂↑ + H₂O'
      ],
      answer: 'C',
      analysis: 'A 应生成 Fe²⁺；B 漏了 H⁺ + OH⁻ = H₂O；D 中 CaCO₃ 不能拆。',
      difficulty: 2
    },
    {
      id: 'ions-11',
      type: 'judge',
      stem: '离子方程式 H⁺ + OH⁻ = H₂O 可以表示所有强酸与强碱之间的反应。',
      answer: '错',
      analysis: 'Ba(OH)₂ 与 H₂SO₄ 反应还会生成 BaSO₄ 沉淀，不能只用 H⁺ + OH⁻ = H₂O 表示。',
      difficulty: 2
    }
  ],

  redox: [
    {
      id: 'redox-9',
      type: 'multiple',
      stem: '关于氧化还原反应，下列说法正确的是：',
      options: [
        '氧化剂在反应中被还原',
        '还原剂在反应中失电子',
        '化合价升高的元素被还原',
        '氧化还原反应的本质是电子转移'
      ],
      answer: 'ABD',
      analysis: '化合价升高对应失电子、被氧化，C 错误。',
      difficulty: 2
    },
    {
      id: 'redox-10',
      type: 'single',
      stem: '配平 KClO₃ + HCl = KCl + Cl₂↑ + H₂O 后，HCl 的系数是：',
      options: ['2', '4', '6', '8'],
      answer: 'C',
      analysis: 'KClO₃ + 6HCl = KCl + 3Cl₂↑ + 3H₂O，HCl 系数为 6。',
      difficulty: 2
    },
    {
      id: 'redox-11',
      type: 'fill',
      stem: '在反应 Fe + CuSO₄ = FeSO₄ + Cu 中，还原剂是____。',
      answer: 'Fe',
      accept: ['铁'],
      analysis: 'Fe 由 0 价升高到 +2 价，失电子被氧化，作还原剂。',
      difficulty: 1
    }
  ],

  sodium: [
    {
      id: 'sodium-9',
      type: 'multiple',
      stem: '下列关于 Na₂O₂ 的说法正确的是：',
      options: [
        '氧元素的化合价为 -1',
        '属于碱性氧化物',
        '可作供氧剂',
        '2 mol Na₂O₂ 与水完全反应转移 2 mol 电子'
      ],
      answer: 'ACD',
      analysis: 'Na₂O₂ 不是碱性氧化物；其余说法正确。',
      source: '高考常考',
      difficulty: 2
    },
    {
      id: 'sodium-10',
      type: 'fill',
      stem: '观察钾的焰色时，需要透过____。',
      answer: '蓝色钴玻璃',
      accept: ['蓝色钴玻璃片', '钴玻璃'],
      analysis: '蓝色钴玻璃可滤去钠的黄光，便于观察钾的紫色。',
      difficulty: 1
    },
    {
      id: 'sodium-11',
      type: 'judge',
      stem: '焰色试验属于化学变化。',
      answer: '错',
      analysis: '焰色试验是元素灼烧时发射特定波长光，属于物理变化。',
      difficulty: 1
    }
  ],

  'sodium-amount': [
    {
      id: 'sodium-amount-10',
      type: 'multiple',
      stem: '关于 CO₂ 与 NaOH 溶液的反应，下列说法正确的是：',
      options: [
        'CO₂ 少量时主要生成 Na₂CO₃',
        'CO₂ 过量时主要生成 NaHCO₃',
        'n(CO₂) : n(NaOH) = 1 : 1 时只生成 NaHCO₃',
        'n(CO₂) : n(NaOH) 介于 1 : 2 和 1 : 1 之间时，两种盐都有'
      ],
      answer: 'ABCD',
      analysis: '少量 CO₂ 生成碳酸盐，过量生成碳酸氢盐，比例介于两者之间时两种产物共存。',
      difficulty: 3
    },
    {
      id: 'sodium-amount-11',
      type: 'fill',
      stem: '向 NaOH 溶液中通入 CO₂，若 n(CO₂) : n(NaOH) = 1 : 1.5，所得溶液中的溶质是____。',
      answer: 'Na₂CO₃和NaHCO₃',
      accept: ['Na2CO3和NaHCO3', 'Na2CO3、NaHCO3', '碳酸钠和碳酸氢钠'],
      analysis: '比例在 1:2 与 1:1 之间，说明同时生成 Na₂CO₃ 和 NaHCO₃。',
      difficulty: 3
    }
  ],

  chlorine: [
    {
      id: 'chlorine-9',
      type: 'multiple',
      stem: '新制氯水中含有的微粒包括：',
      options: ['Cl₂', 'HClO', 'H⁺', 'Cl⁻'],
      answer: 'ABCD',
      analysis: 'Cl₂ + H₂O ⇌ HCl + HClO，故四种微粒都存在。',
      difficulty: 2
    },
    {
      id: 'chlorine-10',
      type: 'fill',
      stem: '氯水使紫色石蕊溶液先变红后褪色，说明氯水中含有____和____。',
      answer: 'H⁺和HClO',
      accept: ['H+和HClO', 'H+、HClO', 'H⁺、HClO'],
      analysis: 'H⁺ 使石蕊变红，HClO 的强氧化性使红色褪去。',
      difficulty: 2
    },
    {
      id: 'chlorine-11',
      type: 'single',
      stem: '久置的氯水，其主要成分是：',
      options: ['Cl₂', 'HClO', '稀盐酸', 'NaClO'],
      answer: 'C',
      analysis: 'HClO 见光分解生成 HCl 和 O₂，久置氯水最终变为稀盐酸。',
      difficulty: 2
    }
  ],

  'chlorine-water': [
    {
      id: 'chlorine-water-1',
      type: 'multiple',
      stem: '久置氯水中，浓度明显减小的是：',
      options: ['Cl₂', 'HClO', 'H⁺', 'Cl⁻'],
      answer: 'AB',
      analysis: 'Cl₂ 不断反应、HClO 分解，二者浓度减小；H⁺、Cl⁻ 浓度增大。',
      difficulty: 2
    },
    {
      id: 'chlorine-water-2',
      type: 'judge',
      stem: '干燥的氯气能使干燥的有色布条褪色。',
      answer: '错',
      analysis: '干燥 Cl₂ 没有漂白性，需要生成 HClO 才能漂白。',
      difficulty: 1
    }
  ],

  'flame-test': [
    {
      id: 'flame-test-1',
      type: 'single',
      stem: '钠的焰色是：',
      options: ['黄色', '紫色', '绿色', '洋红色'],
      answer: 'A',
      analysis: '钠黄色，钾紫色（需蓝色钴玻璃）。',
      difficulty: 1
    },
    {
      id: 'flame-test-2',
      type: 'fill',
      stem: '焰色试验前，应用____洗涤铂丝并灼烧至无色。',
      answer: '稀盐酸',
      accept: ['盐酸'],
      analysis: '稀盐酸可除去铂丝上的杂质，灼烧至无色后再蘸取试样。',
      difficulty: 2
    },
    {
      id: 'flame-test-3',
      type: 'judge',
      stem: '焰色试验是物理变化。',
      answer: '对',
      analysis: '焰色试验没有生成新物质，属于物理变化。',
      difficulty: 1
    }
  ],

  mol: [
    {
      id: 'mol-9',
      type: 'multiple',
      stem: '设 NA 为阿伏加德罗常数的值，下列说法正确的是：',
      options: [
        '1 mol H₂O 中含 NA 个水分子',
        '1 mol O₂ 中含 2NA 个氧原子',
        '标准状况下 22.4 L H₂O 中含 NA 个水分子',
        '1 L 1 mol/L NaCl 溶液中含 NA 个 Na⁺'
      ],
      answer: 'ABD',
      analysis: '标准状况下水不是气体，C 错误。',
      difficulty: 3
    },
    {
      id: 'mol-10',
      type: 'fill',
      stem: '0.5 mol H₂SO₄ 的质量为____g。',
      answer: '49',
      analysis: 'm = n·M = 0.5 mol × 98 g/mol = 49 g。',
      difficulty: 2
    },
    {
      id: 'mol-11',
      type: 'single',
      stem: '配制一定物质的量浓度的溶液，定容时俯视刻度线，所配浓度会：',
      options: ['偏高', '偏低', '不变', '无法判断'],
      answer: 'A',
      analysis: '俯视导致加水不足，溶液体积偏小，浓度偏高。',
      difficulty: 2
    }
  ],

  'solution-prep': [
    {
      id: 'solution-prep-8',
      type: 'multiple',
      stem: '下列操作会导致所配溶液浓度偏高的是：',
      options: ['未洗涤烧杯和玻璃棒', '定容时俯视刻度线', '未冷却就定容', '容量瓶内有少量蒸馏水'],
      answer: 'BC',
      analysis: '未洗涤使溶质偏少，浓度偏低；容量瓶有水不影响结果。',
      difficulty: 2
    },
    {
      id: 'solution-prep-9',
      type: 'fill',
      stem: '定容时仰视刻度线，所配溶液浓度会____。',
      answer: '偏低',
      analysis: '仰视导致加水偏多，溶液体积偏大，浓度偏低。',
      difficulty: 2
    }
  ],

  'iron-triangle': [
    {
      id: 'iron-triangle-9',
      type: 'multiple',
      stem: '下列物质中，能与铁反应生成 Fe²⁺ 的是：',
      options: ['稀盐酸', 'Cl₂', 'CuSO₄ 溶液', '过量稀硝酸'],
      answer: 'AC',
      analysis: '稀盐酸、CuSO₄ 与 Fe 反应生成 Fe²⁺；Cl₂、过量稀硝酸把 Fe 氧化为 Fe³⁺。',
      difficulty: 3
    },
    {
      id: 'iron-triangle-10',
      type: 'fill',
      stem: 'Fe₃O₄ 与盐酸反应，生成的铁离子有____种价态。',
      answer: '2',
      accept: ['两'],
      analysis: 'Fe₃O₄ 可看作 FeO·Fe₂O₃，与酸反应生成 Fe²⁺ 和 Fe³⁺。',
      difficulty: 2
    },
    {
      id: 'iron-triangle-11',
      type: 'single',
      stem: '铁与稀硝酸反应，铁过量时最终主要生成：',
      options: ['Fe³⁺', 'Fe²⁺', 'Fe³⁺ 和 Fe²⁺ 各一半', '没有铁离子'],
      answer: 'B',
      analysis: '过量铁把 Fe³⁺ 还原为 Fe²⁺。',
      difficulty: 2
    }
  ],

  'iron-acid-base': [
    {
      id: 'iron-acid-base-8',
      type: 'multiple',
      stem: '下列离子方程式书写正确的是：',
      options: [
        'Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O',
        'Fe + 2H⁺ = Fe³⁺ + H₂↑',
        '2Fe³⁺ + Fe = 3Fe²⁺',
        'Fe(OH)₃ + 3H⁺ = Fe³⁺ + 3H₂O'
      ],
      answer: 'ACD',
      analysis: 'B 中铁与酸反应生成 Fe²⁺，错误。',
      difficulty: 2
    },
    {
      id: 'iron-acid-base-9',
      type: 'fill',
      stem: '除去 FeCl₃ 溶液中混有的少量 FeCl₂，应通入____。',
      answer: 'Cl₂',
      accept: ['氯气'],
      analysis: 'Cl₂ 把 Fe²⁺ 氧化为 Fe³⁺，不引入新杂质。',
      difficulty: 2
    },
    {
      id: 'iron-acid-base-10',
      type: 'single',
      stem: 'Fe³⁺ 与 I⁻ 反应的离子方程式是：',
      options: [
        'Fe³⁺ + I⁻ = Fe²⁺ + I',
        '2Fe³⁺ + 2I⁻ = 2Fe²⁺ + I₂',
        'Fe³⁺ + 3I⁻ = FeI₃',
        '2Fe³⁺ + I⁻ = 2Fe²⁺ + I⁺'
      ],
      answer: 'B',
      analysis: 'Fe³⁺ 氧化 I⁻ 生成 I₂，自身被还原为 Fe²⁺，按得失电子守恒配平。',
      difficulty: 3
    }
  ],

  feoh2: [
    {
      id: 'feoh2-8',
      type: 'multiple',
      stem: '制备 Fe(OH)₂ 时，能防止其被氧化的措施是：',
      options: ['煮沸蒸馏水', '液面覆盖植物油', '用长胶头滴管伸入液面下加碱', '充分振荡'],
      answer: 'ABC',
      analysis: '充分振荡会增大与空气接触，加速氧化。',
      difficulty: 2
    },
    {
      id: 'feoh2-9',
      type: 'fill',
      stem: 'Fe(OH)₂ 在空气中被氧化，颜色变化为白色 → ____ → 红褐色。',
      answer: '灰绿色',
      analysis: 'Fe(OH)₂ 白色，部分氧化呈灰绿色，最终生成红褐色 Fe(OH)₃。',
      difficulty: 1
    }
  ],

  metals: [
    {
      id: 'metals-8',
      type: 'multiple',
      stem: '关于合金，下列说法正确的是：',
      options: ['合金是混合物', '合金熔点一般低于成分金属', '合金硬度一般大于成分金属', '合金一定含非金属'],
      answer: 'ABC',
      analysis: '合金是混合物，一般熔点低、硬度大；不一定含非金属。',
      difficulty: 2
    },
    {
      id: 'metals-9',
      type: 'fill',
      stem: '铝热反应中，铝作____剂。',
      answer: '还原',
      accept: ['还原剂'],
      analysis: '铝夺取金属氧化物中的氧，把金属还原出来，铝作还原剂。',
      difficulty: 2
    }
  ],

  atom: [
    {
      id: 'atom-8',
      type: 'multiple',
      stem: '下列各组微粒互为同位素的是：',
      options: ['¹H 和 ²H', '¹⁶O 和 ¹⁸O', 'O₂ 和 O₃', 'H₂O 和 H₂O₂'],
      answer: 'AB',
      analysis: '同位素质子数相同、中子数不同；O₂ 与 O₃ 是同素异形体。',
      difficulty: 2
    },
    {
      id: 'atom-9',
      type: 'fill',
      stem: '质量数 = 质子数 + ____。',
      answer: '中子数',
      analysis: '质量数 A = Z + N，N 为中子数。',
      difficulty: 1
    }
  ],

  'periodic-law': [
    {
      id: 'periodic-law-8',
      type: 'multiple',
      stem: '下列事实能说明非金属性 Cl > S 的是：',
      options: [
        'HClO₄ 的酸性强于 H₂SO₄',
        'HCl 的稳定性强于 H₂S',
        'Cl₂ 能从 Na₂S 溶液中置换出 S',
        '原子半径 Cl < S'
      ],
      answer: 'ABC',
      analysis: '原子半径大小不能直接说明非金属性强弱。',
      difficulty: 2
    },
    {
      id: 'periodic-law-9',
      type: 'fill',
      stem: '同周期元素从左到右，原子半径逐渐____。',
      answer: '减小',
      analysis: '核电荷数增大，对电子吸引增强，半径减小。',
      difficulty: 1
    }
  ],

  bond: [
    {
      id: 'bond-8',
      type: 'multiple',
      stem: '下列物质中，含有共价键的是：',
      options: ['NaCl', 'HCl', 'NaOH', 'Na₂O₂'],
      answer: 'BCD',
      analysis: 'NaCl 只含离子键；HCl、NaOH、Na₂O₂ 中都含共价键。',
      difficulty: 2
    },
    {
      id: 'bond-9',
      type: 'fill',
      stem: '离子化合物中可能含有____键。',
      answer: '共价',
      accept: ['共价键'],
      analysis: '如 NaOH、Na₂O₂、NH₄Cl 中既有离子键又有共价键。',
      difficulty: 2
    }
  ],

  'iron-experiment': [
    {
      id: 'iron-experiment-1',
      type: 'single',
      stem: '检验某溶液中是否含有 Fe²⁺，正确的操作顺序是：',
      options: [
        '先加 KSCN 溶液，不变色，再加氯水',
        '先加氯水，再加 KSCN 溶液',
        '先加 NaOH 溶液，再加 KSCN',
        '只加 KSCN 溶液'
      ],
      answer: 'A',
      analysis: '先加 KSCN 排除 Fe³⁺；不变色说明无 Fe³⁺，再加氯水氧化 Fe²⁺，变红即可证明。',
      difficulty: 2
    },
    {
      id: 'iron-experiment-2',
      type: 'fill',
      stem: '铁与水蒸气在高温下反应，生成____和 H₂。',
      answer: 'Fe₃O₄',
      accept: ['Fe3O4', '四氧化三铁'],
      analysis: '3Fe + 4H₂O(g) =高温= Fe₃O₄ + 4H₂。',
      difficulty: 2
    },
    {
      id: 'iron-experiment-3',
      type: 'multiple',
      stem: '制备 Fe(OH)₂ 时，防止其被氧化的措施有：',
      options: ['煮沸蒸馏水', '液面覆盖植物油', '用长胶头滴管伸入液面下加碱', '充分振荡'],
      answer: 'ABC',
      analysis: '充分振荡会增大与空气接触，加速氧化。',
      difficulty: 2
    },
    {
      id: 'iron-experiment-4',
      type: 'single',
      stem: '把铁片放入 CuSO₄ 溶液中，观察到的现象是：',
      options: [
        '铁片表面析出红色固体，溶液由蓝色变浅绿色',
        '铁片表面析出银白色固体，溶液由浅绿色变蓝色',
        '无明显现象',
        '产生大量气泡'
      ],
      answer: 'A',
      analysis: 'Fe + CuSO₄ = FeSO₄ + Cu，析出红色铜，Fe²⁺ 溶液呈浅绿色。',
      difficulty: 1
    },
    {
      id: 'iron-experiment-5',
      type: 'judge',
      stem: '检验 Fe²⁺ 时，可以直接向溶液中加入 KSCN 溶液。',
      answer: '错',
      analysis: 'Fe²⁺ 遇 KSCN 不变色，必须先排除 Fe³⁺，再加氧化剂。',
      difficulty: 1
    },
    {
      id: 'iron-experiment-6',
      type: 'fill',
      stem: 'Fe(OH)₂ 在空气中被氧化，颜色变化为白色 → ____ → 红褐色。',
      answer: '灰绿色',
      analysis: 'Fe(OH)₂ 白色，部分氧化呈灰绿色，最终生成红褐色 Fe(OH)₃。',
      difficulty: 1
    }
  ]
}

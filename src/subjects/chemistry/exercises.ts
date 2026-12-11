import type { Exercise } from '../../core/types'

/** 按 lessonId 组织的随堂练习 */
export const exercises: Record<string, Exercise[]> = {
  classification: [
    {
      id: 'classification-1',
      type: 'single',
      stem: '下列分散系中，能产生丁达尔效应的是：',
      options: ['食盐水', 'Fe(OH)₃ 胶体', '泥水', '蔗糖溶液'],
      answer: 'B',
      analysis: '丁达尔效应是胶体的特征性质；溶液分散质粒子小于 1 nm，浊液大于 100 nm，均不产生明显光路。'
    },
    {
      id: 'classification-2',
      type: 'single',
      stem: '实验室制备 Fe(OH)₃ 胶体，正确的操作是：',
      options: [
        '向 NaOH 溶液中滴加 FeCl₃ 溶液',
        '向沸水中滴加饱和 FeCl₃ 溶液，继续煮沸至红褐色',
        '向冷水中滴加 FeCl₃ 溶液',
        '加热 Fe(OH)₃ 沉淀'
      ],
      answer: 'B',
      analysis: '必须用饱和 FeCl₃ 溶液滴入沸水，继续煮沸至红褐色后立即停止加热，防止胶体聚沉。'
    },
    {
      id: 'classification-3',
      type: 'single',
      stem: '下列基本反应类型中，一定属于氧化还原反应的是：',
      options: ['化合反应', '分解反应', '置换反应', '复分解反应'],
      answer: 'C',
      analysis: '置换反应中一定有单质参加和生成，元素化合价必然发生变化；复分解反应一定不是氧化还原反应；化合、分解反应则不一定。'
    }
  ],

  ions: [
    {
      id: 'ions-1',
      type: 'single',
      stem: '下列物质中，属于电解质的是：',
      options: ['铜', '盐酸', 'NaCl', '蔗糖'],
      answer: 'C',
      analysis: '电解质必须是化合物。铜是单质，盐酸是混合物，蔗糖是非电解质，NaCl 是电解质。'
    },
    {
      id: 'ions-2',
      type: 'single',
      stem: '下列离子方程式书写正确的是：',
      options: [
        'CaCO₃ 与盐酸：CO₃²⁻ + 2H⁺ = CO₂↑ + H₂O',
        '铁与稀盐酸：2Fe + 6H⁺ = 2Fe³⁺ + 3H₂↑',
        '氢氧化钡与稀硫酸：Ba²⁺ + SO₄²⁻ = BaSO₄↓',
        '盐酸与氢氧化钠：H⁺ + OH⁻ = H₂O'
      ],
      answer: 'D',
      analysis: 'A 中 CaCO₃ 难溶，不能拆；B 中铁与稀盐酸生成 Fe²⁺；C 还漏掉了 H⁺ + OH⁻ = H₂O。'
    },
    {
      id: 'ions-3',
      type: 'single',
      stem: '在无色透明溶液中，能大量共存的一组离子是：',
      options: [
        'Cu²⁺、K⁺、SO₄²⁻、Cl⁻',
        'Fe³⁺、Na⁺、Cl⁻、I⁻',
        'K⁺、Na⁺、NO₃⁻、SO₄²⁻',
        'H⁺、Na⁺、CO₃²⁻、Cl⁻'
      ],
      answer: 'C',
      analysis: 'A 中 Cu²⁺ 显蓝色；B 中 Fe³⁺ 能氧化 I⁻；D 中 H⁺ 与 CO₃²⁻ 反应生成 CO₂。'
    }
  ],

  redox: [
    {
      id: 'redox-1',
      type: 'single',
      stem: '氧化还原反应的本质是：',
      options: ['化合价升降', '电子转移', '有氧气参加', '有单质生成'],
      answer: 'B',
      analysis: '化合价升降是氧化还原反应的特征，电子转移才是本质。'
    },
    {
      id: 'redox-2',
      type: 'single',
      stem: '在反应 2FeCl₃ + Cu = 2FeCl₂ + CuCl₂ 中，还原剂是：',
      options: ['FeCl₃', 'Cu', 'FeCl₂', 'CuCl₂'],
      answer: 'B',
      analysis: 'Cu 的化合价由 0 升高到 +2，失电子被氧化，作还原剂；Fe³⁺ 得电子被还原，FeCl₃ 作氧化剂。'
    },
    {
      id: 'redox-3',
      type: 'single',
      stem: '下列物质中，硫元素只能被氧化的是：',
      options: ['H₂S', 'SO₂', 'H₂SO₄', 'S'],
      answer: 'A',
      analysis: 'H₂S 中硫为 -2 价，是最低价，只能升高被氧化；H₂SO₄ 中硫为 +6 价，只能被还原；SO₂ 和 S 中硫为中间价，既可被氧化也可被还原。'
    }
  ],

  sodium: [
    {
      id: 'sodium-1',
      type: 'single',
      stem: '金属钠应保存在：',
      options: ['水中', '煤油中', '空气中', '酒精中'],
      answer: 'B',
      analysis: '钠极易与水和氧气反应，需隔绝空气和水保存。煤油不与钠反应且密度比钠小，能覆盖在钠表面。'
    },
    {
      id: 'sodium-2',
      type: 'single',
      stem: 'Na₂O₂ 中氧元素的化合价是：',
      options: ['-2', '-1', '0', '+1'],
      answer: 'B',
      analysis: 'Na₂O₂ 中钠为 +1 价，根据化合物中化合价代数和为零，氧为 -1 价。'
    },
    {
      id: 'sodium-3',
      type: 'single',
      stem: '鉴别 Na₂CO₃ 和 NaHCO₃ 固体，最简便的方法是：',
      options: ['加水', '加热', '加盐酸', '焰色试验'],
      answer: 'B',
      analysis: 'NaHCO₃ 受热分解产生 CO₂，能使澄清石灰水变浑浊，Na₂CO₃ 受热稳定不分解，加热法最简便。'
    }
  ],

  chlorine: [
    {
      id: 'chlorine-1',
      type: 'single',
      stem: '下列物质中，具有漂白性的是：',
      options: ['干燥的 Cl₂', 'HClO', 'NaCl', 'HCl'],
      answer: 'B',
      analysis: '干燥的 Cl₂ 没有漂白性，真正起漂白作用的是 Cl₂ 与水反应生成的 HClO。'
    },
    {
      id: 'chlorine-2',
      type: 'single',
      stem: '实验室制取 Cl₂ 时，除去 Cl₂ 中混有的 HCl，应选用的试剂是：',
      options: ['NaOH 溶液', '饱和食盐水', '浓硫酸', 'Na₂CO₃ 溶液'],
      answer: 'B',
      analysis: '饱和食盐水能吸收 HCl 而 Cl₂ 溶解很少；NaOH 和 Na₂CO₃ 都会与 Cl₂ 反应；浓硫酸用于干燥，不除 HCl。'
    },
    {
      id: 'chlorine-3',
      type: 'single',
      stem: '检验溶液中是否含有 Cl⁻，应加入的试剂是：',
      options: ['AgNO₃ 溶液和稀硝酸', 'BaCl₂ 溶液', 'NaOH 溶液', 'KSCN 溶液'],
      answer: 'A',
      analysis: 'Cl⁻ 与 Ag⁺ 生成不溶于稀硝酸的白色沉淀 AgCl；加稀硝酸可排除 CO₃²⁻ 等干扰。'
    }
  ],

  mol: [
    {
      id: 'mol-1',
      type: 'single',
      stem: '标准状况下，1 mol 任何气体的体积约为：',
      options: ['1 L', '22.4 L', '24 L', '取决于气体种类'],
      answer: 'B',
      analysis: '标准状况（0 ℃、101 kPa）下，气体摩尔体积约为 22.4 L/mol，与气体种类无关。'
    },
    {
      id: 'mol-2',
      type: 'single',
      stem: '1 mol/L Na₂SO₄ 溶液中，Na⁺ 的物质的量浓度是：',
      options: ['0.5 mol/L', '1 mol/L', '2 mol/L', '3 mol/L'],
      answer: 'C',
      analysis: '1 mol Na₂SO₄ 电离出 2 mol Na⁺，故 c(Na⁺) = 2 mol/L。'
    },
    {
      id: 'mol-3',
      type: 'single',
      stem: '配制 100 mL 1.00 mol/L NaCl 溶液，需要 NaCl 的质量是：',
      options: ['5.85 g', '58.5 g', '0.585 g', '11.7 g'],
      answer: 'A',
      analysis: 'm = c·V·M = 1.00 mol/L × 0.100 L × 58.5 g/mol = 5.85 g。'
    }
  ],

  'solution-prep': [
    {
      id: 'solution-prep-1',
      type: 'single',
      stem: '配制一定物质的量浓度的溶液，定容时应使用：',
      options: ['量筒', '胶头滴管', '玻璃棒', '漏斗'],
      answer: 'B',
      analysis: '定容时先加水至刻度线 1~2 cm 处，再改用胶头滴管逐滴加入，至凹液面最低处与刻度线相切。'
    },
    {
      id: 'solution-prep-2',
      type: 'single',
      stem: '定容时俯视刻度线，所配溶液的浓度会：',
      options: ['偏高', '偏低', '不变', '无法判断'],
      answer: 'A',
      analysis: '俯视时液面看起来已达到刻度，实际加水不足，溶液体积偏小，由 c = n/V 可知浓度偏高。'
    },
    {
      id: 'solution-prep-3',
      type: 'single',
      stem: '下列操作会导致所配溶液浓度偏低的是：',
      options: ['未洗涤烧杯和玻璃棒', '定容时俯视刻度线', '未冷却就定容', '容量瓶内有少量蒸馏水'],
      answer: 'A',
      analysis: '未洗涤会使溶质损失，n 偏小，浓度偏低；B、C 会使 V 偏小，浓度偏高；D 不影响结果。'
    }
  ],

  'iron-triangle': [
    {
      id: 'iron-triangle-1',
      type: 'single',
      stem: '铁与稀硝酸反应，若铁过量，最终溶液中的主要阳离子是：',
      options: ['Fe³⁺', 'Fe²⁺', 'Fe³⁺ 和 Fe²⁺ 各一半', '没有铁离子'],
      answer: 'B',
      analysis: '铁过量时，生成的 Fe³⁺ 会被过量的铁还原为 Fe²⁺，最终主要产物为 Fe(NO₃)₂。'
    },
    {
      id: 'iron-triangle-2',
      type: 'single',
      stem: '下列物质中，不能由单质直接化合得到的是：',
      options: ['FeCl₃', 'FeCl₂', 'CuCl₂', 'NaCl'],
      answer: 'B',
      analysis: '铁与氯气反应生成 FeCl₃，不能直接生成 FeCl₂；FeCl₂ 需由铁与盐酸反应等途径制得。'
    },
    {
      id: 'iron-triangle-3',
      type: 'single',
      stem: 'Fe₃O₄ 与盐酸反应，生成的铁离子是：',
      options: ['只有 Fe³⁺', '只有 Fe²⁺', 'Fe²⁺ 和 Fe³⁺', '都不生成'],
      answer: 'C',
      analysis: 'Fe₃O₄ 可看作 FeO·Fe₂O₃，与盐酸反应生成 FeCl₂ 和 FeCl₃，两种价态的铁离子都有。'
    }
  ],

  'iron-acid-base': [
    {
      id: 'iron-acid-base-1',
      type: 'single',
      stem: '除去 FeCl₂ 溶液中混有的少量 FeCl₃，应加入：',
      options: ['铁粉', '氯水', 'NaOH 溶液', '铜粉'],
      answer: 'A',
      analysis: '加入铁粉可将 Fe³⁺ 还原为 Fe²⁺，且不引入新杂质；氯水会把 Fe²⁺ 氧化，NaOH 会生成沉淀，铜粉会引入 Cu²⁺。'
    },
    {
      id: 'iron-acid-base-2',
      type: 'single',
      stem: '下列离子方程式书写正确的是：',
      options: [
        'Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O',
        'Fe + 2H⁺ = Fe³⁺ + H₂↑',
        '2Fe³⁺ + Fe = 2Fe²⁺',
        'Fe(OH)₃ + 3H⁺ = Fe³⁺ + H₂O'
      ],
      answer: 'A',
      analysis: 'B 中铁与酸生成 Fe²⁺；C 电荷不守恒，应为 2Fe³⁺ + Fe = 3Fe²⁺；D 中水的系数错误，应为 3H₂O。'
    },
    {
      id: 'iron-acid-base-3',
      type: 'single',
      stem: 'FeCl₃ 溶液与铜反应的离子方程式是：',
      options: [
        '2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺',
        'Fe³⁺ + Cu = Fe²⁺ + Cu²⁺',
        '2Fe³⁺ + 3Cu = 2Fe + 3Cu²⁺',
        'Fe³⁺ + Cu²⁺ = Fe²⁺ + Cu'
      ],
      answer: 'A',
      analysis: 'Fe³⁺ 将 Cu 氧化为 Cu²⁺，自身被还原为 Fe²⁺，根据得失电子守恒配平为 2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺。'
    }
  ],

  feoh2: [
    {
      id: 'feoh2-1',
      type: 'single',
      stem: 'Fe(OH)₂ 在空气中被氧化，颜色变化是：',
      options: [
        '白色 → 灰绿色 → 红褐色',
        '红褐色 → 灰绿色 → 白色',
        '白色 → 蓝色 → 黑色',
        '黄色 → 绿色 → 白色'
      ],
      answer: 'A',
      analysis: 'Fe(OH)₂ 为白色，被氧气氧化时先变灰绿色，最终生成红褐色的 Fe(OH)₃。'
    },
    {
      id: 'feoh2-2',
      type: 'single',
      stem: '检验溶液中是否含有 Fe²⁺，正确的操作是：',
      options: [
        '直接加 KSCN 溶液',
        '先加 KSCN 溶液不变色，再加氯水',
        '直接加 NaOH 溶液',
        '加 BaCl₂ 溶液'
      ],
      answer: 'B',
      analysis: 'Fe²⁺ 遇 KSCN 不变色。先加 KSCN 排除 Fe³⁺ 干扰，再加氯水把 Fe²⁺ 氧化为 Fe³⁺，溶液变血红色即可证明。'
    },
    {
      id: 'feoh2-3',
      type: 'single',
      stem: '制备 Fe(OH)₂ 时，下列措施不能防止其被氧化的是：',
      options: [
        '煮沸蒸馏水',
        '液面覆盖植物油',
        '用长胶头滴管伸入液面下加碱',
        '充分振荡使其与空气接触'
      ],
      answer: 'D',
      analysis: '充分振荡会增大与空气的接触，加速 Fe(OH)₂ 被氧化；其余三项都是隔绝氧气的措施。'
    }
  ],

  metals: [
    {
      id: 'metals-1',
      type: 'single',
      stem: '下列关于合金的说法正确的是：',
      options: [
        '合金一定是化合物',
        '合金的熔点一般高于成分金属',
        '合金的硬度一般大于成分金属',
        '合金中不含金属'
      ],
      answer: 'C',
      analysis: '合金是混合物；一般熔点低于成分金属、硬度和强度大于成分金属。'
    },
    {
      id: 'metals-2',
      type: 'single',
      stem: '铝与氢氧化钠溶液反应，生成的气体是：',
      options: ['O₂', 'H₂', 'Cl₂', 'CO₂'],
      answer: 'B',
      analysis: '2Al + 2NaOH + 2H₂O = 2NaAlO₂ + 3H₂↑，铝体现两性，与强碱反应放出氢气。'
    },
    {
      id: 'metals-3',
      type: 'single',
      stem: '铝热反应常用于：',
      options: ['焊接钢轨', '制取氧气', '软化硬水', '漂白织物'],
      answer: 'A',
      analysis: '铝热反应放出大量热，可用于焊接钢轨、冶炼难熔金属，如 2Al + Fe₂O₃ =高温= 2Fe + Al₂O₃。'
    }
  ],

  atom: [
    {
      id: 'atom-1',
      type: 'single',
      stem: '下列各组微粒互为同位素的是：',
      options: ['O₂ 和 O₃', '¹H 和 ²H', 'H₂O 和 H₂O₂', 'Na 和 Na⁺'],
      answer: 'B',
      analysis: '同位素是质子数相同、中子数不同的同一元素的不同原子。¹H 和 ²H 符合；O₂ 与 O₃ 是同素异形体。'
    },
    {
      id: 'atom-2',
      type: 'single',
      stem: '核素 ²³Na 中，中子数为：',
      options: ['11', '12', '23', '34'],
      answer: 'B',
      analysis: '钠的质子数为 11，中子数 = 质量数 - 质子数 = 23 - 11 = 12。'
    },
    {
      id: 'atom-3',
      type: 'single',
      stem: '元素周期表中，周期数等于：',
      options: ['最外层电子数', '电子层数', '质子数', '中子数'],
      answer: 'B',
      analysis: '周期数 = 电子层数；主族序数 = 最外层电子数。'
    }
  ],

  'periodic-law': [
    {
      id: 'periodic-law-1',
      type: 'single',
      stem: '同周期元素从左到右，原子半径的变化是：',
      options: ['增大', '减小', '不变', '先增大后减小'],
      answer: 'B',
      analysis: '同周期从左到右，核电荷数增大，对核外电子的吸引增强，原子半径逐渐减小。'
    },
    {
      id: 'periodic-law-2',
      type: 'single',
      stem: '下列元素中，金属性最强的是：',
      options: ['Na', 'Mg', 'Al', 'Si'],
      answer: 'A',
      analysis: 'Na、Mg、Al、Si 同处第三周期，从左到右金属性减弱，Na 最靠左，金属性最强。'
    },
    {
      id: 'periodic-law-3',
      type: 'single',
      stem: '下列离子中，半径最小的是：',
      options: ['Na⁺', 'Mg²⁺', 'Al³⁺', 'F⁻'],
      answer: 'C',
      analysis: '四种离子电子层结构相同，核电荷数越大，对电子吸引越强，半径越小。Al³⁺ 核电荷数最大，半径最小。'
    }
  ],

  bond: [
    {
      id: 'bond-1',
      type: 'single',
      stem: '下列物质中，只含共价键的是：',
      options: ['NaCl', 'HCl', 'NaOH', 'Na₂O₂'],
      answer: 'B',
      analysis: 'HCl 只含 H—Cl 共价键；NaCl 只含离子键；NaOH 含离子键和共价键；Na₂O₂ 含离子键和非极性共价键。'
    },
    {
      id: 'bond-2',
      type: 'single',
      stem: '下列物质中，属于离子化合物的是：',
      options: ['H₂O', 'CO₂', 'NaCl', 'HCl'],
      answer: 'C',
      analysis: 'NaCl 由 Na⁺ 和 Cl⁻ 通过离子键结合，是离子化合物；其余均为共价化合物。'
    },
    {
      id: 'bond-3',
      type: 'single',
      stem: '化学反应的实质是：',
      options: ['分子间作用力变化', '旧键断裂、新键形成', '颜色变化', '状态变化'],
      answer: 'B',
      analysis: '化学反应的实质是旧化学键断裂、新化学键形成，伴随能量变化。'
    }
  ]
}

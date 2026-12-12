import type { Exercise } from '../../core/types'

/** 每章单元过关练习，按 chapterId 组织 */
export const chapterExercises: Record<string, Exercise[]> = {
  ch1: [
    {
      id: 'ch1-u1',
      type: 'single',
      stem: '下列分散系中，能产生丁达尔效应的是：',
      options: ['食盐水', 'Fe(OH)₃ 胶体', '泥水', '蔗糖溶液'],
      answer: 'B',
      analysis: '丁达尔效应是胶体的特征性质。'
    },
    {
      id: 'ch1-u2',
      type: 'single',
      stem: '下列物质中，属于电解质的是：',
      options: ['铜', '盐酸', 'NaCl', '蔗糖'],
      answer: 'C',
      analysis: '电解质必须是化合物；铜是单质，盐酸是混合物，蔗糖是非电解质。'
    },
    {
      id: 'ch1-u3',
      type: 'single',
      stem: '下列离子方程式书写正确的是：',
      options: [
        '铁与稀盐酸：2Fe + 6H⁺ = 2Fe³⁺ + 3H₂↑',
        '碳酸钙与盐酸：CO₃²⁻ + 2H⁺ = CO₂↑ + H₂O',
        '氢氧化钡与稀硫酸：Ba²⁺ + SO₄²⁻ = BaSO₄↓',
        '盐酸与氢氧化钠：H⁺ + OH⁻ = H₂O'
      ],
      answer: 'D',
      analysis: 'A 应生成 Fe²⁺；B 中 CaCO₃ 不能拆；C 还漏了 H⁺ + OH⁻ = H₂O。'
    },
    {
      id: 'ch1-u4',
      type: 'single',
      stem: '在无色透明溶液中，能大量共存的一组离子是：',
      options: [
        'Cu²⁺、K⁺、SO₄²⁻、Cl⁻',
        'Fe³⁺、Na⁺、Cl⁻、I⁻',
        'K⁺、Na⁺、NO₃⁻、SO₄²⁻',
        'H⁺、Na⁺、CO₃²⁻、Cl⁻'
      ],
      answer: 'C',
      analysis: 'A 中 Cu²⁺ 显蓝色；B 中 Fe³⁺ 氧化 I⁻；D 中 H⁺ 与 CO₃²⁻ 反应。'
    },
    {
      id: 'ch1-u5',
      type: 'judge',
      stem: '氧化还原反应的本质是电子转移。',
      answer: '对',
      analysis: '化合价升降是特征，电子转移是本质。'
    },
    {
      id: 'ch1-u6',
      type: 'fill',
      stem: '在反应 2FeCl₃ + Cu = 2FeCl₂ + CuCl₂ 中，还原剂是____。',
      answer: 'Cu',
      accept: ['铜'],
      analysis: 'Cu 由 0 价升高到 +2 价，失电子被氧化，作还原剂。'
    },
    {
      id: 'ch1-u7',
      type: 'single',
      stem: '下列氧化性顺序正确的是：',
      options: [
        'Cl₂ > Br₂ > Fe³⁺ > I₂',
        'I₂ > Fe³⁺ > Br₂ > Cl₂',
        'Fe³⁺ > Cl₂ > Br₂ > I₂',
        'Br₂ > Cl₂ > I₂ > Fe³⁺'
      ],
      answer: 'A',
      analysis: '常见氧化性顺序：Cl₂ > Br₂ > Fe³⁺ > I₂ > S。'
    },
    {
      id: 'ch1-u8',
      type: 'short',
      stem: '用文字描述 Fe + CuSO₄ = FeSO₄ + Cu 中电子转移的方向和数目。',
      answer: 'Fe 失 2e⁻，化合价由 0 升高到 +2，被氧化；Cu²⁺ 得 2e⁻，化合价由 +2 降低到 0，被还原。',
      analysis: '电子从 Fe 转移给 Cu²⁺，转移总数为 2。'
    },
    {
      id: 'ch1-u9',
      type: 'fill',
      stem: '制备 Fe(OH)₃ 胶体时，应向沸水中滴加____溶液。',
      answer: '饱和FeCl₃',
      accept: ['饱和氯化铁', '饱和FeCl3', '饱和FeCl₃溶液', '饱和氯化铁溶液'],
      analysis: '滴入沸水后继续煮沸至红褐色，立即停止加热。'
    },
    {
      id: 'ch1-u10',
      type: 'judge',
      stem: '置换反应一定是氧化还原反应。',
      answer: '对',
      analysis: '置换反应中一定有单质参加和生成，化合价必然变化。'
    },
    {
      id: 'ch1-u11',
      type: 'single',
      stem: '下列基本反应类型中，一定属于氧化还原反应的是：',
      options: ['化合反应', '分解反应', '置换反应', '复分解反应'],
      answer: 'C',
      analysis: '置换反应中一定有单质参加和生成，化合价必然变化。'
    }
  ],

  ch2: [
    {
      id: 'ch2-u1',
      type: 'single',
      stem: 'Na₂O₂ 中氧元素的化合价是：',
      options: ['-2', '-1', '0', '+1'],
      answer: 'B',
      analysis: 'Na 为 +1 价，两个氧共 -2 价，每个氧为 -1 价。'
    },
    {
      id: 'ch2-u2',
      type: 'single',
      stem: '鉴别 Na₂CO₃ 和 NaHCO₃ 固体，最简便的方法是：',
      options: ['加水', '加热', '加盐酸', '焰色试验'],
      answer: 'B',
      analysis: 'NaHCO₃ 受热分解产生 CO₂，Na₂CO₃ 稳定。'
    },
    {
      id: 'ch2-u3',
      type: 'fill',
      stem: '钠与水反应的现象可概括为____。',
      answer: '浮、熔、游、响、红',
      accept: ['浮熔游响红', '浮熔游响红'],
      analysis: '密度小、熔点低、反应放热、生成气体、生成 NaOH 使酚酞变红。'
    },
    {
      id: 'ch2-u4',
      type: 'single',
      stem: '下列物质中，具有漂白性的是：',
      options: ['干燥的 Cl₂', 'HClO', 'NaCl', 'HCl'],
      answer: 'B',
      analysis: '真正起漂白作用的是 HClO，干燥 Cl₂ 不漂白。'
    },
    {
      id: 'ch2-u5',
      type: 'single',
      stem: '实验室制取 Cl₂ 时，除去混有的 HCl 应选用：',
      options: ['NaOH 溶液', '饱和食盐水', '浓硫酸', 'Na₂CO₃ 溶液'],
      answer: 'B',
      analysis: '饱和食盐水吸收 HCl，Cl₂ 溶解很少。'
    },
    {
      id: 'ch2-u6',
      type: 'fill',
      stem: '标准状况下，1 mol 任何气体的体积约为____L。',
      answer: '22.4',
      analysis: '标准状况下气体摩尔体积约为 22.4 L/mol。'
    },
    {
      id: 'ch2-u7',
      type: 'single',
      stem: '1 mol/L Na₂SO₄ 溶液中，Na⁺ 的物质的量浓度是：',
      options: ['0.5 mol/L', '1 mol/L', '2 mol/L', '3 mol/L'],
      answer: 'C',
      analysis: '1 mol Na₂SO₄ 电离出 2 mol Na⁺。'
    },
    {
      id: 'ch2-u8',
      type: 'short',
      stem: '简述配制 100 mL 1.00 mol/L NaCl 溶液的主要步骤。',
      answer: '计算、称量、溶解、冷却、转移、洗涤、定容、摇匀。',
      analysis: '注意冷却至室温、玻璃棒引流、洗涤液一并转入。'
    },
    {
      id: 'ch2-u9',
      type: 'judge',
      stem: '干燥的氯气能使干燥的有色布条褪色。',
      answer: '错',
      analysis: '干燥 Cl₂ 没有漂白性，需要生成 HClO。'
    },
    {
      id: 'ch2-u10',
      type: 'fill',
      stem: '向 NaOH 溶液中通入过量 CO₂，反应的离子方程式为____。',
      answer: 'CO₂ + OH⁻ = HCO₃⁻',
      accept: ['CO2+OH-=HCO3-', 'CO2 + OH- = HCO3-'],
      analysis: 'CO₂ 过量时最终生成碳酸氢盐。'
    },
    {
      id: 'ch2-u11',
      type: 'single',
      stem: '新制氯水使紫色石蕊溶液先变红后褪色，说明氯水中含有：',
      options: ['Cl₂ 和 HCl', 'H⁺ 和 HClO', 'Na⁺ 和 Cl⁻', 'HClO 和 ClO⁻'],
      answer: 'B',
      analysis: 'H⁺ 使石蕊变红，HClO 的强氧化性使红色褪去。'
    }
  ],

  ch3: [
    {
      id: 'ch3-u1',
      type: 'single',
      stem: '铁与稀硝酸反应，铁过量时最终主要生成：',
      options: ['Fe³⁺', 'Fe²⁺', 'Fe³⁺ 和 Fe²⁺ 各一半', '没有铁离子'],
      answer: 'B',
      analysis: '过量铁把 Fe³⁺ 还原为 Fe²⁺。'
    },
    {
      id: 'ch3-u2',
      type: 'single',
      stem: '下列物质中，不能由单质直接化合得到的是：',
      options: ['FeCl₃', 'FeCl₂', 'CuCl₂', 'NaCl'],
      answer: 'B',
      analysis: 'Fe 与 Cl₂ 反应生成 FeCl₃，不能直接生成 FeCl₂。'
    },
    {
      id: 'ch3-u3',
      type: 'single',
      stem: '检验溶液中是否含有 Fe³⁺，应加入的试剂是：',
      options: ['KSCN 溶液', 'NaOH 溶液', 'BaCl₂ 溶液', '氯水'],
      answer: 'A',
      analysis: 'Fe³⁺ 遇 KSCN 变血红色。'
    },
    {
      id: 'ch3-u4',
      type: 'fill',
      stem: 'Fe(OH)₂ 在空气中被氧化，颜色最终变为____。',
      answer: '红褐色',
      accept: ['红褐色沉淀'],
      analysis: '白色 → 灰绿色 → 红褐色，最终生成 Fe(OH)₃。'
    },
    {
      id: 'ch3-u5',
      type: 'judge',
      stem: 'Fe₃O₄ 是混合物。',
      answer: '错',
      analysis: 'Fe₃O₄ 是纯净物，可看作 FeO·Fe₂O₃。'
    },
    {
      id: 'ch3-u6',
      type: 'single',
      stem: '除去 FeCl₂ 溶液中混有的少量 FeCl₃，应加入：',
      options: ['铁粉', '氯水', 'NaOH 溶液', '铜粉'],
      answer: 'A',
      analysis: '铁粉把 Fe³⁺ 还原为 Fe²⁺，不引入新杂质。'
    },
    {
      id: 'ch3-u7',
      type: 'short',
      stem: '写出 Fe₂O₃ 与盐酸反应的离子方程式。',
      answer: 'Fe₂O₃ + 6H⁺ = 2Fe³⁺ + 3H₂O',
      analysis: 'Fe₂O₃ 是氧化物，不能拆。'
    },
    {
      id: 'ch3-u8',
      type: 'single',
      stem: '铝与氢氧化钠溶液反应生成的气体是：',
      options: ['O₂', 'H₂', 'Cl₂', 'CO₂'],
      answer: 'B',
      analysis: '2Al + 2NaOH + 2H₂O = 2NaAlO₂ + 3H₂↑。'
    },
    {
      id: 'ch3-u9',
      type: 'fill',
      stem: '铝热反应可用于____（写出一种用途）。',
      answer: '焊接钢轨',
      accept: ['冶炼难熔金属', '焊接钢轨', '冶炼金属'],
      analysis: '铝热反应放出大量热，可用于焊接钢轨、冶炼难熔金属。'
    },
    {
      id: 'ch3-u10',
      type: 'judge',
      stem: '铁能与氢氧化钠溶液反应放出氢气。',
      answer: '错',
      analysis: '铁不与碱反应；铝才与强碱反应放出氢气。'
    }
  ],

  ch4: [
    {
      id: 'ch4-u1',
      type: 'single',
      stem: '下列各组微粒互为同位素的是：',
      options: ['O₂ 和 O₃', '¹H 和 ²H', 'H₂O 和 H₂O₂', 'Na 和 Na⁺'],
      answer: 'B',
      analysis: '同位素质子数相同、中子数不同。'
    },
    {
      id: 'ch4-u2',
      type: 'fill',
      stem: '核素 ²³Na 的中子数为____。',
      answer: '12',
      analysis: '中子数 = 23 - 11 = 12。'
    },
    {
      id: 'ch4-u3',
      type: 'single',
      stem: '元素周期表中，周期数等于：',
      options: ['最外层电子数', '电子层数', '质子数', '中子数'],
      answer: 'B',
      analysis: '周期数 = 电子层数。'
    },
    {
      id: 'ch4-u4',
      type: 'single',
      stem: '下列离子中，半径最小的是：',
      options: ['Na⁺', 'Mg²⁺', 'Al³⁺', 'F⁻'],
      answer: 'C',
      analysis: '电子层结构相同，核电荷数越大半径越小。'
    },
    {
      id: 'ch4-u5',
      type: 'judge',
      stem: '同主族元素从上到下，金属性逐渐减弱。',
      answer: '错',
      analysis: '同主族从上到下金属性逐渐增强。'
    },
    {
      id: 'ch4-u6',
      type: 'fill',
      stem: '主族元素的最高正价一般等于____。',
      answer: '主族序数',
      accept: ['最外层电子数'],
      analysis: '最高正价 = 主族序数（O、F 除外）。'
    },
    {
      id: 'ch4-u7',
      type: 'single',
      stem: '下列物质中，只含共价键的是：',
      options: ['NaCl', 'HCl', 'NaOH', 'Na₂O₂'],
      answer: 'B',
      analysis: 'HCl 只含 H—Cl 共价键。'
    },
    {
      id: 'ch4-u8',
      type: 'judge',
      stem: '共价化合物中一定不含离子键。',
      answer: '对',
      analysis: '含离子键的化合物属于离子化合物。'
    },
    {
      id: 'ch4-u9',
      type: 'short',
      stem: '比较 Na⁺、Mg²⁺、Al³⁺ 的半径大小，并说明理由。',
      answer:
        'Na⁺ > Mg²⁺ > Al³⁺。三种离子电子层结构相同，核电荷数越大，对电子的吸引越强，半径越小。',
      analysis: '先看电子层数，结构相同再看核电荷数。'
    },
    {
      id: 'ch4-u10',
      type: 'single',
      stem: '下列物质中，既含离子键又含共价键的是：',
      options: ['NaCl', 'H₂O', 'NaOH', 'HCl'],
      answer: 'C',
      analysis: 'NaOH 中 Na⁺ 与 OH⁻ 之间是离子键，O—H 是共价键。'
    },
    {
      id: 'ch4-u11',
      type: 'single',
      stem: '下列物质中，只含共价键的是：',
      options: ['NaCl', 'HCl', 'NaOH', 'Na₂O₂'],
      answer: 'B',
      analysis: 'HCl 只含 H—Cl 共价键；其余均含离子键。'
    }
  ]
}

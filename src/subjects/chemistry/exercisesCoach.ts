import type { Exercise } from '../../core/types'

/**
 * 化学第一至四章 15 个非参考小节配套重点题型（每节 4 题，共 60 题）。
 * 与 ChemCoach 例题精讲的 4 个标签页考点一一对应，全部带「重点题型」标签。
 */
export const exercisesCoach: Record<string, Exercise[]> = {
  classification: [
    {
      id: 'classification-c1',
      type: 'single',
      stem: '下列物质按“纯净物、混合物、电解质”顺序排列的是（　　）。',
      options: [
        '冰水混合物、盐酸、NaCl 固体',
        '盐酸、冰水混合物、Cu',
        '液氯、胆矾、CO₂',
        '纯碱、空气、稀硫酸'
      ],
      answer: 'A',
      analysis:
        'A 对：冰水混合物只含 H₂O 是纯净物；盐酸是 HCl 的水溶液，属于混合物；NaCl 固体是电解质。B 错：Cu 是单质，不是电解质。C 错：胆矾是纯净物不是混合物，CO₂ 是非电解质。D 错：稀硫酸是混合物，不是电解质。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'classification-c2',
      type: 'single',
      stem: '下列关于分散系的说法正确的是（　　）。',
      options: [
        '胶体分散质粒子的直径小于 1 nm',
        '用过滤的方法可以分离胶体和溶液',
        '用丁达尔效应可以区分 Fe(OH)₃ 胶体和 CuSO₄ 溶液',
        '向 NaOH 溶液中滴加 FeCl₃ 溶液可制得 Fe(OH)₃ 胶体'
      ],
      answer: 'C',
      analysis:
        '胶体粒子直径在 1~100 nm 之间，A 错；胶体和溶液的分散质都能透过滤纸，分离胶体和溶液应用渗析，B 错；光束通过胶体产生丁达尔效应而溶液没有，可用来区分，C 对；NaOH 与 FeCl₃ 反应生成 Fe(OH)₃ 沉淀，制胶体应向沸水中滴加饱和 FeCl₃ 溶液，D 错。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'classification-c3',
      type: 'fill',
      stem: '向沸水中滴加饱和 FeCl₃ 溶液，继续煮沸至液体呈____色，立即停止加热，可制得 Fe(OH)₃ 胶体。',
      answer: '红褐',
      accept: ['红褐色'],
      analysis:
        'FeCl₃ + 3H₂O =Δ= Fe(OH)₃(胶体) + 3HCl；Fe(OH)₃ 胶体呈红褐色透明液体，看到红褐色后应立即停止加热，长时间加热会使胶体聚沉生成沉淀。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'classification-c4',
      type: 'short',
      stem: '写出实验室制备 Fe(OH)₃ 胶体的化学方程式。',
      answer: 'FeCl₃ + 3H₂O =Δ= Fe(OH)₃(胶体) + 3HCl',
      accept: [
        'FeCl3 + 3H2O = Fe(OH)3(胶体) + 3HCl',
        'FeCl3+3H2O=Fe(OH)3(胶体)+3HCl',
        'FeCl₃ + 3H₂O = Fe(OH)₃（胶体） + 3HCl'
      ],
      analysis:
        'FeCl₃ 在沸水中水解生成 Fe(OH)₃ 胶体和 HCl，注意标明“胶体”而不是“↓”，条件为加热（Δ）。不能写成 FeCl₃ + 3NaOH = Fe(OH)₃↓ + 3NaCl，因为加碱会直接生成沉淀。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  ions: [
    {
      id: 'ions-c1',
      type: 'single',
      stem: '下列物质中，属于弱电解质的是（　　）。',
      options: ['NaCl', 'CH₃COOH', 'Cu', 'CO₂'],
      answer: 'B',
      analysis:
        'CH₃COOH 是弱酸，在水溶液中部分电离，属于弱电解质；NaCl 是强电解质；Cu 是单质，既不是电解质也不是非电解质；CO₂ 的水溶液导电是因为生成的 H₂CO₃ 电离，CO₂ 本身不电离，属于非电解质。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'ions-c2',
      type: 'multiple',
      stem: '下列离子方程式书写正确的是（　　）。',
      options: [
        '铁与稀盐酸反应：2Fe + 6H⁺ = 2Fe³⁺ + 3H₂↑',
        'CaCO₃ 与盐酸反应：CaCO₃ + 2H⁺ = Ca²⁺ + H₂O + CO₂↑',
        'Ba(OH)₂ 与稀硫酸反应：Ba²⁺ + 2OH⁻ + 2H⁺ + SO₄²⁻ = BaSO₄↓ + 2H₂O',
        'NaHCO₃ 与 NaOH 溶液反应：HCO₃⁻ + OH⁻ = CO₃²⁻ + H₂O'
      ],
      answer: 'BCD',
      analysis:
        'A 错：铁与稀盐酸（H⁺ 是弱氧化剂）生成 Fe²⁺：Fe + 2H⁺ = Fe²⁺ + H₂↑。B 对：CaCO₃ 难溶不拆。C 对：Ba(OH)₂ 与 H₂SO₄ 同时生成 BaSO₄ 沉淀和 H₂O，不能漏掉 OH⁻ 与 H⁺ 的中和。D 对：HCO₃⁻ 是弱酸的酸式酸根，不能拆成 H⁺ 和 CO₃²⁻。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'ions-c3',
      type: 'fill',
      stem: '向某无色溶液中加入稀硝酸酸化的 AgNO₃ 溶液，产生白色沉淀，说明原溶液中含有的阴离子是____（填离子符号）。',
      answer: 'Cl⁻',
      accept: ['Cl-', 'Cl−', 'Cl'],
      analysis:
        'Ag⁺ + Cl⁻ = AgCl↓（白色，不溶于稀硝酸）。稀硝酸酸化可排除 CO₃²⁻ 等干扰，因此该白色沉淀是 AgCl，原溶液含 Cl⁻。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'ions-c4',
      type: 'short',
      stem: '写出向 Ba(OH)₂ 溶液中逐滴加入稀硫酸至恰好完全反应的离子方程式。',
      answer: 'Ba²⁺ + 2OH⁻ + 2H⁺ + SO₄²⁻ = BaSO₄↓ + 2H₂O',
      accept: [
        'Ba2+ + 2OH- + 2H+ + SO42- = BaSO4 + 2H2O',
        'Ba2++2OH-+2H++SO42-=BaSO4+2H2O',
        'Ba²⁺+2OH⁻+2H⁺+SO₄²⁻=BaSO₄↓+2H₂O'
      ],
      analysis:
        'Ba(OH)₂ 与 H₂SO₄ 反应生成 BaSO₄ 沉淀和 H₂O，OH⁻ 与 H⁺ 的中和不能漏写，且 Ba²⁺ 与 OH⁻ 的个数比为 1:2。正确写法：Ba²⁺ + 2OH⁻ + 2H⁺ + SO₄²⁻ = BaSO₄↓ + 2H₂O。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  redox: [
    {
      id: 'redox-c1',
      type: 'single',
      stem: '下列反应中，水作氧化剂的是（　　）。',
      options: [
        'Na₂O + H₂O = 2NaOH',
        'Cl₂ + H₂O ⇌ HCl + HClO',
        '2Na + 2H₂O = 2NaOH + H₂↑',
        '2Na₂O₂ + 2H₂O = 4NaOH + O₂↑'
      ],
      answer: 'C',
      analysis:
        'C 中 H₂O 中氢元素由 +1 价降到 0 价（生成 H₂），H₂O 得电子作氧化剂。A 是非氧化还原反应；B 中 Cl₂ 既是氧化剂又是还原剂，水既不是氧化剂也不是还原剂；D 中 Na₂O₂ 既是氧化剂又是还原剂，水中的氢、氧元素均不变价。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'redox-c2',
      type: 'multiple',
      stem: '设 N_A 为阿伏加德罗常数的值，下列有关电子转移的说法正确的是（　　）。',
      options: [
        '1 mol Fe 与足量 Cl₂ 完全反应，转移电子数为 3N_A',
        '1 mol Fe 与足量稀盐酸完全反应，转移电子数为 3N_A',
        '1 mol Cl₂ 与足量 NaOH 溶液完全反应，转移电子数为 N_A',
        '1 mol Na₂O₂ 与足量 CO₂ 完全反应，转移电子数为 2N_A'
      ],
      answer: 'AC',
      analysis:
        'A 对：Fe 与 Cl₂ 生成 FeCl₃，1 mol Fe 失 3 mol 电子。B 错：Fe 与稀盐酸生成 FeCl₂，1 mol Fe 失 2 mol 电子。C 对：Cl₂ + 2NaOH = NaCl + NaClO + H₂O 是歧化反应，1 mol Cl₂ 转移 1 mol 电子。D 错：2Na₂O₂ + 2CO₂ = 2Na₂CO₃ + O₂ 中 2 mol Na₂O₂ 转移 2 mol 电子，故 1 mol Na₂O₂ 转移 1 mol 电子。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'redox-c3',
      type: 'fill',
      stem: '反应 2KMnO₄ =Δ= K₂MnO₄ + MnO₂ + O₂↑ 中，每生成 1 mol O₂ 转移电子的数目为____N_A。',
      answer: '4',
      analysis:
        'Mn 由 +7 价降到 +6 价和 +4 价，2 个 Mn 共得到 1+3=4 个电子；O₂ 中 2 个 O 由 -2 价升到 0 价，共失去 2×2=4 个电子。每生成 1 mol O₂ 转移 4 mol 电子，数目为 4N_A。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'redox-c4',
      type: 'short',
      stem: '写出铁与水蒸气在高温下反应的化学方程式。',
      answer: '3Fe + 4H₂O(g) =高温= Fe₃O₄ + 4H₂',
      accept: [
        '3Fe + 4H2O(g) = Fe3O4 + 4H2',
        '3Fe+4H2O(g)=Fe3O4+4H2',
        '3Fe + 4H₂O(g) =高温= Fe₃O₄ + 4H₂↑'
      ],
      analysis:
        '高温下铁与水蒸气反应生成 Fe₃O₄ 和 H₂：3Fe + 4H₂O(g) =高温= Fe₃O₄ + 4H₂。注意产物是 Fe₃O₄ 而不是 Fe₂O₃，水必须标注为气态 (g)，反应条件为高温。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  sodium: [
    {
      id: 'sodium-c1',
      type: 'single',
      stem: '将一小块金属钠投入滴有酚酞的水中，下列现象与解释不对应的是（　　）。',
      options: [
        '钠浮在水面上——钠的密度比水小',
        '钠熔成小球——钠的熔点低且反应放热',
        '钠四处游动——反应产生 H₂',
        '溶液变红——反应生成 Na₂O'
      ],
      answer: 'D',
      analysis:
        '2Na + 2H₂O = 2NaOH + H₂↑，生成的 NaOH 使酚酞溶液变红，不是生成 Na₂O，D 现象与解释不对应。浮、熔、游、响、红分别对应密度小、熔点低且放热、产生气体、反应剧烈、生成碱。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'sodium-c2',
      type: 'single',
      stem: '下列关于 Na₂O₂ 的说法正确的是（　　）。',
      options: [
        'Na₂O₂ 是碱性氧化物',
        'Na₂O₂ 中氧元素的化合价为 -2',
        'Na₂O₂ 与水反应时，Na₂O₂ 既是氧化剂又是还原剂',
        '1 mol Na₂O₂ 与水完全反应转移 2 mol 电子'
      ],
      answer: 'C',
      analysis:
        'Na₂O₂ 与酸反应还生成 O₂，不是碱性氧化物，A 错；Na₂O₂ 中氧为 -1 价，B 错；2Na₂O₂ + 2H₂O = 4NaOH + O₂↑ 中氧元素既升高又降低，Na₂O₂ 既是氧化剂又是还原剂，C 对；2 mol Na₂O₂ 反应转移 2 mol 电子，1 mol Na₂O₂ 转移 1 mol 电子，D 错。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'sodium-c3',
      type: 'fill',
      stem: 'Na₂O₂ 与 CO₂ 反应的化学方程式为 2Na₂O₂ + 2CO₂ = 2Na₂CO₃ + ____。',
      answer: 'O₂',
      accept: ['O2'],
      analysis:
        '2Na₂O₂ + 2CO₂ = 2Na₂CO₃ + O₂，因此 Na₂O₂ 可用作呼吸面具和潜水艇中的供氧剂。注意配平：反应前后 Na、C、O 原子个数相等。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'sodium-c4',
      type: 'short',
      stem: '写出 NaHCO₃ 受热分解的化学方程式。',
      answer: '2NaHCO₃ =Δ= Na₂CO₃ + H₂O + CO₂↑',
      accept: [
        '2NaHCO3 = Na2CO3 + H2O + CO2',
        '2NaHCO3=Na2CO3+H2O+CO2',
        '2NaHCO₃ =Δ= Na₂CO₃ + H₂O + CO₂↑'
      ],
      analysis:
        'NaHCO₃ 受热易分解：2NaHCO₃ =Δ= Na₂CO₃ + H₂O + CO₂↑，可用加热法鉴别 NaHCO₃ 和 Na₂CO₃ 固体，也可用此反应除去 Na₂CO₃ 固体中混有的 NaHCO₃。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    }
  ],

  'sodium-amount': [
    {
      id: 'sodium-amount-c1',
      type: 'single',
      stem: '向 NaHCO₃ 溶液中加入过量 Ca(OH)₂ 溶液，反应的离子方程式正确的是（　　）。',
      options: [
        'Ca²⁺ + OH⁻ + HCO₃⁻ = CaCO₃↓ + H₂O',
        'Ca²⁺ + 2OH⁻ + 2HCO₃⁻ = CaCO₃↓ + CO₃²⁻ + 2H₂O',
        'Ca²⁺ + 2OH⁻ + 2HCO₃⁻ = CaCO₃↓ + CO₃²⁻ + H₂O',
        'Ca²⁺ + HCO₃⁻ = CaCO₃↓ + H⁺'
      ],
      answer: 'A',
      analysis:
        'Ca(OH)₂ 过量，NaHCO₃ 少量定为 1 mol：1 mol HCO₃⁻ 提供 1 mol HCO₃⁻，与 1 mol OH⁻ 反应生成 1 mol CO₃²⁻ 和 H₂O，CO₃²⁻ 与足量 Ca²⁺ 生成 CaCO₃ 沉淀，离子方程式为 Ca²⁺ + OH⁻ + HCO₃⁻ = CaCO₃↓ + H₂O。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'sodium-amount-c2',
      type: 'single',
      stem: '标准状况下 2.24 L CO₂ 通入 100 mL 2.0 mol/L NaOH 溶液中，充分反应后溶液中的溶质主要是（　　）。',
      options: ['NaHCO₃', 'Na₂CO₃', 'Na₂CO₃ 和 NaHCO₃', 'NaOH 和 Na₂CO₃'],
      answer: 'B',
      analysis:
        'n(CO₂) = 2.24÷22.4 = 0.10 mol，n(NaOH) = 2.0×0.100 = 0.20 mol，n(CO₂):n(NaOH) = 1:2，恰好完全发生 CO₂ + 2NaOH = Na₂CO₃ + H₂O，溶质为 Na₂CO₃。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'sodium-amount-c3',
      type: 'fill',
      stem: '向 Na₂CO₃ 溶液中逐滴加入稀盐酸，开始阶段发生反应的离子方程式为____。',
      answer: 'CO₃²⁻ + H⁺ = HCO₃⁻',
      accept: ['CO32- + H+ = HCO3-', 'CO32-+H+=HCO3-'],
      analysis:
        '逐滴加入盐酸时 H⁺ 少量，CO₃²⁻ 先结合 1 个 H⁺ 生成 HCO₃⁻：CO₃²⁻ + H⁺ = HCO₃⁻，此时不产生气泡；继续滴加盐酸，HCO₃⁻ + H⁺ = H₂O + CO₂↑ 才产生气泡。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'sodium-amount-c4',
      type: 'short',
      stem: '标准状况下 4.48 L CO₂ 与 200 mL 1.0 mol/L NaOH 溶液恰好完全反应，写出该反应的离子方程式。',
      answer: 'CO₂ + OH⁻ = HCO₃⁻',
      accept: ['CO2 + OH- = HCO3-', 'CO2+OH-=HCO3-'],
      analysis:
        'n(CO₂) = 4.48÷22.4 = 0.20 mol，n(NaOH) = 1.0×0.200 = 0.20 mol，两者按 1:1 反应，生成 NaHCO₃，离子方程式为 CO₂ + OH⁻ = HCO₃⁻；若 NaOH 过量则生成 CO₃²⁻ + H₂O。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  chlorine: [
    {
      id: 'chlorine-c1',
      type: 'single',
      stem: '下列关于 Cl₂ 的说法正确的是（　　）。',
      options: [
        'Cl₂ 是无色无味的气体',
        'Cl₂ 能溶于水，可用排水法收集',
        'Cl₂ 与 Fe 反应生成 FeCl₃',
        '干燥的 Cl₂ 能使干燥的有色布条褪色'
      ],
      answer: 'C',
      analysis:
        'Cl₂ 是黄绿色、有刺激性气味的气体，A 错；Cl₂ 能溶于水（约 1:2），不能用排水法收集，B 错；Cl₂ 是强氧化剂，与 Fe 反应无论用量都生成 FeCl₃，C 对；干燥 Cl₂ 不漂白，只有与水生成 HClO 才有漂白性，D 错。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'chlorine-c2',
      type: 'multiple',
      stem: '下列关于氯水及含氯化合物的说法正确的是（　　）。',
      options: [
        '新制氯水呈浅黄绿色，说明其中含有 Cl₂ 分子',
        '新制氯水能使紫色石蕊溶液先变红后褪色',
        '干燥的 Cl₂ 能使干燥的有色布条褪色',
        '漂白粉的有效成分是 CaCl₂'
      ],
      answer: 'AB',
      analysis:
        'A 对：Cl₂ 溶于水部分与水反应，未反应的 Cl₂ 使氯水呈浅黄绿色。B 对：新制氯水含 H⁺ 使石蕊变红，含 HClO 使红色褪去。C 错：干燥 Cl₂ 不漂白，起漂白作用的是 HClO。D 错：漂白粉的有效成分是 Ca(ClO)₂，CaCl₂ 是主要成分之一但不是有效成分。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'chlorine-c3',
      type: 'fill',
      stem: '实验室用 MnO₂ 与浓盐酸制取 Cl₂，为除去 Cl₂ 中混有的 HCl，应将气体通过盛有____的洗气瓶。',
      answer: '饱和食盐水',
      accept: ['饱和NaCl溶液', '饱和氯化钠溶液', '饱和食盐水溶液'],
      analysis:
        'Cl₂ 在饱和食盐水中溶解度很小，而 HCl 极易溶于水，因此可用饱和食盐水除去 Cl₂ 中混有的 HCl，再用浓硫酸干燥。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'chlorine-c4',
      type: 'short',
      stem: '写出实验室用 MnO₂ 与浓盐酸制取 Cl₂ 的化学方程式。',
      answer: 'MnO₂ + 4HCl(浓) =Δ= MnCl₂ + Cl₂↑ + 2H₂O',
      accept: [
        'MnO2 + 4HCl(浓) = MnCl2 + Cl2 + 2H2O',
        'MnO2+4HCl(浓)=MnCl2+Cl2+2H2O',
        'MnO₂ + 4HCl(浓) =Δ= MnCl₂ + Cl₂↑ + 2H₂O'
      ],
      analysis:
        '实验室用 MnO₂ 与浓盐酸共热制取 Cl₂：MnO₂ + 4HCl(浓) =Δ= MnCl₂ + Cl₂↑ + 2H₂O。注意盐酸必须是浓盐酸且需要加热；随着反应进行盐酸变稀，反应会停止。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  'chlorine-water': [
    {
      id: 'chlorine-water-c1',
      type: 'single',
      stem: '新制氯水中，能起漂白作用的微粒是（　　）。',
      options: ['Cl₂', 'H₂O', 'HClO', 'HCl'],
      answer: 'C',
      analysis:
        'Cl₂ + H₂O ⇌ HCl + HClO，其中 HClO 具有强氧化性，能漂白有色物质；干燥 Cl₂ 不漂白，HCl 也没有漂白性。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'chlorine-water-c2',
      type: 'single',
      stem: '下列关于久置氯水的说法正确的是（　　）。',
      options: [
        '漂白性增强',
        '最终变为稀盐酸',
        '溶液酸性减弱',
        '其中含有大量 Cl₂ 分子'
      ],
      answer: 'B',
      analysis:
        '久置氯水中 HClO 见光分解：2HClO =光照= 2HCl + O₂↑，HClO 减少使 Cl₂ + H₂O ⇌ HCl + HClO 平衡右移，Cl₂ 不断消耗，最终溶液变为稀盐酸：漂白性消失、酸性增强、颜色变浅至无色。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'chlorine-water-c3',
      type: 'fill',
      stem: '新制氯水中使紫色石蕊试液先变红的微粒是____（填微粒符号）。',
      answer: 'H⁺',
      accept: ['H+'],
      analysis:
        '新制氯水中 HCl 完全电离出 H⁺，使溶液显酸性，紫色石蕊变红；随后 HClO 的漂白性使红色褪去，所以现象为“先变红后褪色”。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'chlorine-water-c4',
      type: 'short',
      stem: '写出次氯酸见光分解的化学方程式。',
      answer: '2HClO =光照= 2HCl + O₂↑',
      accept: ['2HClO = 2HCl + O2', '2HClO=2HCl+O2', '2HClO =光照= 2HCl + O₂↑'],
      analysis:
        'HClO 不稳定，见光分解：2HClO =光照= 2HCl + O₂↑。这是久置氯水最终变为稀盐酸、失去漂白性的原因。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    }
  ],

  'flame-test': [
    {
      id: 'flame-test-c1',
      type: 'single',
      stem: '焰色试验中火焰呈黄色，说明试样中一定含有（　　）。',
      options: ['K 元素', 'Na 元素', 'Ca 元素', 'Cu 元素'],
      answer: 'B',
      analysis:
        '钠元素的焰色为黄色，钾为紫色（需透过蓝色钴玻璃观察），钙为橙红色，铜为绿色。火焰呈黄色说明一定含有钠元素。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'flame-test-c2',
      type: 'single',
      stem: '下列关于焰色试验的说法错误的是（　　）。',
      options: [
        '焰色试验是物理变化',
        '每次实验前后应用稀盐酸洗涤铂丝并灼烧至无色',
        '观察钾的焰色时需透过蓝色钴玻璃',
        '可用普通玻璃棒代替铂丝进行焰色试验'
      ],
      answer: 'D',
      analysis:
        '焰色试验是物理变化，A 正确；每次实验前后用稀盐酸洗涤铂丝并灼烧至无色，可除去残留杂质，B 正确；钾盐中常混有钠盐，蓝色钴玻璃能滤去黄光，C 正确；普通玻璃棒含钠元素，会干扰焰色观察，不能用玻璃棒代替铂丝，D 错误。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'flame-test-c3',
      type: 'fill',
      stem: '观察钾的焰色时，为滤去可能混有的钠的黄光干扰，需要透过____观察。',
      answer: '蓝色钴玻璃',
      accept: ['蓝色钴玻璃片'],
      analysis:
        '钾的紫色火焰容易被钠的黄色火焰掩盖，透过蓝色钴玻璃可滤去黄光，从而观察到钾的紫色火焰。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'flame-test-c4',
      type: 'short',
      stem: '简述焰色试验的主要操作步骤，并说明钾的焰色应如何观察。',
      answer:
        '用铂丝（或洁净铁丝）蘸取试样，在酒精灯外焰上灼烧，观察火焰颜色；每次实验前后用稀盐酸洗涤铂丝并灼烧至无色。观察钾的焰色时，需透过蓝色钴玻璃滤去黄光，观察到的紫色火焰说明含钾元素。',
      analysis:
        '焰色试验步骤可记为“洗、烧、蘸、烧、观”：稀盐酸洗铂丝并灼烧至无色，蘸取试样在外焰上灼烧，观察火焰颜色。钾的紫色易被钠的黄光掩盖，必须透过蓝色钴玻璃观察。焰色试验是物理变化，可用于检验某些金属元素。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  'solution-prep': [
    {
      id: 'solution-prep-c1',
      type: 'single',
      stem: '实验室配制 500 mL 0.10 mol/L NaCl 溶液，需要用到的玻璃仪器是（　　）。',
      options: [
        '100 mL 容量瓶、烧杯、玻璃棒',
        '500 mL 容量瓶、烧杯、玻璃棒、胶头滴管',
        '500 mL 容量瓶、漏斗、胶头滴管',
        '量筒、烧杯、玻璃棒'
      ],
      answer: 'B',
      analysis:
        '配制 500 mL 溶液必须选用 500 mL 容量瓶，还需要烧杯溶解、玻璃棒引流、胶头滴管定容。A 容量瓶规格不符；C 缺少烧杯和玻璃棒且漏斗无用；D 缺少容量瓶，无法准确配制一定物质的量浓度的溶液。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'solution-prep-c2',
      type: 'single',
      stem: '用托盘天平称取 NaCl 固体配制 100 mL 1.00 mol/L NaCl 溶液，需称取的质量约为（M(NaCl)=58.5 g/mol）（　　）。',
      options: ['5.85 g', '5.9 g', '5.8 g', '58.5 g'],
      answer: 'B',
      analysis:
        'n(NaCl) = c·V = 1.00 mol/L × 0.100 L = 0.100 mol，m = n·M = 0.100 × 58.5 = 5.85 g。托盘天平精确到 0.1 g，故应称取 5.9 g。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'solution-prep-c3',
      type: 'fill',
      stem: '配制一定物质的量浓度的溶液时，定容时俯视容量瓶刻度线，所配溶液的浓度将____（填“偏高”“偏低”或“无影响”）。',
      answer: '偏高',
      analysis:
        '俯视刻度线时，实际液面低于刻度线，所配溶液体积 V 偏小，而溶质物质的量 n 不变，由 c = n/V 可知浓度偏高。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'solution-prep-c4',
      type: 'short',
      stem: '配制 500 mL 0.20 mol/L NaOH 溶液，需要称取 NaOH 固体的质量是多少克？',
      answer: '4.0 g',
      accept: ['4.0g', '4 g', '4g', '4'],
      analysis:
        'n(NaOH) = c·V = 0.20 mol/L × 0.500 L = 0.10 mol，m(NaOH) = n·M = 0.10 mol × 40 g/mol = 4.0 g，用托盘天平称取 4.0 g。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  feoh2: [
    {
      id: 'feoh2-c1',
      type: 'single',
      stem: '向 FeSO₄ 溶液中加入 NaOH 溶液，并在空气中放置一段时间，最终观察到的沉淀颜色是（　　）。',
      options: ['白色', '灰绿色', '红褐色', '蓝色'],
      answer: 'C',
      analysis:
        'FeSO₄ 与 NaOH 反应先生成白色 Fe(OH)₂ 沉淀，Fe(OH)₂ 极易被空气中的 O₂ 氧化：4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃，颜色由白色变灰绿色，最终变为红褐色的 Fe(OH)₃。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'feoh2-c2',
      type: 'multiple',
      stem: '实验室制备 Fe(OH)₂ 时，下列操作能达到目的的是（　　）。',
      options: [
        '用煮沸后冷却的蒸馏水配制 FeSO₄ 和 NaOH 溶液',
        '在 FeSO₄ 溶液液面上覆盖一层植物油',
        '用长胶头滴管吸取 NaOH 溶液伸入 FeSO₄ 溶液液面下滴加',
        '将 FeSO₄ 溶液与 NaOH 溶液在敞口烧杯中混合并搅拌'
      ],
      answer: 'ABC',
      analysis:
        '制备 Fe(OH)₂ 的关键是隔绝空气、防止氧化。煮沸蒸馏水可除去溶解氧，A 正确；液面覆盖植物油可隔绝空气，B 正确；长胶头滴管伸入液面下滴加可避免带入空气，C 正确；敞口混合并搅拌会使 Fe(OH)₂ 与空气充分接触，迅速被氧化，D 错误。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'feoh2-c3',
      type: 'fill',
      stem: '向含 Fe³⁺ 的溶液中滴加 KSCN 溶液，溶液变为____色。',
      answer: '血红',
      accept: ['血红色'],
      analysis:
        'Fe³⁺ 与 SCN⁻ 形成血红色的 Fe(SCN)₃，这是检验 Fe³⁺ 的常用方法，现象明显、灵敏度高。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'feoh2-c4',
      type: 'short',
      stem: '写出 Fe(OH)₂ 在空气中被氧化为 Fe(OH)₃ 的化学方程式。',
      answer: '4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃',
      accept: ['4Fe(OH)2 + O2 + 2H2O = 4Fe(OH)3', '4Fe(OH)2+O2+2H2O=4Fe(OH)3'],
      analysis:
        'Fe(OH)₂ 中 Fe 为 +2 价，被空气中的 O₂ 氧化为 +3 价：4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃，现象为白色沉淀迅速变灰绿色，最终变红褐色。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  'iron-experiment': [
    {
      id: 'iron-experiment-c1',
      type: 'single',
      stem: '检验某溶液中是否含有 Fe²⁺，下列操作正确的是（　　）。',
      options: [
        '先滴加氯水，再滴加 KSCN 溶液，变红说明含 Fe²⁺',
        '先滴加 KSCN 溶液无明显现象，再滴加氯水，变血红色说明含 Fe²⁺',
        '滴加 KSCN 溶液变红，说明含 Fe²⁺',
        '滴加酚酞溶液变红，说明含 Fe²⁺'
      ],
      answer: 'B',
      analysis:
        '检验 Fe²⁺ 必须先排除 Fe³⁺ 干扰：先加 KSCN 不变色说明无 Fe³⁺；再加氯水，Cl₂ 把 Fe²⁺ 氧化为 Fe³⁺，遇 KSCN 变血红色，说明原溶液含 Fe²⁺。若先加氯水，原溶液中的 Fe³⁺ 也会变红，无法判断是否含 Fe²⁺。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'iron-experiment-c2',
      type: 'single',
      stem: '铁与水蒸气在高温下反应的产物是（　　）。',
      options: ['Fe₂O₃ 和 H₂', 'Fe₃O₄ 和 H₂', 'Fe(OH)₃ 和 H₂', 'FeO 和 O₂'],
      answer: 'B',
      analysis:
        '3Fe + 4H₂O(g) =高温= Fe₃O₄ + 4H₂，产物是 Fe₃O₄ 和 H₂。铁与水蒸气反应需要高温条件，常温下铁与水不反应。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-experiment-c3',
      type: 'fill',
      stem: '铁与水蒸气反应的化学方程式为 3Fe + 4H₂O(g) =高温= Fe₃O₄ + ____。',
      answer: '4H₂',
      accept: ['4H2', '4H₂↑'],
      analysis:
        '3Fe + 4H₂O(g) =高温= Fe₃O₄ + 4H₂，注意根据 H 原子守恒配平 H₂ 的系数为 4，反应物水为气态。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'iron-experiment-c4',
      type: 'short',
      stem: '写出 FeCl₃ 溶液与铜反应的离子方程式。',
      answer: '2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺',
      accept: ['2Fe3+ + Cu = 2Fe2+ + Cu2+', '2Fe3++Cu=2Fe2++Cu2+'],
      analysis:
        'Fe³⁺ 具有氧化性，能氧化 Cu：2Fe³⁺ + Cu = 2Fe²⁺ + Cu²⁺，溶液由棕黄色变为蓝绿色，可用于制作印刷电路板。Fe³⁺ 只被还原到 Fe²⁺，不会直接生成 Fe。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  metals: [
    {
      id: 'metals-c1',
      type: 'single',
      stem: '下列有关合金的说法正确的是（　　）。',
      options: [
        '合金一定是化合物',
        '合金的熔点一般比各成分金属高',
        '合金的硬度和强度一般比各成分金属大',
        '不锈钢中不含铁元素'
      ],
      answer: 'C',
      analysis:
        '合金是由两种或两种以上金属（或金属与非金属）熔合而成的混合物，不是化合物，A 错；合金的熔点一般低于各成分金属，硬度和强度一般大于各成分金属，B 错、C 对；不锈钢是铁碳合金并含铬、镍等，含铁元素，D 错。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'metals-c2',
      type: 'multiple',
      stem: '下列关于铝及其化合物的说法正确的是（　　）。',
      options: [
        '铝既能与盐酸反应，又能与 NaOH 溶液反应',
        '铝与 NaOH 溶液反应生成 NaAlO₂ 和 H₂',
        '铝表面致密的氧化膜使铝具有较好的耐腐蚀性',
        '常温下铝与浓硝酸剧烈反应生成 NO₂'
      ],
      answer: 'ABC',
      analysis:
        '铝是两性金属，既能与盐酸反应生成 AlCl₃ 和 H₂，又能与 NaOH 溶液反应生成 NaAlO₂ 和 H₂，A、B 正确；铝表面在空气中形成致密 Al₂O₃ 氧化膜，保护内部金属，耐腐蚀，C 正确；常温下铝遇浓硝酸发生钝化，表面生成致密氧化膜阻止反应继续，不会剧烈反应，D 错。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'metals-c3',
      type: 'fill',
      stem: '铝热反应的化学方程式为 2Al + Fe₂O₃ =高温= 2Fe + ____。',
      answer: 'Al₂O₃',
      accept: ['Al2O3'],
      analysis:
        '2Al + Fe₂O₃ =高温= 2Fe + Al₂O₃，铝作还原剂，Fe₂O₃ 作氧化剂，反应放出大量热，可用于焊接钢轨和冶炼难熔金属。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'metals-c4',
      type: 'short',
      stem: '写出铝与 NaOH 溶液反应的化学方程式。',
      answer: '2Al + 2NaOH + 2H₂O = 2NaAlO₂ + 3H₂↑',
      accept: [
        '2Al + 2NaOH + 2H2O = 2NaAlO2 + 3H2',
        '2Al+2NaOH+2H2O=2NaAlO2+3H2',
        '2Al + 2NaOH + 2H₂O = 2NaAlO₂ + 3H₂↑'
      ],
      analysis:
        '铝与 NaOH 溶液反应时，水也参加反应：2Al + 2NaOH + 2H₂O = 2NaAlO₂ + 3H₂↑。反应中 Al 作还原剂，H₂O 中的氢元素被还原为 H₂；注意不要漏写反应物 H₂O。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  atom: [
    {
      id: 'atom-c1',
      type: 'single',
      stem: '核素 ¹⁴₆C 中，质子数和中子数分别是（　　）。',
      options: ['6、8', '8、6', '6、14', '14、6'],
      answer: 'A',
      analysis:
        '¹⁴₆C 中左下角 6 为质子数 Z，左上角 14 为质量数 A，中子数 N = A − Z = 14 − 6 = 8，故质子数 6、中子数 8。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'atom-c2',
      type: 'single',
      stem: '下列各组微粒互为同位素的是（　　）。',
      options: ['O₂ 和 O₃', '¹H 和 ²H', 'H₂O 和 H₂O₂', '金刚石和石墨'],
      answer: 'B',
      analysis:
        '同位素是质子数相同、中子数不同的同一元素的不同核素。¹H 和 ²H 质子数均为 1，中子数分别为 0、1，互为同位素。O₂ 和 O₃、金刚石和石墨互为同素异形体；H₂O 和 H₂O₂ 是不同化合物。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'atom-c3',
      type: 'fill',
      stem: '某元素原子核外有 2 个电子层，最外层有 7 个电子，该元素是____（填元素符号）。',
      answer: 'F',
      accept: ['氟', '氟元素'],
      analysis:
        '核外有 2 个电子层说明在第二周期，最外层有 7 个电子说明在第 ⅦA 族，核外电子排布为 2、7，原子序数 9，是氟元素 F。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'atom-c4',
      type: 'short',
      stem: '从原子结构角度简述同主族元素从上到下金属性逐渐增强的原因。',
      answer:
        '同主族元素原子的最外层电子数相同，从上到下电子层数依次增多，原子半径增大，原子核对最外层电子的吸引力减弱，原子失电子的能力增强，因此金属性逐渐增强。',
      analysis:
        '元素金属性强弱取决于原子失电子的难易程度。同主族从上到下，电子层数增多，原子半径增大，原子核对最外层电子的吸引力减弱，失电子能力增强，金属性增强；对应单质与水或酸反应越来越剧烈，最高价氧化物对应水化物的碱性越来越强。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  'periodic-law': [
    {
      id: 'periodic-law-c1',
      type: 'single',
      stem: '下列微粒半径大小比较正确的是（　　）。',
      options: [
        'Na > Mg > Al',
        'F > Cl > Br',
        'Na⁺ > Na',
        'Cl⁻ < Cl'
      ],
      answer: 'A',
      analysis:
        'Na、Mg、Al 同属第三周期，从左到右核电荷数增大，原子半径逐渐减小，A 正确；F、Cl、Br 同主族，从上到下电子层数增多，半径增大，应为 F < Cl < Br，B 错；Na⁺ 比 Na 少一个电子层，半径 Na⁺ < Na，C 错；Cl⁻ 比 Cl 多一个电子，电子斥力增大，半径 Cl⁻ > Cl，D 错。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'periodic-law-c2',
      type: 'single',
      stem: '下列事实能说明 Na 的金属性比 Mg 强的是（　　）。',
      options: [
        '钠保存在煤油中',
        '钠与水反应比镁与水反应剧烈',
        '钠的熔点比镁低',
        '钠的密度比镁小'
      ],
      answer: 'B',
      analysis:
        '比较金属性强弱可看单质与水或酸反应的难易程度。钠与水剧烈反应，镁与冷水反应缓慢，说明钠的金属性比镁强，B 正确；保存方法、熔点、密度属于物理性质或保存要求，不能用于比较金属性。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'periodic-law-c3',
      type: 'fill',
      stem: '某主族元素的最高正价为 +6，则该元素的最低负价为____。',
      answer: '-2',
      accept: ['−2', '-2价'],
      analysis:
        '主族元素最高正价 = 主族序数（O、F 除外），最低负价 = 主族序数 − 8。最高正价 +6 说明位于第 ⅥA 族，最低负价为 6 − 8 = -2。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'periodic-law-c4',
      type: 'short',
      stem: '从原子结构角度简述同周期主族元素从左到右原子半径逐渐减小的原因。',
      answer:
        '同周期元素原子的电子层数相同，从左到右核电荷数依次增大，原子核对核外电子的吸引力增强，原子半径逐渐减小。',
      analysis:
        '同周期元素电子层数相同，因此半径变化主要取决于核电荷数：从左到右核电荷数依次增大，原子核对最外层电子的吸引力增强，原子半径逐渐减小。注意稀有气体一般不参与同周期半径递变比较。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],

  bond: [
    {
      id: 'bond-c1',
      type: 'single',
      stem: '下列物质中，含有离子键的是（　　）。',
      options: ['HCl', 'NaCl', 'H₂O', 'CO₂'],
      answer: 'B',
      analysis:
        'NaCl 由 Na⁺ 和 Cl⁻ 通过离子键结合；HCl、H₂O、CO₂ 都由原子通过共价键结合，不含离子键。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'bond-c2',
      type: 'multiple',
      stem: '下列物质中，既含离子键又含共价键的是（　　）。',
      options: ['NaOH', 'Na₂O₂', 'NH₄Cl', 'HCl'],
      answer: 'ABC',
      analysis:
        'NaOH 含 Na⁺ 与 OH⁻ 之间的离子键和 O—H 极性共价键；Na₂O₂ 含 Na⁺ 与 O₂²⁻ 之间的离子键和 O—O 非极性共价键；NH₄Cl 含 NH₄⁺ 与 Cl⁻ 之间的离子键和 N—H 极性共价键；HCl 只含 H—Cl 极性共价键，不含离子键。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'bond-c3',
      type: 'fill',
      stem: 'H₂ 分子中两个 H 原子之间形成的是____共价键（填“极性”或“非极性”）。',
      answer: '非极性',
      accept: ['非极性键', '非极性共价键'],
      analysis:
        'H₂ 由同种原子（H）共用一对电子形成，共用电子对不偏向任何一方，属于非极性共价键。由不同种原子形成的共价键（如 HCl）为极性共价键。',
      source: '高考常考',
      difficulty: 1,
      tags: ['重点题型']
    },
    {
      id: 'bond-c4',
      type: 'short',
      stem: '从化学键角度说明 NaCl 属于离子化合物而 HCl 属于共价化合物的原因。',
      answer:
        'NaCl 由活泼金属 Na 与活泼非金属 Cl 通过电子得失形成 Na⁺ 和 Cl⁻，阴、阳离子之间通过离子键结合，属于离子化合物；HCl 由 H 原子和 Cl 原子通过共用电子对形成极性共价键，分子中不含离子键，属于共价化合物。',
      analysis:
        '离子化合物是含有离子键的化合物，一般由活泼金属与活泼非金属通过电子转移形成阴、阳离子，离子间通过静电作用（离子键）结合；共价化合物是只含共价键的化合物，原子间通过共用电子对结合，不含离子键。判断依据是化学键类型，而不是只看元素种类。',
      source: '高考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ]
}

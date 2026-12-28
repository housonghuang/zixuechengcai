import type { Exercise } from '../../core/types'

/** 化学（高一下）随堂基础题 */
export const exercises: Record<string, Exercise[]> = {
  sulfur: [
    { id: 'sulfur-1', type: 'single', stem: '下列关于硫单质的说法正确的是：', options: ['硫在空气中燃烧发出明亮的蓝紫色火焰', '硫与铁反应生成 Fe₂S₃', '硫不溶于水，易溶于 CS₂', '硫与铜反应生成 CuS'], answer: 'C', analysis: '硫在空气中燃烧发出淡蓝色火焰，在纯氧中才是明亮蓝紫色；硫氧化性较弱，与 Fe、Cu 分别生成 FeS、Cu₂S；硫不溶于水、易溶于 CS₂。' },
    { id: 'sulfur-2', type: 'single', stem: '将 SO₂ 通入下列溶液，褪色原理属于漂白性的是：', options: ['溴水', '酸性 KMnO₄ 溶液', '品红溶液', '氯水'], answer: 'C', analysis: 'SO₂ 使品红褪色是因为与品红结合生成不稳定的无色物质，属于漂白性，加热后恢复红色；使溴水、酸性 KMnO₄、氯水褪色体现还原性。' },
    { id: 'sulfur-3', type: 'judge', stem: '铜与浓硫酸共热反应生成硫酸铜、二氧化硫和水，浓硫酸只表现氧化性。', answer: '错', analysis: '反应中浓硫酸既表现氧化性（被还原为 SO₂），又表现酸性（提供 SO₄²⁻ 生成 CuSO₄）。' },
    { id: 'sulfur-4', type: 'fill', stem: '检验溶液中是否含有 SO₄²⁻，应先加入足量____酸化，排除干扰后再滴加 BaCl₂ 溶液。', answer: '稀盐酸', accept: ['盐酸', 'HCl', '稀HCl'], analysis: '先加足量稀盐酸排除 CO₃²⁻、SO₃²⁻、Ag⁺ 等干扰，不能用稀硝酸，以免把 SO₃²⁻ 氧化为 SO₄²⁻。' }
  ],
  nitrogen: [
    { id: 'nitrogen-1', type: 'single', stem: '实验室制取并干燥 NH₃，下列试剂选择正确的是：', options: ['浓硫酸', '碱石灰', '无水 CaCl₂', '稀硫酸'], answer: 'B', analysis: 'NH₃ 是碱性气体，可用碱石灰干燥；浓硫酸、稀硫酸与 NH₃ 反应，无水 CaCl₂ 也会与 NH₃ 结合。' },
    { id: 'nitrogen-2', type: 'single', stem: '将 NO₂ 通入水中，反应生成的物质是：', options: ['HNO₃ 和 NO', 'HNO₃ 和 O₂', 'HNO₂ 和 NO', 'HNO₃ 和 N₂'], answer: 'A', analysis: '3NO₂ + H₂O = 2HNO₃ + NO，NO₂ 既作氧化剂又作还原剂。' },
    { id: 'nitrogen-3', type: 'judge', stem: '氨气能使湿润的红色石蕊试纸变蓝，说明氨水显碱性。', answer: '对', analysis: 'NH₃ 与水反应生成 NH₃·H₂O，电离出 OH⁻，氨水显弱碱性，能使湿润的红色石蕊试纸变蓝。' },
    { id: 'nitrogen-4', type: 'fill', stem: '铜与足量稀硝酸反应，还原产物是____（填化学式）。', answer: 'NO', accept: ['一氧化氮'], analysis: '稀硝酸氧化性较强但被还原为 NO：3Cu + 8HNO₃(稀) = 3Cu(NO₃)₂ + 2NO↑ + 4H₂O；浓硝酸被还原为 NO₂。' }
  ],
  'nonmetal-materials': [
    { id: 'nonmetal-materials-1', type: 'single', stem: '生产普通玻璃不需要的原料是：', options: ['纯碱', '石灰石', '石英砂', '黏土'], answer: 'D', analysis: '普通玻璃由纯碱、石灰石、石英砂共熔制得；黏土是生产陶瓷、水泥的原料。' },
    { id: 'nonmetal-materials-2', type: 'single', stem: '下列物质中，可用于制造光导纤维的是：', options: ['Si', 'SiO₂', 'SiC', 'Si₃N₄'], answer: 'B', analysis: '光导纤维的主要成分是二氧化硅 SiO₂；高纯硅用于芯片和太阳能电池；SiC、Si₃N₄ 是高温结构陶瓷材料。' },
    { id: 'nonmetal-materials-3', type: 'judge', stem: 'SiO₂ 是酸性氧化物，能与水反应生成 H₂SiO₃。', answer: '错', analysis: 'SiO₂ 是酸性氧化物，但难溶于水，也不与水反应，不能一步生成 H₂SiO₃；硅酸可由 Na₂SiO₃ 与酸反应制得。' },
    { id: 'nonmetal-materials-4', type: 'fill', stem: '盛放 NaOH 溶液的试剂瓶不能用玻璃塞，因为玻璃中的 SiO₂ 会与 NaOH 反应生成黏性的____（填化学式）。', answer: 'Na₂SiO₃', accept: ['硅酸钠', 'Na2SiO3'], analysis: 'SiO₂ + 2NaOH = Na₂SiO₃ + H₂O，生成的硅酸钠溶液有黏性，会使瓶塞与瓶口粘连。' }
  ],
  'energy-change': [
    { id: 'energy-change-1', type: 'single', stem: '下列反应中属于放热反应的是：', options: ['Ba(OH)₂·8H₂O 与 NH₄Cl 晶体反应', 'CaCO₃ 高温分解', '铝热反应', 'C 与 CO₂ 高温反应'], answer: 'C', analysis: '铝热反应放出大量热，属于放热反应；Ba(OH)₂·8H₂O 与 NH₄Cl 反应、CaCO₃ 分解、C 与 CO₂ 反应均为吸热反应。' },
    { id: 'energy-change-2', type: 'single', stem: 'Zn—Cu—稀硫酸原电池中，负极上发生的反应是：', options: ['Zn - 2e⁻ = Zn²⁺', '2H⁺ + 2e⁻ = H₂↑', 'Cu - 2e⁻ = Cu²⁺', 'Zn²⁺ + 2e⁻ = Zn'], answer: 'A', analysis: 'Zn 比 Cu 活泼，作负极，发生氧化反应：Zn - 2e⁻ = Zn²⁺；正极 Cu 上 H⁺ 得电子生成 H₂。' },
    { id: 'energy-change-3', type: 'judge', stem: '需要加热才能发生的反应一定是吸热反应。', answer: '错', analysis: '反应吸放热取决于反应物和生成物的总能量，与是否需要加热无关，如燃烧、铝热反应需要加热却是放热反应。' },
    { id: 'energy-change-4', type: 'fill', stem: '氢氧燃料电池的总反应化学方程式为____。', answer: '2H₂ + O₂ = 2H₂O', accept: ['2H2+O2=2H2O', '2H2 + O2 = 2H2O'], analysis: '氢氧燃料电池中 H₂ 被氧化、O₂ 被还原，总反应为 2H₂ + O₂ = 2H₂O，与氢气燃烧的化学方程式相同。' }
  ],
  'rate-limit': [
    { id: 'rate-limit-1', type: 'single', stem: '在 2 L 密闭容器中发生反应，2 min 内某反应物减少 0.4 mol，则用该物质表示的平均反应速率为：', options: ['0.2 mol/(L·min)', '0.1 mol/(L·min)', '0.4 mol/(L·min)', '0.1 mol/(L·s)'], answer: 'B', analysis: 'Δc = 0.4 mol ÷ 2 L = 0.2 mol/L，v = Δc/Δt = 0.2 mol/L ÷ 2 min = 0.1 mol/(L·min)。' },
    { id: 'rate-limit-2', type: 'single', stem: '下列措施中，不能加快锌与稀硫酸反应速率的是：', options: ['将锌粒研成锌粉', '适当升高温度', '加入少量 CuSO₄ 溶液', '加入少量 Na₂SO₄ 固体'], answer: 'D', analysis: '锌粉增大接触面积；升温提高活化分子百分数；CuSO₄ 与 Zn 形成原电池均可加快反应。加入 Na₂SO₄ 固体不改变 H⁺ 浓度和接触面积，速率基本不变。' },
    { id: 'rate-limit-3', type: 'judge', stem: '可逆反应达到化学平衡时，反应停止，正、逆反应速率均为零。', answer: '错', analysis: '化学平衡是动态平衡，达到平衡时 v(正) = v(逆) ≠ 0，反应并未停止。' },
    { id: 'rate-limit-4', type: 'fill', stem: '对于反应 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)，增大压强（缩小体积），平衡向____反应方向移动。', answer: '正', accept: ['正反应方向', '正反应', '向右'], analysis: '增大压强，平衡向气体分子数减小的方向移动；反应物气体共 3 mol，生成物气体 2 mol，故向正反应方向移动。' }
  ],
  'organic-basics': [
    { id: 'organic-basics-1', type: 'single', stem: '下列关于甲烷的说法正确的是：', options: ['甲烷是平面正方形结构', '甲烷能使酸性 KMnO₄ 溶液褪色', 'CH₂Cl₂ 只有一种结构，说明甲烷是正四面体结构', '甲烷与氯气在暗处剧烈反应'], answer: 'C', analysis: '甲烷是正四面体结构；不能使酸性 KMnO₄ 溶液褪色；与 Cl₂ 在光照下发生取代反应，暗处不反应。' },
    { id: 'organic-basics-2', type: 'single', stem: '甲烷与氯气发生取代反应的条件是：', options: ['点燃', '光照', '高温', '加入催化剂'], answer: 'B', analysis: '甲烷与氯气在光照条件下发生取代反应，生成多种氯代物和 HCl；点燃条件下甲烷发生燃烧。' },
    { id: 'organic-basics-3', type: 'judge', stem: '正丁烷与异丁烷互为同系物。', answer: '错', analysis: '正丁烷与异丁烷分子式均为 C₄H₁₀，结构不同，互为同分异构体，不是同系物。' },
    { id: 'organic-basics-4', type: 'fill', stem: '烷烃的通式为____（用 n 表示碳原子数）。', answer: 'CₙH₂ₙ₊₂', accept: ['CnH2n+2', 'CₙH₂ₙ₊₂', 'CnH2n+2'], analysis: '链状烷烃中碳原子之间以单键结合成链状，其余价键均与氢原子结合，通式为 CₙH₂ₙ₊₂。' }
  ],
  'ethylene-polymers': [
    { id: 'ethylene-polymers-1', type: 'single', stem: '下列反应中，乙烯能使溴水褪色所发生的反应类型是：', options: ['取代反应', '加成反应', '加聚反应', '中和反应'], answer: 'B', analysis: '乙烯含碳碳双键，与 Br₂ 发生加成反应生成 1,2-二溴乙烷，使溴水褪色。' },
    { id: 'ethylene-polymers-2', type: 'single', stem: '能用于鉴别甲烷和乙烯的试剂是：', options: ['NaOH 溶液', '溴水', '蒸馏水', '稀硫酸'], answer: 'B', analysis: '乙烯能使溴水褪色（加成反应），甲烷不能；NaOH 溶液、水、稀硫酸与二者均不反应，无法鉴别。' },
    { id: 'ethylene-polymers-3', type: 'judge', stem: '聚乙烯分子中仍含有碳碳双键，能使溴水褪色。', answer: '错', analysis: '乙烯加聚时碳碳双键打开变为单键，聚乙烯分子中不含碳碳双键，不能使溴水褪色。' },
    { id: 'ethylene-polymers-4', type: 'fill', stem: '乙烯加聚生成聚乙烯的化学方程式中，乙烯是该高分子化合物的____。', answer: '单体', accept: ['单体分子'], analysis: '能合成高分子化合物的小分子化合物称为单体，乙烯是聚乙烯的单体，—CH₂—CH₂— 是链节。' }
  ],
  'ethanol-acetic': [
    { id: 'ethanol-acetic-1', type: 'single', stem: '乙醇分子中含有的官能团是：', options: ['羧基', '羟基', '碳碳双键', '醛基'], answer: 'B', analysis: '乙醇的结构简式为 CH₃CH₂OH，官能团为羟基（—OH）；羧基（—COOH）是乙酸的官能团。' },
    { id: 'ethanol-acetic-2', type: 'single', stem: '下列事实能说明乙酸酸性比碳酸强的是：', options: ['乙酸能与乙醇发生酯化反应', '乙酸能与 NaHCO₃ 反应放出 CO₂', '乙酸能与水互溶', '乙酸能使紫色石蕊溶液变红'], answer: 'B', analysis: '乙酸与 NaHCO₃ 反应生成 CO₂，符合强酸制弱酸，说明乙酸酸性强于碳酸；使石蕊变红只能说明显酸性。' },
    { id: 'ethanol-acetic-3', type: 'judge', stem: '酯化反应中，乙酸脱去羟基，乙醇脱去羟基上的氢原子。', answer: '对', analysis: '酯化反应机理为“酸脱羟基、醇脱氢”，可用 ¹⁸O 示踪法验证；浓硫酸作催化剂和吸水剂。' },
    { id: 'ethanol-acetic-4', type: 'fill', stem: '乙酸与乙醇在浓硫酸、加热条件下反应生成的主要有机物是____（填名称）。', answer: '乙酸乙酯', accept: ['乙酸乙酯', '醋酸乙酯'], analysis: 'CH₃COOH + CH₃CH₂OH ⇌浓硫酸/Δ CH₃COOCH₂CH₃ + H₂O，生成的酯为乙酸乙酯。' }
  ],
  nutrients: [
    { id: 'nutrients-1', type: 'single', stem: '检验葡萄糖常用的试剂及现象是：', options: ['碘水，变蓝', '新制 Cu(OH)₂ 悬浊液加热，产生砖红色沉淀', '浓硝酸，变黄', '紫色石蕊溶液，变红'], answer: 'B', analysis: '葡萄糖具有还原性，在碱性条件下加热能还原新制 Cu(OH)₂ 生成砖红色 Cu₂O 沉淀；碘水遇淀粉变蓝。' },
    { id: 'nutrients-2', type: 'single', stem: '下列过程属于蛋白质变性的是：', options: ['蛋白质溶液中加入饱和 Na₂SO₄ 溶液析出', '加热蛋白质溶液产生沉淀', '蛋白质溶液加水稀释', '蛋白质溶液通过半透膜'], answer: 'B', analysis: '加热使蛋白质空间结构改变、失去生理活性，属于变性，不可逆；盐析是加入浓轻金属盐溶液使溶解度降低，加水可重新溶解。' },
    { id: 'nutrients-3', type: 'judge', stem: '淀粉和纤维素的通式均为 (C₆H₁₀O₅)ₙ，所以二者互为同分异构体。', answer: '错', analysis: '淀粉和纤维素的通式相同，但 n 值不同，分子式不同，不互为同分异构体。' },
    { id: 'nutrients-4', type: 'fill', stem: '油脂是高级脂肪酸与____（填名称）发生酯化反应生成的酯。', answer: '甘油', accept: ['丙三醇', '甘油', '丙三醇'], analysis: '油脂由高级脂肪酸与甘油（丙三醇，C₃H₈O₃）酯化生成，属于酯类，但不属于高分子化合物。' }
  ],
  resources: [
    { id: 'resources-1', type: 'single', stem: '工业上冶炼铝采用的方法是：', options: ['加热分解 Al₂O₃', '电解熔融 Al₂O₃', '用 CO 还原 Al₂O₃', '电解 AlCl₃ 溶液'], answer: 'B', analysis: '铝是活泼金属，用电解熔融 Al₂O₃ 的方法冶炼，加入冰晶石作助熔剂降低熔点；AlCl₃ 是共价化合物，熔融不导电。' },
    { id: 'resources-2', type: 'single', stem: '下列石油加工过程中，主要属于物理变化的是：', options: ['石油分馏', '石油裂化', '石油裂解', '石油催化重整'], answer: 'A', analysis: '石油分馏利用各组分沸点不同分离，没有新物质生成，属于物理变化；裂化、裂解、催化重整均生成新物质，属于化学变化。' },
    { id: 'resources-3', type: 'judge', stem: '煤的干馏是将煤隔绝空气加强热使其分解的过程，属于物理变化。', answer: '错', analysis: '煤的干馏生成焦炭、煤焦油、焦炉气等新物质，属于化学变化。' },
    { id: 'resources-4', type: 'fill', stem: '工业炼铁高炉中，Fe₂O₃ 被 CO 还原的化学方程式为 Fe₂O₃ + 3CO =高温= 2Fe + ____。', answer: '3CO₂', accept: ['3CO2', '3CO₂'], analysis: 'Fe₂O₃ + 3CO =高温= 2Fe + 3CO₂，CO 作还原剂，Fe₂O₃ 发生还原反应。' }
  ],
  'chemicals-use': [
    { id: 'chemicals-use-1', type: 'single', stem: '下列化肥中，不能与熟石灰混合施用的是：', options: ['尿素', '氯化钾', '硝酸铵', '硫酸钾'], answer: 'C', analysis: '硝酸铵是铵态氮肥，与熟石灰（碱性）混合会放出 NH₃，降低氮肥肥效；尿素、钾肥不含 NH₄⁺，一般可与熟石灰混用。' },
    { id: 'chemicals-use-2', type: 'single', stem: '下列物质中，可作为食品防腐剂的是：', options: ['三聚氰胺', '山梨酸钾', '苏丹红', '工业甲醛'], answer: 'B', analysis: '山梨酸钾是合法食品防腐剂，需按标准限量使用；三聚氰胺、苏丹红、工业甲醛属于非法添加物，严禁用于食品。' },
    { id: 'chemicals-use-3', type: 'judge', stem: '抗生素可以治疗病毒感染引起的普通感冒，应尽早大量服用。', answer: '错', analysis: '抗生素主要用于治疗细菌等敏感病原体感染，对病毒无效；滥用抗生素会导致细菌耐药性增强等危害。' },
    { id: 'chemicals-use-4', type: 'fill', stem: '浓硫酸沾到皮肤上，应先用干布拭去，再用大量水冲洗，最后涂上 3%~5% 的____溶液。', answer: 'NaHCO₃', accept: ['碳酸氢钠', 'NaHCO3', 'NaHCO₃'], analysis: 'NaHCO₃ 溶液呈弱碱性，可中和残余的酸；碱液沾到皮肤上则用 1% 硼酸溶液处理。' }
  ],
  environment: [
    { id: 'environment-1', type: 'single', stem: '形成酸雨的主要气体是：', options: ['CO₂ 和 CH₄', 'SO₂ 和 NOₓ', 'N₂ 和 O₂', 'CO 和 H₂'], answer: 'B', analysis: 'SO₂ 和 NOₓ 溶于雨水生成硫酸、硝酸等强酸，形成酸雨；CO₂ 主要导致温室效应。' },
    { id: 'environment-2', type: 'single', stem: '水体富营养化会造成藻类大量繁殖，其主要原因是水体中富含：', options: ['NaCl', 'N、P 等营养元素', 'O₂', 'CaCO₃'], answer: 'B', analysis: '含氮、磷的生活污水和农业废水大量排入，使藻类等水生植物过度繁殖，死后分解消耗溶解氧，导致水质恶化。' },
    { id: 'environment-3', type: 'judge', stem: '绿色化学的核心是“先污染、后治理”，加大末端治理力度。', answer: '错', analysis: '绿色化学的核心是利用化学原理从源头上减少和消除污染，而不是先污染后治理。' },
    { id: 'environment-4', type: 'fill', stem: '原子利用率的计算式为：原子利用率 = 目标产物质量 ÷ ____总质量 × 100%。', answer: '生成物', accept: ['生成物', '生成物总质量'], analysis: '原子利用率 = 目标产物质量 ÷ 生成物总质量 × 100%；理想情况下为 100%，副产物越少，原子利用率越高。' }
  ]
}

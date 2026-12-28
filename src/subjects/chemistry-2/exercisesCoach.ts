import type { Exercise } from '../../core/types'

/** 各小节配套重点题型（每节 4 题，全部带「重点题型」标签） */
export const exercisesCoach: Record<string, Exercise[]> = {
  sulfur: [
    { id: 'sulfur-c1', type: 'single', stem: '将 SO₂ 通入下列溶液，褪色原理与另外三项不同的是：', options: ['品红溶液', '溴水', '酸性 KMnO₄ 溶液', '氯水'], answer: 'A', analysis: '品红褪色利用 SO₂ 的漂白性，加热后恢复；溴水、酸性 KMnO₄、氯水褪色利用 SO₂ 的还原性。', source: '高考常考', tags: ['重点题型'] },
    { id: 'sulfur-c2', type: 'multiple', stem: '下列有关浓硫酸的说法正确的是：', options: ['常温下可用铁罐储运浓硫酸', '浓硫酸可干燥 SO₂、CO₂', '铜与浓硫酸反应中浓硫酸只作氧化剂', '浓硫酸能使蔗糖炭化变黑，体现脱水性'], answer: 'ABD', analysis: '常温下浓硫酸使 Fe 钝化，可用铁罐储运；浓硫酸可干燥 SO₂、CO₂ 等酸性或中性气体；铜与浓硫酸反应中浓硫酸既作氧化剂又显酸性，C 错误；蔗糖炭化体现脱水性。', source: '高考常考', tags: ['重点题型'] },
    { id: 'sulfur-c3', type: 'fill', stem: '检验 SO₄²⁻ 时，应先加入足量____酸化，再滴加 BaCl₂ 溶液。', answer: '稀盐酸', accept: ['盐酸', '稀HCl', 'HCl'], analysis: '先加稀盐酸排除 CO₃²⁻、SO₃²⁻、Ag⁺ 干扰；不能用稀硝酸，以免氧化 SO₃²⁻ 造成误判。', source: '高考常考', tags: ['重点题型'] },
    { id: 'sulfur-c4', type: 'short', stem: '写出铜与浓硫酸共热反应的化学方程式。', answer: 'Cu + 2H₂SO₄(浓) =Δ= CuSO₄ + SO₂↑ + 2H₂O', analysis: '每 2 mol H₂SO₄ 参加反应，只有 1 mol 中 S 由 +6 降到 +4 生成 SO₂，被还原的 H₂SO₄ 占参加反应的一半。', source: '高考常考', tags: ['重点题型'] }
  ],
  nitrogen: [
    { id: 'nitrogen-c1', type: 'single', stem: '将盛满 NO₂ 的试管倒扣在水中，最终试管内剩余气体体积约占原体积的：', options: ['1/2', '1/3', '2/3', '1/4'], answer: 'B', analysis: '3NO₂ + H₂O = 2HNO₃ + NO，3 体积 NO₂ 生成 1 体积 NO，剩余气体约占原体积的 1/3。', source: '高考常考', tags: ['重点题型'] },
    { id: 'nitrogen-c2', type: 'multiple', stem: '下列有关氨和铵盐的说法正确的是：', options: ['NH₃ 可用碱石灰干燥', 'NH₃ 可用向下排空气法收集', 'NH₄⁺ 与 OH⁻ 在加热条件下反应放出 NH₃', '铵态氮肥可与草木灰混合施用'], answer: 'ABC', analysis: 'NH₃ 是碱性气体，用碱石灰干燥、向下排空气法收集；NH₄⁺ 与 OH⁻ 加热生成 NH₃；草木灰显碱性，会使铵态氮肥放出 NH₃ 降低肥效，D 错误。', source: '高考常考', tags: ['重点题型'] },
    { id: 'nitrogen-c3', type: 'fill', stem: '铜与足量稀硝酸反应，还原产物是____（填化学式）。', answer: 'NO', accept: ['一氧化氮'], analysis: '3Cu + 8HNO₃(稀) = 3Cu(NO₃)₂ + 2NO↑ + 4H₂O，稀硝酸的还原产物为 NO。', source: '高考常考', tags: ['重点题型'] },
    { id: 'nitrogen-c4', type: 'short', stem: '3.2 g Cu 与足量稀硝酸充分反应，求生成 NO 的物质的量（M(Cu)=64 g/mol）。', answer: '1/30 mol（约 0.0333 mol）', accept: ['0.0333', '1/30', '0.0333mol'], analysis: 'n(Cu)=3.2/64=0.05 mol；由 3Cu ~ 2NO 得 n(NO)=0.05×2/3=1/30 mol。', source: '高考常考', tags: ['重点题型'] }
  ],
  'nonmetal-materials': [
    { id: 'nonmetal-materials-c1', type: 'single', stem: '下列物质与主要用途对应错误的是：', options: ['高纯硅——芯片', 'SiO₂——光导纤维', 'SiC——耐高温结构陶瓷', 'SiO₂——太阳能电池'], answer: 'D', analysis: '制造太阳能电池的是高纯硅，不是 SiO₂；光导纤维主要成分为 SiO₂。', source: '高考常考', tags: ['重点题型'] },
    { id: 'nonmetal-materials-c2', type: 'multiple', stem: '下列有关 SiO₂ 的说法正确的是：', options: ['是酸性氧化物', '能与 NaOH 溶液反应', '能与氢氟酸反应', '能与水反应生成硅酸'], answer: 'ABC', analysis: 'SiO₂ 是酸性氧化物，能与 NaOH 反应生成 Na₂SiO₃ 和水；能与 HF 反应刻蚀玻璃；不溶于水也不与水反应，D 错误。', source: '高考常考', tags: ['重点题型'] },
    { id: 'nonmetal-materials-c3', type: 'fill', stem: '普通玻璃生产的主要原料是纯碱、石灰石和____。', answer: '石英砂', accept: ['石英砂', 'SiO₂', '二氧化硅'], analysis: '普通玻璃由纯碱、石灰石、石英砂共熔制得，主要成分为 Na₂SiO₃、CaSiO₃ 和 SiO₂。', source: '高考常考', tags: ['重点题型'] },
    { id: 'nonmetal-materials-c4', type: 'short', stem: '写出二氧化硅与氢氧化钠溶液反应、二氧化硅与氢氟酸反应的化学方程式。', answer: 'SiO₂ + 2NaOH = Na₂SiO₃ + H₂O；SiO₂ + 4HF = SiF₄↑ + 2H₂O', analysis: 'SiO₂ 是酸性氧化物，但难溶于水；与 HF 反应是 SiO₂ 的特性，常用于刻蚀玻璃。', source: '高考常考', tags: ['重点题型'] }
  ],
  'energy-change': [
    { id: 'energy-change-c1', type: 'single', stem: '下列反应中属于吸热反应的是：', options: ['Ba(OH)₂·8H₂O 与 NH₄Cl 晶体反应', '氢气燃烧', '锌与稀硫酸反应', '酸碱中和反应'], answer: 'A', analysis: 'Ba(OH)₂·8H₂O 与 NH₄Cl 反应吸收热量，是常见吸热反应；燃烧、活泼金属与酸、中和反应均为放热反应。', source: '高考常考', tags: ['重点题型'] },
    { id: 'energy-change-c2', type: 'multiple', stem: '关于 Zn—Cu—稀硫酸原电池，下列说法正确的是：', options: ['Zn 为负极，发生氧化反应', 'Cu 为正极，表面有气泡产生', '电子由 Zn 经导线流向 Cu', '溶液中 H⁺ 向 Zn 电极移动'], answer: 'ABC', analysis: 'Zn 较活泼，作负极失电子发生氧化反应；Cu 作正极，H⁺ 在其表面得电子生成 H₂；电子由负极 Zn 流向正极 Cu；溶液中阳离子 H⁺ 向正极 Cu 移动，D 错误。', source: '高考常考', tags: ['重点题型'] },
    { id: 'energy-change-c3', type: 'fill', stem: '氢氧燃料电池中，通入 H₂ 的一极是____极。', answer: '负', accept: ['负极', '负'], analysis: '燃料电池中燃料在负极失电子发生氧化反应，氧化剂 O₂ 在正极得电子发生还原反应。', source: '高考常考', tags: ['重点题型'] },
    { id: 'energy-change-c4', type: 'short', stem: '写出碱性氢氧燃料电池的负极反应式和总反应化学方程式。', answer: '负极：H₂ + 2OH⁻ - 2e⁻ = 2H₂O；总反应：2H₂ + O₂ = 2H₂O', analysis: '碱性条件下负极 H₂ 失电子生成的 H⁺ 与 OH⁻ 结合成水，故负极反应为 H₂ + 2OH⁻ - 2e⁻ = 2H₂O；正极 O₂ + 2H₂O + 4e⁻ = 4OH⁻，两式相加得总反应。', source: '高考常考', tags: ['重点题型'] }
  ],
  'rate-limit': [
    { id: 'rate-limit-c1', type: 'single', stem: '在 2 L 容器中发生反应，1 min 内某反应物减少 0.6 mol，则其平均反应速率为：', options: ['0.3 mol/(L·min)', '0.6 mol/(L·min)', '0.15 mol/(L·min)', '0.3 mol/L'], answer: 'A', analysis: 'Δc=0.6 mol÷2 L=0.3 mol/L，v=Δc/Δt=0.3 mol/L÷1 min=0.3 mol/(L·min)。', source: '高考常考', tags: ['重点题型'] },
    { id: 'rate-limit-c2', type: 'multiple', stem: '对于反应 N₂(g) + 3H₂(g) ⇌ 2NH₃(g)，能说明达到平衡状态的是：', options: ['N₂ 的消耗速率等于 N₂ 的生成速率', 'N₂、H₂、NH₃ 的浓度之比为 1:3:2', '容器内气体总压强不再变化', '容器内混合气体密度不再变化'], answer: 'AC', analysis: '同一物质消耗速率等于生成速率即 v正=v逆，A 正确；浓度比为计量数之比不能说明不变，B 错误；反应前后气体分子数不等，恒容下压强不变说明气体总物质的量不变，C 正确；气体总质量和体积始终不变，密度始终不变，D 错误。', source: '高考常考', tags: ['重点题型'] },
    { id: 'rate-limit-c3', type: 'fill', stem: '催化剂能加快化学反应速率，但不会使化学平衡发生____。', answer: '移动', accept: ['移动', '移动'], analysis: '催化剂同等程度地加快正、逆反应速率，缩短达到平衡的时间，但不改变平衡状态，不能提高平衡转化率。', source: '高考常考', tags: ['重点题型'] },
    { id: 'rate-limit-c4', type: 'short', stem: '对于放热反应 N₂(g) + 3H₂(g) ⇌ 2NH₃(g)，升高温度、增大压强分别使平衡向哪个方向移动？', answer: '升高温度平衡向逆反应方向移动；增大压强平衡向正反应方向移动。', analysis: '升温平衡向吸热方向移动，正反应放热，故逆向移动；正反应气体分子数 4→2，增大压强平衡向气体分子数减小的正反应方向移动。', source: '高考常考', tags: ['重点题型'] }
  ],
  'organic-basics': [
    { id: 'organic-basics-c1', type: 'single', stem: '下列关于甲烷的说法正确的是：', options: ['CH₂Cl₂ 有两种结构', '甲烷能使酸性 KMnO₄ 溶液褪色', '甲烷与氯气在光照下发生取代反应', '甲烷与氯气在暗处剧烈反应'], answer: 'C', analysis: 'CH₂Cl₂ 只有一种结构，说明甲烷是正四面体；甲烷不能使酸性 KMnO₄ 溶液褪色；与 Cl₂ 在光照下发生取代反应，暗处不反应。', source: '高考常考', tags: ['重点题型'] },
    { id: 'organic-basics-c2', type: 'multiple', stem: '下列各组物质中，互为同分异构体的是：', options: ['正丁烷与异丁烷', '正戊烷与新戊烷', 'CH₄ 与 C₂H₆', '¹H 与 ²H'], answer: 'AB', analysis: '正丁烷与异丁烷均为 C₄H₁₀，结构不同；正戊烷与新戊烷均为 C₅H₁₂，结构不同，均互为同分异构体。CH₄ 与 C₂H₆ 是同系物；¹H 与 ²H 是同位素。', source: '高考常考', tags: ['重点题型'] },
    { id: 'organic-basics-c3', type: 'fill', stem: '分子式为 C₅H₁₂ 的烷烃有____种同分异构体。', answer: '3', accept: ['3', '三'], analysis: 'C₅H₁₂ 有正戊烷、异戊烷、新戊烷 3 种同分异构体。', source: '高考常考', tags: ['重点题型'] },
    { id: 'organic-basics-c4', type: 'short', stem: '写出甲烷与氯气在光照下生成一氯甲烷的化学方程式，并指出反应类型。', answer: 'CH₄ + Cl₂ =光照= CH₃Cl + HCl；取代反应', analysis: '甲烷与氯气在光照条件下发生取代反应，每取代 1 个 H 原子消耗 1 个 Cl₂ 并生成 1 个 HCl。', source: '高考常考', tags: ['重点题型'] }
  ],
  'ethylene-polymers': [
    { id: 'ethylene-polymers-c1', type: 'single', stem: '乙烯能使溴的四氯化碳溶液褪色，该反应类型是：', options: ['取代反应', '加成反应', '加聚反应', '氧化反应'], answer: 'B', analysis: '乙烯含碳碳双键，与 Br₂ 发生加成反应生成 1,2-二溴乙烷，使溴的 CCl₄ 溶液褪色。', source: '高考常考', tags: ['重点题型'] },
    { id: 'ethylene-polymers-c2', type: 'multiple', stem: '关于乙烯和聚乙烯的说法正确的是：', options: ['乙烯能使酸性 KMnO₄ 溶液褪色', '聚乙烯分子中含有碳碳双键', '乙烯是聚乙烯的单体', '聚乙烯是纯净物'], answer: 'AC', analysis: '乙烯含双键，能被酸性 KMnO₄ 氧化而褪色；加聚后双键消失，聚乙烯不含双键；乙烯是单体；n 不同，聚乙烯是混合物，B、D 错误。', source: '高考常考', tags: ['重点题型'] },
    { id: 'ethylene-polymers-c3', type: 'fill', stem: '除去甲烷中混有的少量乙烯，可将气体通过盛有____的洗气瓶。', answer: '溴水', accept: ['溴水', '溴的四氯化碳溶液', '溴的CCl4溶液'], analysis: '乙烯与溴水加成被吸收，甲烷不反应；不用酸性 KMnO₄，因为乙烯被氧化为 CO₂ 引入新杂质。', source: '高考常考', tags: ['重点题型'] },
    { id: 'ethylene-polymers-c4', type: 'short', stem: '写出乙烯与溴水反应、乙烯发生加聚反应的化学方程式。', answer: 'CH₂=CH₂ + Br₂ → CH₂BrCH₂Br；n CH₂=CH₂ =催化剂= [CH₂—CH₂]ₙ', analysis: '乙烯与溴发生加成反应生成 1,2-二溴乙烷；加聚反应中双键打开，生成聚乙烯，链节为 —CH₂—CH₂—。', source: '高考常考', tags: ['重点题型'] }
  ],
  'ethanol-acetic': [
    { id: 'ethanol-acetic-c1', type: 'single', stem: '用 ¹⁸O 标记乙醇（C₂H₅¹⁸OH）与乙酸发生酯化反应，¹⁸O 主要存在于：', options: ['乙酸中', '乙酸乙酯中', '水中', '乙醇中'], answer: 'B', analysis: '酯化反应“酸脱羟基、醇脱氢”，乙醇失去羟基上的 H，¹⁸O 留在生成的乙酸乙酯中。', source: '高考常考', tags: ['重点题型'] },
    { id: 'ethanol-acetic-c2', type: 'multiple', stem: '关于实验室制取乙酸乙酯的说法正确的是：', options: ['浓硫酸作催化剂和吸水剂', '导管末端不能伸入饱和 Na₂CO₃ 溶液液面以下', '饱和 Na₂CO₃ 溶液可中和乙酸、溶解乙醇', '乙酸乙酯在饱和 Na₂CO₃ 溶液下层'], answer: 'ABC', analysis: '浓硫酸作催化剂和吸水剂；导管悬在液面上方防倒吸；饱和 Na₂CO₃ 中和乙酸、溶解乙醇、降低乙酸乙酯溶解度；乙酸乙酯密度比水小，在上层，D 错误。', source: '高考常考', tags: ['重点题型'] },
    { id: 'ethanol-acetic-c3', type: 'fill', stem: '乙酸与 NaHCO₃ 反应生成 CO₂，说明乙酸酸性比碳酸____（填“强”或“弱”）。', answer: '强', accept: ['强', '强于', '强于碳酸'], analysis: '乙酸与 NaHCO₃ 反应：CH₃COOH + NaHCO₃ = CH₃COONa + H₂O + CO₂↑，符合强酸制弱酸，说明乙酸酸性强于碳酸。', source: '高考常考', tags: ['重点题型'] },
    { id: 'ethanol-acetic-c4', type: 'short', stem: '写出乙酸与乙醇在浓硫酸、加热条件下反应的化学方程式。', answer: 'CH₃COOH + CH₃CH₂OH ⇌浓硫酸/Δ CH₃COOCH₂CH₃ + H₂O', analysis: '酯化反应属于取代反应，可逆，浓硫酸作催化剂和吸水剂，生成乙酸乙酯和水。', source: '高考常考', tags: ['重点题型'] }
  ],
  nutrients: [
    { id: 'nutrients-c1', type: 'single', stem: '检验淀粉水解产物中含有葡萄糖，正确的操作是：', options: ['向水解液中直接加新制 Cu(OH)₂ 悬浊液加热', '先加 NaOH 中和硫酸至碱性，再加新制 Cu(OH)₂ 悬浊液加热', '向水解液中加碘水', '向水解液中加浓硝酸'], answer: 'B', analysis: '淀粉水解用稀硫酸催化，水解液显酸性，必须先加 NaOH 中和至碱性，再加新制 Cu(OH)₂ 悬浊液加热，出现砖红色沉淀说明有葡萄糖。', source: '高考常考', tags: ['重点题型'] },
    { id: 'nutrients-c2', type: 'multiple', stem: '下列有关油脂和蛋白质的说法正确的是：', options: ['油脂属于高分子化合物', '油脂在碱性条件下的水解称为皂化反应', '蛋白质盐析是可逆的物理变化', '蛋白质遇重金属盐发生变性，不可逆'], answer: 'BCD', analysis: '油脂相对分子质量较小，不属于高分子化合物，A 错误；油脂碱性水解为皂化反应；蛋白质盐析可逆，属物理变化；重金属盐使蛋白质变性不可逆，B、C、D 正确。', source: '高考常考', tags: ['重点题型'] },
    { id: 'nutrients-c3', type: 'fill', stem: '含有苯环的蛋白质遇浓硝酸会变____色。', answer: '黄', accept: ['黄色', '黄'], analysis: '含有苯环的蛋白质遇浓硝酸发生颜色反应，变黄色，可用于检验蛋白质。', source: '高考常考', tags: ['重点题型'] },
    { id: 'nutrients-c4', type: 'short', stem: '写出淀粉在稀硫酸催化下水解生成葡萄糖的化学方程式（用 (C₆H₁₀O₅)ₙ 表示淀粉）。', answer: '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆', analysis: '淀粉是多糖，在酸或酶催化下最终水解生成葡萄糖；检验水解产物前需先中和硫酸至碱性。', source: '高考常考', tags: ['重点题型'] }
  ],
  resources: [
    { id: 'resources-c1', type: 'single', stem: '工业上电解熔融 Al₂O₃ 制铝时加入冰晶石的作用是：', options: ['作还原剂', '作催化剂', '作助熔剂，降低 Al₂O₃ 熔点', '吸收产生的氧气'], answer: 'C', analysis: '冰晶石作助熔剂，降低 Al₂O₃ 的熔化温度，节约能源，不参与氧化还原反应。', source: '高考常考', tags: ['重点题型'] },
    { id: 'resources-c2', type: 'multiple', stem: '下列变化中属于化学变化的是：', options: ['石油分馏', '煤的干馏', '煤的气化', '海水晒盐'], answer: 'BC', analysis: '煤的干馏、气化生成新物质，属于化学变化；石油分馏、海水晒盐属于物理变化。', source: '高考常考', tags: ['重点题型'] },
    { id: 'resources-c3', type: 'fill', stem: '工业上电解熔融氧化铝制取铝的化学方程式为 2Al₂O₃(熔融) =电解= 4Al + ____↑。', answer: '3O₂', accept: ['3O2', '3O₂'], analysis: '电解熔融 Al₂O₃ 生成 Al 和 O₂，化学方程式为 2Al₂O₃(熔融) =电解= 4Al + 3O₂↑。', source: '高考常考', tags: ['重点题型'] },
    { id: 'resources-c4', type: 'short', stem: '写出煤的气化（C 与 H₂O(g) 反应）的化学方程式。', answer: 'C + H₂O(g) =高温= CO + H₂', analysis: '煤的气化：C + H₂O(g) =高温= CO + H₂，生成新物质，属于化学变化；石油裂解是长链烃在高温下断裂为短链气态烃（如乙烯），也属于化学变化。', source: '高考常考', tags: ['重点题型'] }
  ],
  'chemicals-use': [
    { id: 'chemicals-use-c1', type: 'single', stem: '下列化肥中，不能与草木灰混合施用的是：', options: ['尿素', '硝酸铵', '氯化钾', '硫酸钾'], answer: 'B', analysis: '硝酸铵属于铵态氮肥，草木灰显碱性，混合会放出 NH₃ 降低肥效；尿素、钾肥不含 NH₄⁺，一般可与草木灰混用。', source: '高考常考', tags: ['重点题型'] },
    { id: 'chemicals-use-c2', type: 'multiple', stem: '下列关于食品添加剂的说法正确的是：', options: ['山梨酸钾可用作防腐剂', '亚硝酸钠有毒，不能作食品添加剂', '维生素 C 具有还原性，可用作抗氧化剂', '食品添加剂必须按国家标准规定的范围和限量使用'], answer: 'ACD', analysis: '山梨酸钾是常见防腐剂；维生素 C 有还原性，可作抗氧化剂；食品添加剂须依法按范围和限量使用；亚硝酸钠可作为防腐剂但必须严格限量，B 错误。', source: '高考常考', tags: ['重点题型'] },
    { id: 'chemicals-use-c3', type: 'fill', stem: '浓硫酸沾到皮肤上，应先用干布拭去，再用大量水冲洗，最后涂上 3%~5% 的____溶液。', answer: 'NaHCO₃', accept: ['碳酸氢钠', 'NaHCO3', 'NaHCO₃'], analysis: 'NaHCO₃ 溶液呈弱碱性，可中和残余酸；碱液沾皮肤则用 1% 硼酸溶液处理。', source: '高考常考', tags: ['重点题型'] },
    { id: 'chemicals-use-c4', type: 'short', stem: '尿素 CO(NH₂)₂ 中氮元素的质量分数是多少？（结果保留一位小数，相对原子质量 N=14）', answer: '46.7%', accept: ['46.7%', '46.7', '46.7％'], analysis: '尿素相对分子质量为 60，含 2 个 N，氮元素质量分数 = 2×14÷60×100%≈46.7%。', source: '高考常考', tags: ['重点题型'] }
  ],
  environment: [
    { id: 'environment-c1', type: 'single', stem: '下列环境问题与主要成因对应错误的是：', options: ['酸雨——SO₂、NOₓ', '光化学烟雾——NOₓ、VOCs', '臭氧层空洞——CO₂ 排放', '水体富营养化——含氮、磷废水'], answer: 'C', analysis: '臭氧层空洞主要由氟氯代烷、NOₓ 等消耗臭氧引起；CO₂ 主要导致温室效应。', source: '高考常考', tags: ['重点题型'] },
    { id: 'environment-c2', type: 'multiple', stem: '下列做法符合绿色化学思想的是：', options: ['选用无毒无害原料', '提高原子利用率，减少副产物', '将废水稀释后直接排放', '回收利用副产物'], answer: 'ABD', analysis: '绿色化学强调源头减污、无毒原料、提高原子经济性、循环利用；稀释排放只是转移污染物，不符合绿色化学，C 错误。', source: '高考常考', tags: ['重点题型'] },
    { id: 'environment-c3', type: 'fill', stem: '原子利用率 = 目标产物质量 ÷ ____总质量 × 100%。', answer: '生成物', accept: ['生成物', '生成物总质量'], analysis: '原子利用率表示目标产物质量占生成物总质量的比例，副产物越少，原子利用率越高。', source: '高考常考', tags: ['重点题型'] },
    { id: 'environment-c4', type: 'short', stem: '某反应 100 g 反应物全部转化为 80 g 目标产物和 20 g 副产物，求原子利用率。', answer: '80%', accept: ['80%', '80', '80％'], analysis: '原子利用率 = 80 g ÷ (80 g + 20 g) × 100% = 80%。', source: '高考常考', tags: ['重点题型'] }
  ]
}

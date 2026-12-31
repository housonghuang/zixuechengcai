import type { Exercise } from '../../core/types'

/**
 * 九年级上册化学第六章（jc9-6）配套重点题型：
 * jc9-carbon 4 题、jc9-carbon-oxide 16 题（flagship）、jc9-co2-prep 4 题，共 24 题，均带「重点题型」标签。
 */
export const exercisesCoachJ6: Record<string, Exercise[]> = {
  'jc9-carbon': [
    {
      id: 'j9c-c-c1',
      type: 'single',
      stem: '在「C—CO—CO₂」碳三角转化关系中，下列转化不能通过一步化学反应实现的是：',
      options: ['C → CO₂（氧气充足时燃烧）', 'CO₂ → CO（与碳高温反应）', 'CO → CO₂（燃烧或还原氧化铜）', 'CO → C（常温常压下直接分解）'],
      answer: 'D',
      analysis: 'C + O₂ =点燃= CO₂；CO₂ + C =高温= 2CO；2CO + O₂ =点燃= 2CO₂（或 CO + CuO =Δ= Cu + CO₂）。初中阶段 CO 不能通过一步常规反应转化为碳单质。易错点：碳三角的三个常规方向要熟记，特别注意 CO₂→CO 需要「高温＋碳」。',
      source: '广东中考题型改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-c-c2',
      type: 'multiple',
      stem: '关于碳单质及碳的氧化物的说法正确的是（　　）（多选）。',
      options: ['金刚石和石墨在氧气中充分燃烧的产物相同', '石墨在一定条件下转化为金刚石属于化学变化', 'C₆₀ 是由碳、氧两种元素组成的化合物', '活性炭吸附异味的过程属于物理变化'],
      answer: 'ABD',
      analysis: 'A 均为 CO₂；B 生成了结构与性质不同的新物质，属化学变化；D 吸附未生成新物质。C 错：C₆₀ 只含碳元素，是碳的单质，由 C₆₀ 分子构成。',
      source: '广州深圳中考题型改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-c-c3',
      type: 'fill',
      stem: '二氧化碳与碳在高温下反应生成一氧化碳的化学方程式为____。',
      answer: 'C + CO₂ =高温= 2CO',
      accept: ['CO₂+C=高温=2CO', 'C+CO2=高温=2CO', 'C + CO2 =高温= 2CO'],
      analysis: 'C + CO₂ =高温= 2CO，是碳三角中「CO₂→CO」的关键反应，也是化合反应、吸热反应。易错点：条件必须写「高温」；产物 CO 前系数为 2，不要漏配。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-c-c4',
      type: 'short',
      autoGradable: true,
      stem: '写出木炭粉在高温下还原氧化铜的化学方程式：',
      answer: 'C + 2CuO =高温= 2Cu + CO₂↑',
      accept: ['2CuO + C =高温= 2Cu + CO₂↑', 'C+2CuO=高温=2Cu+CO2↑', '2CuO+C=高温=2Cu+CO2↑'],
      analysis: '碳夺取氧化铜中的氧：C + 2CuO =高温= 2Cu + CO₂↑，黑色粉末中出现红色固体铜，气体使澄清石灰水变浑浊。易错点：条件「高温」；碳作还原剂，自身被氧化为 CO₂。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    }
  ],
  'jc9-carbon-oxide': [
    {
      id: 'j9c-cox-c1',
      type: 'single',
      stem: '在碳三角转化中，反应 CO₂ + C =高温= 2CO 的分类与能量变化判断正确的是：',
      options: ['属于化合反应，且为吸热反应', '属于分解反应，且为放热反应', '属于置换反应', '既不是化合反应也不是氧化还原反应'],
      answer: 'A',
      analysis: '两种反应物生成一种生成物（CO），属化合反应；该反应需在高温下持续吸热才能进行，属吸热反应。易错点：反应物有单质和化合物但生成物只有一种化合物，不是置换反应；碳被氧化、CO₂ 被还原，存在化合价变化。',
      source: '广东各地市模拟改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c2',
      type: 'multiple',
      stem: '下列物质转化中，能通过一步反应实现的是（　　）（多选）。',
      options: ['CO₂ → CO', 'CO → CO₂', 'C → CO', 'CO → H₂CO₃'],
      answer: 'ABC',
      analysis: 'CO₂ + C =高温= 2CO；2CO + O₂ =点燃= 2CO₂（或还原 CuO）；2C + O₂(不足) =点燃= 2CO。D 错：CO 不与水反应，不能一步生成碳酸，碳酸由 CO₂ 与水反应生成。',
      source: '广东中考题型改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c3',
      type: 'fill',
      stem: '一氧化碳燃烧生成二氧化碳的化学方程式为____。',
      answer: '2CO + O₂ =点燃= 2CO₂',
      accept: ['2CO+O2=点燃=2CO2', '2CO + O2 =点燃= 2CO2'],
      analysis: '2CO + O₂ =点燃= 2CO₂，燃烧时发出蓝色火焰，CO 表现可燃性。易错点：配平系数为 2:1:2，条件「点燃」；尾气中的 CO 可用点燃法处理。',
      source: '教材改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c4',
      type: 'short',
      autoGradable: true,
      stem: '写出二氧化碳与水反应生成碳酸的化学方程式：',
      answer: 'CO₂ + H₂O = H₂CO₃',
      accept: ['CO2+H2O=H2CO3', 'CO₂+H₂O=H₂CO₃'],
      analysis: 'CO₂ + H₂O = H₂CO₃，生成的碳酸使紫色石蕊溶液变红；碳酸不稳定，受热易分解：H₂CO₃ = H₂O + CO₂↑。易错点：使石蕊变红的是碳酸而不是 CO₂ 本身。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c5',
      type: 'single',
      stem: '用一氧化碳还原氧化铜的实验装置中，关于尾气的处理正确的是：',
      options: ['CO 无毒，可直接排入空气中', '在尾气导管口点燃或用气球收集', '用澄清石灰水即可把 CO 完全吸收', '实验结束时先停止通 CO，再停止加热'],
      answer: 'B',
      analysis: 'CO 有毒且难溶于水，尾气必须点燃转化为 CO₂ 或用气球收集。易错点：澄清石灰水只能吸收 CO₂ 不能吸收 CO；结束时先停热再继续通 CO 至冷却，防止生成的铜被空气重新氧化。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c6',
      type: 'multiple',
      stem: '关于一氧化碳还原氧化铜实验的说法正确的是（　　）（多选）。',
      options: ['开始时先通 CO 排尽装置内空气，再加热氧化铜', '结束时先停止加热，继续通 CO 至试管冷却', '可观察到黑色粉末逐渐变为红色，生成的气体使澄清石灰水变浑浊', '反应方程式 CO + CuO =高温= Cu + CO₂ 中条件必须写「高温」'],
      answer: 'ABC',
      analysis: '「一氧化碳早出晚归，酒精灯迟到早退」保证不爆炸、铜不被氧化；现象为黑色 CuO→红色 Cu、生成 CO₂。D 错：CO 还原 CuO 只需「加热（Δ）」，不必写「高温」。',
      source: '广州深圳中考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c7',
      type: 'single',
      stem: '鉴别两瓶无色气体 CO 和 CO₂，下列方案最严谨的是：',
      options: ['分别伸入带火星的木条', '分别通入澄清石灰水，或先通过灼热 CuO 再检验生成气体', '分别闻气味', '分别观察气体颜色'],
      answer: 'B',
      analysis: 'CO₂ 使澄清石灰水变浑浊而 CO 不能；也可利用 CO 还原灼热 CuO 生成 CO₂（黑色变红且气体使石灰水浑浊）来鉴别。易错点：带火星木条在两种气体中都不复燃，闻气味与看颜色对两种无色无味气体均无效，且 CO 有毒不可直接闻。',
      source: '广东各地市模拟改编',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c8',
      type: 'multiple',
      stem: '下列气体除杂方法正确的是（　　）（多选）。',
      options: ['除去 CO₂ 中少量 CO：通过灼热的氧化铜粉末', '除去 CO 中少量 CO₂：通过足量氢氧化钠溶液后再干燥', '除去 CO₂ 中少量 HCl：通过饱和碳酸氢钠溶液', '除去 CO 中少量 O₂：通过灼热的铜网'],
      answer: 'ABC',
      analysis: 'A 将 CO 氧化成 CO₂；B NaOH 吸收 CO₂ 而不吸收 CO；C 饱和 NaHCO₃ 除 HCl 且不消耗 CO₂。D 错：灼热铜网虽与 O₂ 反应，但生成的 CuO 会被 CO 还原生成 CO₂ 引入新杂质，且 CO 与 O₂ 混合受热有爆炸风险。',
      source: '广东中考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c9',
      type: 'fill',
      stem: '一氧化碳在高温下还原氧化铁（Fe₂O₃）的化学方程式为____。',
      answer: '3CO + Fe₂O₃ =高温= 2Fe + 3CO₂',
      accept: ['Fe2O3+3CO=高温=2Fe+3CO2', '3CO+Fe₂O₃=高温=2Fe+3CO₂', '3CO+Fe2O3=高温=2Fe+3CO2'],
      analysis: '3CO + Fe₂O₃ =高温= 2Fe + 3CO₂，红棕色粉末逐渐变黑（铁粉），是炼铁原理的核心反应。易错点：配平为 3:1:2:3；条件「高温」，CO 作还原剂。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c10',
      type: 'single',
      stem: '向盛有一定量澄清石灰水的烧杯中持续通入二氧化碳直至过量，下列现象描述正确的是：',
      options: ['溶液先变浑浊，继续通入过量 CO₂ 后浑浊逐渐消失又变澄清', '沉淀质量一直增大，最终保持不变', '溶液总质量始终保持不变', '从一开始就不会出现浑浊'],
      answer: 'A',
      analysis: '先 Ca(OH)₂ + CO₂ = CaCO₃↓ + H₂O 变浑浊；过量 CO₂ 继续反应 CaCO₃ + CO₂ + H₂O = Ca(HCO₃)₂，沉淀溶解变澄清。易错点：不要只记「CO₂ 使石灰水变浑浊」而忽略「过量时沉淀溶解」的过程。',
      source: '广州深圳中考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c11',
      type: 'multiple',
      stem: '关于一氧化碳与二氧化碳的比较，正确的是（　　）（多选）。',
      options: ['CO₂ 的相对分子质量为 44，CO 为 28', '等质量的 CO₂ 与 CO 中，CO 所含碳元素的质量更大', '同温同压下等体积的 CO₂ 与 CO 含有相同的分子数', '二者组成元素相同，因此化学性质也相似'],
      answer: 'ABC',
      analysis: 'A 正确；B：碳质量分数 CO 为 12/28、CO₂ 为 12/44，前者大；C：同温同压等体积气体分子数相同。D 错：分子构成不同（CO₂ 与 CO 分子是不同分子），化学性质差异很大，如 CO 可燃且有毒而 CO₂ 不可燃。',
      source: '广东中考常考',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c12',
      type: 'single',
      stem: '将 5.6 g 一氧化碳与足量氧化铜加热充分反应（CO + CuO =Δ= Cu + CO₂），生成铜的质量为（C—12，O—16，Cu—64）：',
      options: ['6.4 g', '12.8 g', '16 g', '25.6 g'],
      answer: 'B',
      analysis: 'M(CO)=28，n(CO)=5.6÷28=0.2 mol；由方程式 n(Cu)=n(CO)=0.2 mol，m(Cu)=0.2×64=12.8 g。易错点：按物质的量 1:1 换算，不能把质量 5.6 g 直接乘 64/80 当作答案（那是按 CuO 计算的比例）。',
      source: '广东各地市模拟改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c13',
      type: 'short',
      autoGradable: true,
      stem: '完全燃烧 5.6 g 一氧化碳至少需要氧气多少 g？只填数值（C—12，O—16）：',
      answer: '3.2',
      accept: ['3.2', '3.2 g', '3.2g'],
      analysis: '2CO + O₂ =点燃= 2CO₂。n(CO)=5.6÷28=0.2 mol，n(O₂)=0.1 mol，m(O₂)=0.1×32=3.2 g。易错点：先由计量数比 2:1 求 O₂ 的物质的量，再乘 M(O₂)=32，不要直接用质量比 5.6:8。',
      source: '名校期中期末改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c14',
      type: 'single',
      stem: '在密闭容器中发生反应 2CO + O₂ =点燃= 2CO₂，反应前后各物质质量如下：CO 5.6 g→0 g，O₂ 8.0 g→a g，CO₂ 0 g→b g。则 a、b 的数值分别是：',
      options: ['4.8、8.8', '0、13.6', '4.8、6.6', '3.2、8.8'],
      answer: 'A',
      analysis: 'n(CO)=5.6÷28=0.2 mol，完全反应消耗 O₂ 0.1 mol（3.2 g），剩余 O₂ a=8.0−3.2=4.8 g；生成 CO₂ 0.2 mol，b=0.2×44=8.8 g。验算：5.6+8.0=13.6=4.8+8.8，符合质量守恒。易错点：O₂ 过量时不能把 8.0 g 全部当作参加反应的质量。',
      source: '广东中考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c15',
      type: 'multiple',
      stem: '某小组为探究 CO₂ 能否与 NaOH 溶液发生反应，设计了下列方案。能达到实验目的的是（　　）（多选）。',
      options: [
        '向盛满 CO₂ 的软塑料瓶中加入 NaOH 溶液，旋紧瓶盖振荡，瓶子明显变瘪，并用等体积水做对照',
        '向 CO₂ 与 NaOH 溶液反应后的溶液中滴加稀盐酸，有气泡产生',
        '向 CO₂ 与 NaOH 溶液反应后的溶液中滴加澄清石灰水，产生白色沉淀',
        '只观察加入 NaOH 溶液前后溶液的颜色是否发生变化'
      ],
      answer: 'ABC',
      analysis: 'A 用等体积水作对照排除 CO₂ 溶于水的影响，压强下降更明显说明发生反应；B 生成碳酸钠遇盐酸放出 CO₂；C 碳酸钠与石灰水生成 CaCO₃ 白色沉淀，均证明有新物质生成。D 错：NaOH 溶液与反应产物碳酸钠溶液均为无色，观察颜色无依据。',
      source: '广东中考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'j9c-cox-c16',
      type: 'single',
      stem: '将一定质量的 CO 和 CO₂ 混合气体通过足量灼热的氧化铜，充分反应后固体质量减少了 1.6 g（减少的质量即被 CO 夺走的氧元素质量）。原混合气体中一氧化碳的质量为（C—12，O—16）：',
      options: ['1.4 g', '2.8 g', '4.4 g', '5.6 g'],
      answer: 'B',
      analysis: 'CO + CuO =Δ= Cu + CO₂，每 28 g CO 从 CuO 中夺走 16 g O。固体减重 1.6 g 即参加反应的氧元素 1.6 g，故 m(CO)=1.6×(28/16)=2.8 g。易错点：固体减轻量是「氧元素」质量而非 CO 质量，更不是 CO₂ 质量；CO₂ 不与 CuO 反应。',
      source: '广州深圳中考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    }
  ],
  'jc9-co2-prep': [
    {
      id: 'j9c-co2p-c1',
      type: 'single',
      stem: '关于实验室制取二氧化碳的装置与操作，正确的是：',
      options: ['长颈漏斗下端只需略伸入橡皮塞下方即可', '因 CO₂ 密度比空气小，采用向下排空气法收集', '验满时将燃着的木条放在集气瓶口，若熄灭说明已满', '用稀硫酸与大理石反应可加快产生气体的速率'],
      answer: 'C',
      analysis: 'CO₂ 验满用燃着木条放在「瓶口」熄灭。易错点：长颈漏斗下端须伸入液面以下形成液封（A 错）；CO₂ 密度比空气大，用向上排空气法（B 错）；稀硫酸与大理石生成微溶 CaSO₄ 会使反应很快停止（D 错）。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-co2p-c2',
      type: 'multiple',
      stem: '关于二氧化碳的制取、净化与干燥，说法正确的是（　　）（多选）。',
      options: ['装入药品前必须先检查装置的气密性', '可用带活塞的分液漏斗控制稀盐酸的滴加速度', '制得的 CO₂ 可通过饱和 NaHCO₃ 溶液除去混有的 HCl', '浓硫酸可用于干燥 CO₂ 气体'],
      answer: 'ABCD',
      analysis: '四项均正确。易错点：净化顺序应为「先除 HCl（饱和 NaHCO₃），后干燥（浓硫酸）」，若先干燥再经过水溶液会重新带入水蒸气；不能用 NaOH 溶液或 Na₂CO₃ 溶液除 HCl，因为它们会消耗 CO₂。',
      source: '广东各地市模拟改编',
      difficulty: 3,
      tags: ['重点题型']
    },
    {
      id: 'j9c-co2p-c3',
      type: 'fill',
      stem: '实验室用大理石（或石灰石）与稀盐酸制取二氧化碳的化学方程式为____。',
      answer: 'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑',
      accept: ['CaCO3 + 2HCl = CaCl2 + H2O + CO2↑', 'CaCO₃+2HCl=CaCl₂+H₂O+CO₂↑', 'CaCO3+2HCl=CaCl2+H2O+CO2↑'],
      analysis: 'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑。易错点：盐酸前系数为 2；生成的 H₂CO₃ 立即分解为 H₂O 和 CO₂↑，方程式中直接写最终产物。',
      source: '广东中考常考',
      difficulty: 2,
      tags: ['重点题型']
    },
    {
      id: 'j9c-co2p-c4',
      type: 'short',
      autoGradable: true,
      stem: '用 25 g 含 CaCO₃ 质量分数为 80% 的大理石与足量稀盐酸完全反应，可生成 CO₂ 多少 g？只填数值（Ca—40，C—12，O—16）：',
      answer: '8.8',
      accept: ['8.8', '8.8 g', '8.8g'],
      analysis: 'm(CaCO₃)=25×80%=20 g，n(CaCO₃)=20÷100=0.2 mol；由 CaCO₃ ~ CO₂ 得 n(CO₂)=0.2 mol，m(CO₂)=0.2×44=8.8 g。易错点：先按纯度求纯 CaCO₃ 质量，再用物质的量 1:1 换算。',
      source: '广东中考题型改编',
      difficulty: 3,
      tags: ['重点题型']
    }
  ]
}

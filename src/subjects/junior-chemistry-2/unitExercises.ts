import type { Exercise } from '../../core/types'

/**
 * 九年级下册化学单元过关题库：4 章 × 10 题，共 40 题。
 * 混合单选、填空与判断（answer 为「对」/「错」），难度 1~3；每章至少 2 道填空题（难度 2 或 3）。
 */
export const unitExercises: Record<string, Exercise[]> = {
  'jc9d-0': [
    {
      id: 'jc9d-0-u1',
      type: 'single',
      stem: '我国空间站使用的下列材料中，属于金属材料的是：',
      options: ['钛合金', '陶瓷基复合材料', '碳纤维', '合成橡胶'],
      answer: 'A',
      analysis: '钛合金属于金属材料（合金）。陶瓷基复合材料属于复合材料，碳纤维属于无机非金属材料或复合材料增强体，合成橡胶属于有机合成材料。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-0-u2',
      type: 'single',
      stem: '下列金属中，在金属活动性顺序中排在氢后面的是：',
      options: ['铁', '铜', '锌', '镁'],
      answer: 'B',
      analysis: '金属活动性顺序为 K、Ca、Na、Mg、Al、Zn、Fe、Sn、Pb、(H)、Cu、Hg、Ag、Pt、Au。镁、锌、铁都排在氢前面，铜排在氢后面，不能与稀盐酸、稀硫酸反应放出氢气。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-0-u3',
      type: 'single',
      stem: '把铁片放入下列溶液中，铁片表面析出红色物质且溶液由蓝色变为浅绿色的是：',
      options: ['稀硫酸', '硫酸铜溶液', '硝酸银溶液', '氯化钠溶液'],
      answer: 'B',
      analysis: '铁与硫酸铜溶液反应：Fe + CuSO₄ = FeSO₄ + Cu，铁片表面析出红色铜，溶液由蓝色变为浅绿色。铁与稀硫酸反应产生气泡；铁与硝酸银溶液反应析出银白色银；铁与氯化钠溶液不反应。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9d-0-u4',
      type: 'single',
      stem: '工业上用一氧化碳还原氧化铁炼铁，反应的化学方程式书写正确的是：',
      options: [
        '3CO + Fe₂O₃ =高温= 2Fe + 3CO₂',
        'CO + Fe₂O₃ =高温= 2Fe + CO₂',
        '3CO + Fe₂O₃ =点燃= 2Fe + 3CO₂',
        '2CO + Fe₂O₃ =高温= 2Fe + 2CO₂'
      ],
      answer: 'A',
      analysis: '一氧化碳在高温下还原氧化铁：3CO + Fe₂O₃ =高温= 2Fe + 3CO₂。B、D 未配平，C 条件应为「高温」而不是「点燃」。易错点：化学方程式要同时满足配平、条件正确、气体符号规范。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9d-0-u5',
      type: 'single',
      stem: '将过量的铁粉加入含有 Cu(NO₃)₂ 和 AgNO₃ 的混合溶液中，充分反应后过滤，则滤渣中一定含有：',
      options: ['Ag', 'Ag 和 Cu', 'Cu', 'Ag、Cu 和 Fe'],
      answer: 'D',
      analysis: '铁比铜、银都活泼，能将 Ag⁺、Cu²⁺ 全部置换出来；铁粉过量，反应后仍有剩余。因此滤渣中一定含有生成的 Ag、Cu 和过量的 Fe；滤液中只含 Fe(NO₃)₂。',
      source: '广东中考常考',
      difficulty: 3
    },
    {
      id: 'jc9d-0-u6',
      type: 'fill',
      stem: '铁与硫酸铜溶液反应的化学方程式为____。',
      answer: 'Fe + CuSO₄ = FeSO₄ + Cu',
      accept: [
        'Fe + CuSO₄ = FeSO₄ + Cu',
        'Fe+CuSO4=FeSO4+Cu',
        'Fe+CuSO₄=FeSO₄+Cu',
        'CuSO4+Fe=FeSO4+Cu',
        'CuSO₄+Fe=FeSO₄+Cu'
      ],
      analysis: '铁比铜活泼，能置换出硫酸铜中的铜：Fe + CuSO₄ = FeSO₄ + Cu。易错点：产物是 FeSO₄ 而不是 Fe₂(SO₄)₃，铁与盐溶液置换时生成 +2 价铁；该反应属于置换反应。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9d-0-u7',
      type: 'fill',
      stem: '用含 Fe₂O₃ 质量分数为 80% 的赤铁矿 2000 t，理论上可炼出含铁质量分数为 96% 的生铁____t（结果保留一位小数）。',
      answer: '1166.7',
      accept: ['1166.7', '1166.7t', '1166.7 t', '1166.7吨'],
      analysis: '2000 t 赤铁矿中含 Fe₂O₃：2000 t × 80% = 1600 t。Fe₂O₃ 中铁元素质量分数为 112/160 × 100% = 70%，m(Fe) = 1600 t × 70% = 1120 t。生铁质量 = 1120 t ÷ 96% ≈ 1166.7 t。易错点：先用纯度求纯 Fe₂O₃，再按铁元素质量分数求铁，最后除以生铁中铁的质量分数。',
      source: '广东中考题型改编',
      difficulty: 3
    },
    {
      id: 'jc9d-0-u8',
      type: 'judge',
      stem: '生铁和钢都是铁的合金，生铁是纯净的铁。',
      answer: '错',
      analysis: '生铁和钢都是铁的合金，都属于混合物。生铁含碳量为 2%~4.3%，钢含碳量为 0.03%~2%，都不是纯净的铁。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-0-u9',
      type: 'judge',
      stem: '铁生锈是铁与空气中的氧气和水共同作用的结果。',
      answer: '对',
      analysis: '铁在潮湿的空气中与氧气、水共同作用而发生锈蚀，属于缓慢氧化；铁锈的主要成分是 Fe₂O₃·xH₂O。只接触氧气或只接触水时铁都不易生锈。',
      source: '广东中考常考',
      difficulty: 1
    },
    {
      id: 'jc9d-0-u10',
      type: 'single',
      stem: '铝制品具有较好的抗腐蚀性能，主要原因是：',
      options: ['铝的化学性质不活泼', '铝表面能生成一层致密的氧化铝薄膜', '铝不与氧气反应', '铝的密度小'],
      answer: 'B',
      analysis: '铝的化学性质比较活泼，常温下就能与空气中的氧气反应，表面生成一层致密的氧化铝薄膜，阻止内部的铝继续被氧化，所以铝制品具有较好的抗腐蚀性能。易错点：铝耐腐蚀不是因为它不活泼或不与氧气反应。',
      source: '广东中考常考',
      difficulty: 2
    }
  ],

  'jc9d-1': [
    {
      id: 'jc9d-1-u1',
      type: 'single',
      stem: '下列物质属于溶液的是：',
      options: ['蔗糖水', '蒸馏水', '泥水', '植物油和水的混合物'],
      answer: 'A',
      analysis: '蔗糖水是蔗糖溶于水形成的均一、稳定的混合物，属于溶液。蒸馏水是纯净物，不是溶液；泥水属于悬浊液；植物油与水的混合物属于乳浊液。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-1-u2',
      type: 'single',
      stem: '下列固体物质溶解于水时，溶液温度明显升高的是：',
      options: ['硝酸铵', '食盐', '氢氧化钠', '蔗糖'],
      answer: 'C',
      analysis: '氢氧化钠固体溶于水放出大量热，溶液温度明显升高；硝酸铵溶解吸热，温度明显降低；食盐、蔗糖溶解时温度变化不明显。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-1-u3',
      type: 'single',
      stem: '下列关于饱和溶液的说法正确的是：',
      options: [
        '饱和溶液一定不能再溶解任何物质',
        '在相同温度下，同种溶质的饱和溶液比它的不饱和溶液浓',
        '饱和溶液一定是浓溶液',
        '不饱和溶液一定是稀溶液'
      ],
      answer: 'B',
      analysis: '饱和溶液是指在一定温度下、一定量溶剂里不能继续溶解该溶质的溶液，但还可以溶解其他溶质，A 错；相同温度下同种溶质的饱和溶液一定比不饱和溶液浓，B 正确；饱和溶液不一定是浓溶液（如饱和石灰水很稀），不饱和溶液也不一定是稀溶液，C、D 错。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9d-1-u4',
      type: 'single',
      stem: '将 10 g 氯化钠完全溶解在 40 g 水中，所得溶液的溶质质量分数为：',
      options: ['20%', '25%', '10%', '80%'],
      answer: 'A',
      analysis: '溶质质量分数 = 10 g ÷ (10 g + 40 g) × 100% = 20%。易错点：分母应是溶液质量 50 g，而不是溶剂质量 40 g。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9d-1-u5',
      type: 'single',
      stem: '将 200 g 溶质质量分数为 10% 的氯化钠溶液蒸发 100 g 水（无晶体析出），所得溶液的溶质质量分数为：',
      options: ['10%', '20%', '40%', '5%'],
      answer: 'B',
      analysis: '蒸发水时溶质质量不变：m(NaCl) = 200 g × 10% = 20 g；蒸发后溶液质量 = 200 g − 100 g = 100 g；溶质质量分数 = 20 g ÷ 100 g × 100% = 20%。',
      source: '广东各地市模拟改编',
      difficulty: 3
    },
    {
      id: 'jc9d-1-u6',
      type: 'fill',
      stem: '要加快固体物质在水中的溶解速率，可采取的一条措施是____。',
      answer: '用玻璃棒搅拌',
      accept: ['用玻璃棒搅拌', '搅拌', '加热', '升高温度', '升温', '把固体研碎', '粉碎固体', '研碎'],
      analysis: '加快固体溶解速率的常用方法有：用玻璃棒搅拌、将固体研碎（增大与水的接触面积）、适当升高温度等。易错点：搅拌只能加快溶解速率，不能增大固体的溶解度。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9d-1-u7',
      type: 'fill',
      stem: '将 100 g 溶质质量分数为 20% 的氯化钠溶液稀释成溶质质量分数为 5% 的溶液，需要加水的质量为____g。',
      answer: '300',
      accept: ['300', '300g', '300 g'],
      analysis: '稀释前后溶质质量不变：m(NaCl) = 100 g × 20% = 20 g。稀释后溶液质量 = 20 g ÷ 5% = 400 g，需加水 = 400 g − 100 g = 300 g。易错点：不要把稀释后溶液质量 400 g 当作加水量。',
      source: '广东中考常考',
      difficulty: 3
    },
    {
      id: 'jc9d-1-u8',
      type: 'judge',
      stem: '溶液都是无色透明的。',
      answer: '错',
      analysis: '溶液不一定是无色透明的，如硫酸铜溶液呈蓝色、氯化亚铁溶液呈浅绿色、氯化铁溶液呈黄色、高锰酸钾溶液呈紫红色。溶液的特征是均一、稳定、混合物。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-1-u9',
      type: 'judge',
      stem: '气体的溶解度随温度升高而减小，随压强增大而增大。',
      answer: '对',
      analysis: '气体物质的溶解度受温度和压强影响：温度升高，溶解度减小；压强增大，溶解度增大。如打开汽水瓶盖时压强减小，CO₂ 溶解度减小而逸出；夏天鱼池需增氧。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9d-1-u10',
      type: 'single',
      stem: 't ℃ 时，硝酸钾的溶解度为 60 g。t ℃ 时，硝酸钾饱和溶液中溶质、溶剂、溶液的质量比为：',
      options: ['3:5:8', '3:8:11', '5:3:8', '60:160:100'],
      answer: 'A',
      analysis: 't ℃ 时 100 g 水中最多溶解 60 g 硝酸钾，饱和溶液中溶质、溶剂、溶液质量比 = 60 g:100 g:(100 g + 60 g) = 3:5:8。易错点：顺序是「溶质:溶剂:溶液」，溶液质量等于溶质加溶剂，不能颠倒。',
      source: '广东中考常考',
      difficulty: 2
    }
  ],

  'jc9d-2': [
    {
      id: 'jc9d-2-u1',
      type: 'single',
      stem: '常温下，某溶液的 pH=11，则该溶液显：',
      options: ['酸性', '中性', '碱性', '无法判断'],
      answer: 'C',
      analysis: '常温下，pH<7 的溶液显酸性，pH=7 显中性，pH>7 显碱性。pH=11>7，该溶液显碱性。易错点：pH 越大碱性越强，pH 越小酸性越强。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-2-u2',
      type: 'single',
      stem: '下列物质中，俗称「烧碱」的是：',
      options: ['NaOH', 'Ca(OH)₂', 'Na₂CO₃', 'NaHCO₃'],
      answer: 'A',
      analysis: '氢氧化钠（NaOH）俗称烧碱、火碱、苛性钠。Ca(OH)₂ 俗称熟石灰、消石灰；Na₂CO₃ 俗称纯碱、苏打；NaHCO₃ 俗称小苏打。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-2-u3',
      type: 'single',
      stem: '下列反应属于中和反应的是：',
      options: [
        'NaOH + HNO₃ = NaNO₃ + H₂O',
        'CaCO₃ + 2HCl = CaCl₂ + H₂O + CO₂↑',
        'Fe + 2HCl = FeCl₂ + H₂↑',
        'CO₂ + 2NaOH = Na₂CO₃ + H₂O'
      ],
      answer: 'A',
      analysis: '中和反应是酸与碱作用生成盐和水的反应。A 中 NaOH 是碱、HNO₃ 是酸，生成盐 NaNO₃ 和水，属于中和反应。B 是盐与酸，C 是金属与酸，D 是非金属氧化物与碱，均不属于中和反应。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9d-2-u4',
      type: 'single',
      stem: '下列各组物质在溶液中能发生复分解反应的是：',
      options: ['NaCl 和 KNO₃', 'Na₂CO₃ 和 HCl', 'Cu 和 AgNO₃', 'Fe 和 H₂SO₄'],
      answer: 'B',
      analysis: 'Na₂CO₃ 与 HCl 交换成分生成 NaCl、H₂O 和 CO₂，有气体和水生成，能发生复分解反应。A 交换成分后仍为可溶的 NaCl 和 KNO₃，不能反应；C、D 是单质与化合物反应生成单质和化合物，属于置换反应。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9d-2-u5',
      type: 'single',
      stem: '下列除去括号内杂质的方法正确的是：',
      options: [
        'NaOH 溶液（Na₂CO₃）——加入适量稀盐酸',
        'NaCl 溶液（Na₂CO₃）——加入适量稀盐酸',
        'CO₂（HCl）——通过足量 NaOH 溶液',
        'CaO（CaCO₃）——加入足量水后过滤'
      ],
      answer: 'B',
      analysis: 'B：Na₂CO₃ + 2HCl = 2NaCl + H₂O + CO₂↑，将杂质转化为主要物质且不引入新杂质，正确。A：稀盐酸会与 NaOH 反应，消耗主要物质并引入 NaCl，错误；C：NaOH 溶液吸收 CO₂，把主要物质除去，错误；D：CaO 能与水反应生成 Ca(OH)₂，消耗主要物质，应高温煅烧除去 CaCO₃，错误。',
      source: '广东中考常考',
      difficulty: 3
    },
    {
      id: 'jc9d-2-u6',
      type: 'fill',
      stem: '用熟石灰改良酸性土壤（以稀硫酸为例）的化学方程式为____。',
      answer: 'Ca(OH)₂ + H₂SO₄ = CaSO₄ + 2H₂O',
      accept: [
        'Ca(OH)₂ + H₂SO₄ = CaSO₄ + 2H₂O',
        'Ca(OH)2+H2SO4=CaSO4+2H2O',
        'Ca(OH)₂+H₂SO₄=CaSO₄+2H₂O',
        'H2SO4+Ca(OH)2=CaSO4+2H2O',
        'H₂SO₄+Ca(OH)₂=CaSO₄+2H₂O'
      ],
      analysis: '熟石灰的主要成分是 Ca(OH)₂，显碱性，能与土壤中的酸（如硫酸）发生中和反应：Ca(OH)₂ + H₂SO₄ = CaSO₄ + 2H₂O。易错点：配平系数 1:1:1:2，水前的系数 2 不能漏；该反应属于中和反应。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9d-2-u7',
      type: 'fill',
      stem: '将 100 g 溶质质量分数为 4% 的氢氧化钠溶液与足量稀盐酸恰好完全反应，生成氯化钠的质量为____g（相对原子质量 Na—23，O—16，H—1，Cl—35.5）。',
      answer: '5.85',
      accept: ['5.85', '5.85g', '5.85 g'],
      analysis: 'm(NaOH) = 100 g × 4% = 4 g。由 NaOH + HCl = NaCl + H₂O 得 NaOH 与 NaCl 的质量关系为 40:58.5 = 4 g:x，解得 x = 5.85 g。易错点：先由 NaOH 溶液质量分数求 NaOH 溶质质量，再按化学方程式计算生成 NaCl 的质量。',
      source: '广东中考题型改编',
      difficulty: 3
    },
    {
      id: 'jc9d-2-u8',
      type: 'judge',
      stem: '纯碱是碱，其水溶液显碱性。',
      answer: '错',
      analysis: '纯碱是碳酸钠（Na₂CO₃），由金属离子和碳酸根离子构成，属于盐类，不是碱。其水溶液显碱性，能使无色酚酞溶液变红。易错点：物质类别要看组成和构成，不能只看名称中的「碱」字。',
      source: '广东中考常考',
      difficulty: 1
    },
    {
      id: 'jc9d-2-u9',
      type: 'judge',
      stem: '铵态氮肥能与熟石灰混合施用。',
      answer: '错',
      analysis: '铵态氮肥与熟石灰等碱性物质混合会反应放出氨气：2NH₄⁺ + Ca(OH)₂ → Ca²⁺ + 2NH₃↑ + 2H₂O，导致氮元素流失、肥效降低，所以铵态氮肥不能与碱性物质混用。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-2-u10',
      type: 'single',
      stem: '下列化肥中属于复合肥的是：',
      options: ['尿素', '硫酸钾', '磷酸二氢铵 NH₄H₂PO₄', '磷矿粉'],
      answer: 'C',
      analysis: '复合肥是含有氮、磷、钾中两种或两种以上营养元素的化肥。NH₄H₂PO₄ 同时含有氮元素和磷元素，属于复合肥；尿素属于氮肥，硫酸钾属于钾肥，磷矿粉属于磷肥。',
      source: '教材改编',
      difficulty: 2
    }
  ],

  'jc9d-3': [
    {
      id: 'jc9d-3-u1',
      type: 'single',
      stem: '下列食物中，富含维生素的是：',
      options: ['新鲜蔬菜', '米饭', '鸡蛋', '食用油'],
      answer: 'A',
      analysis: '新鲜蔬菜和水果中富含维生素；米饭富含糖类；鸡蛋富含蛋白质；食用油富含油脂。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-3-u2',
      type: 'single',
      stem: '人体缺钙容易引起：',
      options: ['贫血', '甲状腺肿大', '骨质疏松', '坏血病'],
      answer: 'C',
      analysis: '钙是人体必需的常量元素，是骨骼和牙齿的主要成分，人体缺钙会引起骨质疏松或佝偻病。缺铁引起贫血，缺碘引起甲状腺肿大，缺维生素 C 引起坏血病。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-3-u3',
      type: 'single',
      stem: '下列做法符合食品安全的是：',
      options: [
        '用甲醛溶液浸泡海鲜',
        '用亚硝酸钠代替食盐烹调',
        '用霉变的花生榨油',
        '用小苏打作发酵粉焙制糕点'
      ],
      answer: 'D',
      analysis: '小苏打（NaHCO₃）受热分解产生 CO₂，是常用的发酵粉成分，D 正确。甲醛有毒，能使蛋白质变性；亚硝酸钠有毒；霉变花生含有黄曲霉毒素，榨油后毒素仍可能残留，A、B、C 均不符合食品安全要求。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9d-3-u4',
      type: 'single',
      stem: '下列能源中，属于化石能源的是：',
      options: ['太阳能', '煤', '风能', '氢能'],
      answer: 'B',
      analysis: '煤、石油、天然气是三大化石能源，属于不可再生能源。太阳能、风能属于可再生能源，氢能是清洁的二次能源。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-3-u5',
      type: 'single',
      stem: '下列关于氢能的说法错误的是：',
      options: [
        '氢气燃烧的产物只有水，清洁无污染',
        '氢气是目前世界上使用最广泛的燃料',
        '氢气的热值高',
        '氢气可由水分解制得'
      ],
      answer: 'B',
      analysis: '氢气燃烧产物只有水，无污染，热值高，可由水分解制取，被誉为最理想的清洁能源；但目前制取成本高、储存和运输困难，尚未被广泛使用，目前世界上使用最广泛的燃料仍是化石燃料，B 错误。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9d-3-u6',
      type: 'fill',
      stem: '天然气（主要成分为甲烷）完全燃烧的化学方程式为____。',
      answer: 'CH₄ + 2O₂ =点燃= CO₂ + 2H₂O',
      accept: [
        'CH₄ + 2O₂ =点燃= CO₂ + 2H₂O',
        'CH4+2O2=点燃=CO2+2H2O',
        'CH₄+2O₂=点燃=CO₂+2H₂O',
        '2O2+CH4=点燃=CO2+2H2O',
        '2O₂+CH₄=点燃=CO₂+2H₂O'
      ],
      analysis: '甲烷完全燃烧生成二氧化碳和水：CH₄ + 2O₂ =点燃= CO₂ + 2H₂O。易错点：条件为「点燃」，配平系数为 1:2:1:2，水前的系数 2 不能漏；氧气不足时甲烷不完全燃烧会生成 CO 和炭黑。',
      source: '教材改编',
      difficulty: 2
    },
    {
      id: 'jc9d-3-u7',
      type: 'fill',
      stem: '为减少「白色污染」，生活中可采取的一条措施是____。',
      answer: '减少使用一次性塑料制品',
      accept: [
        '减少使用一次性塑料制品',
        '使用可降解塑料',
        '使用可降解塑料制品',
        '回收利用废弃塑料',
        '回收废弃塑料',
        '重复使用塑料袋',
        '用布袋代替塑料袋',
        '自备购物袋',
        '塑料制品循环使用'
      ],
      analysis: '减少白色污染的措施：减少使用一次性塑料制品、重复使用塑料制品、回收利用废弃塑料、推广使用可降解塑料、用布袋或纸袋代替塑料袋等。易错点：露天焚烧废弃塑料会产生有毒气体，填埋会污染土壤和地下水，都不是合理措施。',
      source: '广东中考常考',
      difficulty: 3
    },
    {
      id: 'jc9d-3-u8',
      type: 'judge',
      stem: '化石能源包括煤、石油和天然气，它们属于不可再生能源。',
      answer: '对',
      analysis: '煤、石油、天然气是三大化石能源，是古代生物遗体在地下经过漫长年代变化形成的，短期内不能从自然界得到补充，属于不可再生能源。',
      source: '教材改编',
      difficulty: 1
    },
    {
      id: 'jc9d-3-u9',
      type: 'judge',
      stem: '废弃塑料应露天焚烧，以免造成白色污染。',
      answer: '错',
      analysis: '露天焚烧废弃塑料会产生大量有害气体和烟尘，严重污染空气，甚至产生有毒物质，不能采用焚烧法处理废弃塑料。应分类回收、重复使用或推广使用可降解塑料。',
      source: '广东中考常考',
      difficulty: 2
    },
    {
      id: 'jc9d-3-u10',
      type: 'single',
      stem: '我国提出「碳达峰、碳中和」目标。下列做法不利于实现碳中和的是：',
      options: ['利用太阳能、风能等清洁能源', '植树造林', '大量焚烧农作物秸秆', '发展公共交通，倡导绿色出行'],
      answer: 'C',
      analysis: '大量焚烧农作物秸秆会产生大量 CO₂、CO 和烟尘，既污染空气又增加二氧化碳排放，不利于实现碳中和。利用清洁能源、植树造林、绿色出行都有利于减少 CO₂ 排放或增加 CO₂ 吸收。',
      source: '广东各地市模拟改编',
      difficulty: 2
    }
  ]
}

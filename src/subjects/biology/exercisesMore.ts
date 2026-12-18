import type { Exercise } from '../../core/types'

/** 扩充题库：多选题与填空题，覆盖概念辨析与教材细节 */
export const exercisesMore: Record<string, Exercise[]> = {
  'cell-unit': [
    {
      id: 'cu-8',
      type: 'multiple',
      stem: '下列关于细胞学说的叙述，正确的是：',
      options: [
        '细胞是一个有机体，一切动植物都由细胞发育而来',
        '新细胞是由老细胞分裂产生的',
        '细胞学说揭示了动物和植物的统一性',
        '细胞学说认为病毒没有细胞结构'
      ],
      answer: 'ABC',
      analysis: '细胞学说指出一切动植物都由细胞发育而来，新细胞由老细胞分裂产生，揭示了动植物（生物界）的统一性；细胞学说建立时还没有发现病毒。',
      difficulty: 2
    },
    {
      id: 'cu-9',
      type: 'multiple',
      stem: '下列各项中，属于生命系统结构层次的有：',
      options: ['心肌细胞', '一片森林中的全部生物', '一个池塘', '一个病毒'],
      answer: 'ABC',
      analysis: '心肌细胞属于细胞层次；一片森林中的全部生物属于群落；一个池塘属于生态系统；病毒没有细胞结构，不属于生命系统的结构层次。',
      difficulty: 2
    },
    {
      id: 'cu-10',
      type: 'fill',
      stem: '细胞学说主要由施莱登和____共同建立，后来魏尔肖补充“细胞通过分裂产生新细胞”。',
      answer: '施旺',
      accept: ['施旺（Schwann）', 'Schwann'],
      analysis: '细胞学说由德国植物学家施莱登和动物学家施旺共同建立；魏尔肖提出“细胞通过分裂产生新细胞”，使细胞学说更加完善。',
      difficulty: 1
    }
  ],

  'cell-diversity': [
    {
      id: 'cd-8',
      type: 'multiple',
      stem: '下列关于原核生物的叙述，正确的是：',
      options: [
        '细菌、蓝细菌、支原体属于原核生物',
        '原核细胞没有核膜包被的细胞核',
        '原核细胞没有核糖体',
        '蓝细菌含有藻蓝素和叶绿素，能进行光合作用'
      ],
      answer: 'ABD',
      analysis: '原核细胞没有以核膜为界限的细胞核，只有拟核，但都有核糖体；蓝细菌含藻蓝素和叶绿素，能进行光合作用，没有叶绿体。',
      difficulty: 2
    },
    {
      id: 'cd-9',
      type: 'multiple',
      stem: '关于酵母菌和蓝细菌的比较，下列说法正确的是：',
      options: [
        '酵母菌是真菌，属于真核生物',
        '蓝细菌是原核生物',
        '二者都有细胞膜和核糖体',
        '二者都有叶绿体'
      ],
      answer: 'ABC',
      analysis: '酵母菌是真核生物，蓝细菌是原核生物；二者都有细胞膜和核糖体，但蓝细菌没有叶绿体。',
      difficulty: 2
    },
    {
      id: 'cd-10',
      type: 'fill',
      stem: '原核细胞与真核细胞的根本区别是：原核细胞没有以____为界限的细胞核。',
      answer: '核膜',
      accept: ['核膜包被'],
      analysis: '原核细胞没有以核膜为界限的细胞核，只有拟核；这是原核细胞与真核细胞的根本区别。',
      difficulty: 1
    }
  ],

  'elements-compounds': [
    {
      id: 'ec-8',
      type: 'multiple',
      stem: '下列元素中，属于微量元素的是：',
      options: ['Fe', 'Zn', 'Mg', 'Cu'],
      answer: 'ABD',
      analysis: 'Fe、Mn、Zn、Cu、B、Mo 属于微量元素；Mg 属于大量元素。',
      difficulty: 2
    },
    {
      id: 'ec-9',
      type: 'multiple',
      stem: '关于生物组织中糖类、脂肪和蛋白质检测的叙述，正确的是：',
      options: [
        '还原糖与斐林试剂水浴加热生成砖红色沉淀',
        '蛋白质与双缩脲试剂反应呈紫色',
        '脂肪可被苏丹Ⅲ染液染成橘黄色',
        '斐林试剂和双缩脲试剂中 CuSO₄ 的浓度相同'
      ],
      answer: 'ABC',
      analysis: '斐林试剂中 CuSO₄ 的质量浓度为 0.05 g/mL，双缩脲试剂中为 0.01 g/mL，二者浓度不同，不能混用。',
      difficulty: 2
    },
    {
      id: 'ec-10',
      type: 'fill',
      stem: '活细胞中含量最多的化合物是____，它是细胞内的良好溶剂。',
      answer: '水',
      accept: ['H₂O', 'H2O'],
      analysis: '细胞鲜重中含量最多的化合物是水，水是细胞内的良好溶剂，参与许多生物化学反应。',
      difficulty: 1
    }
  ],

  'water-inorganic': [
    {
      id: 'wi-8',
      type: 'multiple',
      stem: '关于细胞中自由水和结合水的叙述，正确的是：',
      options: [
        '自由水是细胞内的良好溶剂',
        '结合水是细胞结构的重要组成成分',
        '自由水与结合水不能相互转化',
        '自由水参与细胞内许多生物化学反应'
      ],
      answer: 'ABD',
      analysis: '自由水是良好的溶剂、参与生物化学反应、运输营养物质和代谢废物；结合水是细胞结构的重要组成成分；自由水与结合水可以相互转化。',
      difficulty: 2
    },
    {
      id: 'wi-9',
      type: 'multiple',
      stem: '关于无机盐的叙述，正确的是：',
      options: [
        '细胞中大多数无机盐以离子形式存在',
        'Mg 是叶绿素的组成成分',
        'Fe 是血红蛋白的组成成分',
        '无机盐对维持细胞的酸碱平衡没有作用'
      ],
      answer: 'ABC',
      analysis: '无机盐大多数以离子形式存在；Mg²⁺ 是叶绿素的组成成分，Fe²⁺ 是血红蛋白的组成成分；无机盐还能维持细胞的酸碱平衡和渗透压。',
      difficulty: 2
    },
    {
      id: 'wi-10',
      type: 'fill',
      stem: '越冬植物细胞内结合水比例升高，自由水与结合水的比值会____（填“升高”或“降低”）。',
      answer: '降低',
      analysis: '结合水比例升高时，自由水/结合水比值降低，细胞代谢减弱，抗寒等抗逆性增强。',
      difficulty: 1
    }
  ],

  'sugars-lipids': [
    {
      id: 'sl-8',
      type: 'multiple',
      stem: '下列糖类中，属于多糖的是：',
      options: ['淀粉', '糖原', '纤维素', '麦芽糖'],
      answer: 'ABC',
      analysis: '淀粉、糖原、纤维素、几丁质属于多糖；麦芽糖属于二糖。',
      difficulty: 2
    },
    {
      id: 'sl-9',
      type: 'multiple',
      stem: '关于脂质的叙述，正确的是：',
      options: [
        '脂肪是良好的储能物质',
        '磷脂是构成生物膜的重要成分',
        '胆固醇是动物细胞膜的组成成分',
        '脂肪是构成细胞膜的基本骨架'
      ],
      answer: 'ABC',
      analysis: '脂肪是良好的储能物质；磷脂是构成细胞膜和细胞器膜的重要成分，磷脂双分子层才是生物膜的基本支架；胆固醇是动物细胞膜的组成成分。',
      difficulty: 2
    },
    {
      id: 'sl-10',
      type: 'fill',
      stem: '1 g 脂肪彻底氧化分解释放能量约 39 kJ，1 g 糖类约释放____kJ。',
      answer: '17',
      analysis: '1 g 糖类彻底氧化分解释放约 17 kJ 能量，1 g 脂肪约释放 39 kJ 能量，说明脂肪是良好的储能物质。',
      difficulty: 1
    }
  ],

  proteins: [
    {
      id: 'pr-8',
      type: 'multiple',
      stem: '关于氨基酸的叙述，正确的是：',
      options: [
        '组成蛋白质的氨基酸约有 21 种',
        '每种氨基酸至少含有一个氨基和一个羧基',
        '氨基酸的 R 基决定氨基酸的种类',
        '氨基酸通过脱水缩合形成肽键'
      ],
      answer: 'ABCD',
      analysis: '组成蛋白质的氨基酸约有 21 种，每种至少含有一个氨基和一个羧基，且连接在同一个碳原子上；R 基决定氨基酸种类；脱水缩合形成肽键。',
      difficulty: 2
    },
    {
      id: 'pr-9',
      type: 'multiple',
      stem: '下列各项中，属于蛋白质功能的是：',
      options: ['催化作用', '运输作用', '免疫作用', '携带遗传信息'],
      answer: 'ABC',
      analysis: '蛋白质具有结构、催化、运输、信息传递（调节）和免疫等功能；携带遗传信息是核酸的功能。',
      difficulty: 2
    },
    {
      id: 'pr-10',
      type: 'fill',
      stem: '氨基酸脱水缩合后形成的化学键叫____，可表示为 —CO—NH—。',
      answer: '肽键',
      analysis: '一个氨基酸的羧基与另一个氨基酸的氨基脱水缩合形成的化学键叫肽键，表示为 —CO—NH—。',
      difficulty: 1
    }
  ],

  'nucleic-acids': [
    {
      id: 'na-8',
      type: 'multiple',
      stem: '关于核酸的叙述，正确的是：',
      options: [
        '核酸包括 DNA 和 RNA 两大类',
        'DNA 一般由两条脱氧核苷酸链构成双螺旋结构',
        '核苷酸是核酸的基本组成单位',
        '核酸只分布在细胞核中'
      ],
      answer: 'ABC',
      analysis: '核酸包括 DNA 和 RNA；DNA 一般呈双链双螺旋结构；核苷酸是核酸的基本单位；真核细胞中 DNA 主要分布在细胞核，RNA 主要分布在细胞质，线粒体和叶绿体也含少量 DNA。',
      difficulty: 2
    },
    {
      id: 'na-9',
      type: 'multiple',
      stem: '关于 DNA 和 RNA 的比较，正确的是：',
      options: [
        'DNA 含脱氧核糖，RNA 含核糖',
        'DNA 含碱基 T，RNA 含碱基 U',
        'DNA 和 RNA 都能携带遗传信息',
        '细胞生物的遗传物质主要是 RNA'
      ],
      answer: 'ABC',
      analysis: 'DNA 含脱氧核糖和碱基 T，RNA 含核糖和碱基 U；两者都能携带遗传信息；细胞生物的遗传物质都是 DNA。',
      difficulty: 2
    },
    {
      id: 'na-10',
      type: 'fill',
      stem: '一分子核苷酸由一分子磷酸、一分子五碳糖和一分子____组成。',
      answer: '含氮碱基',
      accept: ['碱基'],
      analysis: '核苷酸由一分子磷酸、一分子五碳糖和一分子含氮碱基组成。',
      difficulty: 1
    }
  ],

  'cell-membrane': [
    {
      id: 'cm-8',
      type: 'multiple',
      stem: '关于细胞膜结构和功能的叙述，正确的是：',
      options: [
        '磷脂双分子层构成细胞膜的基本支架',
        '细胞膜具有一定的流动性',
        '细胞膜具有选择透过性',
        '糖蛋白主要分布在细胞膜的内表面'
      ],
      answer: 'ABC',
      analysis: '磷脂双分子层构成膜的基本支架；细胞膜结构上具有一定的流动性，功能上具有选择透过性；糖蛋白主要分布在细胞膜的外表面。',
      difficulty: 2
    },
    {
      id: 'cm-9',
      type: 'multiple',
      stem: '细胞膜进行细胞间信息交流的方式包括：',
      options: [
        '通过激素等化学物质传递信息',
        '通过细胞膜直接接触传递信息',
        '通过胞间连丝等细胞通道传递信息',
        '通过 DNA 自由扩散传递信息'
      ],
      answer: 'ABC',
      analysis: '细胞间信息交流的方式有：通过化学物质传递信息、通过细胞膜直接接触传递信息、通过细胞通道传递信息（如胞间连丝）。',
      difficulty: 2
    },
    {
      id: 'cm-10',
      type: 'fill',
      stem: '植物细胞壁的主要成分是纤维素和____，起支持和保护作用。',
      answer: '果胶',
      analysis: '植物细胞壁的主要成分是纤维素和果胶，起支持和保护作用；细胞壁具有全透性。',
      difficulty: 1
    }
  ],

  organelles: [
    {
      id: 'org-8',
      type: 'multiple',
      stem: '下列细胞器中，具有双层膜的是：',
      options: ['线粒体', '叶绿体', '高尔基体', '溶酶体'],
      answer: 'AB',
      analysis: '线粒体和叶绿体具有双层膜；高尔基体和溶酶体是单层膜；核糖体和中心体没有膜结构。',
      difficulty: 2
    },
    {
      id: 'org-9',
      type: 'multiple',
      stem: '关于分泌蛋白的叙述，正确的是：',
      options: [
        '分泌蛋白是在细胞内合成后分泌到细胞外起作用的蛋白质',
        '分泌蛋白的合成和运输过程需要线粒体提供能量',
        '消化酶、抗体属于分泌蛋白',
        '分泌蛋白通过自由扩散排出细胞'
      ],
      answer: 'ABC',
      analysis: '分泌蛋白在细胞内合成后分泌到细胞外，如消化酶、抗体、部分激素；其合成和运输需线粒体供能，通过胞吐方式排出细胞，依赖膜的流动性。',
      difficulty: 2
    },
    {
      id: 'org-10',
      type: 'fill',
      stem: '分离细胞器常用的方法是____，它能使不同大小的细胞器先后沉降。',
      answer: '差速离心法',
      accept: ['差速离心'],
      analysis: '差速离心法通过逐渐提高离心速率，使不同大小的细胞器先后沉降，从而将各种细胞器分离开。',
      difficulty: 1
    }
  ],

  nucleus: [
    {
      id: 'nu-8',
      type: 'multiple',
      stem: '关于细胞核结构的叙述，正确的是：',
      options: [
        '核膜是双层膜，外膜与内质网相连',
        '核孔实现核质之间频繁的物质交换和信息交流',
        '核仁与某种 RNA 的合成以及核糖体的形成有关',
        '核孔可以让 DNA 自由通过'
      ],
      answer: 'ABC',
      analysis: '核膜是双层膜，外膜与内质网相连；核孔具有选择性，蛋白质、RNA 等大分子可通过，但 DNA 一般不能通过核孔进入细胞质；核仁与某种 RNA 的合成及核糖体的形成有关。',
      difficulty: 2
    },
    {
      id: 'nu-9',
      type: 'multiple',
      stem: '关于细胞核功能的叙述，正确的是：',
      options: [
        '细胞核是遗传信息库',
        '细胞核是细胞代谢的控制中心',
        '细胞核是细胞遗传的控制中心',
        '细胞核是细胞代谢的主要场所'
      ],
      answer: 'ABC',
      analysis: '细胞核是遗传信息库，是细胞代谢和遗传的控制中心；细胞代谢的主要场所是细胞质基质。',
      difficulty: 2
    },
    {
      id: 'nu-10',
      type: 'fill',
      stem: '细胞核中的染色质与____是同一种物质在细胞不同时期的两种存在状态。',
      answer: '染色体',
      analysis: '染色质和染色体主要由 DNA 和蛋白质组成，是同一种物质在细胞不同时期的两种存在状态：间期呈细长丝状的染色质，分裂期高度螺旋化成为染色体。',
      difficulty: 1
    }
  ],

  'passive-transport': [
    {
      id: 'pt-8',
      type: 'multiple',
      stem: '下列物质跨膜运输方式中，属于被动运输的是：',
      options: ['自由扩散', '协助扩散', '主动运输', '水分子通过水通道蛋白进入细胞'],
      answer: 'ABD',
      analysis: '被动运输包括自由扩散和协助扩散，物质顺浓度梯度运输，不消耗能量；水分子通过水通道蛋白属于协助扩散；主动运输需要消耗能量。',
      difficulty: 2
    },
    {
      id: 'pt-9',
      type: 'multiple',
      stem: '关于植物细胞质壁分离的叙述，正确的是：',
      options: [
        '只有活的成熟植物细胞才能发生质壁分离',
        '原生质层相当于一层半透膜',
        '外界溶液浓度大于细胞液浓度时细胞失水发生质壁分离',
        '细胞壁相当于一层半透膜'
      ],
      answer: 'ABC',
      analysis: '质壁分离的条件是活的成熟植物细胞（有大液泡）且外界溶液浓度大于细胞液浓度；原生质层相当于半透膜；细胞壁是全透性的。',
      difficulty: 2
    },
    {
      id: 'pt-10',
      type: 'fill',
      stem: '水分子既能通过自由扩散进出细胞，也能通过____蛋白以协助扩散方式进出细胞。',
      answer: '水通道',
      accept: ['水通道蛋白'],
      analysis: '水分子可以通过自由扩散进出细胞，也可以通过水通道蛋白以协助扩散方式进出细胞。',
      difficulty: 1
    }
  ],

  'active-transport': [
    {
      id: 'at-8',
      type: 'multiple',
      stem: '关于主动运输的叙述，正确的是：',
      options: [
        '物质逆浓度梯度运输',
        '需要载体蛋白协助',
        '需要消耗细胞内化学反应释放的能量',
        '不需要膜上蛋白质参与'
      ],
      answer: 'ABC',
      analysis: '主动运输逆浓度梯度进行，既需要载体蛋白协助，又需要消耗能量。',
      difficulty: 2
    },
    {
      id: 'at-9',
      type: 'multiple',
      stem: '下列物质或过程以胞吞或胞吐方式完成的是：',
      options: ['白细胞吞噬病菌', '变形虫摄食', '浆细胞分泌抗体', 'O₂ 进入细胞'],
      answer: 'ABC',
      analysis: '白细胞吞噬病菌、变形虫摄食属于胞吞；浆细胞分泌抗体属于胞吐；O₂ 进入细胞属于自由扩散。',
      difficulty: 2
    },
    {
      id: 'at-10',
      type: 'fill',
      stem: '主动运输需要载体蛋白协助，同时需要消耗细胞内的____。',
      answer: '能量',
      accept: ['ATP', 'atp', '能量（ATP）', '能量(ATP)'],
      analysis: '主动运输逆浓度梯度进行，需要载体蛋白协助，同时需要消耗细胞内化学反应释放的能量（ATP）。',
      difficulty: 1
    }
  ],

  enzymes: [
    {
      id: 'en-8',
      type: 'multiple',
      stem: '关于酶的叙述，正确的是：',
      options: [
        '酶是活细胞产生的具有催化作用的有机物',
        '绝大多数酶是蛋白质，少数是 RNA',
        '酶能降低化学反应的活化能',
        '酶在化学反应前后数量和性质会发生改变'
      ],
      answer: 'ABC',
      analysis: '酶是活细胞产生的具有催化作用的有机物，绝大多数是蛋白质，少数是 RNA；酶能降低活化能，反应前后本身的化学性质和数量不变。',
      difficulty: 2
    },
    {
      id: 'en-9',
      type: 'multiple',
      stem: '影响酶促反应速率的因素有：',
      options: ['温度', 'pH', '底物浓度', '酶浓度'],
      answer: 'ABCD',
      analysis: '温度、pH 通过影响酶活性影响反应速率；底物浓度和酶浓度也会影响酶促反应速率。',
      difficulty: 2
    },
    {
      id: 'en-10',
      type: 'fill',
      stem: '在最适温度和最适 pH 条件下，酶的活性____（填“最高”或“最低”）。',
      answer: '最高',
      analysis: '酶在最适温度和最适 pH 条件下活性最高；过酸、过碱或高温会使酶空间结构破坏而失活。',
      difficulty: 1
    }
  ],

  atp: [
    {
      id: 'atp-8',
      type: 'multiple',
      stem: '关于 ATP 的叙述，正确的是：',
      options: [
        'ATP 的中文名是腺苷三磷酸',
        'ATP 的结构简式为 A—P～P～P',
        'ATP 是细胞生命活动的直接能源物质',
        'ATP 中的 A 代表腺嘌呤'
      ],
      answer: 'ABC',
      analysis: 'ATP 是腺苷三磷酸，结构简式为 A—P～P～P，是细胞生命活动的直接能源物质；其中 A 代表腺苷（腺嘌呤 + 核糖）。',
      difficulty: 2
    },
    {
      id: 'atp-9',
      type: 'multiple',
      stem: '下列生命活动中，需要消耗 ATP 的是：',
      options: ['主动运输', '肌肉收缩', '生物大分子合成', 'O₂ 的自由扩散'],
      answer: 'ABC',
      analysis: '主动运输、肌肉收缩、生物大分子合成等都需要 ATP 提供能量；自由扩散不消耗能量。',
      difficulty: 2
    },
    {
      id: 'atp-10',
      type: 'fill',
      stem: 'ATP 水解时，远离腺苷的那个特殊化学键断裂，生成 ADP 和____，同时释放能量。',
      answer: 'Pi',
      accept: ['磷酸', '磷酸基团', '磷酸基', 'Pi（磷酸）'],
      analysis: 'ATP 水解时远离腺苷的特殊化学键断裂，生成 ADP 和 Pi（磷酸），同时释放能量用于各项生命活动。',
      difficulty: 1
    }
  ],

  respiration: [
    {
      id: 'res-8',
      type: 'multiple',
      stem: '关于有氧呼吸的叙述，正确的是：',
      options: [
        '第一阶段在细胞质基质中进行',
        '第二阶段在线粒体基质中进行',
        '第三阶段在线粒体内膜上进行',
        '三个阶段都产生大量 ATP'
      ],
      answer: 'ABC',
      analysis: '有氧呼吸第一阶段在细胞质基质，第二阶段在线粒体基质，第三阶段在线粒体内膜；三个阶段都产生 ATP，第三阶段产生最多。',
      difficulty: 2
    },
    {
      id: 'res-9',
      type: 'multiple',
      stem: '关于无氧呼吸的叙述，正确的是：',
      options: [
        '无氧呼吸的场所是细胞质基质',
        '无氧呼吸只在第一阶段释放少量能量',
        '无氧呼吸的产物可能是酒精和 CO₂，也可能是乳酸',
        '无氧呼吸产生乳酸时也会产生 CO₂'
      ],
      answer: 'ABC',
      analysis: '无氧呼吸全过程都在细胞质基质中进行，只在第一阶段释放少量能量；酒精发酵产生酒精和 CO₂，乳酸发酵只产生乳酸，不产生 CO₂。',
      difficulty: 2
    },
    {
      id: 'res-10',
      type: 'fill',
      stem: '有氧呼吸第三阶段中，[H] 与 O₂ 结合生成____，同时释放大量能量。',
      answer: '水',
      accept: ['H₂O', 'H2O'],
      analysis: '有氧呼吸第三阶段中，24[H] 与 6O₂ 结合生成 12H₂O，释放大量能量；生成的水中的氧全部来自 O₂。',
      difficulty: 1
    }
  ],

  photosynthesis: [
    {
      id: 'ps-8',
      type: 'multiple',
      stem: '关于绿叶中光合色素的叙述，正确的是：',
      options: [
        '叶绿素 a 呈蓝绿色',
        '叶绿素 b 呈黄绿色',
        '胡萝卜素呈橙黄色',
        '叶黄素呈蓝绿色'
      ],
      answer: 'ABC',
      analysis: '叶绿素 a 呈蓝绿色，叶绿素 b 呈黄绿色，胡萝卜素呈橙黄色，叶黄素呈黄色。',
      difficulty: 2
    },
    {
      id: 'ps-9',
      type: 'multiple',
      stem: '关于光合作用光反应和暗反应的叙述，正确的是：',
      options: [
        '光反应在类囊体薄膜上进行',
        '暗反应在叶绿体基质中进行',
        '光反应产生 O₂、ATP 和 NADPH',
        '暗反应不需要光反应提供的物质'
      ],
      answer: 'ABC',
      analysis: '光反应在类囊体薄膜上进行，产生 O₂、ATP 和 NADPH；暗反应在叶绿体基质中进行，需要光反应提供 ATP 和 NADPH。',
      difficulty: 2
    },
    {
      id: 'ps-10',
      type: 'fill',
      stem: '光合作用中，CO₂ 与 C₅ 结合生成两分子____，这一过程称为 CO₂ 的固定。',
      answer: 'C₃',
      accept: ['C3', '三碳化合物', '三碳酸'],
      analysis: 'CO₂ 与 C₅ 结合生成两分子 C₃，称为 CO₂ 的固定；C₃ 随后在 ATP 和 NADPH 参与下被还原。',
      difficulty: 1
    }
  ],

  'cell-proliferation': [
    {
      id: 'cp-8',
      type: 'multiple',
      stem: '关于有丝分裂的叙述，正确的是：',
      options: [
        '分裂间期 DNA 复制后，染色体数目不变',
        '前期核膜、核仁逐渐消失',
        '中期每条染色体的着丝粒排列在赤道板上',
        '后期染色单体数目加倍'
      ],
      answer: 'ABC',
      analysis: '间期 DNA 复制后 DNA 数目加倍，但染色体数目不变（每条染色体含两条姐妹染色单体）；后期着丝粒分裂，染色单体消失，染色体数目暂时加倍。',
      difficulty: 2
    },
    {
      id: 'cp-9',
      type: 'multiple',
      stem: '动物细胞与高等植物细胞有丝分裂的区别有：',
      options: [
        '前期纺锤体的形成方式不同',
        '末期细胞质的分裂方式不同',
        '动物细胞由中心体发出星射线形成纺锤体',
        '植物细胞末期在赤道板位置形成细胞板'
      ],
      answer: 'ABCD',
      analysis: '动物细胞由中心体发出星射线形成纺锤体，末期细胞膜向内凹陷缢裂；高等植物细胞由细胞两极发出纺锤丝形成纺锤体，末期形成细胞板。',
      difficulty: 2
    },
    {
      id: 'cp-10',
      type: 'fill',
      stem: '有丝分裂后期，着丝粒分裂，姐妹染色单体分开成为两条____，染色体数目暂时加倍。',
      answer: '子染色体',
      accept: ['染色体'],
      analysis: '有丝分裂后期着丝粒分裂，姐妹染色单体分开成为两条子染色体，在纺锤丝牵引下移向细胞两极，染色体数目暂时加倍。',
      difficulty: 1
    }
  ],

  'cell-differentiation': [
    {
      id: 'df-8',
      type: 'multiple',
      stem: '关于细胞分化的叙述，正确的是：',
      options: [
        '细胞分化贯穿于整个生命进程',
        '细胞分化过程中遗传物质一般不变',
        '细胞分化的实质是基因的选择性表达',
        '细胞分化使细胞趋向专门化'
      ],
      answer: 'ABCD',
      analysis: '细胞分化贯穿于整个生命进程，胚胎时期达到最大限度；实质是基因的选择性表达，遗传物质一般不变；使细胞趋向专门化，提高生理功能效率。',
      difficulty: 2
    },
    {
      id: 'df-9',
      type: 'multiple',
      stem: '下列实例中，能体现细胞全能性的是：',
      options: [
        '植物组织培养获得完整植株',
        '克隆羊“多莉”的培育',
        '胡萝卜韧皮部细胞培养成完整植株',
        '造血干细胞分化成红细胞'
      ],
      answer: 'ABC',
      analysis: '细胞全能性是指已经分化的细胞仍具有发育成完整个体的潜能。植物组织培养、克隆羊的培育体现了全能性；造血干细胞分化成红细胞只是分化，未发育成完整个体。',
      difficulty: 2
    },
    {
      id: 'df-10',
      type: 'fill',
      stem: '细胞分化是生物个体发育的____，使多细胞生物体中的细胞趋向专门化。',
      answer: '基础',
      analysis: '细胞分化是生物个体发育的基础；细胞分化使多细胞生物体中的细胞趋向专门化，有利于提高各种生理功能的效率。',
      difficulty: 1
    }
  ],

  'cell-aging': [
    {
      id: 'ag-8',
      type: 'multiple',
      stem: '关于细胞衰老特征的叙述，正确的是：',
      options: [
        '细胞内水分减少，细胞萎缩，体积变小',
        '细胞内多种酶的活性降低',
        '细胞内的色素逐渐积累',
        '细胞核体积缩小，染色变浅'
      ],
      answer: 'ABC',
      analysis: '细胞衰老时水分减少、多种酶活性降低、色素积累、呼吸减慢；细胞核体积增大，核膜内折，染色质收缩、染色加深。',
      difficulty: 2
    },
    {
      id: 'ag-9',
      type: 'multiple',
      stem: '关于细胞凋亡的叙述，正确的是：',
      options: [
        '细胞凋亡由基因决定',
        '细胞凋亡属于细胞编程性死亡',
        '细胞凋亡不引起炎症反应',
        '细胞凋亡对多细胞生物体完成正常发育有重要作用'
      ],
      answer: 'ABCD',
      analysis: '细胞凋亡是由基因决定的细胞程序性死亡，属于细胞编程性死亡，不引起炎症反应，对多细胞生物体完成正常发育、维持内部环境稳定有重要作用。',
      difficulty: 2
    },
    {
      id: 'ag-10',
      type: 'fill',
      stem: '在不利因素影响下，由细胞正常代谢活动受损或中断引起的细胞损伤和死亡称为细胞____。',
      answer: '坏死',
      analysis: '细胞坏死是在种种不利因素影响下，由细胞正常代谢活动受损或中断引起的细胞损伤和死亡，属于病理性过程，会引发炎症反应。',
      difficulty: 1
    }
  ]
}

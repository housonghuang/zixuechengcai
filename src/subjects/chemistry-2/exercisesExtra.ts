import type { Exercise } from '../../core/types'

/** 化学（高一下）补充题（中档） */
export const exercisesExtra: Record<string, Exercise[]> = {
  sulfur: [
    { id: 'sulfur-5', type: 'single', stem: '下列溶液中，通入 SO₂ 后溶液变浑浊的是：', options: ['NaOH 溶液', 'H₂S 溶液', 'NaHCO₃ 溶液', 'BaCl₂ 溶液'], answer: 'B', analysis: 'SO₂ + 2H₂S = 3S↓ + 2H₂O，生成的硫单质使溶液变浑浊；SO₂ 与 NaOH、NaHCO₃ 反应无明显浑浊，与 BaCl₂ 不反应。' },
    { id: 'sulfur-6', type: 'single', stem: '用 98.3% 的浓硫酸吸收 SO₃ 而不是用水直接吸收，原因是：', options: ['水与 SO₃ 不反应', '防止形成酸雾，提高吸收效率', '浓硫酸能催化 SO₃ 分解', '水会降低 SO₃ 的稳定性'], answer: 'B', analysis: 'SO₃ 与 H₂O 反应放热，用水直接吸收会形成大量酸雾，难以吸收；用 98.3% 浓硫酸吸收可防止酸雾，吸收更完全。' },
    { id: 'sulfur-7', type: 'multiple', stem: '下列有关浓硫酸的说法正确的是：', options: ['浓硫酸具有吸水性，可干燥 SO₂', '浓硫酸具有脱水性，能使蔗糖炭化变黑', '常温下浓硫酸能使铁、铝钝化', '浓硫酸与铜反应时只表现酸性'], answer: 'ABC', analysis: 'A、B、C 均正确；浓硫酸与铜反应生成 SO₂ 和 CuSO₄，既表现氧化性又表现酸性，D 错误。' },
    { id: 'sulfur-8', type: 'fill', stem: '将 SO₂ 通入品红溶液，溶液褪色，加热后溶液____（填“恢复”或“不恢复”）红色。', answer: '恢复', accept: ['恢复红色', '恢复'], analysis: 'SO₂ 与品红化合生成不稳定的无色物质，受热后该物质分解，品红恢复红色，体现 SO₂ 漂白的可逆性。' }
  ],
  nitrogen: [
    { id: 'nitrogen-5', type: 'single', stem: '下列关于 NO 和 NO₂ 的说法正确的是：', options: ['NO 能用排空气法收集', 'NO₂ 能用排水法收集', 'NO 易被空气中的 O₂ 氧化为 NO₂', 'NO₂ 是无色气体'], answer: 'C', analysis: 'NO 易与 O₂ 反应，不能用排空气法收集，只能用排水法；NO₂ 与水反应，不能用排水法收集；NO₂ 是红棕色气体；2NO + O₂ = 2NO₂。' },
    { id: 'nitrogen-6', type: 'single', stem: '将 NH₄Cl 与 Ca(OH)₂ 固体混合物加热，产生的气体是：', options: ['NH₃', 'Cl₂', 'NO₂', 'HCl'], answer: 'A', analysis: '2NH₄Cl + Ca(OH)₂ =Δ= CaCl₂ + 2NH₃↑ + 2H₂O，产生的气体是 NH₃；NH₃ 遇 HCl 才产生白烟。' },
    { id: 'nitrogen-7', type: 'multiple', stem: '下列离子在酸性溶液中能大量共存的是：', options: ['Fe²⁺、NO₃⁻、H⁺', 'Na⁺、Cl⁻、NO₃⁻', 'SO₃²⁻、H⁺、NO₃⁻', 'NH₄⁺、Cl⁻、NO₃⁻'], answer: 'BD', analysis: 'A 中 H⁺ 与 NO₃⁻ 氧化 Fe²⁺，不能共存；C 中 H⁺ 与 NO₃⁻ 氧化 SO₃²⁻；B、D 中离子在酸性条件下不发生反应，可大量共存。' },
    { id: 'nitrogen-8', type: 'fill', stem: '1 mol Cu 与足量浓硝酸反应，被还原的 HNO₃ 为____mol。', answer: '2', accept: ['2', '2mol'], analysis: 'Cu + 4HNO₃(浓) = Cu(NO₃)₂ + 2NO₂↑ + 2H₂O，1 mol Cu 生成 2 mol NO₂，被还原的 HNO₃ 为 2 mol；另 2 mol HNO₃ 表现酸性。' }
  ],
  'nonmetal-materials': [
    { id: 'nonmetal-materials-5', type: 'single', stem: '下列物质中，属于新型无机非金属材料的是：', options: ['普通玻璃', '水泥', '碳化硅陶瓷', '青铜'], answer: 'C', analysis: '碳化硅（SiC）陶瓷耐高温、耐磨损，属于新型无机非金属材料；普通玻璃、水泥是传统硅酸盐材料；青铜是金属材料。' },
    { id: 'nonmetal-materials-6', type: 'single', stem: '工业上制取粗硅的化学方程式为：', options: ['SiO₂ + 2C =高温= Si + 2CO↑', 'SiO₂ + 2H₂ =高温= Si + 2H₂O', 'SiCl₄ + 2H₂ =高温= Si + 4HCl', '2SiO₂ =高温= 2Si + 3O₂↑'], answer: 'A', analysis: '工业上用焦炭在高温下还原石英砂制粗硅：SiO₂ + 2C =高温= Si + 2CO↑；SiCl₄ 与 H₂ 反应用于提纯粗硅制高纯硅。' },
    { id: 'nonmetal-materials-7', type: 'multiple', stem: '下列有关 SiO₂ 的说法正确的是：', options: ['是酸性氧化物', '能与 NaOH 溶液反应', '能与 HF 反应', '能与水反应生成 H₂SiO₃'], answer: 'ABC', analysis: 'SiO₂ 是酸性氧化物，能与 NaOH、CaO 等反应；能与 HF 反应刻蚀玻璃；SiO₂ 不溶于水，也不与水反应，D 错误。' },
    { id: 'nonmetal-materials-8', type: 'fill', stem: '实验室盛放 NaOH 溶液的试剂瓶应使用____塞（填“玻璃”或“橡胶”）。', answer: '橡胶', accept: ['橡胶塞', '橡皮塞', '橡胶'], analysis: 'NaOH 能与玻璃中的 SiO₂ 反应生成黏性 Na₂SiO₃，使玻璃塞与瓶口粘连，因此应使用橡胶塞。' }
  ],
  'energy-change': [
    { id: 'energy-change-5', type: 'single', stem: '下列说法中正确的是：', options: ['化学键断裂吸收能量，化学键形成放出能量', '放热反应中反应物总能量低于生成物总能量', '原电池中电子由正极经外电路流向负极', '原电池中阳离子移向负极'], answer: 'A', analysis: '断键吸热、成键放热，A 正确；放热反应反应物总能量高于生成物总能量，B 错误；原电池电子由负极流向正极、阳离子移向正极，C、D 错误。' },
    { id: 'energy-change-6', type: 'single', stem: '下列装置中，能构成原电池的是：', options: ['两个铜片插入稀硫酸并用导线连接', '锌片和铜片插入乙醇并用导线连接', '锌片和铜片插入稀硫酸并用导线连接', '两个锌片插入稀硫酸并用导线连接'], answer: 'C', analysis: '构成原电池需要两个活动性不同的电极、电解质溶液和闭合回路。A、D 两电极材料相同；B 中乙醇是非电解质，不能形成闭合回路；C 符合条件。' },
    { id: 'energy-change-7', type: 'multiple', stem: '关于氢氧燃料电池（碱性电解质）的说法正确的是：', options: ['负极通入 H₂', '正极通入 O₂', '负极反应为 H₂ + 2OH⁻ - 2e⁻ = 2H₂O', '总反应为 2H₂ + O₂ = 2H₂O'], answer: 'ABCD', analysis: '燃料电池中燃料在负极失电子，氧化剂在正极得电子；碱性条件下负极反应为 H₂ + 2OH⁻ - 2e⁻ = 2H₂O，正极 O₂ + 2H₂O + 4e⁻ = 4OH⁻，总反应 2H₂ + O₂ = 2H₂O，四项均正确。' },
    { id: 'energy-change-8', type: 'fill', stem: '将 Zn 片和 Cu 片用导线连接后插入稀硫酸中，正极的电极反应式为____。', answer: '2H⁺ + 2e⁻ = H₂↑', accept: ['2H++2e-=H2↑', '2H⁺+2e⁻=H₂↑', '2H+ + 2e- = H2↑'], analysis: 'Zn 作负极失电子，溶液中的 H⁺ 在 Cu 正极得电子生成 H₂：2H⁺ + 2e⁻ = H₂↑。' }
  ],
  'rate-limit': [
    { id: 'rate-limit-5', type: 'single', stem: '对于反应 N₂ + 3H₂ ⇌ 2NH₃，下列措施能增大反应速率但平衡不移动的是：', options: ['升高温度', '增大压强', '使用催化剂', '增大 N₂ 浓度'], answer: 'C', analysis: '催化剂能同等程度加快正、逆反应速率，缩短达到平衡的时间，但不使平衡移动；升温、加压、增大反应物浓度都会使平衡移动。' },
    { id: 'rate-limit-6', type: 'single', stem: '对于反应 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)，能说明反应达到平衡状态的是：', options: ['SO₂ 的生成速率等于 SO₂ 的消耗速率', 'SO₂、O₂、SO₃ 的浓度之比为 2:1:2', '容器内气体总质量不再变化', '每生成 2 mol SO₃ 同时消耗 1 mol O₂'], answer: 'A', analysis: '同一物质生成速率等于消耗速率，即 v正 = v逆，说明达到平衡；浓度比为计量数之比不能说明浓度不变；气体总质量始终不变；C 两项都表示正反应方向，不能判断平衡。' },
    { id: 'rate-limit-7', type: 'multiple', stem: '下列有关化学反应速率的说法正确的是：', options: ['化学反应速率通常指平均速率', '固体或纯液体一般不用来表示反应速率', '同一反应中，用不同物质表示的速率之比等于化学计量数之比', '增大固体反应物的质量一定能加快反应速率'], answer: 'ABC', analysis: '速率通常指一段时间内的平均速率；固体、纯液体浓度视为常数，一般不用表示速率；速率之比等于计量数之比；增大固体用量若表面积不变，速率不变，D 错误。' },
    { id: 'rate-limit-8', type: 'fill', stem: '对于可逆反应，升高温度，正、逆反应速率都____（填“加快”“减慢”或“不变”）。', answer: '加快', accept: ['增大', '加快', '都加快'], analysis: '升高温度，活化分子百分数增大，正、逆反应速率都加快，只是吸热方向增大的倍数更大，平衡向吸热方向移动。' }
  ],
  'organic-basics': [
    { id: 'organic-basics-5', type: 'single', stem: '下列物质中，与 CH₄ 互为同系物的是：', options: ['C₂H₄', 'C₃H₈', 'C₆H₆', 'CH₃Cl'], answer: 'B', analysis: '同系物是结构相似、分子组成相差一个或若干个 CH₂ 的化合物。C₃H₈ 与 CH₄ 均为烷烃，相差 C₂H₆（2 个 CH₂），互为同系物；C₂H₄ 是烯烃，C₆H₆ 是苯，CH₃Cl 含氯。' },
    { id: 'organic-basics-6', type: 'single', stem: '1 mol CH₄ 与 1 mol Cl₂ 在光照下反应，有机产物中物质的量最多的是（只考虑第一步）：', options: ['CH₃Cl', 'CH₂Cl₂', 'CHCl₃', 'CCl₄'], answer: 'A', analysis: '第一步取代 CH₄ + Cl₂ =光照= CH₃Cl + HCl，1 mol CH₄ 与 1 mol Cl₂ 主要生成 CH₃Cl，同时可能继续取代生成少量其他氯代物，但 CH₃Cl 最多。' },
    { id: 'organic-basics-7', type: 'multiple', stem: '下列各组物质中，互为同分异构体的是：', options: ['正丁烷与异丁烷', 'O₂ 与 O₃', '葡萄糖与果糖', 'CH₄ 与 C₂H₆'], answer: 'AC', analysis: '正丁烷与异丁烷均为 C₄H₁₀，结构不同，互为同分异构体；葡萄糖与果糖均为 C₆H₁₂O₆，结构不同，互为同分异构体；O₂ 与 O₃ 是同素异形体；CH₄ 与 C₂H₆ 是同系物。' },
    { id: 'organic-basics-8', type: 'fill', stem: '分子式为 C₄H₁₀ 的烷烃有____种同分异构体。', answer: '2', accept: ['2', '两', '二'], analysis: 'C₄H₁₀ 有正丁烷 CH₃CH₂CH₂CH₃ 和异丁烷 CH₃CH(CH₃)CH₃ 两种同分异构体。' }
  ],
  'ethylene-polymers': [
    { id: 'ethylene-polymers-5', type: 'single', stem: '下列物质不能使溴水褪色的是：', options: ['乙烯', 'SO₂', '甲烷', 'NaOH 溶液'], answer: 'C', analysis: '乙烯与 Br₂ 加成使溴水褪色；SO₂ 被 Br₂ 氧化使溴水褪色；NaOH 溶液使 Br₂ 发生歧化反应使溴水褪色；甲烷与溴水不反应，不能使溴水褪色。' },
    { id: 'ethylene-polymers-6', type: 'single', stem: '乙烯与 H₂O 在一定条件下反应生成乙醇，该反应属于：', options: ['取代反应', '加成反应', '加聚反应', '氧化反应'], answer: 'B', analysis: 'CH₂=CH₂ + H₂O =催化剂/Δ、加压= CH₃CH₂OH，乙烯双键打开，H 和 OH 分别加到两个碳原子上，属于加成反应。' },
    { id: 'ethylene-polymers-7', type: 'multiple', stem: '关于乙烯和聚乙烯的说法正确的是：', options: ['乙烯能使溴水褪色', '聚乙烯能使酸性 KMnO₄ 溶液褪色', '乙烯是聚乙烯的单体', '聚乙烯是高分子化合物，属于混合物'], answer: 'ACD', analysis: '乙烯含碳碳双键，能使溴水褪色；聚乙烯不含双键，不能使酸性 KMnO₄ 溶液褪色，B 错误；乙烯是单体；聚乙烯聚合度 n 不同，属于混合物，A、C、D 正确。' },
    { id: 'ethylene-polymers-8', type: 'fill', stem: '除去甲烷中混有的少量乙烯，可将混合气体通过盛有____的洗气瓶。', answer: '溴水', accept: ['溴水', '溴的四氯化碳溶液', '溴的CCl4溶液'], analysis: '乙烯与溴水发生加成反应被吸收，甲烷不反应；不能用酸性 KMnO₄ 溶液，因为乙烯被氧化为 CO₂，会引入新杂质。' }
  ],
  'ethanol-acetic': [
    { id: 'ethanol-acetic-5', type: 'single', stem: '下列关于乙醇的说法正确的是：', options: ['乙醇易溶于水，属于电解质', '乙醇与钠反应比水与钠反应更剧烈', '乙醇催化氧化生成乙醛', '乙醇不能使酸性 KMnO₄ 溶液褪色'], answer: 'C', analysis: '乙醇是非电解质；乙醇与钠反应比水缓和；催化氧化生成乙醛；乙醇能使酸性 KMnO₄ 溶液褪色，C 正确。' },
    { id: 'ethanol-acetic-6', type: 'single', stem: '实验室制取乙酸乙酯时，饱和 Na₂CO₃ 溶液的作用不包括：', options: ['中和挥发出来的乙酸', '溶解挥发出来的乙醇', '降低乙酸乙酯的溶解度', '催化酯化反应'], answer: 'D', analysis: '催化酯化反应的是浓硫酸；饱和 Na₂CO₃ 溶液的作用是中和乙酸、溶解乙醇、降低乙酸乙酯溶解度，便于分层。' },
    { id: 'ethanol-acetic-7', type: 'multiple', stem: '下列有关乙酸的说法正确的是：', options: ['乙酸是一元弱酸', '乙酸能与 NaOH 溶液反应', '乙酸能与 NaHCO₃ 反应放出 CO₂', '乙酸不能与乙醇发生酯化反应'], answer: 'ABC', analysis: '乙酸含羧基，是一元弱酸，能与 NaOH 中和、与 NaHCO₃ 反应放出 CO₂；在浓硫酸、加热条件下能与乙醇发生酯化反应，D 错误。' },
    { id: 'ethanol-acetic-8', type: 'fill', stem: '乙醇的结构简式为 CH₃CH₂OH，其官能团名称是____。', answer: '羟基', accept: ['羟基', '-OH', '—OH'], analysis: '乙醇分子中的官能团是羟基（—OH），羟基上的氢较活泼，能与钠反应放出 H₂。' }
  ],
  nutrients: [
    { id: 'nutrients-5', type: 'single', stem: '下列关于糖类的说法正确的是：', options: ['糖类都符合通式 Cₙ(H₂O)ₘ', '淀粉和纤维素互为同分异构体', '葡萄糖和果糖互为同分异构体', '蔗糖水解只生成葡萄糖'], answer: 'C', analysis: '糖类不一定都符合 Cₙ(H₂O)ₘ，符合通式的也不一定是糖类；淀粉和纤维素 n 不同，不是同分异构体；蔗糖水解生成葡萄糖和果糖；葡萄糖和果糖均为 C₆H₁₂O₆，互为同分异构体。' },
    { id: 'nutrients-6', type: 'single', stem: '下列物质中，遇碘变蓝色的是：', options: ['葡萄糖', '蔗糖', '淀粉', '蛋白质'], answer: 'C', analysis: '淀粉遇碘变蓝色，可用于检验淀粉；葡萄糖、蔗糖、蛋白质遇碘不变蓝。' },
    { id: 'nutrients-7', type: 'multiple', stem: '下列有关蛋白质的说法正确的是：', options: ['蛋白质水解最终生成氨基酸', '蛋白质灼烧有烧焦羽毛气味', '蛋白质遇浓硝酸变黄色', '蛋白质盐析后不能再溶解'], answer: 'ABC', analysis: '蛋白质水解最终得到氨基酸；含苯环的蛋白质遇浓硝酸变黄；灼烧有烧焦羽毛气味；盐析是物理变化，加水后可重新溶解，D 错误。' },
    { id: 'nutrients-8', type: 'fill', stem: '油脂在碱性条件下水解生成高级脂肪酸盐和____，该反应称为皂化反应。', answer: '甘油', accept: ['甘油', '丙三醇'], analysis: '油脂是高级脂肪酸甘油酯，碱性水解生成高级脂肪酸盐和甘油（丙三醇），该反应称为皂化反应。' }
  ],
  resources: [
    { id: 'resources-5', type: 'single', stem: '海水提镁过程中，将 MgCl₂·6H₂O 脱水得到无水 MgCl₂ 时，应在下列哪种气流中加热？', options: ['空气', 'HCl 气流', '水蒸气', 'N₂ 气流'], answer: 'B', analysis: 'Mg²⁺ 易水解，在 HCl 气流中加热可抑制水解生成 Mg(OH)₂，从而得到无水 MgCl₂；在空气中直接加热会生成 MgO。' },
    { id: 'resources-6', type: 'single', stem: '下列金属中，通常采用热分解法冶炼的是：', options: ['Al', 'Fe', 'Hg', 'Na'], answer: 'C', analysis: 'Hg、Ag 等不活泼金属可用热分解法冶炼，如 2HgO =Δ= 2Hg + O₂↑；Al、Na 用电解法，Fe 用热还原法。' },
    { id: 'resources-7', type: 'multiple', stem: '下列变化中属于化学变化的是：', options: ['煤的干馏', '石油分馏', '煤的气化', '石油裂解'], answer: 'ACD', analysis: '煤的干馏、气化及石油裂解都生成新物质，属于化学变化；石油分馏利用沸点不同分离，属于物理变化。' },
    { id: 'resources-8', type: 'fill', stem: '氯碱工业电解饱和食盐水的化学方程式为 2NaCl + 2H₂O =电解= 2NaOH + H₂↑ + ____↑。', answer: 'Cl₂', accept: ['Cl2', 'Cl₂', '氯气'], analysis: '电解饱和食盐水生成 NaOH、H₂ 和 Cl₂：2NaCl + 2H₂O =电解= 2NaOH + H₂↑ + Cl₂↑，阳极产物为 Cl₂，阴极产物为 H₂。' }
  ],
  'chemicals-use': [
    { id: 'chemicals-use-5', type: 'single', stem: '下列关于食品添加剂的叙述正确的是：', options: ['食品添加剂都是有毒物质，应全面禁止', '亚硝酸钠有毒，不能作食品添加剂', '食品添加剂必须按国家标准规定的范围和限量使用', '为使食品颜色鲜艳，可超量使用着色剂'], answer: 'C', analysis: '食品添加剂依法按范围和限量使用是安全的，并非都有毒；亚硝酸钠可作为防腐剂但必须严格限量；超量使用着色剂违法。' },
    { id: 'chemicals-use-6', type: 'single', stem: '胃酸过多的患者不宜大量服用含 NaHCO₃ 的抗酸药，原因是：', options: ['NaHCO₃ 不能中和胃酸', '反应产生 CO₂ 气体可能加重胃溃疡', 'NaHCO₃ 会使胃酸增多', 'NaHCO₃ 有毒'], answer: 'B', analysis: 'NaHCO₃ + HCl = NaCl + H₂O + CO₂↑，产生 CO₂ 气体使胃内压强增大，可能加重胃溃疡甚至引起穿孔，故胃溃疡患者慎用。' },
    { id: 'chemicals-use-7', type: 'multiple', stem: '下列关于化肥和农药使用的说法正确的是：', options: ['铵态氮肥不能与草木灰混合施用', '过量施用化肥会造成土壤板结和水体富营养化', '农药应尽量选择高效、低毒、低残留品种', '尿素属于铵态氮肥，不能与碱性物质混用'], answer: 'ABC', analysis: '铵态氮肥遇碱性草木灰会放出 NH₃ 降低肥效；过量施用化肥会造成土壤板结、水体富营养化；农药应向高效低毒低残留发展；尿素含酰胺态氮，不含 NH₄⁺，不属于铵态氮肥，D 错误。' },
    { id: 'chemicals-use-8', type: 'fill', stem: '阿司匹林的化学名称是____。', answer: '乙酰水杨酸', accept: ['乙酰水杨酸'], analysis: '阿司匹林是乙酰水杨酸的俗称，属于解热镇痛药，长期大量服用可能引起胃肠道不适等不良反应。' }
  ],
  environment: [
    { id: 'environment-5', type: 'single', stem: '下列环境问题中，与氟氯代烷排放直接相关的是：', options: ['酸雨', '臭氧层空洞', '水华', '白色污染'], answer: 'B', analysis: '氟氯代烷（CFCs）会消耗平流层中的臭氧，导致臭氧层空洞；酸雨与 SO₂、NOₓ 有关；水华与 N、P 过多有关；白色污染与废弃塑料有关。' },
    { id: 'environment-6', type: 'single', stem: '某工厂废水中含有 Cu²⁺，下列处理方法最合适的是：', options: ['直接排放', '加入适量石灰乳沉淀后过滤', '加入食盐', '通入 CO₂'], answer: 'B', analysis: '石灰乳提供 OH⁻，使 Cu²⁺ 转化为 Cu(OH)₂ 沉淀，过滤除去，符合化学沉淀法处理重金属废水。' },
    { id: 'environment-7', type: 'multiple', stem: '下列做法符合绿色化学思想的是：', options: ['选用无毒无害的原料', '采用水作溶剂替代有毒有机溶剂', '提高原子经济性，减少副产物', '将污染物稀释后直接排放'], answer: 'ABC', analysis: '绿色化学强调从源头减少污染、使用无毒原料和溶剂、提高原子利用率；稀释后直接排放只是转移污染物，不符合绿色化学思想，D 错误。' },
    { id: 'environment-8', type: 'fill', stem: '反应 A + B → C（只有一种产物 C）中，若 A、B 全部转化为 C，则原子利用率为____%。', answer: '100', accept: ['100', '100%'], analysis: '反应只有一种产物，反应物原子全部进入目标产物 C，原子利用率 = 100%。' }
  ]
}

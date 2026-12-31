/** 章节与小节思维导图（按 lessonId / chapterId 组织） */
export const lessonOutlines: Record<string, string[]> = {
  'population-features': ['种群密度：最基本的数量特征', '调查方法：样方法与标记重捕法', '出生率和死亡率、迁入率和迁出率', '年龄结构与性别比例：预测变化趋势'],
  'population-dynamics': ['数学模型：公式与曲线', 'J 形增长：理想条件、增长率不变', 'S 形增长：资源有限、K 值', 'K/2 时增长速率最大；应用与保护'],
  'population-factors': ['非生物因素：阳光、温度、水等', '生物因素：种内竞争、捕食、种间竞争', '密度制约因素与非密度制约因素', '种群数量波动与影响因素分析'],
  'community-structure': ['物种组成与丰富度', '种间关系：互利共生、捕食、种间竞争、寄生', '空间结构：垂直结构与水平结构', '生态位：物种在群落中的地位和作用'],
  'community-types': ['森林群落：垂直分层明显、物种丰富', '草原群落：草本为主、耐旱', '荒漠群落：生物适应干旱环境', '群落特征与生物对环境的适应'],
  'community-succession': ['初生演替：从裸岩开始，速度慢', '次生演替：原有土壤条件保留，较快', '演替阶段与生物变化', '人类活动影响演替方向与速度'],
  'ecosystem-structure': ['生态系统组成：非生物成分与生物成分', '生产者、消费者、分解者', '食物链与食物网、营养级', '生态系统的结构与功能'],
  'energy-flow': ['能量最终来源：太阳能', '能量流动过程：同化、呼吸散失、流向下一营养级', '特点：单向流动、逐级递减', '传递效率 10%~20% 与能量金字塔'],
  'matter-cycle': ['碳循环：CO₂ 与含碳有机物', '温室效应成因与缓解', '生物富集：沿食物链逐级积累', '物质循环与能量流动关系'],
  'information-transfer': ['物理信息：光、声、温度', '化学信息：性外激素等化学物质', '行为信息：动物的特殊行为', '信息传递作用与应用'],
  'ecosystem-stability': ['自我调节能力与负反馈调节', '抵抗力稳定性与恢复力稳定性', '稳定性与营养结构复杂程度', '提高生态系统稳定性的措施'],
  'human-impact': ['人口增长与生态足迹', '全球性生态环境问题', '臭氧层破坏与温室效应', '可持续发展理念与措施'],
  biodiversity: ['多样性三个层次：基因、物种、生态系统', '价值：直接、间接、潜在', '保护措施：就地保护、迁地保护、种子库', '威胁因素与外来物种入侵'],
  'ecological-engineering': ['基本原理：自生、循环、协调、整体', '桑基鱼塘与沼气工程', '退耕还林还草与生态农业', '生态工程的意义'],
  'traditional-fermentation': ['果酒：酵母菌无氧发酵', '果醋：醋酸菌有氧发酵', '腐乳：毛霉产酶分解', '泡菜：乳酸菌无氧发酵'],
  'microbe-culture': ['培养基成分与类型', '无菌技术：消毒与灭菌', '平板划线法与稀释涂布平板法', '微生物计数与对照设置'],
  'fermentation-engineering': ['基本环节：选育、扩大培养、发酵、分离提纯', '中心环节：发酵过程', '发酵条件控制：温度、pH、溶氧', '发酵工程的应用'],
  'plant-cell-engineering': ['理论基础：植物细胞全能性', '植物组织培养：脱分化与再分化', '植物体细胞杂交：去壁与原生质体融合', '杂种细胞再生新细胞壁'],
  'animal-cell-engineering': ['动物细胞培养：贴壁生长、接触抑制', '动物细胞融合：灭活病毒诱导', '单克隆抗体制备：两次筛选', '单克隆抗体的优点与应用'],
  'embryo-engineering': ['体内受精与早期胚胎发育', '体外受精：获能与卵母细胞成熟', '胚胎移植：同期发情与超数排卵', '胚胎分割：内细胞团均等分割'],
  'recombinant-tools': ['限制酶：识别特定序列、切割磷酸二酯键', 'DNA 连接酶：连接磷酸二酯键', '载体：质粒、噬菌体、动植物病毒', '黏性末端与平末端'],
  'gene-engineering-steps': ['目的基因的获取与 PCR 扩增', '基因表达载体的构建：核心步骤', '将目的基因导入受体细胞', '目的基因的检测与鉴定'],
  'gene-engineering-apps': ['医药卫生：转基因大肠杆菌生产胰岛素', '农业生产：抗虫棉等', '环境保护：降解石油烃的超级细菌', '基因诊断与基因治疗'],
  'protein-engineering': ['蛋白质工程的基础与实质', '基本流程：功能→结构→氨基酸→基因', '定点突变与基因改造', '蛋白质工程与基因工程的关系'],
  'gmo-safety': ['安全性争论的实质', '转基因产品的潜在安全风险', '理性看待转基因技术', '我国的安全评价、审批与标识制度'],
  'reproductive-cloning': ['核移植技术与克隆动物', '生殖性克隆与治疗性克隆', '生殖性克隆人的伦理问题', '我国禁止生殖性克隆人'],
  'bioweapon-ban': ['生物武器的种类与特点', '《禁止生物武器公约》', '我国反对生物武器的态度', '维护生物安全的措施']
}

export const chapterOutlines: Record<string, string[]> = {
  e1: ['种群的数量特征与调查方法', '种群数量变化：J 形与 S 形增长', '影响种群数量变化的因素'],
  e2: ['群落的结构：物种组成、种间关系、空间结构', '群落的主要类型：森林、草原、荒漠', '群落的演替：初生演替与次生演替'],
  e3: ['生态系统的结构：成分与营养结构', '能量流动：单向流动、逐级递减', '物质循环：碳循环与生物富集', '信息传递与生态系统稳定性'],
  e4: ['人类活动对生态环境的影响', '生物多样性的层次、价值与保护', '生态工程的原理与实例'],
  t1: ['传统发酵技术：果酒、果醋、腐乳、泡菜', '微生物的培养与无菌技术', '发酵工程的基本环节与应用'],
  t2: ['植物细胞工程：组织培养与体细胞杂交', '动物细胞工程：细胞培养与单克隆抗体', '胚胎工程：受精、早期胚胎发育与胚胎移植'],
  t3: ['重组 DNA 技术的基本工具', '基因工程的基本操作程序', '基因工程的应用', '蛋白质工程的原理与应用'],
  t4: ['转基因产品的安全性', '关注生殖性克隆人', '禁止生物武器']
}

function titleMap(): Record<string, string> {
  return {
    'population-features': '种群的数量特征',
    'population-dynamics': '种群数量的变化',
    'population-factors': '影响种群数量变化的因素',
    'community-structure': '群落的结构',
    'community-types': '群落的主要类型',
    'community-succession': '群落的演替',
    'ecosystem-structure': '生态系统的结构',
    'energy-flow': '生态系统的能量流动',
    'matter-cycle': '生态系统的物质循环',
    'information-transfer': '生态系统的信息传递',
    'ecosystem-stability': '生态系统的稳定性',
    'human-impact': '人类活动对生态环境的影响',
    biodiversity: '生物多样性及其保护',
    'ecological-engineering': '生态工程',
    'traditional-fermentation': '传统发酵技术的应用',
    'microbe-culture': '微生物的培养技术及应用',
    'fermentation-engineering': '发酵工程及其应用',
    'plant-cell-engineering': '植物细胞工程',
    'animal-cell-engineering': '动物细胞工程',
    'embryo-engineering': '胚胎工程',
    'recombinant-tools': '重组DNA技术的基本工具',
    'gene-engineering-steps': '基因工程的基本操作程序',
    'gene-engineering-apps': '基因工程的应用',
    'protein-engineering': '蛋白质工程的原理和应用',
    'gmo-safety': '转基因产品的安全性',
    'reproductive-cloning': '关注生殖性克隆人',
    'bioweapon-ban': '禁止生物武器'
  }
}

const chapterTitles: Record<string, string> = {
  e1: '第一章 种群及其动态',
  e2: '第二章 群落及其演替',
  e3: '第三章 生态系统及其稳定性',
  e4: '第四章 人与环境',
  t1: '第一章 发酵工程',
  t2: '第二章 细胞工程',
  t3: '第三章 基因工程',
  t4: '第四章 生物技术的安全性与伦理问题'
}

export const lessonMindmaps: Record<string, string> = Object.fromEntries(
  Object.entries(lessonOutlines).map(([id, items]) => [id, `# ${titleMap()[id] || id}\n${items.map((x) => `- ${x}`).join('\n')}\n`])
)

export const mindmaps: Record<string, string> = Object.fromEntries(
  Object.entries(chapterOutlines).map(([id, items]) => [id, `# ${chapterTitles[id]}\n${items.map((x) => `- ${x}`).join('\n')}\n`])
)

/** 章节与小节思维导图（按 lessonId / chapterId 组织） */
export const lessonOutlines: Record<string, string[]> = {
  'atomic-structure': ['能层、能级与原子轨道', '构造原理与电子排布式', '基态、激发态与光谱', '泡利原理、洪特规则、能量最低原理'],
  'periodic-properties': ['原子半径与电负性递变', '第一电离能与反常', '价电子与周期表分区', '元素周期律的应用'],
  'covalent-bond': ['共价键本质与特征', 'σ 键与 π 键', '键能、键长、键角', '键的极性'],
  'molecular-shape': ['价层电子对互斥理论', '杂化轨道理论', '分子空间结构判断', '键角大小比较'],
  'molecular-properties': ['键的极性与分子极性', '范德华力与氢键', '溶解性相似相溶', '手性分子'],
  'crystal-basics': ['晶体与非晶体', '晶胞与均摊法', 'X 射线衍射', '晶体性质比较'],
  'molecular-covalent-crystal': ['分子晶体结构特征', '共价晶体与金刚石', 'SiO₂ 结构', '熔沸点比较'],
  'metal-ionic-crystal': ['金属键与金属晶体', '离子晶体与晶格能', 'NaCl、CsCl 晶胞', '配合物与配位键'],
  'organic-structure': ['碳原子成键与杂化', '同分异构体', '同系物', '官能团'],
  'organic-research': ['分离提纯：蒸馏、重结晶、萃取', '元素分析确定实验式', '质谱确定相对分子质量', '红外光谱与核磁共振氢谱'],
  alkanes: ['烷烃结构与通式', '同分异构体与沸点', '命名方法', '取代反应'],
  'alkenes-alkynes': ['烯烃结构与平面性', '烯烃加成、加聚、氧化', '乙炔与直线形结构', '实验室制乙炔'],
  'aromatic-hydrocarbons': ['苯的结构与成键', '苯的取代与加成', '苯的同系物（甲苯）', '芳香烃性质'],
  haloalkanes: ['卤代烃结构与性质', '水解（取代）反应', '消去反应与条件', '卤素检验与卤代烃应用'],
  'alcohols-phenols': ['醇的结构与分类', '醇的取代、消去、催化氧化', '苯酚的弱酸性与取代', '苯酚显色与检验'],
  'aldehydes-ketones': ['醛基与醛的性质', '银镜反应', '新制 Cu(OH)₂ 反应', '酮的结构与性质'],
  'carboxylic-acids': ['羧酸与酸性强弱', '酯化反应机理', '酯的水解', '有机合成与官能团转化'],
  biomacromolecules: ['糖类的组成与分类', '葡萄糖、二糖与多糖', '氨基酸与蛋白质', '核酸组成与碱基配对'],
  'synthetic-polymers': ['单体、链节与聚合度', '加聚反应', '缩聚反应', '高分子材料与白色污染']
}

export const chapterOutlines: Record<string, string[]> = {
  s1: ['原子结构：能层、能级、原子轨道与电子排布式', '基态、激发态与原子光谱', '原子结构与元素性质：电离能、电负性、原子半径', '元素周期表分区与周期律应用'],
  s2: ['共价键：本质、σ 键与 π 键、键参数', '杂化轨道理论：sp、sp²、sp³ 杂化', '价层电子对互斥理论与分子空间结构', '分子极性、范德华力、氢键与手性分子'],
  s3: ['物质的聚集状态、晶体与非晶体、晶胞与均摊法', '分子晶体与共价晶体：结构特征与性质比较', '金属晶体、离子晶体与晶格能', '配合物与配位键；晶胞参数与密度计算'],
  s4: ['有机化合物结构特点：碳原子成键与杂化方式', '同分异构体与同系物；官能团识别', '研究有机物的一般方法：分离提纯', '元素分析、质谱、红外光谱与核磁共振氢谱'],
  s5: ['烷烃：结构、同分异构、命名与取代反应', '烯烃：加成、加聚、氧化与顺反异构', '炔烃与乙炔的实验室制取', '芳香烃：苯的结构、取代与加成、甲苯的性质'],
  s6: ['卤代烃：水解（取代）与消去反应、卤素检验', '醇与酚：羟基反应、催化氧化、消去与苯酚性质', '醛与酮：银镜反应、新制 Cu(OH)₂ 反应与加氢还原', '羧酸、酯化反应、酯的水解与有机合成路线'],
  s7: ['糖类的组成、分类、还原性与水解检验', '氨基酸与蛋白质：两性、肽键、盐析与变性', '核酸的组成、DNA 碱基配对与生物大分子'],
  s8: ['单体、链节与聚合度的概念及计算', '加聚反应：单体与高分子互推', '缩聚反应：聚酯、聚酰胺与端基补充', '高分子材料的性能与用途、白色污染与防治']
}

function titleMap(): Record<string, string> {
  return {
    'atomic-structure': '原子结构', 'periodic-properties': '原子结构与元素的性质', 'covalent-bond': '共价键', 'molecular-shape': '分子的空间结构',
    'molecular-properties': '分子结构与物质的性质', 'crystal-basics': '物质的聚集状态与晶体的常识', 'molecular-covalent-crystal': '分子晶体与共价晶体',
    'metal-ionic-crystal': '金属晶体、离子晶体与配合物', 'organic-structure': '有机化合物的结构特点', 'organic-research': '研究有机化合物的一般方法',
    alkanes: '烷烃', 'alkenes-alkynes': '烯烃与炔烃', 'aromatic-hydrocarbons': '芳香烃', haloalkanes: '卤代烃', 'alcohols-phenols': '醇与酚',
    'aldehydes-ketones': '醛与酮', 'carboxylic-acids': '羧酸、羧酸衍生物与有机合成', biomacromolecules: '糖类、蛋白质与核酸', 'synthetic-polymers': '合成高分子'
  }
}

const chapterTitles: Record<string, string> = {
  s1: '第一章 原子结构与性质', s2: '第二章 分子结构与性质', s3: '第三章 晶体结构与性质',
  s4: '第一章 有机化合物的结构特点与研究方法', s5: '第二章 烃', s6: '第三章 烃的衍生物',
  s7: '第四章 生物大分子', s8: '第五章 合成高分子'
}

export const lessonMindmaps: Record<string, string> = Object.fromEntries(
  Object.entries(lessonOutlines).map(([id, items]) => [id, `# ${titleMap()[id] || id}\n${items.map((x) => `- ${x}`).join('\n')}\n`])
)

export const mindmaps: Record<string, string> = Object.fromEntries(
  Object.entries(chapterOutlines).map(([id, items]) => [id, `# ${chapterTitles[id] || id}\n${items.map((x) => `- ${x}`).join('\n')}\n`])
)

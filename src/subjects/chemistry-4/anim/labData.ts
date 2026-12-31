export type LabKind = 'atom' | 'bond' | 'crystal' | 'organic'

export interface LabTab {
  label: string
  formula: string
  note: string
  readout: string
  factor: number
}

export interface LabSpec {
  title: string
  sub: string
  kind: LabKind
  slider: { label: string; min: number; max: number; step: number; init: number; unit: string }
  tabs: LabTab[]
  axis?: [string, string]
}

const tab = (label: string, formula: string, note: string, readout: string, factor = 1): LabTab => ({
  label, formula, note, readout, factor
})

export const labSpecs: Record<string, LabSpec> = {
  'atomic-structure': {
    title: '原子结构 · 能层与电子排布',
    sub: '拖动能层滑块，观察电子按能层由内向外排布',
    kind: 'atom', axis: ['原子核', '电子层'],
    slider: { label: '能层数 n', min: 1, max: 4, step: 1, init: 3, unit: '' },
    tabs: [
      tab('能层与能级', '第 n 能层含 s、p、d、f 能级，最多容纳 2n² 个电子', '能层序数越大，电子能量越高、离核越远', 'n = {v}：最多容纳 {v}²×2 个电子', 1),
      tab('构造原理', '1s→2s→2p→3s→3p→4s→3d→4p…', '电子优先占据能量较低的轨道', '能层 n = {v}：先排满内层再排外层', 1.2),
      tab('Cr、Cu 特例', 'Cr：[Ar]3d⁵4s¹；Cu：[Ar]3d¹⁰4s¹', '3d 半满或全满时能量更低更稳定', 'n = {v}：洪特规则特例 3d 半满/全满', 0.8)
    ]
  },
  'periodic-properties': {
    title: '元素周期律 · 电离能与电负性',
    sub: '拖动核电荷数滑块，观察同周期第一电离能与电负性变化趋势',
    kind: 'atom', axis: ['同周期', '性质递变'],
    slider: { label: '核电荷数', min: 3, max: 17, step: 1, init: 11, unit: '' },
    tabs: [
      tab('第一电离能', '同周期从左到右总体增大，ⅡA>ⅢA、ⅤA>ⅥA 反常', 'N 的 2p 半充满使第一电离能大于 O', '核电荷数 {v}：第一电离能随周期表位置呈锯齿式增大', 1),
      tab('电负性', '同周期从左到右增大，同主族从上到下减小', 'F 是电负性最大的元素', '核电荷数 {v}：非金属性越强电负性越大', 1.3),
      tab('原子半径', '同周期从左到右减小，同主族从上到下增大', '核电荷数越大对电子吸引越强，半径越小', '核电荷数 {v}：半径随核电荷数增大而减小', 0.7)
    ]
  },
  'covalent-bond': {
    title: '共价键 · σ 键与 π 键',
    sub: '切换成键类型，拖动电负性差观察键的极性变化',
    kind: 'bond', axis: ['原子 A', '原子 B'],
    slider: { label: '电负性差 Δχ', min: 0, max: 3, step: 0.2, init: 1, unit: '' },
    tabs: [
      tab('σ 键', '原子轨道“头碰头”重叠，电子云呈轴对称', 'σ 键重叠程度大，较稳定；单键均为 σ 键', 'Δχ = {v}：键的极性随电负性差增大而增强', 1),
      tab('π 键', '原子轨道“肩并肩”重叠，电子云呈镜面对称', 'π 键重叠程度小，不如 σ 键稳定', 'Δχ = {v}：双键中含 σ 键和较弱的 π 键', 1.4),
      tab('极性键', '电负性差越大，共用电子对偏移越明显', 'H—F > H—Cl > H—Br > H—I', 'Δχ = {v}：共用电子对偏向电负性大的一方', 0.8)
    ]
  },
  'molecular-shape': {
    title: '分子的空间结构 · VSEPR 与杂化',
    sub: '拖动键角滑块，观察中心原子杂化与分子构型',
    kind: 'bond', axis: ['中心原子', '配位原子'],
    slider: { label: '键角', min: 90, max: 180, step: 5, init: 109, unit: '°' },
    tabs: [
      tab('sp 杂化 · 直线形', '2 个价层电子对 → sp 杂化，键角 180°', '如 CO₂、C₂H₂，所有原子共直线', '键角 {v}°：sp 杂化对应 180° 直线形', 1.6),
      tab('sp² 杂化 · 平面三角形', '3 个价层电子对 → sp² 杂化，键角 120°', '如 BF₃、SO₂、乙烯，共平面', '键角 {v}°：sp² 杂化对应 120° 平面三角形', 1.2),
      tab('sp³ 杂化 · 四面体', '4 个价层电子对 → sp³ 杂化，键角 109°28′', '如 CH₄、NH₃、H₂O，孤电子对压缩键角', '键角 {v}°：sp³ 杂化约 109°28′，孤对越多越小', 0.9)
    ]
  },
  'molecular-properties': {
    title: '分子性质 · 氢键与分子间作用力',
    sub: '切换分子，拖动温度滑块，观察分子间作用力与沸点',
    kind: 'bond', axis: ['H₂O', '相邻分子'],
    slider: { label: '温度', min: 20, max: 100, step: 5, init: 25, unit: '℃' },
    tabs: [
      tab('氢键', 'H—O···H、H—N···H、H—F···H，有方向性、饱和性', '氢键使 H₂O、HF、NH₃ 沸点反常升高', '温度 {v} ℃：氢键随温度升高逐渐被破坏', 1),
      tab('范德华力', '范德华力影响分子的熔沸点，无方向性、饱和性', '相对分子质量越大、极性越大，范德华力越强', '温度 {v} ℃：范德华力越强，熔沸点越高', 1.3),
      tab('手性分子', '手性碳原子连接 4 个不同基团', '如 CH₃CH(OH)COOH 为手性分子', '温度 {v} ℃：手性分子的旋光性与温度关系较小', 0.8)
    ]
  },
  'crystal-basics': {
    title: '晶体常识 · 晶胞与均摊法',
    sub: '拖动棱长滑块，观察晶胞内部微粒排列与均摊计算',
    kind: 'crystal', axis: ['顶点 1/8', '面心 1/2'],
    slider: { label: '棱长 a', min: 300, max: 600, step: 10, init: 400, unit: 'pm' },
    tabs: [
      tab('立方晶胞', '顶点 1/8、棱 1/4、面心 1/2、体心 1', '均摊法用于计算晶胞中微粒数目', 'a = {v} pm：晶胞体积随棱长增大而增大', 1),
      tab('晶体鉴别', '晶体有自范性、各向异性、固定熔点', 'X 射线衍射是区分晶体与非晶体最可靠方法', 'a = {v} pm：晶胞参数由 X 射线衍射测定', 1.2),
      tab('非晶体', '非晶体内部微粒排列无序，无固定熔点', '玻璃、橡胶、蜂蜡属于非晶体', 'a = {v} pm：非晶体无周期性晶胞参数', 0.7)
    ]
  },
  'molecular-covalent-crystal': {
    title: '分子晶体与共价晶体',
    sub: '切换晶体类型，观察构成微粒与共价键网络',
    kind: 'crystal', axis: ['共价键', '分子间作用力'],
    slider: { label: '键长', min: 100, max: 200, step: 5, init: 154, unit: 'pm' },
    tabs: [
      tab('金刚石', '每个 C 与 4 个 C 成键，最小环为六元环', '1 mol 金刚石含 2 mol C—C 键，共价晶体', '键长 {v} pm：键长越短键能越大，熔点越高', 1.4),
      tab('SiO₂', '每个 Si 与 4 个 O 成键，每个 O 与 2 个 Si 成键', '1 mol SiO₂ 含 4 mol Si—O 键，最小环 12 元环', '键长 {v} pm：Si—O 键短于 Si—Si 键', 1.2),
      tab('干冰与冰', '干冰为分子晶体，冰中水分子间有氢键', '分子晶体熔化只破坏分子间作用力', '键长 {v} pm：分子晶体熔沸点低、硬度小', 0.7)
    ]
  },
  'metal-ionic-crystal': {
    title: '金属晶体与离子晶体',
    sub: '切换晶体类型，拖动离子间距观察晶格能变化',
    kind: 'crystal', axis: ['阳离子', '阴离子'],
    slider: { label: '离子间距', min: 200, max: 400, step: 10, init: 280, unit: 'pm' },
    tabs: [
      tab('金属晶体', '金属阳离子与自由电子以金属键结合，电子为整块晶体共有', '金属具导电性、导热性和延展性', '间距 {v} pm：金属键无方向性、无饱和性', 1),
      tab('离子晶体', '离子键无方向性、无饱和性，配位数 6 或 8', 'MgO 电荷高、半径小，晶格能大、熔点高', '间距 {v} pm：离子间距越小晶格能越大', 1.3),
      tab('配合物', '中心离子（原子）+ 配体（如 NH₃、CN⁻、H₂O）', '[Cu(NH₃)₄]²⁺ 中配位数为 4', '间距 {v} pm：配合物中配位键由配体提供孤对电子', 0.8)
    ]
  },
  'organic-structure': {
    title: '有机化合物结构 · 碳原子成键',
    sub: '拖动碳原子数，观察碳链骨架与同分异构体',
    kind: 'organic', axis: ['碳链', '支链'],
    slider: { label: '碳原子数', min: 1, max: 6, step: 1, init: 4, unit: '' },
    tabs: [
      tab('碳原子成键', '碳原子形成 4 个共价键，可成链、可成环', '含 4 个碳的烷烃有正丁烷、异丁烷 2 种同分异构体', '碳数 {v}：碳原子数越多同分异构体越多', 1),
      tab('同分异构体', '构造异构：碳链异构、位置异构、官能团异构', 'C₅H₁₂ 有 3 种同分异构体', '碳数 {v}：书写时按主链由长到短依次排列', 1.2),
      tab('同系物', '结构相似、组成相差 CH₂ 整数倍', '如甲烷、乙烷、丙烷互为同系物', '碳数 {v}：同系物随碳数增大熔沸点升高', 0.8)
    ]
  },
  'organic-research': {
    title: '研究有机物的一般方法',
    sub: '切换研究方法，观察波谱与分离提纯原理',
    kind: 'organic', axis: ['官能团', '波谱信号'],
    slider: { label: '相对分子质量', min: 30, max: 120, step: 2, init: 46, unit: '' },
    tabs: [
      tab('分离提纯', '蒸馏（沸点差异）、重结晶（溶解度差异）、萃取', '乙醇与水用蒸馏；苯甲酸粗品用重结晶', 'M = {v}：分离提纯是研究有机物的第一步', 1),
      tab('元素分析与质谱', '燃烧法求实验式；质谱最大质荷比求相对分子质量', 'n(C) = n(CO₂)，n(H) = 2n(H₂O)', 'M = {v}：质谱最大质荷比约为相对分子质量', 1.2),
      tab('红外与核磁', '红外光谱定化学键/官能团；核磁氢谱定等效氢', '核磁氢谱峰数 = 等效氢种类，面积比 = 氢原子数之比', 'M = {v}：波谱组合可确定有机物结构', 0.9)
    ]
  },
  alkanes: {
    title: '烷烃 · 取代反应与同分异构',
    sub: '拖动碳原子数，观察烷烃沸点与取代反应进程',
    kind: 'organic', axis: ['碳链', '取代产物'],
    slider: { label: '碳原子数', min: 1, max: 6, step: 1, init: 1, unit: '' },
    tabs: [
      tab('甲烷取代', 'CH₄ + Cl₂ →(光照) CH₃Cl + HCl，逐步取代', '产物为 CH₃Cl、CH₂Cl₂、CHCl₃、CCl₄ 和 HCl 的混合物', '碳数 {v}：光照下发生自由基取代反应', 1),
      tab('烷烃性质', '烷烃为饱和烃，不能使酸性 KMnO₄ 溶液和溴水褪色', '特征反应为光照取代、燃烧氧化', '碳数 {v}：随碳数增大熔沸点升高', 0.8),
      tab('同分异构体', '支链越多，分子越接近球形，沸点越低', '正戊烷 > 异戊烷 > 新戊烷', '碳数 {v}：同分异构体数目随碳数增多而增多', 1.2)
    ]
  },
  'alkenes-alkynes': {
    title: '烯烃与炔烃 · 加成反应',
    sub: '切换烯烃/炔烃，观察双键、三键的加成反应',
    kind: 'organic', axis: ['C=C', '加成试剂'],
    slider: { label: '碳原子数', min: 2, max: 6, step: 1, init: 2, unit: '' },
    tabs: [
      tab('烯烃加成', 'CH₂=CH₂ + Br₂ → CH₂BrCH₂Br，加成反应', '烯烃能使溴水和酸性 KMnO₄ 溶液褪色', '碳数 {v}：含碳碳双键，1 mol 加成 1 mol Br₂', 1),
      tab('炔烃性质', 'CH≡CH + 2Br₂ → CHBr₂CHBr₂', '乙炔为直线形，1 mol 最多加成 2 mol Br₂', '碳数 {v}：含碳碳三键，加成比例为 1∶2', 1.4),
      tab('加聚反应', 'n CH₂=CHCH₃ → [CH₂—CH(CH₃)]ₙ', '加聚反应不生成小分子', '碳数 {v}：含双键单体可发生加聚反应', 0.9)
    ]
  },
  'aromatic-hydrocarbons': {
    title: '芳香烃 · 苯环的取代与加成',
    sub: '切换反应类型，观察苯环上取代与加成反应',
    kind: 'organic', axis: ['苯环', '取代基'],
    slider: { label: '溴原子数', min: 1, max: 6, step: 1, init: 1, unit: '' },
    tabs: [
      tab('苯的取代', 'C₆H₆ + Br₂ →(FeBr₃) C₆H₅Br + HBr', '每取代 1 个 H 消耗 1 mol Br₂ 并生成 HBr', '取代 {v} 个：1 mol 苯最多消耗 {v} mol Br₂', 1),
      tab('苯的加成', 'C₆H₆ + 3H₂ →(催化剂，△) C₆H₁₂', '苯环与 3 mol H₂ 加成生成环己烷', '加成 {v} 个：苯环与 3 mol H₂ 加成生成环己烷', 1.3),
      tab('甲苯活化', '甲苯：甲基被酸性 KMnO₄ 氧化为 —COOH', '甲基使苯环邻、对位活化，可生成 TNT', '溴原子数 {v}：甲苯硝化生成 2,4,6-三硝基甲苯', 0.8)
    ]
  },
  haloalkanes: {
    title: '卤代烃 · 水解与消去',
    sub: '切换反应条件，观察卤代烃的水解与消去产物',
    kind: 'organic', axis: ['C—X', '反应条件'],
    slider: { label: '反应温度', min: 20, max: 100, step: 5, init: 60, unit: '℃' },
    tabs: [
      tab('水解（取代）', 'CH₃CH₂Br + NaOH →(水，△) CH₃CH₂OH + NaBr', 'NaOH 水溶液加热生成醇，属于取代反应', '温度 {v} ℃：水解需要加热，生成醇和 NaX', 1),
      tab('消去反应', 'CH₃CH₂Br + NaOH →(乙醇，△) CH₂=CH₂↑ + NaBr + H₂O', 'NaOH 乙醇溶液加热生成烯烃，需邻位碳有 H', '温度 {v} ℃：消去反应剧烈进行，生成乙烯', 1.4),
      tab('卤素检验', '水解后加稀硝酸酸化，再加 AgNO₃ 溶液', '白色 AgCl、淡黄色 AgBr、黄色 AgI', '温度 {v} ℃：水解后必须酸化再加 AgNO₃', 0.8)
    ]
  },
  'alcohols-phenols': {
    title: '醇与酚 · 羟基的反应',
    sub: '切换反应类型，观察羟基的取代、消去与氧化',
    kind: 'organic', axis: ['—OH', '有机产物'],
    slider: { label: '反应温度', min: 20, max: 170, step: 10, init: 60, unit: '℃' },
    tabs: [
      tab('催化氧化', '2CH₃CH₂OH + O₂ →(Cu，△) 2CH₃CHO + 2H₂O', '羟基碳上 2 个 H 得醛，1 个 H 得酮', '温度 {v} ℃：铜催化氧化生成乙醛', 1),
      tab('消去反应', 'CH₃CH₂OH →(浓硫酸，170℃) CH₂=CH₂↑ + H₂O', '140 ℃ 分子间脱水生成乙醚', '温度 {v} ℃：170 ℃ 分子内脱水生成乙烯', 1.3),
      tab('苯酚性质', '苯酚与浓溴水生成三溴苯酚白色沉淀', '遇 FeCl₃ 显紫色，酸性弱于碳酸', '温度 {v} ℃：苯酚与溴水取代反应室温即可进行', 0.8)
    ]
  },
  'aldehydes-ketones': {
    title: '醛与酮 · 氧化与加成',
    sub: '切换银镜反应与新制 Cu(OH)₂ 反应，观察醛基被氧化',
    kind: 'organic', axis: ['—CHO', '氧化产物'],
    slider: { label: '水浴温度', min: 20, max: 100, step: 5, init: 60, unit: '℃' },
    tabs: [
      tab('银镜反应', 'CH₃CHO + 2Ag(NH₃)₂OH →(水浴) CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O', '1 mol —CHO 生成 2 mol Ag，需水浴加热', '温度 {v} ℃：水浴加热，试管内壁析出银镜', 1),
      tab('新制 Cu(OH)₂', 'CH₃CHO + 2Cu(OH)₂ + NaOH →(△) CH₃COONa + Cu₂O↓ + 3H₂O', '加热至沸腾，生成砖红色 Cu₂O 沉淀', '温度 {v} ℃：加热至沸腾生成砖红色沉淀', 1.3),
      tab('酮的还原', 'CH₃COCH₃ + H₂ →(催化剂，△) CH₃CH(OH)CH₃', '酮羰基不能银镜反应，但能加氢生成醇', '温度 {v} ℃：催化加氢生成 2-丙醇', 0.8)
    ]
  },
  'carboxylic-acids': {
    title: '羧酸 · 酯化与酯的水解',
    sub: '切换酯化与水解，观察羧基与酯基的转化',
    kind: 'organic', axis: ['—COOH', '—COO—'],
    slider: { label: '反应温度', min: 20, max: 120, step: 10, init: 80, unit: '℃' },
    tabs: [
      tab('酯化反应', 'CH₃COOH + CH₃CH₂OH ⇌(浓硫酸，△) CH₃COOCH₂CH₃ + H₂O', '酸脱羟基、醇脱氢，反应可逆', '温度 {v} ℃：浓硫酸催化加热，生成乙酸乙酯', 1),
      tab('酯的水解', 'CH₃COOC₂H₅ + NaOH →(△) CH₃COONa + C₂H₅OH', '碱性水解趋于完全，酸性水解可逆', '温度 {v} ℃：碱性条件下水解趋于完全', 1.3),
      tab('酸性强弱', 'HCOOH > CH₃COOH > H₂CO₃ > C₆H₅OH', '羧酸能与 NaHCO₃ 反应放出 CO₂', '温度 {v} ℃：乙酸与 Na₂CO₃ 反应放出 CO₂', 0.8)
    ]
  },
  biomacromolecules: {
    title: '生物大分子 · 糖类、蛋白质与核酸',
    sub: '切换生物大分子，观察单体聚合与特征反应',
    kind: 'organic', axis: ['单体', '生物大分子'],
    slider: { label: '聚合度 n', min: 1, max: 6, step: 1, init: 3, unit: '' },
    tabs: [
      tab('糖类', 'C₆H₁₂O₆ →(酒化酶) 2C₂H₅OH + 2CO₂↑', '葡萄糖为还原糖，淀粉遇碘变蓝', '聚合度 n = {v}：淀粉、纤维素均为多糖', 1),
      tab('蛋白质', '氨基酸缩合形成肽键 —CONH—', '盐析可逆（物理变化），变性不可逆（化学变化）', 'n = {v}：多个氨基酸缩合形成多肽链', 1.2),
      tab('核酸', '核苷酸 = 磷酸 + 五碳糖 + 含氮碱基', 'DNA 中 A—T、G—C 配对；RNA 中 T 被 U 替换', 'n = {v}：核苷酸聚合形成核酸长链', 0.8)
    ]
  },
  'synthetic-polymers': {
    title: '合成高分子 · 加聚与缩聚',
    sub: '切换聚合类型，观察单体转化为高分子链',
    kind: 'organic', axis: ['单体', '高分子链'],
    slider: { label: '聚合度 n', min: 1, max: 8, step: 1, init: 4, unit: '' },
    tabs: [
      tab('加聚反应', 'n CH₂=CH₂ → [CH₂—CH₂]ₙ', '加聚无小分子生成，链节与单体组成相同', 'n = {v}：链节重复 {v} 次，相对质量约为 {v}×28', 1),
      tab('缩聚反应', 'n HOOC—R—COOH + n HO—R′—OH → 聚酯 + 2nH₂O', '缩聚生成小分子，产物含酯基或酰胺基', 'n = {v}：聚合度越大相对分子质量越大', 1.2),
      tab('高分子材料', '聚乙烯热塑、酚醛树脂热固，橡胶硫化变网状', '白色污染：难降解、污染土壤与水体', 'n = {v}：聚合度越大，高分子强度一般越高', 0.8)
    ]
  }
}

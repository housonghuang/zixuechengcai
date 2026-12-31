export type LabKind = 'energy' | 'rate' | 'solution' | 'cell'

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
  'reaction-heat': {
    title: '反应热与焓变 · 能量台阶',
    sub: '切换放热/吸热，拖动活化能滑块，观察反应物与生成物能量差 ΔH',
    kind: 'energy', axis: ['反应物', '生成物'],
    slider: { label: '活化能 Ea', min: 20, max: 120, step: 5, init: 60, unit: 'kJ/mol' },
    tabs: [
      tab('放热反应', 'H₂ + Cl₂ → 2HCl　ΔH < 0', '反应物总能量高于生成物，放出热量', 'ΔH = −{v} kJ/mol，Ea = {v} kJ/mol 示意', 1),
      tab('吸热反应', 'Ba(OH)₂·8H₂O + 2NH₄Cl → BaCl₂ + 2NH₃↑ + 10H₂O　ΔH > 0', '生成物总能量高于反应物，吸收热量', 'ΔH = +{v} kJ/mol，Ea = {v} kJ/mol 示意', -1),
      tab('键能视角', 'ΔH = 断键吸收总能量 − 成键放出总能量', '断键吸热、成键放热，二者差值决定 ΔH', '键能差 = {v} kJ/mol', 1)
    ]
  },
  thermochemical: {
    title: '热化学方程式 · 状态与计量数',
    sub: '切换产物状态与计量数，观察 ΔH 数值随状态、计量数改变',
    kind: 'energy', axis: ['反应物', '生成物'],
    slider: { label: '化学计量数', min: 1, max: 4, step: 0.5, init: 1, unit: '' },
    tabs: [
      tab('生成 H₂O(l)', 'H₂(g) + 1/2O₂(g) = H₂O(l)　ΔH = −285.8 kJ/mol', '液态水为稳定状态，放热多', 'n(H₂) = {v} mol，放热约 {v}×285.8 kJ', -1),
      tab('生成 H₂O(g)', 'H₂(g) + 1/2O₂(g) = H₂O(g)　ΔH = −241.8 kJ/mol', '气态水能量更高，放热较少', 'n(H₂) = {v} mol，放热约 {v}×241.8 kJ', -0.8),
      tab('甲烷燃烧', 'CH₄(g) + 2O₂(g) = CO₂(g) + 2H₂O(l)　ΔH = −890.3 kJ/mol', '状态齐全、计量数与 ΔH 对应', 'n(CH₄) = {v} mol，放热约 {v}×890.3 kJ', -2)
    ]
  },
  'hess-law': {
    title: '盖斯定律 · 反应途径与 ΔH',
    sub: '同一起始态和终态，直接一步与分两步的 ΔH 相同',
    kind: 'energy', axis: ['始态', '终态'],
    slider: { label: '中间体能量', min: 20, max: 100, step: 10, init: 60, unit: 'kJ/mol' },
    tabs: [
      tab('一步完成', 'C(s) + O₂(g) = CO₂(g)　ΔH = −393.5 kJ/mol', '始态 C+O₂，终态 CO₂', 'ΔH总 = −393.5 kJ/mol（与途径无关）', 1),
      tab('分两步', 'C + 1/2O₂ → CO　ΔH₁ = −110.5；CO + 1/2O₂ → CO₂　ΔH₂ = −283.0', '中间体 CO 能量经滑块改变，但始末 ΔH 不变', 'ΔH₁ + ΔH₂ = {v} 对应的 −393.5 kJ/mol', 1),
      tab('逆反应', 'CO₂(g) = C(s) + O₂(g)　ΔH = +393.5 kJ/mol', '反应逆向，ΔH 变号', 'ΔH = +393.5 kJ/mol（吸热）', -1)
    ]
  },
  'reaction-rate': {
    title: '化学反应速率 · 有效碰撞与速率',
    sub: '切换条件并改变温度，观察活化分子比例与速率读数',
    kind: 'rate', axis: ['时间', '浓度'],
    slider: { label: '温度', min: 20, max: 80, step: 5, init: 25, unit: '℃' },
    tabs: [
      tab('升高温度', 'T↑ → 活化分子百分数↑ → v↑', '升温使分子运动加快、活化分子百分数增大', '温度 {v} ℃：相对速率约 {v}×0.06 倍', 1.2),
      tab('加入催化剂', '催化剂 → 降低 Ea → v↑', '同等程度加快正、逆反应速率，不改变平衡', 'Ea 降低，达平衡时间缩短，平衡不移动', 1.8),
      tab('增大浓度', 'c(反应物)↑ → 单位体积活化分子数↑ → v↑', '增大浓度不改变活化分子百分数', '浓度增大，起始速率明显加快', 1.4)
    ]
  },
  'chemical-equilibrium': {
    title: '化学平衡状态 · Q 与 K',
    sub: '改变浓度商 Q，观察 Q 与 K 的相对大小及反应方向',
    kind: 'rate', axis: ['时间', '浓度'],
    slider: { label: '浓度商 Q', min: 0.2, max: 8, step: 0.2, init: 1, unit: '' },
    tabs: [
      tab('Q < K', 'Q < K → 反应正向进行', '生成物浓度相对不足，正反应速率大于逆反应', 'Q = {v} < K = 4，正向进行', 1.5),
      tab('Q = K', 'Q = K → 达到平衡状态', '正、逆反应速率相等，各组分浓度保持不变', 'Q = {v}（平衡）', 1),
      tab('Q > K', 'Q > K → 反应逆向进行', '生成物浓度相对过多，逆反应速率更大', 'Q = {v} > K = 4，逆向进行', 0.6)
    ]
  },
  'equilibrium-shift': {
    title: '化学平衡的移动 · 条件改变',
    sub: '切换条件，观察平衡移动方向与转化率变化',
    kind: 'rate', axis: ['时间', 'NH₃ 含量'],
    slider: { label: '压强', min: 10, max: 50, step: 5, init: 20, unit: 'MPa' },
    tabs: [
      tab('增大压强', 'N₂ + 3H₂ ⇌ 2NH₃　加压 → 正向移动', '气体分子数减小，加压平衡正向移动', '压强 {v} MPa：NH₃ 含量升高，v 加快', 1.4),
      tab('升高温度', 'ΔH < 0　升温 → 逆向移动', '升温向吸热方向移动，NH₃ 含量降低', '温度升高：速率加快，平衡逆向移动', 0.7),
      tab('加入催化剂', '催化剂 → 平衡不移动', '同等程度加快正、逆反应，缩短达到平衡时间', '平衡不移动，转化率不变', 1)
    ]
  },
  'industrial-synthesis': {
    title: '工业合成氨 · 适宜条件选择',
    sub: '调节温度，权衡速率、催化剂活性与平衡转化率',
    kind: 'rate', axis: ['时间', 'NH₃ 产率'],
    slider: { label: '温度', min: 300, max: 600, step: 20, init: 450, unit: '℃' },
    tabs: [
      tab('400~500 ℃', 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)　ΔH < 0', '速率较快、铁触媒活性最高，兼顾平衡', '温度 {v} ℃：催化剂活性高，产率较优', 1.2),
      tab('10~30 MPa', '加压 → 平衡正向移动', '提高转化率，但压强过高设备成本大', '压强适中，兼顾转化率与设备成本', 1.5),
      tab('及时分离 NH₃', '分离 NH₃ → 平衡正向移动', '生成物浓度减小，平衡正向移动，提高原料利用率', '循环利用 N₂、H₂，提高原料利用率', 1)
    ]
  },
  'ionization-balance': {
    title: '电离平衡 · 稀释与同离子效应',
    sub: '切换操作并调整浓度，观察电离程度与 pH 变化',
    kind: 'solution', axis: ['V(水)', 'pH'],
    slider: { label: '浓度', min: 0.05, max: 0.5, step: 0.05, init: 0.1, unit: 'mol/L' },
    tabs: [
      tab('加水稀释', 'CH₃COOH ⇌ CH₃COO⁻ + H⁺', '稀释促进电离，电离程度增大，c(H⁺) 减小', 'c = {v} mol/L：稀释后电离程度增大，pH 增大', 0.6),
      tab('加 CH₃COONa', 'CH₃COO⁻↑ → 电离平衡逆向移动', '同离子效应抑制电离，电离程度减小', 'c = {v} mol/L：加同离子，c(H⁺) 减小，pH 增大', 0.4),
      tab('加 NaOH', 'OH⁻ 消耗 H⁺ → 电离平衡正向移动', '促进电离，但溶液显碱性', 'c = {v} mol/L：促进电离，pH 明显增大', 1.4)
    ]
  },
  'water-ph': {
    title: '水的电离与 pH · 酸碱性判断',
    sub: '切换溶液类型并拖动 pH，观察 c(H⁺) 与 c(OH⁻) 对比',
    kind: 'solution', axis: ['滴加体积', 'pH'],
    slider: { label: 'pH', min: 1, max: 13, step: 0.5, init: 7, unit: '' },
    tabs: [
      tab('酸性溶液', 'c(H⁺) > c(OH⁻)', '25 ℃ 时 pH < 7，c(H⁺) = 10⁻ᵖᴴ mol/L', 'pH = {v}：c(H⁺)=10⁻ᵖᴴ > c(OH⁻)', 0.8),
      tab('中性溶液', 'c(H⁺) = c(OH⁻) = 10⁻⁷ mol/L', '25 ℃ 时 pH = 7，升温时 pH 略小于 7 仍中性', 'pH = {v}：酸碱性由 c(H⁺) 与 c(OH⁻) 相对大小决定', 1),
      tab('碱性溶液', 'c(OH⁻) > c(H⁺)', '25 ℃ 时 pH > 7，c(OH⁻) = Kw / c(H⁺)', 'pH = {v}：c(OH⁻) 大于 c(H⁺)', 1.3)
    ]
  },
  'salt-hydrolysis': {
    title: '盐类的水解 · 溶液酸碱性',
    sub: '切换盐溶液并改变浓度，观察水解程度与 pH 变化',
    kind: 'solution', axis: ['V(水)', 'pH'],
    slider: { label: '浓度', min: 0.01, max: 0.5, step: 0.01, init: 0.1, unit: 'mol/L' },
    tabs: [
      tab('CH₃COONa', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻', '强碱弱酸盐，弱酸根水解显碱性', 'c = {v} mol/L：稀释促进水解，pH 减小', 1.2),
      tab('NH₄Cl', 'NH₄⁺ + H₂O ⇌ NH₃·H₂O + H⁺', '强酸弱碱盐，弱碱阳离子水解显酸性', 'c = {v} mol/L：稀释促进水解，pH 增大', 0.7),
      tab('NaCl', 'Na⁺、Cl⁻ 不水解', '强酸强碱盐，溶液显中性', 'c = {v} mol/L：pH = 7 不变', 1)
    ]
  },
  'precipitation-balance': {
    title: '沉淀溶解平衡 · 溶度积与转化',
    sub: '切换难溶电解质并改变离子浓度，观察 Q 与 Ksp 判断',
    kind: 'solution', axis: ['c(沉淀剂)', '离子浓度'],
    slider: { label: '离子浓度（×10⁻⁴）', min: 1, max: 20, step: 1, init: 10, unit: 'mol/L' },
    tabs: [
      tab('AgCl', 'AgCl(s) ⇌ Ag⁺ + Cl⁻　Ksp = 1.8×10⁻¹⁰', '同离子效应使溶解平衡逆向移动，Ksp 不变', 'Q = {v}²×10⁻⁸，与 Ksp 比较判断沉淀', 1),
      tab('AgI 转化', 'AgCl(s) + I⁻ ⇌ AgI(s) + Cl⁻', 'AgI 更难溶，白色 AgCl 转化为黄色 AgI', '碘离子浓度增大，AgCl 沉淀转化', 1.6),
      tab('Ag₂S 转化', '2AgCl(s) + S²⁻ ⇌ Ag₂S(s) + 2Cl⁻', 'Ag₂S 极难溶，沉淀转化为黑色', 'Ksp(Ag₂S) 极小，转化更完全', 2)
    ]
  },
  'primary-cell': {
    title: '原电池 · 电子流向与电极',
    sub: '切换电池类型，观察电极、电子流向与离子迁移',
    kind: 'cell', axis: ['负极', '正极'],
    slider: { label: '转移电子', min: 1, max: 6, step: 1, init: 2, unit: 'mol e⁻' },
    tabs: [
      tab('Zn—Cu 原电池', '负极：Zn − 2e⁻ = Zn²⁺；正极：2H⁺ + 2e⁻ = H₂↑', '较活泼金属 Zn 作负极，电子由负极经外电路流向正极', '转移 {v} mol e⁻：生成约 {v} g H₂（按 v/2×2）', 1),
      tab('氢氧燃料电池', '负极：H₂ + 2OH⁻ − 2e⁻ = 2H₂O；正极：O₂ + 2H₂O + 4e⁻ = 4OH⁻', '燃料在负极被氧化，O₂ 在正极被还原', '转移 {v} mol e⁻：消耗 H₂ 约 {v}/2 mol', 1.3),
      tab('盐桥电池', 'Zn − 2e⁻ = Zn²⁺｜Cu²⁺ + 2e⁻ = Cu', '盐桥中阳离子移向正极区、阴离子移向负极区', '转移 {v} mol e⁻：阴极析出约 {v}×32 g Cu', 1.1)
    ]
  },
  electrolysis: {
    title: '电解池 · 电能转化为化学能',
    sub: '切换电解实例，观察阴阳极产物与电子流向',
    kind: 'cell', axis: ['阳极', '阴极'],
    slider: { label: '转移电子', min: 1, max: 6, step: 1, init: 2, unit: 'mol e⁻' },
    tabs: [
      tab('电解 CuSO₄', '阳极：4OH⁻ − 4e⁻ = O₂↑ + 2H₂O；阴极：Cu²⁺ + 2e⁻ = Cu', '阳极接电源正极，阴极接电源负极', '转移 {v} mol e⁻：析出约 {v}×32 g Cu，pH 减小', 1),
      tab('电解饱和食盐水', '阳极：2Cl⁻ − 2e⁻ = Cl₂↑；阴极：2H⁺ + 2e⁻ = H₂↑', '阴极区生成 NaOH，阳极产生 Cl₂', '转移 {v} mol e⁻：生成 {v}/2 mol Cl₂ 与 H₂', 1.2),
      tab('电镀与精炼', '镀层金属作阳极，待镀金属作阴极', '阳极溶解补充金属离子，电镀液浓度基本不变', '转移 {v} mol e⁻：阴极析出约 {v}×32 g Cu', 1)
    ]
  },
  'metal-protection': {
    title: '金属的腐蚀与防护 · 电化学视角',
    sub: '切换腐蚀与防护情景，观察电极反应与保护效果',
    kind: 'cell', axis: ['负极区', '正极区'],
    slider: { label: '相对速率', min: 1, max: 10, step: 1, init: 5, unit: '' },
    tabs: [
      tab('吸氧腐蚀', '负极：Fe − 2e⁻ = Fe²⁺；正极：O₂ + 2H₂O + 4e⁻ = 4OH⁻', '中性或弱酸性环境，最终生成铁锈 Fe₂O₃·xH₂O', '腐蚀速率档位 {v}：氧气得电子生成 OH⁻', 1),
      tab('析氢腐蚀', '负极：Fe − 2e⁻ = Fe²⁺；正极：2H⁺ + 2e⁻ = H₂↑', '酸性较强环境，正极放出 H₂', '腐蚀速率档位 {v}：H⁺ 得电子生成 H₂', 1.2),
      tab('外加电流法', '被保护金属接电源负极作阴极', '外接电源使被保护金属作阴极，不被氧化', '保护强度档位 {v}：钢桩接电源负极', 0.6)
    ]
  }
}

/** 章节与小节思维导图（按 lessonId / chapterId 组织） */
export const lessonOutlines: Record<string, string[]> = {
  'reaction-heat': ['反应热与焓变：ΔH 正负', '放热/吸热与总能量、键能', '燃烧热与中和热概念', '典型反应能量变化'],
  thermochemical: ['书写规则：状态、计量数、ΔH', 'ΔH 符号、单位、比例', '燃烧热方程式', '由方程式求热量'],
  'hess-law': ['盖斯定律：ΔH 与途径无关', '逆向变号、乘系数、叠加', '能量循环与图像', '可逆反应实际放热'],
  'reaction-rate': ['v = Δc/Δt', '速率之比 = 计量数之比', '浓度、温度、催化剂、压强', '活化能与有效碰撞'],
  'chemical-equilibrium': ['可逆反应与平衡特征', '平衡判断标志', 'K 表达式与影响因素', 'Q 与 K、转化率'],
  'equilibrium-shift': ['勒夏特列原理', '浓度、压强、温度、催化剂', '惰性气体影响', '转化率与图像'],
  'industrial-synthesis': ['ΔG = ΔH − TΔS', '熵变判断', '合成氨条件：温度、压强、催化剂', '综合成本与循环利用'],
  'ionization-balance': ['强弱电解质', '电离方程式与 Ka', '稀释、升温、同离子效应', '强弱酸比较'],
  'water-ph': ['水的电离与 Kw', '酸碱性判断与 pH', '稀释与混合计算', '中和滴定与误差'],
  'salt-hydrolysis': ['水解实质与规律', '影响水解的因素', '三大守恒与离子浓度', '双水解与应用'],
  'precipitation-balance': ['沉淀溶解平衡与 Ksp', 'Q 与 Ksp 判断', '沉淀转化', '分步沉淀与除杂'],
  'primary-cell': ['原电池构成与原理', '电极反应式', '盐桥与双液电池', '燃料电池与二次电池'],
  electrolysis: ['电解池原理与放电顺序', '惰性电极电解产物', '电子守恒计算', '氯碱、精炼、电镀'],
  'metal-protection': ['化学腐蚀与电化学腐蚀', '吸氧腐蚀与析氢腐蚀', '镀层破损比较', '防护方法']
}

export const chapterOutlines: Record<string, string[]> = {
  c1: ['反应热与焓变：ΔH 正负、键能与总能量', '热化学方程式书写规则与热量计算', '盖斯定律、反应途径与能量循环计算', '典型例题、易错提醒与高考常考角度'],
  c2: ['化学反应速率与活化能、有效碰撞', '化学平衡状态与平衡常数 K', '勒夏特列原理与平衡移动', '反应方向、熵变与工业合成氨条件'],
  c3: ['弱电解质的电离平衡与电离常数', '水的电离、离子积与 pH 计算', '盐类的水解与三大守恒', '沉淀溶解平衡、溶度积与沉淀转化'],
  c4: ['原电池原理、电极反应与盐桥', '电解池原理与放电顺序', '氯碱工业、电镀与电解精炼', '金属的电化学腐蚀与防护方法']
}

function titleMap(): Record<string, string> {
  return {
    'reaction-heat': '反应热与焓变', thermochemical: '热化学方程式', 'hess-law': '盖斯定律与反应热的计算',
    'reaction-rate': '化学反应速率', 'chemical-equilibrium': '化学平衡状态与平衡常数', 'equilibrium-shift': '化学平衡的移动', 'industrial-synthesis': '化学反应的方向与工业合成氨',
    'ionization-balance': '电离平衡', 'water-ph': '水的电离和溶液的 pH', 'salt-hydrolysis': '盐类的水解', 'precipitation-balance': '沉淀溶解平衡',
    'primary-cell': '原电池', electrolysis: '电解池', 'metal-protection': '金属的腐蚀与防护'
  }
}

export const lessonMindmaps: Record<string, string> = Object.fromEntries(
  Object.entries(lessonOutlines).map(([id, items]) => [id, `# ${titleMap()[id] || id}\n${items.map((x) => `- ${x}`).join('\n')}\n`])
)

export const mindmaps: Record<string, string> = Object.fromEntries(
  Object.entries(chapterOutlines).map(([id, items]) => [id, `# ${id === 'c1' ? '第一章 化学反应的热效应' : id === 'c2' ? '第二章 化学反应速率与化学平衡' : id === 'c3' ? '第三章 水溶液中的离子反应与平衡' : '第四章 化学反应与电能'}\n${items.map((x) => `- ${x}`).join('\n')}\n`])
)

/** 化学知识点标签：按小节归属，题目会自动继承 */
export const lessonTags: Record<string, string[]> = {
  classification: ['物质分类', '分散系', '胶体', '丁达尔效应'],
  ions: ['离子反应', '离子方程式', '离子共存', '离子检验'],
  redox: ['氧化还原', '化合价', '电子转移', '氧化剂还原剂'],

  sodium: ['钠及其化合物', 'Na₂O₂', 'Na₂CO₃与NaHCO₃', '钠的保存'],
  'sodium-amount': ['钠的化学性质', '钠与水', '过氧化钠', '碳酸钠碳酸氢钠'],
  chlorine: ['氯气', '氯气制备', '氯水', '漂白粉'],
  'chlorine-water': ['氯水成分', '次氯酸', '漂白性', '光照分解'],
  'flame-test': ['焰色试验', '钠黄色', '钾紫色', '元素检验'],
  mol: ['物质的量', '摩尔质量', '气体摩尔体积', '阿伏加德罗常数'],
  'solution-prep': ['物质的量浓度', '溶液配制', '容量瓶', '误差分析'],

  'iron-triangle': ['铁三角', 'Fe²⁺与Fe³⁺', '铁与硝酸', '离子检验'],
  'iron-acid-base': ['铁的化合物', '铁的氢氧化物', '铁盐转化', '工艺流程'],
  feoh2: ['Fe(OH)₂', 'Fe(OH)₃', '氧化还原', '沉淀颜色'],
  'iron-experiment': ['铁离子检验', 'KSCN', '实验探究', 'Fe²⁺还原性'],
  metals: ['金属材料', '铝热反应', '铝与碱', '金属冶炼'],

  atom: ['原子结构', '核素', '同位素', '元素周期表'],
  'periodic-law': ['元素周期律', '原子半径', '金属性非金属性', '元素推断'],
  bond: ['化学键', '离子键', '共价键', '电子式'],

  'periodic-table': ['元素周期表'],
  'element-names': ['元素名称'],
  'atomic-mass': ['相对原子质量']
}

export const chapterTags: Record<string, string[]> = {
  ch1: ['物质及其变化'],
  ch2: ['钠和氯'],
  ch3: ['铁 金属材料'],
  ch4: ['物质结构 元素周期律'],
  appendix: ['附录']
}

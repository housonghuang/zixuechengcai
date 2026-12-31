/** 高二下数学（选择性必修第二册、第三册）知识点标签：按小节归属，题目会自动继承 */
export const lessonTags: Record<string, string[]> = {
  'seq-concept': ['数列概念', '通项公式', '递推公式', '前n项和', '数列单调性'],
  'seq-arithmetic': ['等差数列', '等差中项', '通项公式', '前n项和', '等差数列性质'],
  'seq-geometric': ['等比数列', '等比中项', '通项公式', '前n项和', '等比数列性质'],
  'seq-induction': ['数学归纳法', '归纳奠基', '归纳递推', '数列不等式'],

  'derivative-concept': ['平均变化率', '瞬时变化率', '导数定义', '切线方程', '导数的几何意义'],
  'derivative-calc': ['基本初等函数导数', '导数运算法则', '复合函数求导', '切线方程'],
  'derivative-apply': ['导数与单调性', '极值', '最值', '含参讨论', '实际优化'],

  'counting-principles': ['分类加法计数原理', '分步乘法计数原理', '数字排列', '计数原理应用'],
  'permutation-combination': ['排列', '组合', '排列数', '组合数', '相邻与不相邻', '分组分配'],
  'binomial-theorem': ['二项式定理', '二项展开式通项', '二项式系数', '系数和', '赋值法'],

  'conditional-probability': ['条件概率', '乘法公式', '全概率公式', '贝叶斯公式'],
  'random-variable': ['离散型随机变量', '分布列', '两点分布', '古典概型求分布列'],
  'numeric-characteristics': ['数学期望', '方差', '标准差', '期望方差性质'],
  'binomial-hypergeometric': ['二项分布', '超几何分布', '独立重复试验', '二项分布期望方差'],
  'normal-distribution': ['正态分布', '正态曲线', '对称性', '3σ原则'],

  correlation: ['散点图', '正相关与负相关', '样本相关系数', '线性相关'],
  regression: ['一元线性回归模型', '最小二乘法', '回归方程', '残差', '决定系数'],
  'independence-test': ['列联表', '独立性检验', '卡方统计量', '临界值']
}

export const chapterTags: Record<string, string[]> = {
  s4: ['数列'],
  s5: ['一元函数的导数及其应用'],
  s6: ['计数原理'],
  s7: ['随机变量及其分布'],
  s8: ['成对数据的统计分析']
}

/** 数学知识点标签：按小节归属，题目会自动继承 */
export const lessonTags: Record<string, string[]> = {
  sets: ['集合', '元素与集合', '集合表示', '常见数集'],
  'set-relations': ['子集', '真子集', '集合相等', '子集个数'],
  'set-operations': ['交集', '并集', '补集', '集合运算'],
  logic: ['充分条件', '必要条件', '充要条件', '全称量词', '存在量词'],
  'set-parameter': ['含参集合', '集合包含关系', '空集讨论', '端点检验'],

  inequality: ['不等式性质', '作差法', '比较大小'],
  'basic-inequality': ['基本不等式', '最值', '一正二定三相等'],
  'inequality-application': ['基本不等式应用', '1的代换', '实际最优化'],
  'quadratic-inequality': ['一元二次不等式', '判别式', '解集', '恒成立'],
  'quadratic-function': ['二次函数', '顶点', '对称轴', '最值'],

  'function-concept': ['函数概念', '定义域', '值域', '同一函数'],
  'function-representation': ['函数表示法', '分段函数', '求解析式'],
  monotonicity: ['单调性', '增函数', '减函数', '最值'],
  parity: ['奇偶性', '奇函数', '偶函数', '图像对称'],
  'power-function': ['幂函数', '幂函数图像', '比较大小'],
  'function-comprehensive': ['函数性质综合', '抽象函数', '奇偶性求解析式', '单调性解不等式'],

  exponential: ['指数运算', '指数函数', '单调性'],
  logarithm: ['对数', '对数运算', '对数函数', '换底公式'],
  'exp-log-compare': ['指对比较大小', '中间量', '复合函数单调性'],
  'function-application': ['函数零点', '零点存在定理', '二分法', '函数模型'],

  'angle-radian': ['任意角', '象限角', '弧度制', '弧长', '扇形面积'],
  'trig-concept': ['三角函数定义', '单位圆', '同角关系', '三角函数符号'],
  induction: ['诱导公式', '奇变偶不变', '三角函数化简'],
  'trig-graph': ['三角函数图像', '定义域与值域', '整体代换', '换元法', '单调区间', '周期性', '对称轴', '对称中心', '奇偶性'],
  'trig-transform': ['Asin(ωx+φ)', '图像变换', '振幅', '初相'],
  'trig-comprehensive': ['三角函数综合', '求解析式', '对称轴', '单调区间'],
  'zero-parameter': ['函数零点', '恒成立', '分离参数', '含参讨论', '分类讨论'],
  'function-symmetry': ['轴对称', '中心对称', '图像平移', '对称轴', '对称中心']
}

export const chapterTags: Record<string, string[]> = {
  m1: ['集合与常用逻辑用语'],
  m2: ['一元二次函数、方程和不等式'],
  m3: ['函数的概念与性质'],
  m4: ['指数函数与对数函数'],
  m5: ['三角函数']
}

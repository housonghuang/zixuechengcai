import type { Exercise } from '../../core/types'

/** 第四章 指数函数与对数函数：重点题型配套练习 */
export const exercisesCoreM4: Record<string, Exercise[]> = {
  exponential: [
    {
      id: 'exponential-e1',
      type: 'single',
      stem: '化简 (a^(1/2)·b^(1/3))⁶（a>0，b>0）的结果为：',
      options: ['A. a³b²', 'B. a²b³', 'C. a³b³', 'D. a⁶b⁶'],
      answer: 'A',
      analysis: '由积的乘方与幂的乘方：(a^(1/2))⁶·(b^(1/3))⁶=a³b²。',
      source: '指数幂运算性质',
      difficulty: 1,
      tags: ['重点题型', '指数运算']
    },
    {
      id: 'exponential-e2',
      type: 'single',
      stem: '函数 y=2^(x−1) 的图像恒过定点：',
      options: ['A. (0,1)', 'B. (1,1)', 'C. (1,0)', 'D. (0,0)'],
      answer: 'B',
      analysis: '令指数 x−1=0，即 x=1，此时 y=2⁰=1，所以定点为 (1,1)。',
      source: '指数函数过定点',
      difficulty: 1,
      tags: ['重点题型', '指数函数']
    },
    {
      id: 'exponential-e3',
      type: 'fill',
      stem: '若 2^a=3，2^b=5，则 2^(a+b)=____。',
      answer: '15',
      analysis: '由同底数幂乘法 2^(a+b)=2^a·2^b=3×5=15。',
      source: '指数幂运算求值',
      difficulty: 1,
      tags: ['重点题型', '指数运算']
    },
    {
      id: 'exponential-e4',
      type: 'single',
      stem: '不等式 2^(x²−2x)>1/2 的解集是：',
      options: ['A. {x|x>1}', 'B. {x|x<1}', 'C. {x|x≠1}', 'D. R'],
      answer: 'C',
      analysis: '1/2=2^(−1)，因为底数 2>1，函数单调递增，所以 x²−2x>−1，即 x²−2x+1>0，(x−1)²>0，解得 x≠1。',
      source: '指数不等式',
      difficulty: 2,
      tags: ['重点题型', '指数不等式']
    }
  ],

  logarithm: [
    {
      id: 'logarithm-e1',
      type: 'single',
      stem: '计算 log₂6−log₂3 的结果为：',
      options: ['A. 0', 'B. 1', 'C. 2', 'D. log₂3'],
      answer: 'B',
      analysis: '由对数运算法则 log₂6−log₂3=log₂(6/3)=log₂2=1。',
      source: '对数运算性质',
      difficulty: 1,
      tags: ['重点题型', '对数运算']
    },
    {
      id: 'logarithm-e2',
      type: 'single',
      stem: '函数 y=log₃(2x−1) 的定义域是：',
      options: ['A. (1/2,+∞)', 'B. (0,1/2)', 'C. [1/2,+∞)', 'D. (0,+∞)'],
      answer: 'A',
      analysis: '真数必须大于 0：2x−1>0，解得 x>1/2，定义域为 (1/2,+∞)。',
      source: '对数函数定义域',
      difficulty: 1,
      tags: ['重点题型', '定义域']
    },
    {
      id: 'logarithm-e3',
      type: 'fill',
      stem: '计算 lg 4+2lg 5=____。',
      answer: '2',
      analysis: '2lg5=lg25，所以原式=lg4+lg25=lg(4×25)=lg100=2。',
      source: '对数运算·凑 10 的幂',
      difficulty: 2,
      tags: ['重点题型', '对数运算']
    },
    {
      id: 'logarithm-e4',
      type: 'single',
      stem: '函数 f(x)=log_(1/2)(x−1) 在区间 [2,5] 上的值域为：',
      options: ['A. [−2,0]', 'B. [0,2]', 'C. [−2,0)', 'D. (−∞,0]'],
      answer: 'A',
      analysis: '当 x∈[2,5] 时，x−1∈[1,4]。因为底数 1/2<1，对数函数递减，所以 f(2)=log_(1/2)1=0 为最大值，f(5)=log_(1/2)4=−2 为最小值，值域为 [−2,0]。',
      source: '对数函数闭区间值域',
      difficulty: 2,
      tags: ['重点题型', '值域']
    }
  ],

  'exp-log-compare': [
    {
      id: 'exp-log-compare-e1',
      type: 'single',
      stem: '设 a=log₃2，b=log₃5，c=log₂3，则 a、b、c 的大小关系是：',
      options: ['A. a>b>c', 'B. c>b>a', 'C. b>c>a', 'D. c>a>b'],
      answer: 'B',
      analysis: '0<a=log₃2<1；b=log₃5>1；c=log₂3>1。b<3/2 因为 5<3^(3/2)=3√3≈5.196，c>3/2 因为 3>2^(3/2)=2√2≈2.828，所以 c>b>a。',
      source: '指对比较大小·中间量',
      difficulty: 2,
      tags: ['重点题型', '指对比较大小']
    },
    {
      id: 'exp-log-compare-e2',
      type: 'single',
      stem: '设 a=log₃0.2，b=3^0.2，c=0.2³，则 a、b、c 的大小关系是：',
      options: ['A. a>b>c', 'B. b>c>a', 'C. c>b>a', 'D. b>a>c'],
      answer: 'B',
      analysis: 'a=log₃0.2<log₃1=0；b=3^0.2>3⁰=1；c=0.2³∈(0,1)。所以 b>c>a。',
      source: '指对比较大小·与 0、1 比较',
      difficulty: 1,
      tags: ['重点题型', '指对比较大小']
    },
    {
      id: 'exp-log-compare-e3',
      type: 'fill',
      stem: '已知 a=ln 2，b=ln 3，则 e^(a+b)=____。',
      answer: '6',
      analysis: '由对数定义 a=ln2 即 e^a=2，b=ln3 即 e^b=3，所以 e^(a+b)=e^a·e^b=2×3=6。',
      source: '指对互化',
      difficulty: 2,
      tags: ['重点题型', '指对互化']
    },
    {
      id: 'exp-log-compare-e4',
      type: 'single',
      stem: '若 log_a(1/2)<0（a>0 且 a≠1），则实数 a 的取值范围是：',
      options: ['A. (1,+∞)', 'B. (0,1)', 'C. (1/2,1)', 'D. (0,1/2)'],
      answer: 'A',
      analysis: '当 a>1 时，1/2<1，所以 log_a(1/2)<log_a1=0，符合；当 0<a<1 时，1/2<1，所以 log_a(1/2)>log_a1=0，不符合。故 a>1。',
      source: '对数不等式·底数分类',
      difficulty: 2,
      tags: ['重点题型', '对数不等式']
    }
  ],

  'function-application': [
    {
      id: 'function-application-e1',
      type: 'single',
      stem: '函数 f(x)=2ˣ+x−2 的零点所在的区间是：',
      options: ['A. (−1,0)', 'B. (0,1)', 'C. (1,2)', 'D. (2,3)'],
      answer: 'B',
      analysis: 'f(0)=1+0−2=−1<0，f(1)=2+1−2=1>0。f(x) 在 R 上单调递增且连续，所以唯一零点在 (0,1) 内。',
      source: '零点存在定理',
      difficulty: 1,
      tags: ['重点题型', '函数零点']
    },
    {
      id: 'function-application-e2',
      type: 'single',
      stem: '函数 f(x)=log₂x−3 的零点为：',
      options: ['A. 3', 'B. 6', 'C. 8', 'D. log₂3'],
      answer: 'C',
      analysis: '令 log₂x−3=0，得 log₂x=3，化为指数式 x=2³=8。',
      source: '对数方程求零点',
      difficulty: 1,
      tags: ['重点题型', '函数零点']
    },
    {
      id: 'function-application-e3',
      type: 'fill',
      stem: '若函数 f(x)=x²+mx+1 有两个不同的零点，则实数 m 的取值范围是____。',
      answer: 'm<−2 或 m>2',
      accept: ['m<−2或m>2', '(-∞,-2)∪(2,+∞)', 'm<-2或m>2'],
      analysis: '二次函数有两个不同零点等价于方程 x²+mx+1=0 有两个不等实根，Δ=m²−4>0，解得 m<−2 或 m>2。',
      source: '二次函数零点个数求参数',
      difficulty: 2,
      tags: ['重点题型', '函数零点']
    },
    {
      id: 'function-application-e4',
      type: 'single',
      stem: '某商品初始价格为 100 元，每年价格上涨 10%，经过 x 年后的价格 y=100×1.1ˣ 元。要使价格超过 130 元，至少需要经过：',
      options: ['A. 2 年', 'B. 3 年', 'C. 4 年', 'D. 5 年'],
      answer: 'B',
      analysis: 'x=2 时 y=100×1.21=121<130；x=3 时 y=100×1.331=133.1>130，所以至少需要 3 年。',
      source: '指数增长模型应用',
      difficulty: 2,
      tags: ['重点题型', '函数模型']
    }
  ],

  'zero-parameter': [
    {
      id: 'zero-parameter-e1',
      type: 'single',
      stem: '若 ∀x∈[1,2]，不等式 x²−a≤0 恒成立，则实数 a 的取值范围是：',
      options: ['A. a≥4', 'B. a≥1', 'C. a≤4', 'D. a≤1'],
      answer: 'A',
      analysis: '不等式化为 a≥x² 对 x∈[1,2] 恒成立，需 a≥(x²)max。当 x∈[1,2] 时 x² 的最大值为 4，所以 a≥4。',
      source: '恒成立求参数·最大值',
      difficulty: 1,
      tags: ['重点题型', '恒成立']
    },
    {
      id: 'zero-parameter-e2',
      type: 'single',
      stem: '若不等式 x²−ax+1≥0 对任意 x∈R 恒成立，则实数 a 的取值范围是：',
      options: ['A. [−2,2]', 'B. (−2,2)', 'C. a≤−2 或 a≥2', 'D. [0,2]'],
      answer: 'A',
      analysis: '二次项系数 1>0，开口向上，对任意实数恒非负需 Δ=a²−4≤0，解得 −2≤a≤2。',
      source: '二次不等式恒成立',
      difficulty: 2,
      tags: ['重点题型', '恒成立']
    },
    {
      id: 'zero-parameter-e3',
      type: 'fill',
      stem: '若关于 x 的方程 x²−2|x|−m=0 有四个不同的实数根，则实数 m 的取值范围是____。',
      answer: '−1<m<0',
      accept: ['(-1,0)', '−1<m<0', '-1<m<0'],
      analysis: '令 t=|x|≥0，则 t²−2t−m=0。要有四个不同实根，需关于 t 的方程有两个不同的正根：Δ=4+4m>0 得 m>−1；两根之积 −m>0 得 m<0；两根之和 2>0 自动满足。所以 −1<m<0。',
      source: '换元法·零点个数求参数',
      difficulty: 3,
      tags: ['重点题型', '零点个数', '换元法']
    },
    {
      id: 'zero-parameter-e4',
      type: 'multiple',
      stem: '若命题“∃x∈R，x²−2x+a<0”为真命题，则实数 a 的值可以是：',
      options: ['A. −1', 'B. 0', 'C. 1', 'D. 2'],
      answer: 'AB',
      analysis: 'x²−2x+a=(x−1)²+a−1，其最小值为 a−1。存在 x 使不等式成立，需 a−1<0，即 a<1。选项中 −1 和 0 符合。',
      source: '存在性命题求参数',
      difficulty: 2,
      tags: ['重点题型', '存在量词']
    }
  ]
}

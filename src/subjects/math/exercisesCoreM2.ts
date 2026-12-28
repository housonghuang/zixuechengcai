import type { Exercise } from '../../core/types'

/** 第二章 一元二次函数、方程和不等式：重点题型配套练习 */
export const exercisesCoreM2: Record<string, Exercise[]> = {
  inequality: [
    {
      id: 'inequality-e1',
      type: 'single',
      stem: '若 a>b，则下列不等式一定成立的是：',
      options: ['A. a²>b²', 'B. 1/a<1/b', 'C. a−c>b−c', 'D. ac>bc'],
      answer: 'C',
      analysis: '不等式两边同加（减）同一个数，不等号方向不变，C 正确。A 反例 a=1,b=−2；B 反例 a=1,b=−1（异号）；D 反例 c=0。',
      source: '不等式性质辨析',
      difficulty: 1,
      tags: ['重点题型', '不等式性质']
    },
    {
      id: 'inequality-e2',
      type: 'single',
      stem: '已知 −1<a<2，3<b<4，则 2a−b 的取值范围是：',
      options: ['A. (−6,1)', 'B. (−6,1]', 'C. (−5,1)', 'D. (−6,0)'],
      answer: 'A',
      analysis: '由 −1<a<2 得 −2<2a<4；由 3<b<4 得 −4<−b<−3。同向相加得 −6<2a−b<1。',
      source: '不等式同向可加性',
      difficulty: 2,
      tags: ['重点题型', '不等式性质']
    },
    {
      id: 'inequality-e3',
      type: 'fill',
      stem: '已知 1≤a+b≤4，−1≤a−b≤2，则 2a+b 的取值范围是____。',
      answer: '[1,7]',
      accept: ['[1,7]', '1≤2a+b≤7', '1⩽2a+b⩽7'],
      analysis: '设 2a+b=x(a+b)+y(a−b)，比较系数得 x+y=2，x−y=1，解得 x=3/2，y=1/2。由 1≤a+b≤4 得 3/2≤(3/2)(a+b)≤6；由 −1≤a−b≤2 得 −1/2≤(1/2)(a−b)≤1。同向相加得 1≤2a+b≤7。',
      source: '整体代换求范围',
      difficulty: 2,
      tags: ['重点题型', '不等式性质']
    },
    {
      id: 'inequality-e4',
      type: 'multiple',
      stem: '下列命题中正确的是：',
      options: ['A. 若 a>b>0，则 1/a<1/b', 'B. 若 a>b，则 ac²≥bc²', 'C. 若 a>b，则 a³>b³', 'D. 若 a>b，则 1/(a−b)<0'],
      answer: 'ABC',
      analysis: 'A 由 a>b>0 得 ab>0，两边同除以 ab 得 1/b>1/a，正确；B 因为 c²≥0，同乘非负数不等号不变，正确；C 幂函数 y=x³ 在 R 上递增，正确；D 反例 a=2,b=1，1/(a−b)=1>0，错误。',
      source: '不等式性质综合辨析',
      difficulty: 2,
      tags: ['重点题型', '不等式性质']
    }
  ],

  'basic-inequality': [
    {
      id: 'basic-inequality-e1',
      type: 'single',
      stem: '已知 x>0，则 x+4/x 的最小值为：',
      options: ['A. 2', 'B. 4', 'C. 6', 'D. 8'],
      answer: 'B',
      analysis: '由基本不等式 x+4/x≥2√(x·4/x)=4，当且仅当 x=4/x，即 x=2 时取等号，最小值为 4。',
      source: '基本不等式直接求最值',
      difficulty: 1,
      tags: ['重点题型', '基本不等式']
    },
    {
      id: 'basic-inequality-e2',
      type: 'single',
      stem: '已知 0<x<2，则 x(2−x) 的最大值为：',
      options: ['A. 1', 'B. 2', 'C. 4', 'D. 8'],
      answer: 'A',
      analysis: '因为 x>0，2−x>0，所以 x(2−x)≤((x+2−x)/2)²=1，当且仅当 x=2−x，即 x=1 时取等号，最大值为 1。',
      source: '和定积最大',
      difficulty: 1,
      tags: ['重点题型', '基本不等式']
    },
    {
      id: 'basic-inequality-e3',
      type: 'fill',
      stem: '已知 x>1，则 x+1/(x−1) 的最小值为____。',
      answer: '3',
      analysis: 'x+1/(x−1)=(x−1)+1/(x−1)+1≥2√((x−1)·1/(x−1))+1=3，当且仅当 x−1=1，即 x=2 时取等号。',
      source: '配凑型基本不等式',
      difficulty: 2,
      tags: ['重点题型', '基本不等式']
    },
    {
      id: 'basic-inequality-e4',
      type: 'multiple',
      stem: '下列结论正确的是：',
      options: ['A. 若 a>0，b>0，则 a+b≥2√(ab)', 'B. 若 a,b∈R，则 a²+b²≥2ab', 'C. 若 xy=P（P>0），则 x+y≥2√P', 'D. 对勾函数 y=x+4/x 在 (0,+∞) 上的最小值为 4'],
      answer: 'ABD',
      analysis: 'A 是基本不等式；B 因为 (a−b)²≥0，正确；C 缺少 x>0,y>0 的条件，如 x=y=−1 时 xy=1>0 但 x+y=−2<2，错误；D 由 x+4/x≥4，x=2 取等号，正确。',
      source: '基本不等式成立条件',
      difficulty: 2,
      tags: ['重点题型', '基本不等式']
    }
  ],

  'inequality-application': [
    {
      id: 'inequality-application-e1',
      type: 'single',
      stem: '已知 x>0，y>0，且 x+2y=1，则 1/x+1/y 的最小值为：',
      options: ['A. 3', 'B. 3+2√2', 'C. 4', 'D. 6'],
      answer: 'B',
      analysis: '1/x+1/y=(x+2y)(1/x+1/y)=3+2y/x+x/y≥3+2√(2y/x·x/y)=3+2√2，当且仅当 x=√2y 且 x+2y=1（正数解存在）时取等号。',
      source: '“1”的代换求最值',
      difficulty: 2,
      tags: ['重点题型', '1的代换']
    },
    {
      id: 'inequality-application-e2',
      type: 'single',
      stem: '已知 a>0，b>0，且 ab=a+b+3，则 ab 的最小值为：',
      options: ['A. 3', 'B. 6', 'C. 9', 'D. 12'],
      answer: 'C',
      analysis: '由 a+b≥2√(ab)，得 ab−3=a+b≥2√(ab)。令 t=√(ab)>0，则 t²−2t−3≥0，解得 t≥3，所以 ab≥9；当 a=b=3 时取等号，最小值为 9。',
      source: '基本不等式与整体换元',
      difficulty: 2,
      tags: ['重点题型', '基本不等式应用']
    },
    {
      id: 'inequality-application-e3',
      type: 'fill',
      stem: '已知 x>0，则 x/(x²+1) 的最大值为____。',
      answer: '1/2',
      accept: ['1/2', '0.5'],
      analysis: '因为 x>0，x²+1≥2x，所以 x/(x²+1)≤1/2，当且仅当 x=1 时取等号，最大值为 1/2。',
      source: '分式型最值',
      difficulty: 2,
      tags: ['重点题型', '基本不等式应用']
    },
    {
      id: 'inequality-application-e4',
      type: 'single',
      stem: '用长为 16 m 的篱笆围成一个一边靠墙的矩形菜园（墙足够长），则菜园面积的最大值为：',
      options: ['A. 16 m²', 'B. 24 m²', 'C. 32 m²', 'D. 64 m²'],
      answer: 'C',
      analysis: '设垂直于墙的两边各长 x m，平行于墙的边长为 16−2x m（0<x<8）。面积 S=x(16−2x)=2x(8−x)≤2·((x+8−x)/2)²=32，当且仅当 x=8−x，即 x=4 时取等号，最大面积 32 m²。',
      source: '基本不等式实际应用',
      difficulty: 2,
      tags: ['重点题型', '实际最优化']
    }
  ],

  'quadratic-inequality': [
    {
      id: 'quadratic-inequality-e1',
      type: 'single',
      stem: '不等式 x²−3x−4<0 的解集为：',
      options: ['A. (−4,1)', 'B. (−1,4)', 'C. (−∞,−1)∪(4,+∞)', 'D. (−∞,−4)∪(1,+∞)'],
      answer: 'B',
      analysis: '因式分解得 (x−4)(x+1)<0，两根为 −1 和 4，开口向上，小于取中间，解集为 (−1,4)。',
      source: '一元二次不等式解法',
      difficulty: 1,
      tags: ['重点题型', '一元二次不等式']
    },
    {
      id: 'quadratic-inequality-e2',
      type: 'single',
      stem: '不等式 (x−1)/(x+2)≥0 的解集为：',
      options: ['A. [−2,1]', 'B. (−∞,−2)∪[1,+∞)', 'C. (−∞,−2]∪[1,+∞)', 'D. (−2,1]'],
      answer: 'B',
      analysis: '分式不等式等价于 (x−1)(x+2)≥0 且 x+2≠0，解得 x<−2 或 x≥1，注意 x=−2 不能取。',
      source: '分式不等式转化',
      difficulty: 2,
      tags: ['重点题型', '分式不等式']
    },
    {
      id: 'quadratic-inequality-e3',
      type: 'single',
      stem: '已知关于 x 的不等式 ax²+bx+c>0 的解集为 (1,3)，则关于 x 的不等式 cx²+bx+a>0 的解集为：',
      options: ['A. (1,3)', 'B. (1/3,1)', 'C. (1/3,3)', 'D. (−∞,1/3)∪(1,+∞)'],
      answer: 'B',
      analysis: '解集为 (1,3) 说明 a<0，且 1、3 是方程 ax²+bx+c=0 的两根。由韦达定理 b=−4a，c=3a。代入得 3ax²−4ax+a>0，即 a(3x²−4x+1)>0；因为 a<0，所以 3x²−4x+1<0，即 (3x−1)(x−1)<0，解得 1/3<x<1。',
      source: '已知解集求参数·韦达定理',
      difficulty: 3,
      tags: ['重点题型', '一元二次不等式']
    },
    {
      id: 'quadratic-inequality-e4',
      type: 'fill',
      stem: '若不等式 x²−2x+a>0 对任意 x∈R 恒成立，则实数 a 的取值范围是____。',
      answer: 'a>1',
      accept: ['a>1', '(1,+∞)', 'a>1.0'],
      analysis: '二次函数开口向上，对任意实数恒大于 0 需判别式 Δ=4−4a<0，解得 a>1。',
      source: '二次不等式恒成立',
      difficulty: 2,
      tags: ['重点题型', '恒成立']
    }
  ],

  'quadratic-function': [
    {
      id: 'quadratic-function-e1',
      type: 'single',
      stem: '函数 f(x)=x²−2x+3 在区间 [0,3] 上的值域是：',
      options: ['A. [2,6]', 'B. [2,3]', 'C. [3,6]', 'D. [1,3]'],
      answer: 'A',
      analysis: 'f(x)=(x−1)²+2，对称轴 x=1∈[0,3]，最小值 f(1)=2；端点 f(0)=3，f(3)=6，最大值为 6。值域为 [2,6]。',
      source: '闭区间二次函数最值',
      difficulty: 1,
      tags: ['重点题型', '二次函数最值']
    },
    {
      id: 'quadratic-function-e2',
      type: 'single',
      stem: '若函数 f(x)=−x²+4x−3 在区间 [0,m] 上的最大值为 1，则实数 m 的取值范围是：',
      options: ['A. m=2', 'B. m≥2', 'C. m≤2', 'D. m≥4'],
      answer: 'B',
      analysis: 'f(x)=−(x−2)²+1，最大值为 1，当且仅当区间包含顶点横坐标 x=2。因此需 m≥2；当 m≥2 时最大值恒为 1（之后函数值下降），故 m≥2。',
      source: '已知最值求参数范围',
      difficulty: 2,
      tags: ['重点题型', '二次函数最值']
    },
    {
      id: 'quadratic-function-e3',
      type: 'fill',
      stem: '若函数 f(x)=x²−2ax+3 在区间 [1,2] 上单调递增，则实数 a 的取值范围是____。',
      answer: 'a≤1',
      accept: ['a≤1', '(-∞,1]', 'a⩽1'],
      analysis: 'f(x)=(x−a)²+3−a²，开口向上，对称轴 x=a，在 [a,+∞) 上递增。要在 [1,2] 上递增，需 a≤1。',
      source: '二次函数单调性求参数',
      difficulty: 2,
      tags: ['重点题型', '二次函数单调性']
    },
    {
      id: 'quadratic-function-e4',
      type: 'single',
      stem: '若关于 x 的方程 x²−2x+a=0 有两个正实根，则实数 a 的取值范围是：',
      options: ['A. a≤1', 'B. 0<a≤1', 'C. 0<a<1', 'D. a>0'],
      answer: 'B',
      analysis: '需 Δ=4−4a≥0 且 x₁+x₂=2>0、x₁x₂=a>0，解得 0<a≤1（a=1 时为两个相等正根 x=1）。',
      source: '一元二次方程根的分布',
      difficulty: 2,
      tags: ['重点题型', '根的分布']
    }
  ]
}

import type { Exercise } from '../../core/types'

/** 第三章 函数的概念与性质：重点题型配套练习 */
export const exercisesCoreM3: Record<string, Exercise[]> = {
  'function-concept': [
    {
      id: 'function-concept-e1',
      type: 'single',
      stem: '函数 f(x)=√(2−x)+1/(x+1) 的定义域是：',
      options: ['A. (−∞,2]', 'B. (−∞,−1)∪(−1,2]', 'C. (−1,2]', 'D. [−1,2]'],
      answer: 'B',
      analysis: '偶次根式要求 2−x≥0，即 x≤2；分母不为 0，即 x≠−1。取交集得 (−∞,−1)∪(−1,2]。',
      source: '具体函数定义域',
      difficulty: 1,
      tags: ['重点题型', '定义域']
    },
    {
      id: 'function-concept-e2',
      type: 'single',
      stem: '下列各组函数中，表示同一函数的是：',
      options: ['A. f(x)=x 与 g(x)=x²/x', 'B. f(x)=|x| 与 g(x)=√(x²)', 'C. f(x)=√(x²) 与 g(x)=(√x)²', 'D. f(x)=1 与 g(x)=x⁰'],
      answer: 'B',
      analysis: 'A 中 g 的定义域 x≠0，不同；B 中两者定义域均为 R，且 √(x²)=|x|，相同；C 中 f 定义域 R，g 定义域 [0,+∞)，不同；D 中 g 定义域 x≠0，不同。',
      source: '同一函数判断',
      difficulty: 1,
      tags: ['重点题型', '同一函数']
    },
    {
      id: 'function-concept-e3',
      type: 'fill',
      stem: '已知函数 f(x) 的定义域为 [0,2]，则函数 f(2x−1) 的定义域为____。',
      answer: '[1/2,3/2]',
      accept: ['[1/2,3/2]', '[0.5,1.5]', '1/2≤x≤3/2'],
      analysis: '由 0≤2x−1≤2 得 1≤2x≤3，即 1/2≤x≤3/2，所以定义域为 [1/2,3/2]。',
      source: '抽象函数定义域',
      difficulty: 2,
      tags: ['重点题型', '定义域']
    },
    {
      id: 'function-concept-e4',
      type: 'single',
      stem: '函数 y=(3x−1)/(x+1) 的值域是：',
      options: ['A. R', 'B. (−∞,3)∪(3,+∞)', 'C. (3,+∞)', 'D. R\\{−1}'],
      answer: 'B',
      analysis: '分离常数：y=(3x+3−4)/(x+1)=3−4/(x+1)。因为 4/(x+1)≠0，所以 y≠3，值域为 (−∞,3)∪(3,+∞)。',
      source: '分离常数法求值域',
      difficulty: 2,
      tags: ['重点题型', '值域']
    }
  ],

  'function-representation': [
    {
      id: 'function-representation-e1',
      type: 'single',
      stem: '已知 f(x) 是一次函数，且 f(f(x))=4x+3，则 f(x) 可以是：',
      options: ['A. 2x+1', 'B. 2x−1', 'C. −2x+1', 'D. 4x+1'],
      answer: 'A',
      analysis: '设 f(x)=ax+b（a≠0），则 f(f(x))=a²x+ab+b。由 a²=4 得 a=±2：a=2 时 2b+b=3，b=1，f(x)=2x+1；a=−2 时 −2b+b=3，b=−3，f(x)=−2x−3。选项中只有 2x+1。',
      source: '待定系数法求解析式',
      difficulty: 2,
      tags: ['重点题型', '求解析式']
    },
    {
      id: 'function-representation-e2',
      type: 'single',
      stem: '已知 f(x+1)=x²−2x，则 f(x)=：',
      options: ['A. x²', 'B. x²−4x+3', 'C. x²+2x+3', 'D. x²−4x+4'],
      answer: 'B',
      analysis: '令 t=x+1，则 x=t−1，代入得 f(t)=(t−1)²−2(t−1)=t²−4t+3，所以 f(x)=x²−4x+3。',
      source: '换元法求解析式',
      difficulty: 1,
      tags: ['重点题型', '求解析式']
    },
    {
      id: 'function-representation-e3',
      type: 'fill',
      stem: '已知 f(x)={x+1，x≤0；x²，x>0}，则 f(f(−2))=____。',
      answer: '0',
      analysis: '先算内层：f(−2)=−2+1=−1；再算外层：f(−1)=−1+1=0。',
      source: '分段函数求值',
      difficulty: 1,
      tags: ['重点题型', '分段函数']
    },
    {
      id: 'function-representation-e4',
      type: 'single',
      stem: '已知 f(x)={x²+2，x≤0；1/x，x>0}，则 f(f(−1))=：',
      options: ['A. 1/3', 'B. 3', 'C. 1', 'D. 11'],
      answer: 'A',
      analysis: 'f(−1)=(−1)²+2=3；因为 3>0，所以 f(3)=1/3，即 f(f(−1))=1/3。',
      source: '分段函数由内向外求值',
      difficulty: 1,
      tags: ['重点题型', '分段函数']
    }
  ],

  monotonicity: [
    {
      id: 'monotonicity-e1',
      type: 'single',
      stem: '函数 f(x)=1/(x−1) 的单调递减区间是：',
      options: ['A. (−∞,1)∪(1,+∞)', 'B. (−∞,1) 和 (1,+∞)', 'C. (1,+∞)', 'D. R'],
      answer: 'B',
      analysis: 'f(x)=1/(x−1) 由 y=1/x 向右平移 1 个单位得到，在 (−∞,1) 和 (1,+∞) 上分别递减；单调区间不能用并集连接，也不能写成 R。',
      source: '反比例型函数单调区间',
      difficulty: 1,
      tags: ['重点题型', '单调区间']
    },
    {
      id: 'monotonicity-e2',
      type: 'single',
      stem: '函数 f(x)=√(2x−x²) 的单调递增区间是：',
      options: ['A. [0,1]', 'B. [1,2]', 'C. [0,2]', 'D. [1,+∞)'],
      answer: 'A',
      analysis: '定义域为 [0,2]。令 u=2x−x²=1−(x−1)²，在 [0,1] 上递增，在 [1,2] 上递减；外层 y=√u 递增，由“同增异减”，递增区间为 [0,1]。',
      source: '复合函数单调区间',
      difficulty: 2,
      tags: ['重点题型', '复合函数']
    },
    {
      id: 'monotonicity-e3',
      type: 'fill',
      stem: '已知 f(x)={(3−a)x+2，x≤1；ax，x>1} 在 R 上单调递增，则实数 a 的取值范围是____。',
      answer: '[5/2,3)',
      accept: ['[5/2,3)', '[2.5,3)', '5/2≤a<3'],
      analysis: '第一段递增需 3−a>0，即 a<3；第二段递增需 a>0。分段点处需左段端点值不大于右段极限：f(1)=3−a+2=5−a≤a，得 a≥5/2。综合得 5/2≤a<3。',
      source: '分段函数单调求参数',
      difficulty: 2,
      tags: ['重点题型', '分段函数', '单调性']
    },
    {
      id: 'monotonicity-e4',
      type: 'single',
      stem: '已知 f(x) 在 R 上单调递减，则不等式 f(2a+1)<f(a−1) 的解集为：',
      options: ['A. a>−2', 'B. a<−2', 'C. a>2', 'D. a<2'],
      answer: 'A',
      analysis: '因为 f 在 R 上递减，f(2a+1)<f(a−1) 等价于 2a+1>a−1，解得 a>−2。',
      source: '单调性解不等式',
      difficulty: 1,
      tags: ['重点题型', '单调性']
    }
  ],

  parity: [
    {
      id: 'parity-e1',
      type: 'single',
      stem: '下列函数中为奇函数的是：',
      options: ['A. f(x)=x²+1', 'B. f(x)=x|x|', 'C. f(x)=x³−1', 'D. f(x)=1/x²'],
      answer: 'B',
      analysis: 'A 定义域 R，f(−x)=x²+1=f(x)，偶函数；B 定义域 R，f(−x)=−x|−x|=−x|x|=−f(x)，奇函数；C 既非奇也非偶；D 定义域 x≠0，f(−x)=1/x²=f(x)，偶函数。',
      source: '奇偶性判断',
      difficulty: 1,
      tags: ['重点题型', '奇偶性']
    },
    {
      id: 'parity-e2',
      type: 'single',
      stem: '已知 f(x) 是定义在 R 上的偶函数，当 x≥0 时 f(x)=x²−2x，则 f(−1)=：',
      options: ['A. −1', 'B. 1', 'C. 3', 'D. −3'],
      answer: 'A',
      analysis: '由偶函数得 f(−1)=f(1)，而 1≥0，代入得 f(1)=1−2=−1。',
      source: '偶函数求值',
      difficulty: 1,
      tags: ['重点题型', '奇偶性']
    },
    {
      id: 'parity-e3',
      type: 'fill',
      stem: '若 f(x)=x²+(a−2)x+3 是偶函数，则实数 a=____。',
      answer: '2',
      analysis: '偶函数满足 f(−x)=f(x) 恒成立，即 x²−(a−2)x+3=x²+(a−2)x+3，得 2(a−2)x=0 恒成立，所以 a=2。',
      source: '含参偶函数求参数',
      difficulty: 1,
      tags: ['重点题型', '奇偶性']
    },
    {
      id: 'parity-e4',
      type: 'single',
      stem: '已知 f(x) 是 R 上的偶函数，且在 [0,+∞) 上单调递减，则不等式 f(2x−1)>f(3) 的解集为：',
      options: ['A. (−1,2)', 'B. (1,2)', 'C. (−∞,−1)∪(2,+∞)', 'D. (0,2)'],
      answer: 'A',
      analysis: '由偶函数得 f(2x−1)=f(|2x−1|)。因为 f 在 [0,+∞) 上递减，f(|2x−1|)>f(3) 等价于 |2x−1|<3，解得 −1<x<2。',
      source: '偶函数单调性解不等式',
      difficulty: 2,
      tags: ['重点题型', '奇偶性', '单调性']
    }
  ],

  'power-function': [
    {
      id: 'power-function-e1',
      type: 'single',
      stem: '下列函数中是幂函数的是：',
      options: ['A. y=2x²', 'B. y=x³', 'C. y=x²+1', 'D. y=2ˣ'],
      answer: 'B',
      analysis: '幂函数形式为 y=x^α（系数为 1，底数为自变量，指数为常数）。A 系数为 2；C 有常数项；D 自变量在指数上，是指数函数；只有 B 符合。',
      source: '幂函数定义辨析',
      difficulty: 1,
      tags: ['重点题型', '幂函数定义']
    },
    {
      id: 'power-function-e2',
      type: 'single',
      stem: '已知幂函数 f(x)=x^α 的图像经过点 (8,2)，则 f(27)=：',
      options: ['A. 2', 'B. 3', 'C. 9', 'D. 27'],
      answer: 'B',
      analysis: '代入 (8,2) 得 8^α=2，即 2^(3α)=2¹，所以 α=1/3。因此 f(x)=x^(1/3)，f(27)=27^(1/3)=3。',
      source: '幂函数解析式与求值',
      difficulty: 1,
      tags: ['重点题型', '幂函数']
    },
    {
      id: 'power-function-e3',
      type: 'fill',
      stem: '若幂函数 f(x)=(m²−3m+3)x^(m−2) 在 (0,+∞) 上单调递减，则实数 m=____。',
      answer: '1',
      analysis: '幂函数系数为 1：m²−3m+3=1，即 m²−3m+2=0，解得 m=1 或 m=2。在 (0,+∞) 上递减需指数 m−2<0，即 m<2，所以 m=1。',
      source: '幂函数定义与单调性求参',
      difficulty: 2,
      tags: ['重点题型', '幂函数定义']
    },
    {
      id: 'power-function-e4',
      type: 'multiple',
      stem: '下列比较大小正确的是：',
      options: ['A. 1.5^(1/2)>1.4^(1/2)', 'B. 0.5^(−1/2)>0.6^(−1/2)', 'C. 2^(1/2)<2^(1/3)', 'D. 3^(1/2)>2^(1/2)'],
      answer: 'ABD',
      analysis: 'A 幂函数 y=x^(1/2) 在 (0,+∞) 递增，1.5>1.4，正确；B 幂函数 y=x^(−1/2) 在 (0,+∞) 递减，0.5<0.6，所以 0.5^(−1/2)>0.6^(−1/2)，正确；C 指数函数 y=2ˣ 递增，1/2>1/3，所以 2^(1/2)>2^(1/3)，错误；D 幂函数 y=x^(1/2) 递增，3>2，正确。',
      source: '幂值比较大小',
      difficulty: 2,
      tags: ['重点题型', '比较大小']
    }
  ],

  'function-comprehensive': [
    {
      id: 'function-comprehensive-e1',
      type: 'single',
      stem: '已知 f(x) 是定义在 R 上的奇函数，且当 x>0 时 f(x)=x²−2x，则当 x<0 时 f(x)=：',
      options: ['A. x²+2x', 'B. −x²−2x', 'C. x²−2x', 'D. −x²+2x'],
      answer: 'B',
      analysis: '设 x<0，则 −x>0，f(−x)=(−x)²−2(−x)=x²+2x。由奇函数得 f(x)=−f(−x)=−x²−2x。',
      source: '奇函数求另一侧解析式',
      difficulty: 2,
      tags: ['重点题型', '奇偶性求解析式']
    },
    {
      id: 'function-comprehensive-e2',
      type: 'single',
      stem: '已知 f(x) 是定义在 R 上的偶函数，且在 [0,+∞) 上单调递增，若 f(2a−1)<f(1)，则实数 a 的取值范围是：',
      options: ['A. 0<a<1', 'B. a<0 或 a>1', 'C. a<1', 'D. −1<a<1'],
      answer: 'A',
      analysis: '由偶函数得 f(2a−1)=f(|2a−1|)。f 在 [0,+∞) 上递增，所以 f(|2a−1|)<f(1) 等价于 |2a−1|<1，解得 0<a<1。',
      source: '偶函数与单调解不等式',
      difficulty: 2,
      tags: ['重点题型', '奇偶性与单调性']
    },
    {
      id: 'function-comprehensive-e3',
      type: 'fill',
      stem: '已知 f(x)={x²+2x，x≤0；−x+2，x>0}，若 f(a)=3，则实数 a=____。',
      answer: '−3',
      analysis: '当 a≤0 时，a²+2a=3，即 (a+3)(a−1)=0，结合 a≤0 得 a=−3；当 a>0 时，−a+2=3，得 a=−1，不满足 a>0，舍去。所以 a=−3。',
      source: '分段函数分类讨论求值',
      difficulty: 2,
      tags: ['重点题型', '分段函数']
    },
    {
      id: 'function-comprehensive-e4',
      type: 'multiple',
      stem: '已知函数 f(x) 对任意实数 x,y 都有 f(x+y)=f(x)+f(y)，且 f(1)=2，则下列结论正确的是：',
      options: ['A. f(0)=0', 'B. f(x) 是奇函数', 'C. f(2)=4', 'D. f(x) 在 R 上单调递减'],
      answer: 'ABC',
      analysis: '令 x=y=0 得 f(0)=2f(0)，所以 f(0)=0，A 正确；令 y=−x 得 f(x)+f(−x)=f(0)=0，所以 f(−x)=−f(x)，是奇函数，B 正确；f(2)=f(1)+f(1)=4，C 正确；D 不一定成立（如 f(x)=2x 递增），错误。',
      source: '抽象函数赋值与性质',
      difficulty: 2,
      tags: ['重点题型', '抽象函数']
    }
  ],

  'function-symmetry': [
    {
      id: 'function-symmetry-e1',
      type: 'single',
      stem: '函数 f(x)=x²−4x+1 图像的对称轴为：',
      options: ['A. x=−2', 'B. x=2', 'C. (2,−3)', 'D. x=4'],
      answer: 'B',
      analysis: 'f(x)=(x−2)²−3，对称轴为直线 x=2；顶点 (2,−3) 是对称中心/顶点，不是对称轴。',
      source: '二次函数对称轴',
      difficulty: 1,
      tags: ['重点题型', '对称轴']
    },
    {
      id: 'function-symmetry-e2',
      type: 'single',
      stem: '已知定义在 R 上的函数 f(x) 满足 f(x+2)=f(−x)，则 f(x) 的图像关于哪条直线对称？',
      options: ['A. x=0', 'B. x=1', 'C. x=−1', 'D. x=2'],
      answer: 'B',
      analysis: '形如 f(a+x)=f(b−x) 的对称轴为 x=(a+b)/2。这里 a=2，b=0，所以对称轴为 x=1（也可把 x 换成 x−1 得 f(1+x)=f(1−x)）。',
      source: '由恒等式判断对称轴',
      difficulty: 2,
      tags: ['重点题型', '对称轴']
    },
    {
      id: 'function-symmetry-e3',
      type: 'fill',
      stem: '已知 f(x) 是定义在 R 上的奇函数，且 f(x+2)=−f(x)，若 f(1)=1，则 f(2027)=____。',
      answer: '−1',
      analysis: '由 f(x+2)=−f(x) 得 f(x+4)=−f(x+2)=f(x)，周期为 4。2027=4×506+3，所以 f(2027)=f(3)=f(1+2)=−f(1)=−1。',
      source: '对称与周期综合求值',
      difficulty: 2,
      tags: ['重点题型', '周期性']
    },
    {
      id: 'function-symmetry-e4',
      type: 'single',
      stem: '将函数 y=2x² 的图像向左平移 1 个单位，再向下平移 2 个单位，所得函数解析式为：',
      options: ['A. y=2(x−1)²−2', 'B. y=2(x+1)²−2', 'C. y=2(x+1)²+2', 'D. y=2(x−1)²+2'],
      answer: 'B',
      analysis: '向左平移 1 个单位用 x+1 代替 x，得 y=2(x+1)²；再向下平移 2 个单位，整体减 2，得 y=2(x+1)²−2。',
      source: '函数图像平移变换',
      difficulty: 1,
      tags: ['重点题型', '图像平移']
    }
  ]
}

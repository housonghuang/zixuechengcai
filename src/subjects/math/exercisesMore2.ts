import type { Exercise } from '../../core/types'

/** 数学第三批：拔高与高考题型强化 */
export const exercisesMore2: Record<string, Exercise[]> = {
  sets: [
    { id: 'sets-h1', type: 'single', stem: '已知 A={1,2}，B={x|x²−ax+2=0}，若 B 为非空集合且 B⊆A，则 a 的值为：', options: ['2', '3', '4', '1'], answer: 'B', analysis: 'B 非空时两根之积为 2，只能是 1 和 2，和为 a=3。', difficulty: 3 },
    { id: 'sets-h2', type: 'fill', stem: '集合 {1,2,3} 的非空真子集个数为____。', answer: '6', analysis: '子集 8 个，去掉空集和自身，共 6 个。', difficulty: 2 }
  ],
  'set-relations': [
    { id: 'set-relations-h1', type: 'single', stem: '满足 A⊆{1,2,3} 且 1∈A 的集合 A 有：', options: ['2 个', '3 个', '4 个', '8 个'], answer: 'C', analysis: '2、3 各有选/不选两种，共 4 个。', difficulty: 2 },
    { id: 'set-relations-h2', type: 'short', stem: '已知 A={x|−2≤x≤5}，B={x|m+1≤x≤2m−1}，若 B⊆A，求 m 的取值范围。', answer: 'm≤3。', analysis: 'm<2 时 B=∅ 满足；m≥2 时需 m+1≥−2 且 2m−1≤5，得 2≤m≤3。综上 m≤3。', difficulty: 3 }
  ],
  'set-operations': [
    { id: 'set-operations-h1', type: 'single', stem: '设 U=R，A={x|x<1}，B={x|x>2}，则 A∪B=：', options: ['{x|1<x<2}', '{x|x<1 或 x>2}', 'R', '∅'], answer: 'B', analysis: '并集取两个区间的全部。', difficulty: 2 },
    { id: 'set-operations-h2', type: 'fill', stem: 'A={1,2,3}，B={2,3,4}，则 ∁_{A∪B}(A∩B)=____。', answer: '{1,4}', analysis: 'A∪B={1,2,3,4}，A∩B={2,3}，补集为 {1,4}。', difficulty: 3 }
  ],
  logic: [
    { id: 'logic-h1', type: 'single', stem: '“a>1”是“1/a<1”的：', options: ['充分不必要条件', '必要不充分条件', '充要条件', '既不充分也不必要条件'], answer: 'A', analysis: 'a>1 时 0<1/a<1；但 1/a<1 也可能 a<0。', difficulty: 2 },
    { id: 'logic-h2', type: 'short', stem: '已知 p：x²−4x+3≤0，q：x²−2x+1−m²≤0（m>0），若 p 是 q 的充分条件，求 m 的取值范围。', answer: 'm≥2。', analysis: 'p：1≤x≤3；q：1−m≤x≤1+m。p 充分于 q，需 1−m≤1 且 1+m≥3，得 m≥2。', difficulty: 3 }
  ],
  'set-parameter': [
    { id: 'set-parameter-h1', type: 'single', stem: 'A={x|−1<x<3}，B={x|a<x<a+2}，若 A∩B=∅，则 a 的取值范围是：', options: ['a≤−3 或 a≥3', 'a≤−1 或 a≥3', '−3<a<3', 'a≥3'], answer: 'A', analysis: 'B 长度为 2，与 A 不相交需 a+2≤−1 或 a≥3。', difficulty: 3 },
    { id: 'set-parameter-h2', type: 'fill', stem: 'A={1,2}，B={1,a}，若 A∩B={1}，则 a≠____。', answer: '2', analysis: '若 a=2，交集为 {1,2}，所以 a≠2。', difficulty: 2 }
  ],
  inequality: [
    { id: 'inequality-h1', type: 'single', stem: '若 a>b>0，c<d<0，则下列一定成立的是：', options: ['a−c>b−d', 'ac>bd', 'a+c>b+d', 'a/c>b/d'], answer: 'A', analysis: 'c<d<0 时 −c>−d，故 a−c>b−d。', difficulty: 3 },
    { id: 'inequality-h2', type: 'fill', stem: '若 −1<a<2，3<b<4，则 a−b 的取值范围是____。', answer: '−5<a−b<−1', accept: ['−5<a−b<−1', '(-5,-1)', '{x|−5<x<−1}'], analysis: '−b∈(−4,−3)，相加得 a−b∈(−5,−1)。', difficulty: 3 }
  ],
  'basic-inequality': [
    { id: 'basic-inequality-h1', type: 'short', stem: '已知 a>0，b>0，a+b=2，求 1/a+1/b 的最小值。', answer: '2，当 a=b=1 时取得。', analysis: '1/a+1/b=(a+b)/(ab)=2/(ab)，又 ab≤1，所以 ≥2。', difficulty: 3 },
    { id: 'basic-inequality-h2', type: 'single', stem: '若 a>0，b>0，a+2b=2，则 ab 的最大值为：', options: ['1/4', '1/2', '1', '2'], answer: 'B', analysis: 'a·2b≤((a+2b)/2)²=1，所以 ab≤1/2。', difficulty: 3 }
  ],
  'inequality-application': [
    { id: 'inequality-application-h1', type: 'short', stem: '若 x>2，求 y=x+4/(x−2) 的最小值。', answer: '6，当 x=4 时取得。', analysis: '令 t=x−2>0，y=t+2+4/t≥2+4=6。', difficulty: 3 },
    { id: 'inequality-application-h2', type: 'fill', stem: '若 a>0，b>0，1/a+9/b=1，则 a+b 的最小值为____。', answer: '16', analysis: '(a+b)(1/a+9/b)=10+b/a+9a/b≥10+6=16。', difficulty: 3 }
  ],
  'quadratic-inequality': [
    { id: 'quadratic-inequality-h1', type: 'single', stem: '不等式 x²−2x+1>0 的解集为：', options: ['R', 'x≠1', 'x>1', '∅'], answer: 'B', analysis: '(x−1)²>0，只要 x≠1。', difficulty: 2 },
    { id: 'quadratic-inequality-h2', type: 'short', stem: '若不等式 x²+ax+b<0 的解集为 (1,2)，求 a+b。', answer: '−1。', analysis: 'x²+ax+b=(x−1)(x−2)=x²−3x+2，a=−3，b=2，a+b=−1。', difficulty: 3 }
  ],
  'quadratic-function': [
    { id: 'quadratic-function-h1', type: 'short', stem: '已知 f(x)=x²−2ax+3 在 [0,2] 上的最小值为 2，求 a。', answer: 'a=1。', analysis: 'a<0 时最小值 3；0≤a≤2 时 3−a²=2，a=1；a>2 时 7−4a=2，a=5/4 不合。故 a=1。', difficulty: 3 },
    { id: 'quadratic-function-h2', type: 'fill', stem: '函数 y=x²−4x+3 在 [0,3] 上的最大值为____。', answer: '3', analysis: '端点 f(0)=3，f(3)=0，顶点值 −1，最大值 3。', difficulty: 2 }
  ],
  'function-concept': [
    { id: 'function-concept-h1', type: 'single', stem: '函数 f(x)=√(x−1)/(x−2) 的定义域为：', options: ['x≥1', 'x≥1 且 x≠2', 'x≠2', 'x>2'], answer: 'B', analysis: '根号要求 x≥1，分母要求 x≠2。', difficulty: 2 },
    { id: 'function-concept-h2', type: 'fill', stem: '函数 f(x)=1/√(2−x) 的定义域为____。', answer: 'x<2', accept: ['x<2', '(-∞,2)', '{x|x<2}'], analysis: '2−x>0。', difficulty: 2 }
  ],
  'function-representation': [
    { id: 'function-representation-h1', type: 'short', stem: '已知 f(x+1)=x²+2x，求 f(x)。', answer: 'f(x)=x²−1。', analysis: '令 t=x+1，x=t−1，f(t)=(t−1)²+2(t−1)=t²−1。', difficulty: 2 },
    { id: 'function-representation-h2', type: 'fill', stem: 'f(x)=2x+1，则 f(f(0))=____。', answer: '3', analysis: 'f(0)=1，f(1)=3。', difficulty: 2 }
  ],
  monotonicity: [
    { id: 'monotonicity-h1', type: 'short', stem: '判断 f(x)=x+1/x 在 (0,1) 上的单调性。', answer: '单调递减。', analysis: '设 0<x₁<x₂<1，f(x₁)−f(x₂)=(x₁−x₂)(1−1/(x₁x₂))>0。', difficulty: 3 },
    { id: 'monotonicity-h2', type: 'single', stem: '函数 f(x)=−x²+2x 的单调递增区间为：', options: ['(−∞,1]', '[1,+∞)', 'R', '(−∞,0]'], answer: 'A', analysis: '对称轴 x=1，开口向下，左侧递增。', difficulty: 2 }
  ],
  parity: [
    { id: 'parity-h1', type: 'short', stem: '判断 f(x)=x³+x 的奇偶性。', answer: '奇函数。', analysis: 'f(−x)=−x³−x=−f(x)。', difficulty: 2 },
    { id: 'parity-h2', type: 'fill', stem: '若 f(x)=x²+ax 是偶函数，则 a=____。', answer: '0', analysis: 'f(−x)=x²−ax=f(x)，所以 a=0。', difficulty: 3 }
  ],
  'power-function': [
    { id: 'power-function-h1', type: 'single', stem: '比较 0.5^0.3 与 0.5^0.5 的大小：', options: ['0.5^0.3>0.5^0.5', '0.5^0.3<0.5^0.5', '相等', '无法比较'], answer: 'A', analysis: '底数 0.5<1，指数越大值越小。', difficulty: 2 },
    { id: 'power-function-h2', type: 'fill', stem: '幂函数 y=x^(−1/2) 的定义域为____。', answer: 'x>0', accept: ['x>0', '(0,+∞)', '{x|x>0}'], analysis: '负指数且偶次根号，要求 x>0。', difficulty: 3 }
  ],
  'function-comprehensive': [
    { id: 'function-comprehensive-h1', type: 'short', stem: '已知奇函数 f(x) 在 x>0 时 f(x)=x²−2x，解不等式 f(x)>0。', answer: '−2<x<0 或 x>2。', analysis: 'x>0 时 x²−2x>0 得 x>2；x<0 时 −x²−2x>0 得 −2<x<0。', difficulty: 3 },
    { id: 'function-comprehensive-h2', type: 'fill', stem: '若 f(x+y)=f(x)+f(y)，且 f(2)=4，则 f(5)=____。', answer: '10', analysis: 'f(5)=f(2+2+1)=f(2)+f(2)+f(1)，又 f(2)=2f(1) 得 f(1)=2，所以 f(5)=10。', difficulty: 2 }
  ],
  exponential: [
    { id: 'exponential-h1', type: 'single', stem: '函数 y=2^(x−1)+1 的图像一定经过点：', options: ['(0,1)', '(1,2)', '(1,1)', '(0,2)'], answer: 'B', analysis: 'x=1 时 y=2⁰+1=2。', difficulty: 2 },
    { id: 'exponential-h2', type: 'short', stem: '解不等式 2^(x²−x)>4。', answer: 'x<−1 或 x>2。', analysis: '2^(x²−x)>2²，底数 2>1，所以 x²−x>2，即 (x−2)(x+1)>0。', difficulty: 3 }
  ],
  logarithm: [
    { id: 'logarithm-h1', type: 'single', stem: '函数 y=log₂(x−1) 的定义域为：', options: ['x>0', 'x>1', 'x≥1', 'R'], answer: 'B', analysis: '真数 x−1>0。', difficulty: 1 },
    { id: 'logarithm-h2', type: 'short', stem: '解不等式 log₂(x−1)<1。', answer: '1<x<3。', analysis: 'log₂(x−1)<log₂2，所以 0<x−1<2，得 1<x<3。', difficulty: 2 }
  ],
  'exp-log-compare': [
    { id: 'exp-log-compare-h1', type: 'single', stem: '比较 log₂3 与 2^0.3 的大小：', options: ['log₂3>2^0.3', 'log₂3<2^0.3', '相等', '无法比较'], answer: 'A', analysis: 'log₂3≈1.585，2^0.3≈1.231。', difficulty: 3 },
    { id: 'exp-log-compare-h2', type: 'fill', stem: '比较 log₃2 与 0.5 的大小：log₃2____0.5。', answer: '>', analysis: 'log₃2≈0.631>0.5。', difficulty: 3 }
  ],
  'function-application': [
    { id: 'function-application-h1', type: 'single', stem: '函数 f(x)=x³−3x+1 的零点个数为：', options: ['0', '1', '2', '3'], answer: 'D', analysis: 'f(−2)=−1，f(−1)=3，f(1)=−1，f(2)=3，三次函数有三个零点。', difficulty: 3 },
    { id: 'function-application-h2', type: 'fill', stem: '函数 f(x)=e^x+x−2 的零点所在区间为____。', answer: '(0,1)', analysis: 'f(0)=−1<0，f(1)=e−1>0。', difficulty: 2 }
  ],
  'angle-radian': [
    { id: 'angle-radian-h1', type: 'fill', stem: '150°=____ rad。', answer: '5π/6', analysis: '150×π/180=5π/6。', difficulty: 1 },
    { id: 'angle-radian-h2', type: 'short', stem: '半径 r=3，圆心角 α=2π/3，求弧长和扇形面积。', answer: 'l=2π，S=3π。', analysis: 'l=αr=2π；S=½lr=3π。', difficulty: 2 }
  ],
  'trig-concept': [
    { id: 'trig-concept-h1', type: 'single', stem: '若 sinα<0，cosα>0，则 α 在：', options: ['第一象限', '第二象限', '第三象限', '第四象限'], answer: 'D', analysis: '第四象限正弦负、余弦正。', difficulty: 2 },
    { id: 'trig-concept-h2', type: 'short', stem: '已知 tanα=3/4，且 α 在第三象限，求 sinα 和 cosα。', answer: 'sinα=−3/5，cosα=−4/5。', analysis: 'tanα=3/4，第三象限 sin、cos 均为负，结合 sin²+cos²=1。', difficulty: 3 }
  ],
  induction: [
    { id: 'induction-h1', type: 'fill', stem: 'sin(3π/2+α)=____。', answer: '−cosα', analysis: 'sin(3π/2+α)=−cosα。', difficulty: 2 },
    { id: 'induction-h2', type: 'short', stem: '化简 sin(π+α)cos(π−α)tan(−α)。', answer: '−sin²α。', analysis: '原式=(−sinα)(−cosα)(−tanα)=−sin²α。', difficulty: 3 }
  ],
  'trig-graph': [
    { id: 'trig-graph-h1', type: 'single', stem: '函数 y=2cosx+1 的最大值为：', options: ['1', '2', '3', '4'], answer: 'C', analysis: 'cosx 最大值为 1，所以 y 最大 3。', difficulty: 1 },
    { id: 'trig-graph-h2', type: 'short', stem: '求 y=sinx 在 [0,2π] 上的零点。', answer: 'x=0，π，2π。', analysis: 'sinx=0 在 [0,2π] 上的解为 0、π、2π。', difficulty: 2 }
  ],
  'trig-transform': [
    { id: 'trig-transform-h1', type: 'fill', stem: '函数 y=2sin(2x+π/3) 的最小正周期为____。', answer: 'π', analysis: 'T=2π/2=π。', difficulty: 2 },
    { id: 'trig-transform-h2', type: 'short', stem: '求 y=2sin(2x−π/6) 在 [0,π/2] 上的最大值和最小值。', answer: '最大值 2，最小值 −1。', analysis: '2x−π/6∈[−π/6,5π/6]，sin∈[−1/2,1]，所以 y∈[−1,2]。', difficulty: 3 }
  ],
  'trig-comprehensive': [
    { id: 'trig-comprehensive-h1', type: 'short', stem: '求 y=2sin(2x+π/6)+1 的最大值和最小值。', answer: '最大值 3，最小值 −1。', analysis: 'sin∈[−1,1]，所以 y∈[−1,3]。', difficulty: 3 },
    { id: 'trig-comprehensive-h2', type: 'fill', stem: '函数 y=3sin(2x+π/3) 在 [0,π/2] 上的最大值为____。', answer: '3', analysis: '2x+π/3∈[π/3,4π/3]，能取到 π/2，故最大值 3。', difficulty: 2 }
  ],
  'zero-parameter': [
    { id: 'zero-parameter-m1', type: 'single', stem: '若 x²−2x+a>0 对任意实数 x 恒成立，则 a 的取值范围是：', options: ['a>1', 'a<1', 'a≥1', 'a≤1'], answer: 'A', analysis: '开口向上，需 Δ=4−4a<0，得 a>1。', difficulty: 2 },
    { id: 'zero-parameter-m2', type: 'fill', stem: '若 x²−2x+a>0 对 x∈[0,3] 恒成立，则 a 的取值范围是____。', answer: 'a>1', analysis: '分离参数 a>−x²+2x，右式在 [0,3] 上最大值为 1，所以 a>1。', difficulty: 3 },
    { id: 'zero-parameter-m3', type: 'short', stem: '解关于 x 的不等式 x²−(a+1)x+a<0。', answer: 'a>1 时 1<x<a；a<1 时 a<x<1；a=1 时解集为 ∅。', analysis: '(x−1)(x−a)<0，按 a 与 1 的大小分类讨论。', difficulty: 3 },
    { id: 'zero-parameter-m4', type: 'single', stem: '函数 f(x)=x³+x−1 的零点所在区间是：', options: ['(−1,0)', '(0,1)', '(1,2)', '(2,3)'], answer: 'B', analysis: 'f(0)=−1<0，f(1)=1>0，故零点在 (0,1)。', difficulty: 2 },
    { id: 'zero-parameter-m5', type: 'short', stem: '已知 f(x)=x²−2ax+3 在 [0,2] 上的最小值为 2，求 a。', answer: 'a=1。', analysis: 'a<0 时最小值 3；0≤a≤2 时 3−a²=2，得 a=1；a>2 时 7−4a=2，a=5/4 不合。', difficulty: 3 }
  ],
  'function-symmetry': [
    { id: 'function-symmetry-m1', type: 'single', stem: '函数 f(x)=(x−3)²+1 的对称轴是：', options: ['x=−3', 'x=3', 'x=1', 'y=3'], answer: 'B', analysis: '顶点式 y=(x−3)²+1，对称轴 x=3。', difficulty: 1 },
    { id: 'function-symmetry-m2', type: 'single', stem: '函数 f(x)=(x+1)³−2 的对称中心是：', options: ['(1,−2)', '(−1,−2)', '(−1,2)', '(1,2)'], answer: 'B', analysis: 'y=(x+1)³−2 由 y=x³ 左移 1、下移 2 得到，中心为 (−1,−2)。', difficulty: 2 },
    { id: 'function-symmetry-m3', type: 'fill', stem: '若 f(x+2) 是偶函数，则 f(x) 的图像关于直线____对称。', answer: 'x=2', analysis: 'f(2+x)=f(2−x)，对称轴 x=2。', difficulty: 2 },
    { id: 'function-symmetry-m4', type: 'single', stem: '把 y=f(x) 向右平移 1 个单位、向下平移 2 个单位，得到：', options: ['y=f(x−1)−2', 'y=f(x+1)−2', 'y=f(x−1)+2', 'y=f(x+1)+2'], answer: 'A', analysis: '左加右减、上加下减。', difficulty: 1 },
    { id: 'function-symmetry-m5', type: 'short', stem: '若 f(1+x)=f(3−x)，求 f(x) 的对称轴。', answer: 'x=2。', analysis: '对称轴 x=(1+3)/2=2。', difficulty: 2 },
    { id: 'function-symmetry-m6', type: 'short', stem: '若 f(2+x)+f(2−x)=4，求 f(x) 的对称中心。', answer: '(2,2)。', analysis: '中心横坐标 (2+2)/2=2，纵坐标 4/2=2。', difficulty: 3 },
    { id: 'function-symmetry-m7', type: 'judge', stem: '把 y=f(x) 向左平移 1 个单位，得到 y=f(x+1)。', answer: '对', analysis: '左加右减，对 x 加 1。', difficulty: 1 },
    { id: 'function-symmetry-m8', type: 'multiple', stem: '关于函数图像的对称性，下列说法正确的是：', options: ['f(a+x)=f(a−x) 表示图像关于直线 x=a 对称', 'f(a+x)+f(a−x)=2b 表示图像关于点 (a,b) 中心对称', '奇函数的图像关于原点对称', '偶函数的图像关于直线 x=1 对称'], answer: 'ABC', analysis: '偶函数关于 y 轴对称，即 x=0，不是 x=1。', difficulty: 2 }
  ]
}

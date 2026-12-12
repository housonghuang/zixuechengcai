import type { Exercise } from '../../core/types'

/** 数学扩充题库：中档/拔高，覆盖全部小节与 5 个精讲专题 */
export const exercisesMore: Record<string, Exercise[]> = {
  sets: [
    { id: 'sets-m1', type: 'single', stem: '集合 A={x|x²−2x=0} 用列举法表示为：', options: ['{0}', '{2}', '{0,2}', '∅'], answer: 'C', analysis: 'x(x−2)=0，根为 0 和 2。', difficulty: 1 },
    { id: 'sets-m2', type: 'fill', stem: '若 a∈{1,2,a²}，则 a=____。', answer: '0或2', accept: ['0或2', '0,2'], analysis: 'a=1 或 −1 时会出现重复元素；a=0、2 时集合分别为 {1,2,0}、{1,2,4}。', difficulty: 3 },
    { id: 'sets-m3', type: 'judge', stem: '集合 {∅} 含有一个元素。', answer: '对', analysis: '{∅} 是以空集为元素的集合，含一个元素。', difficulty: 2 }
  ],
  'set-relations': [
    { id: 'set-relations-m1', type: 'single', stem: '集合 {a,b,c} 的子集个数为：', options: ['6', '7', '8', '9'], answer: 'C', analysis: '2³=8。', difficulty: 1 },
    { id: 'set-relations-m2', type: 'fill', stem: '满足 {1,2}⊆A⊆{1,2,3,4} 的集合 A 有____个。', answer: '4', analysis: '3、4 各有选/不选两种，共 2²=4 个。', difficulty: 2 },
    { id: 'set-relations-m3', type: 'short', stem: '已知 A={x|x²−3x+2=0}，B={1,a}，若 B⊆A，求 a。', answer: 'a=1 或 a=2。', analysis: 'A={1,2}，B⊆A 要求 a∈A，故 a=1 或 2。', difficulty: 2 }
  ],
  'set-operations': [
    { id: 'set-operations-m1', type: 'single', stem: '若 A={1,2,3}，B={2,3,4}，则 A∩B=：', options: ['{1}', '{2,3}', '{4}', '{1,2,3,4}'], answer: 'B', analysis: '公共元素为 2、3。', difficulty: 1 },
    { id: 'set-operations-m2', type: 'fill', stem: '设 U={1,2,3,4,5}，A={1,3,5}，则 ∁U A=____。', answer: '{2,4}', analysis: '补集是 U 中不属于 A 的元素。', difficulty: 1 },
    { id: 'set-operations-m3', type: 'short', stem: '已知 A={x|x>−1}，B={x|x<2}，求 A∩B 和 A∪B。', answer: 'A∩B={x|−1<x<2}，A∪B=R。', analysis: '交集取同时满足两个条件的部分；并集覆盖全体实数。', difficulty: 2 }
  ],
  logic: [
    { id: 'logic-m1', type: 'single', stem: '“x>2”是“x²>4”的：', options: ['充分不必要条件', '必要不充分条件', '充要条件', '既不充分也不必要条件'], answer: 'A', analysis: 'x>2 推出 x²>4；但 x²>4 还包括 x<−2。', difficulty: 2 },
    { id: 'logic-m2', type: 'fill', stem: '“a=0”是“ab=0”的____条件。', answer: '充分不必要', analysis: 'a=0 推出 ab=0；ab=0 也可能是 b=0。', difficulty: 2 },
    { id: 'logic-m3', type: 'short', stem: '写出命题“∀x∈R，x²+x+1>0”的否定。', answer: '∃x∈R，x²+x+1≤0。', analysis: '全称命题的否定：量词改为存在，结论取反。', difficulty: 1 }
  ],
  'set-parameter': [
    { id: 'set-parameter-m1', type: 'single', stem: '已知 A={x|1<x<3}，B={x|x>a}，若 A⊆B，则 a 的取值范围是：', options: ['a≤1', 'a<1', 'a≥3', 'a>3'], answer: 'A', analysis: 'A 中最小值为大于 1 的数，需 a≤1。', difficulty: 2 },
    { id: 'set-parameter-m2', type: 'fill', stem: '已知 A={1,2}，B={1,a}，若 A∪B={1,2,3}，则 a=____。', answer: '3', analysis: '并集含 3，故 a=3。', difficulty: 1 },
    { id: 'set-parameter-m3', type: 'short', stem: '已知 A={x|−1≤x≤2}，B={x|a≤x≤a+1}，若 B⊆A，求 a 的取值范围。', answer: '−1≤a≤1。', analysis: '需 a≥−1 且 a+1≤2，解得 −1≤a≤1。', difficulty: 3 }
  ],
  inequality: [
    { id: 'inequality-m1', type: 'single', stem: '若 a<b<0，则下列正确的是：', options: ['1/a>1/b', '1/a<1/b', 'a²<b²', 'ab<0'], answer: 'A', analysis: 'a<b<0 时，1/a>1/b。', difficulty: 2 },
    { id: 'inequality-m2', type: 'fill', stem: '若 a>b，c<0，则 ac____bc。', answer: '<', analysis: '两边乘负数，不等号方向改变。', difficulty: 2 },
    { id: 'inequality-m3', type: 'judge', stem: '若 a>b，则 a²>b²。', answer: '错', analysis: '如 a=1，b=−2，a>b 但 a²<b²。', difficulty: 1 }
  ],
  'basic-inequality': [
    { id: 'basic-inequality-m1', type: 'single', stem: '若 a>0，b>0，ab=9，则 a+b 的最小值为：', options: ['3', '6', '9', '12'], answer: 'B', analysis: 'a+b≥2√9=6，当 a=b=3 时取等号。', difficulty: 2 },
    { id: 'basic-inequality-m2', type: 'fill', stem: '若 x>0，则 x+9/x 的最小值为____。', answer: '6', analysis: 'x+9/x≥2√9=6，当 x=3 时取等号。', difficulty: 2 },
    { id: 'basic-inequality-m3', type: 'short', stem: '若 a>0，b>0，a+2b=4，求 ab 的最大值。', answer: '2。', analysis: 'a·2b≤((a+2b)/2)²=4，所以 ab≤2，当 a=2，b=1 时取等号。', difficulty: 3 }
  ],
  'inequality-application': [
    { id: 'inequality-application-m1', type: 'short', stem: '若 x>1，求 y=x+4/(x−1) 的最小值。', answer: '5，当 x=3 时取得。', analysis: '令 t=x−1>0，y=t+1+4/t≥1+4=5，当 t=2 即 x=3 时取等号。', difficulty: 3 },
    { id: 'inequality-application-m2', type: 'fill', stem: '若 a>0，b>0，且 1/a+4/b=1，则 a+b 的最小值为____。', answer: '9', analysis: '(a+b)(1/a+4/b)=5+b/a+4a/b≥5+4=9，当 b=2a 时取等号。', difficulty: 3 },
    { id: 'inequality-application-m3', type: 'single', stem: '两正数和为定值时，积取得最大值的条件是：', options: ['两数相等', '两数互为倒数', '两数中一个为 0', '无法确定'], answer: 'A', analysis: '和定积最大，当且仅当两数相等。', difficulty: 1 }
  ],
  'quadratic-inequality': [
    { id: 'quadratic-inequality-m1', type: 'single', stem: '不等式 x²−2x−3<0 的解集为：', options: ['x<−1 或 x>3', '−1<x<3', 'x>3', 'R'], answer: 'B', analysis: '(x−3)(x+1)<0，小于取中间。', difficulty: 1 },
    { id: 'quadratic-inequality-m2', type: 'fill', stem: '不等式 x²−6x+9>0 的解集为____。', answer: 'x≠3', accept: ['x≠3', '(-∞,3)∪(3,+∞)', '{x|x≠3}'], analysis: '(x−3)²>0，只要 x≠3。', difficulty: 2 },
    { id: 'quadratic-inequality-m3', type: 'short', stem: '解关于 x 的不等式 x²−(a+1)x+a<0。', answer: '当 a>1 时，1<x<a；当 a<1 时，a<x<1；当 a=1 时，解集为 ∅。', analysis: '(x−1)(x−a)<0，按 a 与 1 的大小分类讨论。', difficulty: 3 }
  ],
  'quadratic-function': [
    { id: 'quadratic-function-m1', type: 'single', stem: '函数 y=x²+2x+2 的最小值为：', options: ['0', '1', '2', '3'], answer: 'B', analysis: 'y=(x+1)²+1，最小值 1。', difficulty: 1 },
    { id: 'quadratic-function-m2', type: 'fill', stem: '函数 y=−x²+4x−1 的最大值为____。', answer: '3', analysis: 'y=−(x−2)²+3，最大值 3。', difficulty: 1 },
    { id: 'quadratic-function-m3', type: 'short', stem: '求函数 y=x²−2x+3 在 [0,2] 上的最大值和最小值。', answer: '最大值 3，最小值 2。', analysis: 'y=(x−1)²+2，顶点 x=1 在区间内，最小值 2；端点值均为 3。', difficulty: 2 }
  ],
  'function-concept': [
    { id: 'function-concept-m1', type: 'single', stem: '函数 f(x)=√(2−x) 的定义域为：', options: ['x≤2', 'x≥2', 'x<2', 'R'], answer: 'A', analysis: '2−x≥0。', difficulty: 1 },
    { id: 'function-concept-m2', type: 'fill', stem: '函数 f(x)=1/(x²−1) 的定义域为____。', answer: 'x≠±1', accept: ['x≠±1', 'x≠1且x≠−1', '{x|x≠±1}'], analysis: '分母 x²−1≠0。', difficulty: 2 },
    { id: 'function-concept-m3', type: 'judge', stem: 'f(x)=x+1 与 g(x)=x+1（x∈R）是同一函数。', answer: '对', analysis: '定义域和对应关系都相同。', difficulty: 1 }
  ],
  'function-representation': [
    { id: 'function-representation-m1', type: 'single', stem: '若 f(x)=|x|，则 f(−3)=：', options: ['−3', '0', '3', '9'], answer: 'C', analysis: '|−3|=3。', difficulty: 1 },
    { id: 'function-representation-m2', type: 'fill', stem: '若 f(x)=x²+1，则 f(f(1))=____。', answer: '5', analysis: 'f(1)=2，f(2)=5。', difficulty: 2 },
    { id: 'function-representation-m3', type: 'short', stem: '已知 f(x)=2x+3，求 f(x+1)。', answer: 'f(x+1)=2x+5。', analysis: '代入 x+1：2(x+1)+3=2x+5。', difficulty: 1 }
  ],
  monotonicity: [
    { id: 'monotonicity-m1', type: 'single', stem: '函数 f(x)=−x+2 在 R 上：', options: ['单调递增', '单调递减', '先增后减', '不单调'], answer: 'B', analysis: '一次函数斜率 −1<0。', difficulty: 1 },
    { id: 'monotonicity-m2', type: 'fill', stem: '函数 f(x)=x²−2x 的单调递增区间为____。', answer: '[1,+∞)', accept: ['[1,+∞)', 'x≥1', '{x|x≥1}'], analysis: '对称轴 x=1，开口向上，右侧递增。', difficulty: 2 },
    { id: 'monotonicity-m3', type: 'short', stem: '判断 f(x)=−x²+2x 在 [1,+∞) 上的单调性。', answer: '单调递减。', analysis: '对称轴 x=1，开口向下，右侧递减。', difficulty: 2 }
  ],
  parity: [
    { id: 'parity-m1', type: 'single', stem: '函数 f(x)=x⁴+x² 是：', options: ['奇函数', '偶函数', '既奇又偶', '非奇非偶'], answer: 'B', analysis: 'f(−x)=x⁴+x²=f(x)。', difficulty: 1 },
    { id: 'parity-m2', type: 'fill', stem: '若奇函数 f(x) 在 x=0 处有定义，则 f(0)=____。', answer: '0', analysis: 'f(0)=−f(0)，所以 f(0)=0。', difficulty: 2 },
    { id: 'parity-m3', type: 'short', stem: '判断 f(x)=x³−x 的奇偶性。', answer: '奇函数。', analysis: 'f(−x)=−x³+x=−(x³−x)=−f(x)。', difficulty: 1 }
  ],
  'power-function': [
    { id: 'power-function-m1', type: 'single', stem: '幂函数 y=x^(−2) 在 (0,+∞) 上：', options: ['单调递增', '单调递减', '先增后减', '不单调'], answer: 'B', analysis: 'α=−2<0，在正半轴递减。', difficulty: 1 },
    { id: 'power-function-m2', type: 'fill', stem: '幂函数 y=x^(1/2) 的定义域为____。', answer: 'x≥0', accept: ['x≥0', '[0,+∞)', '{x|x≥0}'], analysis: '偶次根号下非负。', difficulty: 2 },
    { id: 'power-function-m3', type: 'judge', stem: '所有幂函数的图像都经过点 (1,1)。', answer: '对', analysis: '1^α=1。', difficulty: 1 }
  ],
  'function-comprehensive': [
    { id: 'function-comprehensive-m1', type: 'short', stem: '已知 f(x) 是奇函数，当 x>0 时 f(x)=x²−2x，求 x<0 时的解析式。', answer: 'f(x)=−x²−2x（x<0）。', analysis: '设 x<0，则 −x>0，f(−x)=x²+2x；由奇函数 f(x)=−f(−x)=−x²−2x。', difficulty: 3 },
    { id: 'function-comprehensive-m2', type: 'single', stem: '已知 f(x) 在 R 上单调递增，且 f(2x−1)<f(x+1)，则 x 的取值范围是：', options: ['x<2', 'x>2', 'x<0', 'x>0'], answer: 'A', analysis: '由单调递增得 2x−1<x+1，所以 x<2。', difficulty: 2 },
    { id: 'function-comprehensive-m3', type: 'fill', stem: '若 f(x+y)=f(x)+f(y)，且 f(2)=4，则 f(4)=____。', answer: '8', analysis: 'f(4)=f(2+2)=f(2)+f(2)=8。', difficulty: 2 }
  ],
  exponential: [
    { id: 'exponential-m1', type: 'fill', stem: '(1/2)^(−2)=____。', answer: '4', analysis: '(1/2)^(−2)=2²=4。', difficulty: 2 },
    { id: 'exponential-m2', type: 'single', stem: '函数 y=3^(−x) 在 R 上：', options: ['单调递增', '单调递减', '先增后减', '不单调'], answer: 'B', analysis: 'y=(1/3)^x，底数在 (0,1)，递减。', difficulty: 2 },
    { id: 'exponential-m3', type: 'short', stem: '比较 2^0.3 与 0.3² 的大小。', answer: '2^0.3>0.3²。', analysis: '2^0.3>1，0.3²=0.09<1，所以前者大。', difficulty: 2 }
  ],
  logarithm: [
    { id: 'logarithm-m1', type: 'fill', stem: 'log₄16=____。', answer: '2', analysis: '4²=16。', difficulty: 1 },
    { id: 'logarithm-m2', type: 'single', stem: 'log₂(1/8)=：', options: ['−3', '−2', '2', '3'], answer: 'A', analysis: '2^(−3)=1/8。', difficulty: 2 },
    { id: 'logarithm-m3', type: 'short', stem: '计算 log₂6−log₂3+log₂2。', answer: '2。', analysis: '原式=log₂(6/3×2)=log₂4=2。', difficulty: 2 }
  ],
  'exp-log-compare': [
    { id: 'exp-log-compare-m1', type: 'single', stem: '比较 log₂3 与 log₃2 的大小：', options: ['log₂3>log₃2', 'log₂3<log₃2', '相等', '无法比较'], answer: 'A', analysis: 'log₂3>1，log₃2<1。', difficulty: 2 },
    { id: 'exp-log-compare-m2', type: 'fill', stem: 'log₂5____log₃5（填“>”或“<”）。', answer: '>', analysis: '换底后 log₂5=1/log₅2，log₃5=1/log₅3，且 log₅2<log₅3。', difficulty: 3 },
    { id: 'exp-log-compare-m3', type: 'short', stem: '比较 log₂0.3、0.3²、2^0.3 的大小。', answer: 'log₂0.3<0.3²<2^0.3。', analysis: 'log₂0.3<0，0<0.3²=0.09<1，2^0.3>1。', difficulty: 3 }
  ],
  'function-application': [
    { id: 'function-application-m1', type: 'single', stem: '函数 f(x)=x²−2x−3 的零点个数为：', options: ['0', '1', '2', '3'], answer: 'C', analysis: '(x−3)(x+1)=0，两个零点。', difficulty: 1 },
    { id: 'function-application-m2', type: 'fill', stem: 'f(x)=x³−2，则 f(1)f(2)____0。', answer: '<', analysis: 'f(1)=−1，f(2)=6，乘积小于 0。', difficulty: 2 },
    { id: 'function-application-m3', type: 'short', stem: '判断 f(x)=e^x+x−2 在 (0,1) 内是否有零点。', answer: '有零点。', analysis: 'f(0)=−1<0，f(1)=e−1>0，且连续，由零点存在定理可知有零点。', difficulty: 2 }
  ],
  'angle-radian': [
    { id: 'angle-radian-m1', type: 'fill', stem: '120°=____ rad。', answer: '2π/3', analysis: '120×π/180=2π/3。', difficulty: 1 },
    { id: 'angle-radian-m2', type: 'single', stem: '−60° 是第几象限角？', options: ['第一象限', '第二象限', '第三象限', '第四象限'], answer: 'D', analysis: '−60° 与 300° 终边相同，第四象限。', difficulty: 2 },
    { id: 'angle-radian-m3', type: 'short', stem: '半径 r=2，圆心角 α=π/3，求弧长和扇形面积。', answer: 'l=2π/3，S=2π/3。', analysis: 'l=|α|r=2π/3；S=½lr=½×2π/3×2=2π/3。', difficulty: 2 }
  ],
  'trig-concept': [
    { id: 'trig-concept-m1', type: 'fill', stem: 'cosπ=____。', answer: '−1', analysis: '单位圆上 π 对应点 (−1,0)。', difficulty: 1 },
    { id: 'trig-concept-m2', type: 'single', stem: '若 α 在第三象限，则 tanα 的符号为：', options: ['正', '负', '零', '无法确定'], answer: 'A', analysis: '第三象限正切为正。', difficulty: 1 },
    { id: 'trig-concept-m3', type: 'short', stem: '已知 cosα=−3/5，且 α 在第三象限，求 sinα。', answer: 'sinα=−4/5。', analysis: 'sin²α=1−9/25=16/25，第三象限正弦为负。', difficulty: 2 }
  ],
  induction: [
    { id: 'induction-m1', type: 'fill', stem: 'cos(π/2+α)=____。', answer: '−sinα', analysis: '公式六：cos(π/2+α)=−sinα。', difficulty: 2 },
    { id: 'induction-m2', type: 'single', stem: 'sin(π−α)=：', options: ['sinα', '−sinα', 'cosα', '−cosα'], answer: 'A', analysis: '公式四。', difficulty: 1 },
    { id: 'induction-m3', type: 'short', stem: '化简 sin(π−α)cos(−α)。', answer: 'sinαcosα。', analysis: 'sin(π−α)=sinα，cos(−α)=cosα。', difficulty: 2 }
  ],
  'trig-graph': [
    { id: 'trig-graph-m1', type: 'single', stem: '函数 y=cosx 在 [0,π] 上：', options: ['单调递增', '单调递减', '先增后减', '不单调'], answer: 'B', analysis: '余弦在 [0,π] 上递减。', difficulty: 1 },
    { id: 'trig-graph-m2', type: 'fill', stem: '函数 y=3cosx−1 的最小值为____。', answer: '−4', analysis: 'cosx∈[−1,1]，最小值 3×(−1)−1=−4。', difficulty: 2 },
    { id: 'trig-graph-m3', type: 'short', stem: '求 y=sinx 在 [0,2π] 上的单调递增区间。', answer: '[0,π/2] 和 [3π/2,2π]。', analysis: '正弦在 [0,π/2] 和 [3π/2,2π] 上递增。', difficulty: 2 }
  ],
  'trig-transform': [
    { id: 'trig-transform-m1', type: 'fill', stem: '函数 y=2sin(3x) 的最小正周期为____。', answer: '2π/3', analysis: 'T=2π/3。', difficulty: 2 },
    { id: 'trig-transform-m2', type: 'single', stem: '由 y=sinx 得到 y=sin(x+π/3)，应：', options: ['向左平移 π/3', '向右平移 π/3', '向左平移 π/6', '向右平移 π/6'], answer: 'A', analysis: '左加右减。', difficulty: 2 },
    { id: 'trig-transform-m3', type: 'short', stem: '写出 y=2sin(2x−π/6) 的振幅、最小正周期和初相。', answer: '振幅 2，周期 π，初相 −π/6。', analysis: '由 A=2，ω=2，φ=−π/6。', difficulty: 2 }
  ],
  'trig-comprehensive': [
    { id: 'trig-comprehensive-m1', type: 'short', stem: '求 y=2sin(2x+π/6)+1 的最大值、最小值及取得最值时的 x。', answer: '最大值 3，x=π/6+kπ；最小值 −1，x=2π/3+kπ。', analysis: '当 2x+π/6=π/2+2kπ 时取最大值，当 2x+π/6=−π/2+2kπ 时取最小值。', difficulty: 3 },
    { id: 'trig-comprehensive-m2', type: 'single', stem: '函数 y=sin(2x−π/3) 的一条对称轴是：', options: ['x=5π/12', 'x=π/3', 'x=π/6', 'x=π/12'], answer: 'A', analysis: '令 2x−π/3=π/2+kπ，得 x=5π/12+kπ/2。', difficulty: 3 },
    { id: 'trig-comprehensive-m3', type: 'fill', stem: '函数 y=3sin(2x+π/3) 在 [0,π/2] 上的最大值为____。', answer: '3', analysis: '2x+π/3∈[π/3,4π/3]，能取到 π/2，故最大值为 3。', difficulty: 2 }
  ]
}

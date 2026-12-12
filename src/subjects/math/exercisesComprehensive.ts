import type { Exercise } from '../../core/types'

/** 数学多问综合题：按高考解答题风格编排 */
export const exercisesComprehensive: Record<string, Exercise[]> = {
  sets: [
    {
      id: 'sets-c1',
      type: 'short',
      stem:
        '已知集合 A={x|x²−3x+2=0}，B={x|x²−ax+a−1=0}。\n（1）求集合 A；\n（2）若 B⊆A，求实数 a 的值；\n（3）若 A∩B≠∅，求实数 a 的取值范围。',
      answer: '（1）A={1,2}；\n（2）a=2 或 a=3；\n（3）a∈R。',
      analysis:
        '（1）x²−3x+2=(x−1)(x−2)=0，所以 A={1,2}。\n（2）x=1 时 1−a+a−1=0 恒成立，故 1∈B；另一根为 a−1，所以 B={1,a−1}。B⊆A 要求 a−1=1 或 a−1=2，即 a=2 或 a=3。\n（3）因为 1∈A 且 1∈B，所以 A∩B 至少含 1，对任意实数 a 都有 A∩B≠∅。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'logic-c1',
      type: 'short',
      stem:
        '已知 p：x²−4x+3≤0，q：x²−2x+1−m²≤0（m>0）。\n（1）求 p 的解集；\n（2）若 p 是 q 的充分条件，求 m 的取值范围；\n（3）若 p 是 q 的必要条件，求 m 的取值范围。',
      answer: '（1）1≤x≤3；\n（2）m≥2；\n（3）不存在满足条件的 m。',
      analysis:
        '（1）x²−4x+3=(x−1)(x−3)≤0，得 1≤x≤3。\n（2）q 等价于 (x−1)²≤m²，即 1−m≤x≤1+m。p 充分于 q，需要 [1,3]⊆[1−m,1+m]，所以 1−m≤1 且 1+m≥3，得 m≥2。\n（3）p 必要于 q，需要 [1−m,1+m]⊆[1,3]，所以 1−m≥1 且 1+m≤3，得 m≤0 且 m≤2。又 m>0，无解。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'basic-inequality': [
    {
      id: 'basic-inequality-c1',
      type: 'short',
      stem:
        '已知 x>0，y>0，且 x+y=4。\n（1）求 xy 的最大值；\n（2）求 1/x+4/y 的最小值；\n（3）求 x²+y² 的最小值。',
      answer: '（1）4；\n（2）9/4；\n（3）8。',
      analysis:
        '（1）xy≤((x+y)/2)²=4，当 x=y=2 时取等号。\n（2）1/x+4/y=(1/x+4/y)(x+y)/4=(5+y/x+4x/y)/4≥(5+4)/4=9/4，当 y=2x，即 x=4/3，y=8/3 时取等号。\n（3）x²+y²=(x+y)²−2xy=16−2xy≥16−8=8，当 x=y=2 时取等号。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'quadratic-inequality': [
    {
      id: 'quadratic-inequality-c1',
      type: 'short',
      stem:
        '已知关于 x 的不等式 ax²+bx+c>0 的解集为 (1,3)。\n（1）判断 a 的符号；\n（2）求 a:b:c；\n（3）解关于 x 的不等式 cx²+bx+a>0。',
      answer: '（1）a<0；\n（2）a:b:c=1:−4:3；\n（3）1/3<x<1。',
      analysis:
        '（1）解集为两根之间的区间，说明抛物线开口向下，故 a<0。\n（2）1 和 3 是方程 ax²+bx+c=0 的两根，所以 ax²+bx+c=a(x−1)(x−3)=a(x²−4x+3)，故 b=−4a，c=3a，a:b:c=1:−4:3。\n（3）cx²+bx+a>0 即 3a x²−4a x+a>0。因为 a<0，两边除以 a 变号：3x²−4x+1<0，即 (3x−1)(x−1)<0，解得 1/3<x<1。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'function-concept': [
    {
      id: 'function-concept-c1',
      type: 'short',
      stem:
        '已知函数 f(x)=√(x−1)/(x−3)。\n（1）求 f(x) 的定义域；\n（2）求 f(5) 的值；\n（3）判断 f(x) 在 (3,+∞) 上的单调性，并说明理由。',
      answer: '（1）x≥1 且 x≠3；\n（2）1；\n（3）在 (3,+∞) 上单调递减。',
      analysis:
        '（1）根号要求 x−1≥0，分母要求 x−3≠0，所以定义域为 x≥1 且 x≠3。\n（2）f(5)=√4/(5−3)=2/2=1。\n（3）令 t=√(x−1)，x>3 时 t>√2，且 t 随 x 增大而增大。f=t/(t²−2)，对 t 求导得 f′=−(t²+2)/(t²−2)²<0，故 f 随 t 增大而减小，即 f(x) 在 (3,+∞) 上单调递减。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  monotonicity: [
    {
      id: 'monotonicity-c1',
      type: 'short',
      stem:
        '已知函数 f(x)=x²−2ax+3 在区间 [1,3] 上。\n（1）若 f(x) 的对称轴为 x=2，求 a；\n（2）若 f(x) 在 [1,3] 上单调递增，求 a 的取值范围；\n（3）求 f(x) 在 [1,3] 上的最小值 g(a)。',
      answer:
        '（1）a=2；\n（2）a≤1；\n（3）g(a)=4−2a（a<1），3−a²（1≤a≤3），12−6a（a>3）。',
      analysis:
        '（1）对称轴 x=a=2。\n（2）对称轴 x=a，开口向上，在对称轴右侧递增；要在 [1,3] 上递增，需 a≤1。\n（3）分三种情况：a<1 时，最小值在 x=1 处，g(a)=4−2a；1≤a≤3 时，最小值在顶点 x=a 处，g(a)=3−a²；a>3 时，最小值在 x=3 处，g(a)=12−6a。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  exponential: [
    {
      id: 'exponential-c1',
      type: 'short',
      stem:
        '已知函数 f(x)=2^x−2^(−x)。\n（1）判断 f(x) 的奇偶性；\n（2）判断 f(x) 在 R 上的单调性；\n（3）若 f(a)=3/2，求 a 的值。',
      answer: '（1）奇函数；\n（2）在 R 上单调递增；\n（3）a=1。',
      analysis:
        '（1）f(−x)=2^(−x)−2^x=−f(x)，所以是奇函数。\n（2）2^x 与 −2^(−x) 都在 R 上单调递增，故 f(x) 单调递增。\n（3）令 t=2^a>0，则 t−1/t=3/2，即 2t²−3t−2=0，解得 t=2 或 t=−1/2（舍去），所以 2^a=2，a=1。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  logarithm: [
    {
      id: 'logarithm-c1',
      type: 'short',
      stem:
        '已知函数 f(x)=log_a(x+1)（a>0，a≠1）。\n（1）求 f(x) 的定义域；\n（2）若 f(3)=2，求 a 的值；\n（3）在（2）的条件下，解不等式 f(x)<f(1)。',
      answer: '（1）x>−1；\n（2）a=2；\n（3）−1<x<1。',
      analysis:
        '（1）真数 x+1>0，所以 x>−1。\n（2）f(3)=log_a4=2，所以 a²=4，结合 a>0 且 a≠1，得 a=2。\n（3）f(x)=log₂(x+1)，f(1)=log₂2=1。不等式 log₂(x+1)<1 等价于 0<x+1<2，即 −1<x<1。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'trig-concept': [
    {
      id: 'trig-concept-c1',
      type: 'short',
      stem:
        '已知 sinα=3/5，且 α∈(π/2,π)。\n（1）求 cosα；\n（2）求 tanα；\n（3）求 sin(π−α)+cos(π+α) 的值。',
      answer: '（1）−4/5；\n（2）−3/4；\n（3）7/5。',
      analysis:
        '（1）cos²α=1−sin²α=1−9/25=16/25。α 在第二象限，cosα<0，所以 cosα=−4/5。\n（2）tanα=sinα/cosα=(3/5)/(−4/5)=−3/4。\n（3）sin(π−α)=sinα=3/5，cos(π+α)=−cosα=4/5，所以和为 7/5。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'trig-transform': [
    {
      id: 'trig-transform-c1',
      type: 'short',
      stem:
        '已知函数 f(x)=2sin(2x+π/3)。\n（1）求振幅、最小正周期和初相；\n（2）求 f(x) 的最大值及取得最大值时 x 的集合；\n（3）求 f(x) 在 [0,π/2] 上的单调递增区间。',
      answer:
        '（1）振幅 2，周期 π，初相 π/3；\n（2）最大值 2，x∈{x|x=π/12+kπ,k∈Z}；\n（3）[0,π/12]。',
      analysis:
        '（1）由 f(x)=2sin(2x+π/3)，A=2，T=2π/2=π，φ=π/3。\n（2）当 2x+π/3=π/2+2kπ，即 x=π/12+kπ 时取最大值 2。\n（3）令 −π/2+2kπ≤2x+π/3≤π/2+2kπ，得 −5π/12+kπ≤x≤π/12+kπ。与 [0,π/2] 取交集，得 [0,π/12]。',
      source: '高考题型改编',
      difficulty: 3
    }
  ]
}

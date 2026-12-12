import type { Exercise } from '../../core/types'

/** 数学第二批多问综合题：每章 4 道 */
export const exercisesComprehensive2: Record<string, Exercise[]> = {
  'set-parameter': [
    {
      id: 'set-parameter-c1',
      type: 'short',
      stem:
        '已知 A={x|−2≤x≤5}，B={x|m+1≤x≤2m−1}。\n（1）当 m=3 时，求 B；\n（2）若 B⊆A，求 m 的取值范围；\n（3）若 A∩B=∅，求 m 的取值范围。',
      answer: '（1）B=[4,5]；\n（2）m≤3；\n（3）m<2 或 m>4。',
      analysis:
        '（1）m=3 时，B={x|4≤x≤5}。\n（2）当 m+1>2m−1，即 m<2 时，B=∅，满足 B⊆A；当 m≥2 时，需 m+1≥−2 且 2m−1≤5，得 2≤m≤3。综上 m≤3。\n（3）当 m<2 时 B=∅，A∩B=∅；当 m≥2 时，需 2m−1<−2（无解）或 m+1>5，得 m>4。综上 m<2 或 m>4。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'set-relations-c1',
      type: 'short',
      stem:
        '已知 A={1,2,3}，B={x|x²−5x+a=0}。\n（1）若 B=∅，求 a 的取值范围；\n（2）若 B⊆A，求 a 的值；\n（3）若 B 中只有一个元素，求 a。',
      answer: '（1）a>25/4；\n（2）a=6 或 a>25/4；\n（3）a=25/4。',
      analysis:
        '（1）Δ=25−4a<0，得 a>25/4。\n（2）B=∅ 时满足；B 非空时，两根之和为 5，且两根都来自 {1,2,3}，只能是 2 和 3，故 a=2×3=6。综上 a=6 或 a>25/4。\n（3）Δ=0，即 25−4a=0，a=25/4。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'set-operations-c1',
      type: 'short',
      stem:
        '设全集 U=R，A={x|x<−1 或 x>3}，B={x|a≤x≤a+2}。\n（1）求 ∁U A；\n（2）若 A∩B≠∅，求 a 的取值范围；\n（3）若 B⊆∁U A，求 a 的取值范围。',
      answer: '（1）∁U A={x|−1≤x≤3}；\n（2）a<−3 或 a>3；\n（3）−1≤a≤1。',
      analysis:
        '（1）A 的补集是 [−1,3]。\n（2）B 与 A 有公共点，需要 B 落到 x<−1 或 x>3：a+2<−1 或 a>3，即 a<−3 或 a>3。\n（3）B⊆[−1,3]，需 a≥−1 且 a+2≤3，即 −1≤a≤1。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'logic-c2',
      type: 'short',
      stem:
        '已知 p：|x−1|<2，q：x²−2x+1−a²≤0（a>0）。\n（1）求 p 的解集；\n（2）若 p 是 q 的充分条件，求 a 的取值范围；\n（3）若 p 是 q 的必要条件，求 a 的取值范围。',
      answer: '（1）−1<x<3；\n（2）a≥2；\n（3）0<a<2。',
      analysis:
        '（1）|x−1|<2 等价于 −2<x−1<2，即 −1<x<3。\n（2）q 等价于 (x−1)²≤a²，即 1−a≤x≤1+a。p 充分于 q，需要 [−1,3]⊆[1−a,1+a]，所以 1−a≤−1 且 1+a≥3，得 a≥2。\n（3）p 必要于 q，需要 [1−a,1+a]⊆(−1,3)，所以 1−a>−1 且 1+a<3，得 a<2。又 a>0，故 0<a<2。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'quadratic-function': [
    {
      id: 'quadratic-function-c1',
      type: 'short',
      stem:
        '已知 f(x)=x²−2ax+3 在区间 [0,2] 上。\n（1）若 a=1，求 f(x) 的最大值和最小值；\n（2）若 f(x) 在 [0,2] 上单调递增，求 a 的取值范围；\n（3）求 f(x) 在 [0,2] 上的最小值 g(a)。',
      answer:
        '（1）最小值 2，最大值 3；\n（2）a≤0；\n（3）g(a)=3（a<0），3−a²（0≤a≤2），7−4a（a>2）。',
      analysis:
        '（1）a=1 时 f(x)=(x−1)²+2，最小值 2；端点 f(0)=3，f(2)=3，最大值 3。\n（2）对称轴 x=a，开口向上，在对称轴右侧递增；要在 [0,2] 上递增，需 a≤0。\n（3）分三种情况：a<0 时最小值在 x=0 处，g(a)=3；0≤a≤2 时最小值在顶点，g(a)=3−a²；a>2 时最小值在 x=2 处，g(a)=7−4a。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'inequality-c1',
      type: 'short',
      stem:
        '已知 a>0，b>0，且 a+b=1。\n（1）求 ab 的最大值；\n（2）求 1/a+1/b 的最小值；\n（3）求 (a+1/a)(b+1/b) 的最小值。',
      answer: '（1）1/4；\n（2）4；\n（3）25/4。',
      analysis:
        '（1）ab≤((a+b)/2)²=1/4。\n（2）1/a+1/b=(a+b)/(ab)=1/(ab)≥4。\n（3）(a+1/a)(b+1/b)=ab+1/(ab)+a/b+b/a。又 a/b+b/a=((a+b)²−2ab)/ab=1/(ab)−2，所以原式=ab+2/(ab)−2。令 t=ab∈(0,1/4]，函数 t+2/t 在 (0,1/4] 上递减，故 t=1/4 时取最小值 1/4+8−2=25/4。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'basic-inequality-c2',
      type: 'short',
      stem:
        '求下列函数的最值：\n（1）y=x+1/(x−1)（x>1）；\n（2）y=x(4−x)（0<x<4）；\n（3）y=x+4/x²（x>0）。',
      answer: '（1）最小值 3，x=2；\n（2）最大值 4，x=2；\n（3）最小值 3，x=2。',
      analysis:
        '（1）令 t=x−1>0，y=t+1+1/t≥1+2=3，当 t=1 即 x=2 时取等号。\n（2）y=x(4−x)≤((x+4−x)/2)²=4，当 x=2 时取等号。\n（3）y=x+4/x²=x/2+x/2+4/x²≥3∛(x/2·x/2·4/x²)=3∛1=3，当 x/2=4/x²，即 x=2 时取等号。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'quadratic-inequality-c2',
      type: 'short',
      stem:
        '已知不等式 x²+ax+b<0 的解集为 (1,2)。\n（1）求 a、b 的值；\n（2）解不等式 x²−ax+b>0；\n（3）解不等式 bx²+ax+1<0。',
      answer: '（1）a=−3，b=2；\n（2）x<−2 或 x>−1；\n（3）1/2<x<1。',
      analysis:
        '（1）1、2 是方程 x²+ax+b=0 的两根，所以 x²+ax+b=(x−1)(x−2)=x²−3x+2，故 a=−3，b=2。\n（2）x²+3x+2>0，即 (x+1)(x+2)>0，得 x<−2 或 x>−1。\n（3）2x²−3x+1<0，即 (2x−1)(x−1)<0，得 1/2<x<1。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'function-concept': [
    {
      id: 'function-concept-c2',
      type: 'short',
      stem:
        '已知 f(x)=√(x+1)/(x−2)。\n（1）求定义域；\n（2）求 f(3)；\n（3）判断 f(x) 在 (2,+∞) 上的单调性。',
      answer: '（1）x≥−1 且 x≠2；\n（2）2；\n（3）单调递减。',
      analysis:
        '（1）x+1≥0 且 x−2≠0。\n（2）f(3)=√4/1=2。\n（3）令 t=√(x+1)，x>2 时 t>√3，f=t/(t²−3)，求导得 f′=−(t²+3)/(t²−3)²<0，故递减。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'monotonicity-c2',
      type: 'short',
      stem:
        '已知 f(x)=x²−4x+3。\n（1）写出 f(x) 的单调区间；\n（2）求 f(x) 在 [0,3] 上的最值；\n（3）解不等式 f(x)>0。',
      answer: '（1）减区间 (−∞,2]，增区间 [2,+∞)；\n（2）最小值 −1，最大值 3；\n（3）x<1 或 x>3。',
      analysis:
        'f(x)=(x−2)²−1，对称轴 x=2。\n（1）开口向上，左减右增。\n（2）[0,3] 含顶点，最小值 −1；端点 f(0)=3，f(3)=0，最大值 3。\n（3）x²−4x+3>0，即 (x−1)(x−3)>0，得 x<1 或 x>3。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'parity-c1',
      type: 'short',
      stem:
        '已知 f(x)=x³+ax²+bx，且 f(1)=2，f(−1)=−2。\n（1）求 a、b 的值；\n（2）判断 f(x) 的奇偶性；\n（3）求 f(2)。',
      answer: '（1）a=0，b=1；\n（2）奇函数；\n（3）10。',
      analysis:
        '（1）由 f(1)=1+a+b=2，f(−1)=−1+a−b=−2，联立得 a=0，b=1。\n（2）f(x)=x³+x，f(−x)=−x³−x=−f(x)，为奇函数。\n（3）f(2)=8+2=10。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'function-comprehensive-c2',
      type: 'short',
      stem:
        '已知 f(x) 是定义在 R 上的奇函数，当 x>0 时 f(x)=x²−2x。\n（1）求 f(0)；\n（2）求 x<0 时的解析式；\n（3）解不等式 f(x)>0。',
      answer: '（1）0；\n（2）f(x)=−x²−2x（x<0）；\n（3）−2<x<0 或 x>2。',
      analysis:
        '（1）奇函数在 0 处有定义，f(0)=0。\n（2）设 x<0，则 −x>0，f(−x)=x²+2x；由奇函数 f(x)=−f(−x)=−x²−2x。\n（3）x>0 时 x²−2x>0 得 x>2；x<0 时 −x²−2x>0，即 x²+2x<0，得 −2<x<0。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  exponential: [
    {
      id: 'exponential-c2',
      type: 'short',
      stem:
        '已知指数函数 f(x)=a^x（a>0，a≠1）的图像经过点 (2,9)。\n（1）求 a；\n（2）求 f(−1)；\n（3）解不等式 f(x)>1/3。',
      answer: '（1）a=3；\n（2）1/3；\n（3）x>−1。',
      analysis:
        '（1）a²=9，结合 a>0 且 a≠1，得 a=3。\n（2）f(−1)=3^(−1)=1/3。\n（3）3^x>3^(−1)，底数 3>1，所以 x>−1。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'logarithm-c2',
      type: 'short',
      stem:
        '已知 f(x)=log_a(x−1)+2 的图像经过点 (3,3)。\n（1）求 a；\n（2）求定义域；\n（3）解不等式 f(x)<2。',
      answer: '（1）a=2；\n（2）x>1；\n（3）1<x<2。',
      analysis:
        '（1）log_a2+2=3，所以 log_a2=1，a=2。\n（2）真数 x−1>0，定义域 x>1。\n（3）log₂(x−1)+2<2，即 log₂(x−1)<0，所以 0<x−1<1，得 1<x<2。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'function-application-c2',
      type: 'short',
      stem:
        '已知 f(x)=x³−3x+1。\n（1）求 f(0)、f(1)、f(2)；\n（2）判断 f(x) 在 (0,1) 和 (1,2) 内是否有零点；\n（3）求 f(x) 的零点个数。',
      answer: '（1）f(0)=1，f(1)=−1，f(2)=3；\n（2）两个区间内各至少有一个零点；\n（3）3 个零点。',
      analysis:
        '（1）直接代入。\n（2）f(0)f(1)=−1<0，f(1)f(2)=−3<0，且函数连续，故两个区间内各至少有一个零点。\n（3）f′(x)=3x²−3，驻点 x=±1，f(−1)=3，f(1)=−1；三次函数图像与 x 轴有三个交点，故有 3 个零点。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'exp-log-compare-c1',
      type: 'short',
      stem:
        '已知 a=log₂3，b=log₃2，c=2^0.3。\n（1）判断 a 与 1 的大小；\n（2）判断 b 与 1 的大小；\n（3）将 a、b、c 从小到大排序。',
      answer: '（1）a>1；\n（2）0<b<1；\n（3）b<c<a。',
      analysis:
        '（1）log₂3>log₂2=1。\n（2）log₃2<log₃3=1，且大于 0。\n（3）c=2^0.3>1，且 c<2^0.5≈1.414<log₂3≈1.585，所以 b<c<a。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],

  'trig-concept': [
    {
      id: 'trig-concept-c2',
      type: 'short',
      stem:
        '已知 sinα=−3/5，且 α∈(π,3π/2)。\n（1）求 cosα；\n（2）求 tanα；\n（3）求 sin(π+α)+cos(2π−α)。',
      answer: '（1）−4/5；\n（2）3/4；\n（3）−1/5。',
      analysis:
        '（1）cos²α=1−9/25=16/25，第三象限余弦为负，cosα=−4/5。\n（2）tanα=sinα/cosα=3/4。\n（3）sin(π+α)=−sinα=3/5，cos(2π−α)=cosα=−4/5，和为 −1/5。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'induction-c1',
      type: 'short',
      stem:
        '化简 f(α)=sin(π+α)cos(π−α)tan(−α)。\n（1）化简 f(α)；\n（2）若 sinα=1/2，求 f(α)；\n（3）判断 f(α) 的奇偶性。',
      answer: '（1）f(α)=−sin²α；\n（2）−1/4；\n（3）偶函数。',
      analysis:
        'sin(π+α)=−sinα，cos(π−α)=−cosα，tan(−α)=−tanα，所以 f(α)=(−sinα)(−cosα)(−tanα)=−sin²α。\n（2）sinα=1/2 时，f(α)=−1/4。\n（3）f(−α)=−sin²(−α)=−sin²α=f(α)，为偶函数。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'trig-graph-c2',
      type: 'short',
      stem:
        '已知 f(x)=2sinx+1。\n（1）求最小正周期；\n（2）求最大值和最小值；\n（3）求 f(x) 在 [0,2π] 上的零点。',
      answer: '（1）2π；\n（2）最大值 3，最小值 −1；\n（3）x=7π/6 或 11π/6。',
      analysis:
        '（1）正弦函数周期 2π。\n（2）sinx∈[−1,1]，所以 f∈[−1,3]。\n（3）2sinx+1=0，sinx=−1/2，在 [0,2π] 上 x=7π/6 或 11π/6。',
      source: '高考题型改编',
      difficulty: 3
    },
    {
      id: 'trig-transform-c2',
      type: 'short',
      stem:
        '已知 f(x)=2sin(2x−π/3)。\n（1）求振幅、最小正周期和初相；\n（2）求单调递增区间；\n（3）求 f(x) 在 [0,π/2] 上的最大值和最小值。',
      answer:
        '（1）振幅 2，周期 π，初相 −π/3；\n（2）[−π/12+kπ, 5π/12+kπ]；\n（3）最大值 2，最小值 −√3。',
      analysis:
        '（1）A=2，T=2π/2=π，φ=−π/3。\n（2）令 −π/2+2kπ≤2x−π/3≤π/2+2kπ，解得 −π/12+kπ≤x≤5π/12+kπ。\n（3）x∈[0,π/2] 时，2x−π/3∈[−π/3,2π/3]，sin 的范围为 [−√3/2,1]，所以 f 的最大值为 2，最小值为 −√3。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],
  'zero-parameter': [
    {
      id: 'zero-parameter-c1',
      type: 'short',
      stem:
        '已知 f(x)=x²−2ax+3。\n（1）若 f(x)>0 对任意实数 x 恒成立，求 a 的取值范围；\n（2）若 f(x) 在 [0,2] 上的最小值为 2，求 a；\n（3）若 f(x) 在 [0,2] 上不单调，求 a 的取值范围。',
      answer: '（1）−√3<a<√3；\n（2）a=1；\n（3）0<a<2。',
      analysis:
        '（1）开口向上，需 Δ=4a²−12<0，得 −√3<a<√3。\n（2）a<0 时最小值 3；0≤a≤2 时 3−a²=2，a=1；a>2 时 7−4a=2，a=5/4 不合。故 a=1。\n（3）对称轴 x=a，在 [0,2] 上不单调需对称轴在区间内部，即 0<a<2。',
      source: '高考题型改编',
      difficulty: 3
    }
  ],
  'function-symmetry': [
    {
      id: 'function-symmetry-c1',
      type: 'short',
      stem:
        '已知 f(x)=x²−4x+5，g(x)=(x−1)³，h(x) 满足 h(x+1) 是偶函数。\n（1）求 f(x) 的对称轴；\n（2）求 g(x) 的对称中心；\n（3）将 f(x) 向右平移 2 个单位、向上平移 1 个单位，求所得函数解析式；\n（4）求 h(x) 的对称轴。',
      answer:
        '（1）x=2；\n（2）(1,0)；\n（3）y=(x−4)²+2；\n（4）x=1。',
      analysis:
        '（1）f(x)=(x−2)²+1，对称轴 x=2。\n（2）g(x)=(x−1)³ 由 y=x³ 右移 1 得到，对称中心 (1,0)。\n（3）f(x−2)+1=((x−2)−2)²+1+1=(x−4)²+2。\n（4）h(x+1) 是偶函数，所以 h(1+x)=h(1−x)，h(x) 关于 x=1 对称。',
      source: '高考题型改编',
      difficulty: 3
    }
  ]
}

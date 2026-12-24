import type { Exercise } from '../../core/types'

export const unitExercises: Record<string, Exercise[]> = {
  m1: [
    {
      id: 'm1-u1',
      type: 'single',
      stem: '集合 {1,2,3} 的子集个数为：',
      options: ['6', '7', '8', '9'],
      answer: 'C',
      analysis: '2³=8。',
      difficulty: 1
    },
    {
      id: 'm1-u2',
      type: 'single',
      stem: '若 A={1,2}，B={2,3}，则 A∩B=：',
      options: ['{1}', '{2}', '{3}', '{1,2,3}'],
      answer: 'B',
      analysis: '公共元素为 2。',
      difficulty: 1
    },
    {
      id: 'm1-u3',
      type: 'judge',
      stem: '空集是任何集合的子集。',
      answer: '对',
      analysis: '空集是任何集合的子集，是任何非空集合的真子集。',
      difficulty: 1
    },
    {
      id: 'm1-u4',
      type: 'fill',
      stem: '用列举法表示 {x∈Z | −1<x<2} = ____。',
      answer: '{0,1}',
      analysis: '满足条件的整数为 0 和 1。',
      difficulty: 1
    },
    {
      id: 'm1-u5',
      type: 'single',
      stem: '“x>3”是“x>2”的：',
      options: ['充分不必要条件', '必要不充分条件', '充要条件', '既不充分也不必要条件'],
      answer: 'A',
      analysis: 'x>3 推出 x>2，反之不成立。',
      difficulty: 2
    },
    {
      id: 'm1-u6',
      type: 'single',
      stem: '命题“∀x∈R，x²≥0”的否定是：',
      options: ['∀x∈R，x²<0', '∃x∈R，x²<0', '∃x∈R，x²≥0', '∀x∈R，x²≤0'],
      answer: 'B',
      analysis: '全称命题的否定是存在命题，结论取反。',
      difficulty: 2
    },
    {
      id: 'm1-u7',
      type: 'fill',
      stem: '若 A={1,2,3}，B={2,3,4}，则 A∪B=____。',
      answer: '{1,2,3,4}',
      analysis: '并集取所有元素，重复的只写一次。',
      difficulty: 1
    },
    {
      id: 'm1-u8',
      type: 'short',
      stem: '已知 A={x|x²−3x+2=0}，B={1,a}，若 A=B，求 a。',
      answer: 'a=2。',
      analysis: 'A={1,2}，B={1,a}，由 A=B 得 a=2。',
      difficulty: 2
    },
    {
      id: 'm1-u9',
      type: 'single',
      stem: '命题“∀x∈R，x²>0”的否定是：',
      options: ['∀x∈R，x²≤0', '∃x∈R，x²≤0', '∃x∈R，x²>0', '∀x∈R，x²<0'],
      answer: 'B',
      analysis: '全称命题的否定是存在命题，结论取反。',
      difficulty: 2
    },
    {
      id: 'm1-u10',
      type: 'short',
      stem: '已知 A={x|−1<x<3}，B={x|x>a}，若 A⊆B，求 a 的取值范围。',
      answer: 'a≤−1。',
      analysis: 'A 中最小值为大于 −1 的数，需 a≤−1。',
      difficulty: 3
    }
  ],

  m2: [
    {
      id: 'm2-u1',
      type: 'single',
      stem: '若 a>b，则下列一定成立的是：',
      options: ['a+c>b+c', 'ac>bc', 'a²>b²', 'a/c>b/c'],
      answer: 'A',
      analysis: '不等式两边同加同一个数，方向不变。',
      difficulty: 1
    },
    {
      id: 'm2-u2',
      type: 'fill',
      stem: '不等式 x²−1>0 的解集为____。',
      answer: 'x<−1 或 x>1',
      accept: ['x<−1或x>1', '(-∞,-1)∪(1,+∞)', '{x|x<−1或x>1}'],
      analysis: '(x−1)(x+1)>0，大于取两边。',
      difficulty: 1
    },
    {
      id: 'm2-u3',
      type: 'single',
      stem: '若 x>0，则 x+1/x 的最小值为：',
      options: ['1', '2', '3', '4'],
      answer: 'B',
      analysis: 'x+1/x≥2，当 x=1 时取等号。',
      difficulty: 1
    },
    {
      id: 'm2-u4',
      type: 'judge',
      stem: '基本不等式 a+b≥2√ab 取等号的条件是 a=b。',
      answer: '对',
      analysis: '当且仅当 a=b 时取等号（且 a,b>0）。',
      difficulty: 2
    },
    {
      id: 'm2-u5',
      type: 'single',
      stem: '二次函数 y=x²−2x+3 的顶点坐标为：',
      options: ['(1,2)', '(−1,2)', '(1,−2)', '(2,3)'],
      answer: 'A',
      analysis: 'y=(x−1)²+2，顶点 (1,2)。',
      difficulty: 2
    },
    {
      id: 'm2-u6',
      type: 'fill',
      stem: '若 a>0，b>0，a+b=6，则 ab 的最大值为____。',
      answer: '9',
      analysis: 'ab≤((a+b)/2)²=9，当 a=b=3 时取等号。',
      difficulty: 2
    },
    {
      id: 'm2-u7',
      type: 'short',
      stem: '解不等式 x²−4x+3≤0。',
      answer: '1≤x≤3。',
      analysis: '(x−1)(x−3)≤0，小于取中间。',
      difficulty: 2
    },
    {
      id: 'm2-u8',
      type: 'single',
      stem: '不等式 −x²+4>0 的解集为：',
      options: ['x<−2 或 x>2', '−2<x<2', 'x>2', 'R'],
      answer: 'B',
      analysis: 'x²<4，所以 −2<x<2。',
      difficulty: 3
    },
    {
      id: 'm2-u9',
      type: 'single',
      stem: '不等式 x²−x−6<0 的解集为：',
      options: ['x<−2 或 x>3', '−2<x<3', 'x>3', 'R'],
      answer: 'B',
      analysis: '(x−3)(x+2)<0，小于取中间。',
      difficulty: 2
    },
    {
      id: 'm2-u10',
      type: 'short',
      stem: '已知 a>0，b>0，a+b=4，求 1/a+1/b 的最小值。',
      answer: '1，当 a=b=2 时取得。',
      analysis: '1/a+1/b=(a+b)/(ab)=4/(ab)。又 ab≤4，所以 4/(ab)≥1。',
      difficulty: 3
    }
  ],

  m3: [
    {
      id: 'm3-u1',
      type: 'single',
      stem: '函数 f(x)=√(x+2) 的定义域为：',
      options: ['x≥−2', 'x>−2', 'x≤−2', 'R'],
      answer: 'A',
      analysis: '被开方数 x+2≥0。',
      difficulty: 1
    },
    {
      id: 'm3-u2',
      type: 'fill',
      stem: '若 f(x)=2x−1，则 f(3)=____。',
      answer: '5',
      analysis: '2×3−1=5。',
      difficulty: 1
    },
    {
      id: 'm3-u3',
      type: 'judge',
      stem: '函数 f(x)=x³ 是奇函数。',
      answer: '对',
      analysis: 'f(−x)=−x³=−f(x)。',
      difficulty: 1
    },
    {
      id: 'm3-u4',
      type: 'single',
      stem: '函数 f(x)=x² 在 (−∞,0) 上：',
      options: ['单调递增', '单调递减', '先增后减', '不单调'],
      answer: 'B',
      analysis: '开口向上，对称轴 x=0，左侧递减。',
      difficulty: 2
    },
    {
      id: 'm3-u5',
      type: 'single',
      stem: '函数 f(x)=1/x 的定义域为：',
      options: ['R', 'x≠0', 'x>0', 'x<0'],
      answer: 'B',
      analysis: '分母不能为 0。',
      difficulty: 1
    },
    {
      id: 'm3-u6',
      type: 'fill',
      stem: '函数 y=x²−4x+5 的最小值为____。',
      answer: '1',
      analysis: 'y=(x−2)²+1，最小值 1。',
      difficulty: 2
    },
    {
      id: 'm3-u7',
      type: 'short',
      stem: '判断 f(x)=x³+x 的奇偶性。',
      answer: '奇函数。',
      analysis: 'f(−x)=−x³−x=−f(x)。',
      difficulty: 2
    },
    {
      id: 'm3-u8',
      type: 'single',
      stem: '下列函数是幂函数的是：',
      options: ['y=2x', 'y=x^α', 'y=2^x', 'y=log₂x'],
      answer: 'B',
      analysis: '幂函数形如 y=x^α。',
      difficulty: 1
    },
    {
      id: 'm3-u9',
      type: 'fill',
      stem: '已知 f(x)=x³+x，则 f(−2)=____。',
      answer: '−10',
      analysis: '(−2)³+(−2)=−8−2=−10。',
      difficulty: 2
    },
    {
      id: 'm3-u10',
      type: 'short',
      stem: '求 f(x)=x²−2x+3 在 [0,3] 上的最大值和最小值。',
      answer: '最大值 6，最小值 2。',
      analysis: 'f(x)=(x−1)²+2，最小值 2；端点 f(0)=3，f(3)=6，最大值 6。',
      difficulty: 2
    }
  ],

  m4: [
    {
      id: 'm4-u1',
      type: 'fill',
      stem: '2⁴=____。',
      answer: '16',
      analysis: '2×2×2×2=16。',
      difficulty: 1
    },
    {
      id: 'm4-u2',
      type: 'single',
      stem: '函数 y=3^x 在 R 上：',
      options: ['单调递增', '单调递减', '先增后减', '不单调'],
      answer: 'A',
      analysis: '底数 3>1，单调递增。',
      difficulty: 1
    },
    {
      id: 'm4-u3',
      type: 'fill',
      stem: 'log₂16=____。',
      answer: '4',
      analysis: '2⁴=16。',
      difficulty: 1
    },
    {
      id: 'm4-u4',
      type: 'single',
      stem: 'log₃(1/3)=：',
      options: ['−1', '0', '1', '3'],
      answer: 'A',
      analysis: '3^(−1)=1/3。',
      difficulty: 2
    },
    {
      id: 'm4-u5',
      type: 'judge',
      stem: '若 a>0 且 a≠1，M>0，N>0，则 log_a(MN)=log_aM+log_aN。',
      answer: '对',
      analysis: '对数的积法则。',
      difficulty: 2
    },
    {
      id: 'm4-u6',
      type: 'single',
      stem: '函数 y=log₂x 的定义域为：',
      options: ['R', 'x>0', 'x≥0', 'x≠0'],
      answer: 'B',
      analysis: '真数必须大于 0。',
      difficulty: 1
    },
    {
      id: 'm4-u7',
      type: 'fill',
      stem: 'f(x)=x³+x−1，则 f(0)f(1)____0。',
      answer: '<',
      analysis: 'f(0)=−1，f(1)=1，乘积小于 0。',
      difficulty: 2
    },
    {
      id: 'm4-u8',
      type: 'short',
      stem: '判断 f(x)=2^x−2^(−x) 的奇偶性。',
      answer: '奇函数。',
      analysis: 'f(−x)=2^(−x)−2^x=−f(x)。',
      difficulty: 3
    },
    {
      id: 'm4-u9',
      type: 'single',
      stem: '比较 log₂3 与 log₃2 的大小：',
      options: ['log₂3>log₃2', 'log₂3<log₃2', '相等', '无法比较'],
      answer: 'A',
      analysis: 'log₂3>1，log₃2<1。',
      difficulty: 2
    },
    {
      id: 'm4-u10',
      type: 'short',
      stem: '解不等式 2^x>8。',
      answer: 'x>3。',
      analysis: '8=2³，底数 2>1，所以 x>3。',
      difficulty: 1
    }
  ],

  m5: [
    {
      id: 'm5-u1',
      type: 'single',
      stem: '已知扇形的半径为 2，圆心角为 2π/3，则该扇形的面积为：',
      options: ['2π/3', '4π/3', '8π/3', '2π'],
      answer: 'B',
      analysis: '由扇形面积公式 S=½|α|r²，得 S=½×(2π/3)×2²=4π/3，选 B。注意圆心角必须用弧度制。',
      difficulty: 2
    },
    {
      id: 'm5-u2',
      type: 'fill',
      stem: '已知 tanα=2，则 sinαcosα=____。',
      answer: '2/5',
      accept: ['2/5', '0.4'],
      analysis:
        '把 sinαcosα 写成齐次式：sinαcosα=(sinαcosα)/(sin²α+cos²α)，分子分母同除以 cos²α，得 tanα/(tan²α+1)=2/(4+1)=2/5。',
      difficulty: 2
    },
    {
      id: 'm5-u3',
      type: 'single',
      stem: '已知 sin(π/3−α)=1/3，则 cos(π/6+α) 的值为：',
      options: ['−1/3', '1/3', '2√2/3', '−2√2/3'],
      answer: 'B',
      analysis:
        '因为 (π/6+α)+(π/3−α)=π/2，所以 cos(π/6+α)=cos[π/2−(π/3−α)]=sin(π/3−α)=1/3，选 B。关键是把两个角配成互余关系。',
      difficulty: 2
    },
    {
      id: 'm5-u4',
      type: 'single',
      stem: '函数 f(x)=2sin(2x−π/6) 在区间 [0,π/2] 上的值域为：',
      options: ['[−1,2]', '[−2,2]', '[−1,1]', '[1,2]'],
      answer: 'A',
      analysis:
        '当 x∈[0,π/2] 时，t=2x−π/6∈[−π/6,5π/6]，sin t∈[−1/2,1]，所以 f(x)=2sin t∈[−1,2]，选 A。注意最小值在左端点 x=0 处取得，最大值在 x=π/3 处取得。',
      difficulty: 3
    },
    {
      id: 'm5-u5',
      type: 'fill',
      stem: '已知 sinα−cosα=1/3，则 sin2α=____。',
      answer: '8/9',
      analysis:
        '两边平方得 sin²α−2sinαcosα+cos²α=1/9，即 1−sin2α=1/9，所以 sin2α=8/9。',
      difficulty: 2
    },
    {
      id: 'm5-u6',
      type: 'single',
      stem: '将函数 y=sin2x 的图象向右平移 π/12 个单位，所得图象对应的函数为：',
      options: ['y=sin(2x−π/12)', 'y=sin(2x−π/6)', 'y=sin(2x+π/6)', 'y=sin(2x−π/3)'],
      answer: 'B',
      analysis:
        '向右平移 π/12 个单位，把 x 换成 x−π/12，得 y=sin[2(x−π/12)]=sin(2x−π/6)，选 B。平移量是对 x 本身而言，不能对 2x 直接减 π/12。',
      difficulty: 2
    },
    {
      id: 'm5-u7',
      type: 'fill',
      stem: '若函数 f(x)=2sin(ωx+π/6)（ω>0）在区间 (0,π) 内恰有两个零点，则 ω 的取值范围是____。',
      answer: '(11/6, 17/6]',
      accept: ['(11/6,17/6]', '(11/6, 17/6]', '11/6<ω≤17/6'],
      analysis:
        '令 ωx+π/6=kπ，得 x=(kπ−π/6)/ω。在 (0,π) 内零点依次为 5π/(6ω)，11π/(6ω)，17π/(6ω)，…。恰有两个零点需 11π/(6ω)<π 且 17π/(6ω)≥π，解得 11/6<ω≤17/6。',
      difficulty: 3
    },
    {
      id: 'm5-u8',
      type: 'short',
      stem: '已知函数 f(x)=2sin(2x+π/3)。\n（1）求 f(x) 的最小正周期和对称轴方程；\n（2）求 f(x) 在区间 [0,π/2] 上的值域。',
      answer:
        '（1）T=π，对称轴为 x=π/12+kπ/2（k∈Z）；\n（2）值域为 [−√3,2]。',
      analysis:
        '（1）ω=2，最小正周期 T=2π/2=π。令 2x+π/3=π/2+kπ（k∈Z），得 2x=π/6+kπ，所以对称轴为 x=π/12+kπ/2（k∈Z）。\n（2）当 x∈[0,π/2] 时，t=2x+π/3∈[π/3,4π/3]，sin t∈[−√3/2,1]，所以 f(x)∈[−√3,2]。',
      difficulty: 3
    },
    {
      id: 'm5-u9',
      type: 'short',
      stem: '已知函数 f(x)=2cos²x+2√3 sinx cosx−1。\n（1）求 f(x) 的最小正周期；\n（2）求 f(x) 的单调递增区间；\n（3）求 f(x) 在 [0,π/2] 上的值域。',
      answer:
        '（1）f(x)=2sin(2x+π/6)，T=π；\n（2）单调递增区间为 [−π/3+kπ, π/6+kπ]（k∈Z）；\n（3）值域为 [−1,2]。',
      analysis:
        '由二倍角公式，2cos²x−1=cos2x，2sinx cosx=sin2x，所以 f(x)=cos2x+√3 sin2x=2sin(2x+π/6)。\n（1）T=2π/2=π。\n（2）令 −π/2+2kπ≤2x+π/6≤π/2+2kπ（k∈Z），解得 −π/3+kπ≤x≤π/6+kπ（k∈Z）。\n（3）当 x∈[0,π/2] 时，2x+π/6∈[π/6,7π/6]，sin 的范围为 [−1/2,1]，所以 f(x)∈[−1,2]。',
      difficulty: 3
    },
    {
      id: 'm5-u10',
      type: 'short',
      stem: '已知函数 f(x)=sin²x+√3 sinx cosx。\n（1）化简 f(x) 并求最小正周期；\n（2）求 f(x) 在 [0,π/2] 上的最大值和最小值。',
      answer:
        '（1）f(x)=sin(2x−π/6)+1/2，T=π；\n（2）最大值为 3/2（x=π/3），最小值为 0（x=0）。',
      analysis:
        '（1）sin²x=(1−cos2x)/2，sinx cosx=(1/2)sin2x，所以 f(x)=1/2−(1/2)cos2x+(√3/2)sin2x=1/2+sin(2x−π/6)，最小正周期 T=2π/2=π。\n（2）当 x∈[0,π/2] 时，2x−π/6∈[−π/6,5π/6]，sin 的范围为 [−1/2,1]，所以 f(x)∈[0,3/2]；最大值为 3/2（x=π/3），最小值为 0（x=0）。',
      difficulty: 3
    }
  ]
}

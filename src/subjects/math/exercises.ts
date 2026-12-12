import type { Exercise } from '../../core/types'

export const exercises: Record<string, Exercise[]> = {
  sets: [
    {
      id: 'sets-1',
      type: 'single',
      stem: '下列对象能组成集合的是：',
      options: ['很小的数', '接近 1 的数', '所有偶数', '好看的花'],
      answer: 'C',
      analysis: '集合的元素必须具有确定性；“很小”“接近”“好看”都没有明确标准。',
      difficulty: 1
    },
    {
      id: 'sets-2',
      type: 'judge',
      stem: '集合 {1,2,3} 与 {3,2,1} 是同一个集合。',
      answer: '对',
      analysis: '集合元素具有无序性。',
      difficulty: 1
    },
    {
      id: 'sets-3',
      type: 'fill',
      stem: '用列举法表示集合 {x∈N | x<4} = ____。',
      answer: '{0,1,2,3}',
      accept: ['{0,1,2,3}', '0,1,2,3'],
      analysis: '自然数集 N 包含 0，小于 4 的自然数为 0,1,2,3。',
      difficulty: 1
    },
    {
      id: 'sets-4',
      type: 'single',
      stem: '若 a∈{1,a²}，则实数 a 的值为：',
      options: ['0', '1', '−1', '0 或 1'],
      answer: 'A',
      analysis: 'a=1 时集合为 {1,1}，不满足互异性；a=−1 时 a²=1，同样不满足；a=0 时集合为 {1,0}，符合。',
      difficulty: 2
    },
    {
      id: 'sets-5',
      type: 'single',
      stem: '集合 {x | x²=1} 用列举法表示为：',
      options: ['{1}', '{−1}', '{−1,1}', '∅'],
      answer: 'C',
      analysis: '方程 x²=1 的根为 x=±1。',
      difficulty: 1
    },
    {
      id: 'sets-6',
      type: 'multiple',
      stem: '关于集合，下列说法正确的是：',
      options: [
        '空集是任何集合的子集',
        '{0}=∅',
        '集合 {1,2} 的子集有 4 个',
        '若 A⊆B 且 B⊆A，则 A=B'
      ],
      answer: 'ACD',
      analysis: '{0} 含一个元素 0，不是空集。',
      difficulty: 3
    }
  ],

  'set-relations': [
    {
      id: 'set-relations-1',
      type: 'single',
      stem: '集合 {1,2} 的子集个数为：',
      options: ['2', '3', '4', '5'],
      answer: 'C',
      analysis: '含 n 个元素的集合有 2^n 个子集，2²=4。',
      difficulty: 1
    },
    {
      id: 'set-relations-2',
      type: 'fill',
      stem: '集合 {1,2,3} 的真子集个数为____。',
      answer: '7',
      analysis: '子集 2³=8 个，去掉自身，真子集 7 个。',
      difficulty: 1
    },
    {
      id: 'set-relations-3',
      type: 'judge',
      stem: '空集是任何集合的真子集。',
      answer: '错',
      analysis: '空集是任何非空集合的真子集；空集不是空集自身的真子集。',
      difficulty: 2
    },
    {
      id: 'set-relations-4',
      type: 'single',
      stem: '若 A⊆B，B⊆C，则下列一定成立的是：',
      options: ['A⊆C', 'C⊆A', 'A=C', 'A∩C=∅'],
      answer: 'A',
      analysis: '包含关系具有传递性。',
      difficulty: 1
    },
    {
      id: 'set-relations-5',
      type: 'single',
      stem: '满足 {1}⊆A⊆{1,2,3} 的集合 A 的个数为：',
      options: ['2', '3', '4', '8'],
      answer: 'C',
      analysis: 'A 必含 1，2 和 3 各有“选/不选”两种，共 2²=4 个。',
      difficulty: 3
    }
  ],

  'set-operations': [
    {
      id: 'set-operations-1',
      type: 'single',
      stem: '若 A={1,2}，B={2,3}，则 A∩B=：',
      options: ['{1}', '{2}', '{3}', '{1,2,3}'],
      answer: 'B',
      analysis: '交集取公共元素 2。',
      difficulty: 1
    },
    {
      id: 'set-operations-2',
      type: 'fill',
      stem: '若 A={1,2}，B={2,3}，则 A∪B=____。',
      answer: '{1,2,3}',
      analysis: '并集取所有元素，重复的 2 只写一次。',
      difficulty: 1
    },
    {
      id: 'set-operations-3',
      type: 'single',
      stem: '设 U={1,2,3,4}，A={1,3}，则 ∁U A=：',
      options: ['{1,3}', '{2,4}', '{1,2,3,4}', '∅'],
      answer: 'B',
      analysis: '补集是全集 U 中不属于 A 的元素。',
      difficulty: 1
    },
    {
      id: 'set-operations-4',
      type: 'judge',
      stem: 'A∩B=A 成立的充要条件是 A⊆B。',
      answer: '对',
      analysis: '交集等于 A，说明 A 中元素都在 B 中。',
      difficulty: 2
    },
    {
      id: 'set-operations-5',
      type: 'single',
      stem: '若 A={x|x>1}，B={x|x<3}，则 A∩B=：',
      options: ['{x|x>1}', '{x|x<3}', '{x|1<x<3}', '∅'],
      answer: 'C',
      analysis: '同时满足 x>1 和 x<3。',
      difficulty: 2
    },
    {
      id: 'set-operations-6',
      type: 'multiple',
      stem: '关于集合运算，下列说法正确的是：',
      options: [
        'A∩B⊆A',
        'A⊆A∪B',
        'A∩B=A∪B 对任意集合成立',
        '∁U(A∩B)=(∁U A)∪(∁U B)'
      ],
      answer: 'ABD',
      analysis: '交集是两集合的公共部分，并集包含两集合；C 显然错误；D 是德摩根律。',
      difficulty: 2
    },
    {
      id: 'set-operations-7',
      type: 'fill',
      stem: '设 U={1,2,3,4,5}，A={1,2}，B={2,3}，则 ∁U(A∪B)=____。',
      answer: '{4,5}',
      analysis: 'A∪B={1,2,3}，其补集为 {4,5}。',
      difficulty: 2
    }
  ],

  logic: [
    {
      id: 'logic-1',
      type: 'single',
      stem: '“x>2”是“x>1”的：',
      options: ['充分不必要条件', '必要不充分条件', '充要条件', '既不充分也不必要条件'],
      answer: 'A',
      analysis: 'x>2 能推出 x>1，但 x>1 不一定 x>2。',
      difficulty: 1
    },
    {
      id: 'logic-2',
      type: 'single',
      stem: '“x=1”是“x²=1”的：',
      options: ['充分不必要条件', '必要不充分条件', '充要条件', '既不充分也不必要条件'],
      answer: 'A',
      analysis: 'x=1 推出 x²=1；但 x²=1 还包括 x=−1。',
      difficulty: 2
    },
    {
      id: 'logic-3',
      type: 'judge',
      stem: '命题“∀x∈R，x²≥0”的否定是“∃x∈R，x²<0”。',
      answer: '对',
      analysis: '全称命题的否定：量词改为存在，结论取反。',
      difficulty: 2
    },
    {
      id: 'logic-4',
      type: 'fill',
      stem: '“a=b”是“a²=b²”的____条件。',
      answer: '充分不必要',
      analysis: 'a=b 推出 a²=b²；反之不一定，如 a=1,b=−1。',
      difficulty: 2
    },
    {
      id: 'logic-5',
      type: 'single',
      stem: '命题“∃x∈R，x²+1≤0”的否定是：',
      options: ['∀x∈R，x²+1≤0', '∀x∈R，x²+1>0', '∃x∈R，x²+1>0', '∃x∈R，x²+1≥0'],
      answer: 'B',
      analysis: '存在命题的否定：量词改为全称，结论取反。',
      difficulty: 2
    },
    {
      id: 'logic-6',
      type: 'multiple',
      stem: '下列说法正确的是：',
      options: [
        '“x>1”是“x>0”的充分条件',
        '“x²=1”是“x=1”的必要条件',
        '“a=b”是“a²=b²”的充要条件',
        '“x∈A∩B”是“x∈A”的充分条件'
      ],
      answer: 'ABD',
      analysis: 'C 中 a=b 能推出 a²=b²，但反之不一定，故不是充要条件。',
      difficulty: 2
    }
  ],

  inequality: [
    {
      id: 'inequality-1',
      type: 'single',
      stem: '若 a>b，则下列一定成立的是：',
      options: ['a+c>b+c', 'ac>bc', 'a²>b²', 'a−c>b−d'],
      answer: 'A',
      analysis: '不等式两边同加同一个数，方向不变；乘负数要变号。',
      difficulty: 1
    },
    {
      id: 'inequality-2',
      type: 'judge',
      stem: '若 a>b，c>d，则 a−c>b−d。',
      answer: '错',
      analysis: '同向不等式不能直接相减。',
      difficulty: 2
    },
    {
      id: 'inequality-3',
      type: 'fill',
      stem: '若 a>b，则 a−b____0。',
      answer: '>',
      analysis: '作差法的基本结论。',
      difficulty: 1
    },
    {
      id: 'inequality-4',
      type: 'single',
      stem: '若 a<b<0，则下列正确的是：',
      options: ['a²>b²', 'a²<b²', '1/a<1/b', 'ab<0'],
      answer: 'A',
      analysis: 'a<b<0 时，|a|>|b|，所以 a²>b²。',
      difficulty: 2
    },
    {
      id: 'inequality-5',
      type: 'short',
      stem: '用作差法比较 x²+1 与 2x 的大小。',
      answer: 'x²+1≥2x，当且仅当 x=1 时取等号。',
      analysis: 'x²+1−2x=(x−1)²≥0，所以 x²+1≥2x。',
      difficulty: 2
    }
  ],

  'basic-inequality': [
    {
      id: 'basic-inequality-1',
      type: 'single',
      stem: '若 x>0，则 x+1/x 的最小值为：',
      options: ['1', '2', '3', '4'],
      answer: 'B',
      analysis: 'x+1/x≥2√(x·1/x)=2，当 x=1 时取等号。',
      difficulty: 1
    },
    {
      id: 'basic-inequality-2',
      type: 'fill',
      stem: '若 a>0，b>0，a+b=4，则 ab 的最大值为____。',
      answer: '4',
      analysis: 'ab≤((a+b)/2)²=4，当 a=b=2 时取等号。',
      difficulty: 2
    },
    {
      id: 'basic-inequality-3',
      type: 'judge',
      stem: '基本不等式 a+b≥2√ab 取等号的条件是 a=b。',
      answer: '对',
      analysis: '当且仅当 a=b 时取等号。',
      difficulty: 1
    },
    {
      id: 'basic-inequality-4',
      type: 'short',
      stem: '若 x>0，求 x+4/x 的最小值。',
      answer: '4，当 x=2 时取得。',
      analysis: 'x+4/x≥2√(x·4/x)=4，当 x=4/x 即 x=2 时取等号。',
      difficulty: 2
    },
    {
      id: 'basic-inequality-5',
      type: 'single',
      stem: '若 a>0，b>0，且 1/a+1/b=1，则 a+b 的最小值为：',
      options: ['2', '3', '4', '5'],
      answer: 'C',
      analysis: 'a+b=(a+b)(1/a+1/b)=2+a/b+b/a≥4，当 a=b=2 时取等号。',
      difficulty: 3
    },
    {
      id: 'basic-inequality-6',
      type: 'multiple',
      stem: '关于基本不等式，下列说法正确的是：',
      options: [
        '使用前提是 a>0，b>0',
        '取等号的条件是 a=b',
        'a²+b²≥2ab 对任意实数成立',
        'a+b≥2√ab 对任意实数成立'
      ],
      answer: 'ABC',
      analysis: 'D 中 a,b 可能为负，不能直接用基本不等式。',
      difficulty: 2
    }
  ],

  'quadratic-inequality': [
    {
      id: 'quadratic-inequality-1',
      type: 'single',
      stem: '不等式 x²−3x+2>0 的解集为：',
      options: ['{x|1<x<2}', '{x|x<1 或 x>2}', '{x|x>2}', 'R'],
      answer: 'B',
      analysis: '(x−1)(x−2)>0，大于取两边。',
      difficulty: 1
    },
    {
      id: 'quadratic-inequality-2',
      type: 'fill',
      stem: '不等式 x²−4≤0 的解集为____。',
      answer: '[-2,2]',
      accept: ['[-2,2]', '−2≤x≤2', '{x|−2≤x≤2}'],
      analysis: 'x²≤4，所以 −2≤x≤2。',
      difficulty: 1
    },
    {
      id: 'quadratic-inequality-3',
      type: 'single',
      stem: '不等式 −x²+2x+3>0 的解集为：',
      options: ['{x|−1<x<3}', '{x|x<−1 或 x>3}', '{x|−3<x<1}', '∅'],
      answer: 'A',
      analysis: '两边乘 −1：x²−2x−3<0，即 (x−3)(x+1)<0，得 −1<x<3。',
      difficulty: 2
    },
    {
      id: 'quadratic-inequality-4',
      type: 'judge',
      stem: '若 a>0 且 Δ<0，则 ax²+bx+c>0 对任意实数 x 恒成立。',
      answer: '对',
      analysis: '开口向上且与 x 轴无交点，图像全在 x 轴上方。',
      difficulty: 2
    },
    {
      id: 'quadratic-inequality-5',
      type: 'short',
      stem: '解不等式 x²−5x+6≤0。',
      answer: '2≤x≤3。',
      analysis: '(x−2)(x−3)≤0，小于取中间。',
      difficulty: 1
    },
    {
      id: 'quadratic-inequality-6',
      type: 'multiple',
      stem: '关于一元二次不等式，下列说法正确的是：',
      options: [
        '二次项系数为负时，先化为正再写解集',
        'a>0 且 Δ<0 时，ax²+bx+c>0 恒成立',
        '“大于取两边，小于取中间”适用于 a>0 且有两根的情况',
        '一元二次不等式的解集一定是两个区间'
      ],
      answer: 'ABC',
      analysis: 'D 不一定，可能是一个区间、空集或全体实数。',
      difficulty: 2
    },
    {
      id: 'quadratic-inequality-7',
      type: 'fill',
      stem: '不等式 x²+x−2<0 的解集为____。',
      answer: '−2<x<1',
      accept: ['−2<x<1', '(-2,1)', '{x|−2<x<1}'],
      analysis: '(x+2)(x−1)<0，小于取中间。',
      difficulty: 2
    }
  ],

  'quadratic-function': [
    {
      id: 'quadratic-function-1',
      type: 'single',
      stem: '二次函数 y=x²−4x+3 的顶点坐标为：',
      options: ['(2,−1)', '(−2,−1)', '(2,1)', '(1,0)'],
      answer: 'A',
      analysis: 'y=(x−2)²−1，顶点 (2,−1)。',
      difficulty: 1
    },
    {
      id: 'quadratic-function-2',
      type: 'fill',
      stem: '二次函数 y=−x²+2x 的最大值为____。',
      answer: '1',
      analysis: 'y=−(x−1)²+1，最大值 1。',
      difficulty: 1
    },
    {
      id: 'quadratic-function-3',
      type: 'single',
      stem: '函数 y=x²−2x+3 在 [0,3] 上的最小值为：',
      options: ['0', '1', '2', '3'],
      answer: 'C',
      analysis: 'y=(x−1)²+2，x=1 在区间内，最小值为 2。',
      difficulty: 2
    },
    {
      id: 'quadratic-function-4',
      type: 'short',
      stem: '求函数 y=x²−4x+3 在 [0,3] 上的最大值和最小值。',
      answer: '最大值 3，最小值 −1。',
      analysis: 'y=(x−2)²−1，顶点 x=2 在区间内，最小值 −1；端点 y(0)=3，y(3)=0，最大值 3。',
      difficulty: 3
    },
    {
      id: 'quadratic-function-5',
      type: 'judge',
      stem: '二次函数 y=ax²+bx+c 的对称轴为 x=−b/(2a)。',
      answer: '对',
      analysis: '配方可得对称轴公式。',
      difficulty: 1
    },
    {
      id: 'quadratic-function-6',
      type: 'multiple',
      stem: '关于二次函数 y=ax²+bx+c（a≠0），下列说法正确的是：',
      options: [
        'a>0 时图像开口向上',
        '对称轴为 x=−b/(2a)',
        '顶点纵坐标为 (4ac−b²)/(4a)',
        '图像一定与 x 轴有两个交点'
      ],
      answer: 'ABC',
      analysis: 'D 不一定，判别式可能小于 0 或等于 0。',
      difficulty: 3
    }
  ],

  'function-concept': [
    {
      id: 'function-concept-1',
      type: 'single',
      stem: '函数 f(x)=1/(x−2) 的定义域为：',
      options: ['R', '{x|x≠2}', '{x|x>2}', '{x|x<2}'],
      answer: 'B',
      analysis: '分母不能为 0，所以 x≠2。',
      difficulty: 1
    },
    {
      id: 'function-concept-2',
      type: 'fill',
      stem: '函数 f(x)=√(x−1) 的定义域为____。',
      answer: 'x≥1',
      accept: ['x≥1', '[1,+∞)', '{x|x≥1}'],
      analysis: '偶次根号下被开方数非负。',
      difficulty: 1
    },
    {
      id: 'function-concept-3',
      type: 'judge',
      stem: 'y=x 与 y=x²/x 是同一个函数。',
      answer: '错',
      analysis: '后者定义域为 x≠0，与前者不同。',
      difficulty: 2
    },
    {
      id: 'function-concept-4',
      type: 'single',
      stem: '函数 f(x)=√(x−1)/(x−2) 的定义域为：',
      options: ['x≥1', 'x≥1 且 x≠2', 'x≠2', 'x>2'],
      answer: 'B',
      analysis: '根号要求 x≥1，分母要求 x≠2。',
      difficulty: 2
    },
    {
      id: 'function-concept-5',
      type: 'fill',
      stem: '若 f(x)=2x+1，则 f(3)=____。',
      answer: '7',
      analysis: '代入 x=3，2×3+1=7。',
      difficulty: 1
    },
    {
      id: 'function-concept-6',
      type: 'multiple',
      stem: '关于函数，下列说法正确的是：',
      options: [
        '定义域和对应关系确定后，值域随之确定',
        '两个函数定义域相同，就一定是同一函数',
        'f(x)=x 与 g(x)=x²/x 不是同一函数',
        '函数图像与任意竖直直线最多有一个交点'
      ],
      answer: 'ACD',
      analysis: 'B 还需要对应关系相同。',
      difficulty: 2
    }
  ],

  'function-representation': [
    {
      id: 'function-representation-1',
      type: 'single',
      stem: '设 f(x)=x+1 (x<0)，f(x)=x² (x≥0)，则 f(−1)=：',
      options: ['−1', '0', '1', '2'],
      answer: 'B',
      analysis: '−1<0，用第一段：−1+1=0。',
      difficulty: 1
    },
    {
      id: 'function-representation-2',
      type: 'fill',
      stem: '若 f(x)=2x+1，则 f(f(1))=____。',
      answer: '7',
      analysis: 'f(1)=3，f(3)=7。',
      difficulty: 2
    },
    {
      id: 'function-representation-3',
      type: 'short',
      stem: '已知 f(x+1)=x²+2x，求 f(x)。',
      answer: 'f(x)=x²−1。',
      analysis: '令 t=x+1，则 x=t−1，f(t)=(t−1)²+2(t−1)=t²−1。',
      difficulty: 2
    },
    {
      id: 'function-representation-4',
      type: 'judge',
      stem: '分段函数各段的定义域可以重叠。',
      answer: '错',
      analysis: '分段函数各段定义域应不重不漏，合起来是整個定义域。',
      difficulty: 2
    },
    {
      id: 'function-representation-5',
      type: 'single',
      stem: '函数的图像与任意一条竖直直线 x=a 的交点个数最多为：',
      options: ['0', '1', '2', '无数个'],
      answer: 'B',
      analysis: '函数要求一个自变量对应唯一函数值。',
      difficulty: 1
    }
  ],

  monotonicity: [
    {
      id: 'monotonicity-1',
      type: 'single',
      stem: '函数 f(x)=−2x+1 在 R 上：',
      options: ['单调递增', '单调递减', '先增后减', '不单调'],
      answer: 'B',
      analysis: '一次函数斜率 −2<0，单调递减。',
      difficulty: 1
    },
    {
      id: 'monotonicity-2',
      type: 'fill',
      stem: '函数 f(x)=x² 在 [0,+∞) 上单调____。',
      answer: '递增',
      analysis: '开口向上，对称轴 x=0，右侧递增。',
      difficulty: 1
    },
    {
      id: 'monotonicity-3',
      type: 'judge',
      stem: '函数的两个单调区间可以用并集符号“∪”连接。',
      answer: '错',
      analysis: '单调区间应分开写，不能并。',
      difficulty: 2
    },
    {
      id: 'monotonicity-4',
      type: 'single',
      stem: '函数 f(x)=1/x 在 (0,+∞) 上：',
      options: ['单调递增', '单调递减', '先增后减', '不单调'],
      answer: 'B',
      analysis: 'x 增大时 1/x 减小。',
      difficulty: 2
    },
    {
      id: 'monotonicity-5',
      type: 'short',
      stem: '判断 f(x)=x+1/x 在 (0,1) 上的单调性。',
      answer: '单调递减。',
      analysis: '设 0<x₁<x₂<1，则 f(x₁)−f(x₂)=(x₁−x₂)(1−1/(x₁x₂))>0，所以递减。',
      difficulty: 3
    },
    {
      id: 'monotonicity-6',
      type: 'multiple',
      stem: '关于函数的单调性，下列说法正确的是：',
      options: [
        '增函数的图像从左到右上升',
        '两个单调区间不能直接用并集符号连接',
        '若 f(x) 在 [a,b] 上单调递增，则最小值在 a 处取得',
        '单调函数一定是连续函数'
      ],
      answer: 'ABC',
      analysis: 'D 错误，单调函数不一定连续。',
      difficulty: 2
    }
  ],

  parity: [
    {
      id: 'parity-1',
      type: 'single',
      stem: '函数 f(x)=x³ 是：',
      options: ['奇函数', '偶函数', '既奇又偶', '非奇非偶'],
      answer: 'A',
      analysis: 'f(−x)=(−x)³=−x³=−f(x)。',
      difficulty: 1
    },
    {
      id: 'parity-2',
      type: 'fill',
      stem: '函数 f(x)=x²+1 是____函数。',
      answer: '偶',
      analysis: 'f(−x)=(−x)²+1=x²+1=f(x)。',
      difficulty: 1
    },
    {
      id: 'parity-3',
      type: 'judge',
      stem: '定义域不关于原点对称的函数也可能是奇函数。',
      answer: '错',
      analysis: '奇偶性的前提是定义域关于原点对称。',
      difficulty: 2
    },
    {
      id: 'parity-4',
      type: 'single',
      stem: '函数 f(x)=x³+x 的奇偶性为：',
      options: ['奇函数', '偶函数', '既奇又偶', '非奇非偶'],
      answer: 'A',
      analysis: 'f(−x)=−x³−x=−f(x)。',
      difficulty: 2
    },
    {
      id: 'parity-5',
      type: 'short',
      stem: '判断 f(x)=x²+2x 的奇偶性。',
      answer: '非奇非偶函数。',
      analysis: 'f(−x)=x²−2x，既不等于 f(x)，也不等于 −f(x)。',
      difficulty: 2
    },
    {
      id: 'parity-6',
      type: 'multiple',
      stem: '关于函数的奇偶性，下列说法正确的是：',
      options: [
        '奇函数的图像关于原点对称',
        '偶函数的图像关于 y 轴对称',
        '判断奇偶性前，定义域必须关于原点对称',
        '奇函数一定有 f(0)=0'
      ],
      answer: 'ABC',
      analysis: 'D 只有在 0 属于定义域时才成立。',
      difficulty: 3
    }
  ],

  'power-function': [
    {
      id: 'power-function-1',
      type: 'single',
      stem: '下列函数中是幂函数的是：',
      options: ['y=2x', 'y=x³', 'y=2^x', 'y=log₂x'],
      answer: 'B',
      analysis: '幂函数形如 y=x^α。',
      difficulty: 1
    },
    {
      id: 'power-function-2',
      type: 'fill',
      stem: '幂函数 y=x^α 的图像一定经过点____。',
      answer: '(1,1)',
      analysis: '1^α=1。',
      difficulty: 2
    },
    {
      id: 'power-function-3',
      type: 'judge',
      stem: '函数 y=x^(−1) 在 (0,+∞) 上单调递减。',
      answer: '对',
      analysis: 'y=1/x，在正半轴递减。',
      difficulty: 2
    },
    {
      id: 'power-function-4',
      type: 'single',
      stem: '比较 2^0.3 与 2^0.5 的大小：',
      options: ['2^0.3>2^0.5', '2^0.3<2^0.5', '相等', '无法比较'],
      answer: 'B',
      analysis: 'y=x^0.3 在正半轴递增，2<2.5？这里底数相同为 2，指数越大值越大：0.3<0.5，所以前者小。',
      difficulty: 2
    },
    {
      id: 'power-function-5',
      type: 'single',
      stem: '幂函数 y=x² 在 (0,+∞) 上：',
      options: ['单调递增', '单调递减', '先增后减', '不单调'],
      answer: 'A',
      analysis: '开口向上，对称轴 x=0，右侧递增。',
      difficulty: 1
    }
  ],

  exponential: [
    {
      id: 'exponential-1',
      type: 'fill',
      stem: '2³·2²=____。',
      answer: '32',
      analysis: '同底数幂相乘，指数相加：2⁵=32。',
      difficulty: 1
    },
    {
      id: 'exponential-2',
      type: 'single',
      stem: '函数 y=2^x 在 R 上：',
      options: ['单调递增', '单调递减', '先增后减', '不单调'],
      answer: 'A',
      analysis: '底数 2>1，指数函数单调递增。',
      difficulty: 1
    },
    {
      id: 'exponential-3',
      type: 'judge',
      stem: '函数 y=(1/2)^x 在 R 上单调递减。',
      answer: '对',
      analysis: '底数 0<1/2<1，单调递减。',
      difficulty: 1
    },
    {
      id: 'exponential-4',
      type: 'fill',
      stem: '2⁰+2^(−1)=____。',
      answer: '1.5',
      accept: ['1.5', '3/2'],
      analysis: '2⁰=1，2^(−1)=1/2，和为 3/2。',
      difficulty: 2
    },
    {
      id: 'exponential-5',
      type: 'single',
      stem: '比较 1.7^2.5 与 1.7^3 的大小：',
      options: ['1.7^2.5>1.7^3', '1.7^2.5<1.7^3', '相等', '无法比较'],
      answer: 'B',
      analysis: '底数 1.7>1，指数越大值越大。',
      difficulty: 2
    },
    {
      id: 'exponential-6',
      type: 'multiple',
      stem: '关于指数函数 y=a^x，下列说法正确的是：',
      options: ['a>0 且 a≠1', '图像过定点 (0,1)', 'a>1 时在 R 上单调递增', '值域为 R'],
      answer: 'ABC',
      analysis: '指数函数的值域是 (0,+∞)，不是 R。',
      difficulty: 2
    }
  ],

  logarithm: [
    {
      id: 'logarithm-1',
      type: 'fill',
      stem: 'log₂8=____。',
      answer: '3',
      analysis: '2³=8。',
      difficulty: 1
    },
    {
      id: 'logarithm-2',
      type: 'single',
      stem: 'log₃(1/9)=：',
      options: ['−2', '−1', '1', '2'],
      answer: 'A',
      analysis: '3^(−2)=1/9。',
      difficulty: 2
    },
    {
      id: 'logarithm-3',
      type: 'judge',
      stem: '若 a>0 且 a≠1，M>0，N>0，则 log_a(MN)=log_aM+log_aN。',
      answer: '对',
      analysis: '对数的积法则。',
      difficulty: 1
    },
    {
      id: 'logarithm-4',
      type: 'fill',
      stem: 'log₂4+log₃9=____。',
      answer: '4',
      analysis: 'log₂4=2，log₃9=2，和为 4。',
      difficulty: 2
    },
    {
      id: 'logarithm-5',
      type: 'single',
      stem: '函数 y=log₂x 的定义域为：',
      options: ['R', 'x>0', 'x≥0', 'x≠0'],
      answer: 'B',
      analysis: '对数真数必须大于 0。',
      difficulty: 1
    },
    {
      id: 'logarithm-6',
      type: 'multiple',
      stem: '关于对数运算，下列说法正确的是：',
      options: [
        'log_a1=0',
        'log_a a=1',
        'log_a(MN)=log_aM+log_aN（M,N>0）',
        '真数可以为 0'
      ],
      answer: 'ABC',
      analysis: '真数必须大于 0，不能为 0。',
      difficulty: 2
    }
  ],

  'function-application': [
    {
      id: 'function-application-1',
      type: 'single',
      stem: '函数 f(x) 的零点是指：',
      options: ['点 (0,0)', '使 f(x)=0 的 x', '函数的最小值', '函数图像与 y 轴交点'],
      answer: 'B',
      analysis: '零点是一个数，不是点。',
      difficulty: 1
    },
    {
      id: 'function-application-2',
      type: 'judge',
      stem: '若 f(x) 在 [a,b] 上连续，且 f(a)f(b)<0，则 f(x) 在 (a,b) 内至少有一个零点。',
      answer: '对',
      analysis: '零点存在定理。',
      difficulty: 2
    },
    {
      id: 'function-application-3',
      type: 'fill',
      stem: 'f(x)=x³+x−1，则 f(0)f(1)____0。',
      answer: '<',
      analysis: 'f(0)=−1，f(1)=1，乘积为 −1<0。',
      difficulty: 2
    },
    {
      id: 'function-application-4',
      type: 'single',
      stem: '用二分法求函数零点，第一步通常是：',
      options: ['取区间中点', '取左端点', '取右端点', '求导数'],
      answer: 'A',
      analysis: '二分法通过不断取中点缩小区间。',
      difficulty: 1
    },
    {
      id: 'function-application-5',
      type: 'short',
      stem: '判断 f(x)=x³+x−1 在 (0,1) 内是否有零点。',
      answer: '有零点。',
      analysis: 'f(0)=−1<0，f(1)=1>0，且函数连续，由零点存在定理可知 (0,1) 内至少有一个零点。',
      difficulty: 2
    },
    {
      id: 'function-application-6',
      type: 'multiple',
      stem: '关于函数零点，下列说法正确的是：',
      options: [
        '零点是数，不是点',
        '若 f(x) 在 [a,b] 上连续且 f(a)f(b)<0，则 (a,b) 内至少有一个零点',
        '函数的零点个数一定等于对应方程实数解的个数',
        '二分法可以求出任意函数的全部零点'
      ],
      answer: 'ABC',
      analysis: 'D 错误，二分法只能逐步逼近某个零点，且需要满足条件。',
      difficulty: 3
    }
  ],

  'angle-radian': [
    {
      id: 'angle-radian-1',
      type: 'fill',
      stem: '60°=____ rad。',
      answer: 'π/3',
      analysis: '60×π/180=π/3。',
      difficulty: 1
    },
    {
      id: 'angle-radian-2',
      type: 'single',
      stem: '下列角中与 30° 终边相同的是：',
      options: ['330°', '390°', '−30°', '150°'],
      answer: 'B',
      analysis: '30°+360°=390°。',
      difficulty: 1
    },
    {
      id: 'angle-radian-3',
      type: 'fill',
      stem: '半径 r=1，弧长 l=2，则圆心角弧度数为____。',
      answer: '2',
      analysis: '|α|=l/r=2。',
      difficulty: 2
    },
    {
      id: 'angle-radian-4',
      type: 'single',
      stem: '210° 是第几象限角？',
      options: ['第一象限', '第二象限', '第三象限', '第四象限'],
      answer: 'C',
      analysis: '180°<210°<270°，第三象限。',
      difficulty: 2
    },
    {
      id: 'angle-radian-5',
      type: 'judge',
      stem: '1 弧度约等于 57.3°。',
      answer: '对',
      analysis: '1 rad=(180/π)°≈57.3°。',
      difficulty: 1
    }
  ],

  'trig-concept': [
    {
      id: 'trig-concept-1',
      type: 'fill',
      stem: 'sin(π/2)=____。',
      answer: '1',
      analysis: '单位圆上 π/2 对应点 (0,1)。',
      difficulty: 1
    },
    {
      id: 'trig-concept-2',
      type: 'single',
      stem: '若 α 在第二象限，则 sinα 的符号为：',
      options: ['正', '负', '零', '无法确定'],
      answer: 'A',
      analysis: '第二象限正弦为正。',
      difficulty: 1
    },
    {
      id: 'trig-concept-3',
      type: 'judge',
      stem: 'sin²α+cos²α=1 对任意角 α 都成立。',
      answer: '对',
      analysis: '同角三角函数基本关系。',
      difficulty: 1
    },
    {
      id: 'trig-concept-4',
      type: 'short',
      stem: '已知 sinα=3/5，且 α 在第二象限，求 cosα。',
      answer: 'cosα=−4/5。',
      analysis: 'cos²α=1−9/25=16/25，第二象限余弦为负，故 cosα=−4/5。',
      difficulty: 2
    },
    {
      id: 'trig-concept-5',
      type: 'single',
      stem: 'tanα=sinα/cosα 成立的条件是：',
      options: ['sinα≠0', 'cosα≠0', 'α≠0', 'α为锐角'],
      answer: 'B',
      analysis: '分母 cosα 不能为 0。',
      difficulty: 2
    },
    {
      id: 'trig-concept-6',
      type: 'multiple',
      stem: '关于三角函数，下列说法正确的是：',
      options: [
        'sin²α+cos²α=1',
        'tanα=sinα/cosα 对任意角 α 成立',
        '第一象限内 sinα、cosα、tanα 都为正',
        'sin(π−α)=sinα'
      ],
      answer: 'ACD',
      analysis: 'B 需要 cosα≠0，不能对任意角成立。',
      difficulty: 2
    }
  ],

  induction: [
    {
      id: 'induction-1',
      type: 'fill',
      stem: 'sin(π+π/6)=____。',
      answer: '−1/2',
      analysis: 'sin(π+θ)=−sinθ，所以为 −1/2。',
      difficulty: 2
    },
    {
      id: 'induction-2',
      type: 'single',
      stem: 'cos(π−α)=：',
      options: ['cosα', '−cosα', 'sinα', '−sinα'],
      answer: 'B',
      analysis: '公式四：cos(π−α)=−cosα。',
      difficulty: 1
    },
    {
      id: 'induction-3',
      type: 'judge',
      stem: 'sin(−α)=−sinα。',
      answer: '对',
      analysis: '正弦为奇函数。',
      difficulty: 1
    },
    {
      id: 'induction-4',
      type: 'fill',
      stem: 'sin(7π/6)=____。',
      answer: '−1/2',
      analysis: 'sin(π+π/6)=−sin(π/6)=−1/2。',
      difficulty: 2
    },
    {
      id: 'induction-5',
      type: 'single',
      stem: '诱导公式的记忆口诀是：',
      options: ['奇变偶不变，符号看象限', '左加右减', '同增异减', '大于取两边'],
      answer: 'A',
      analysis: '这是诱导公式的常用口诀。',
      difficulty: 1
    }
  ],

  'trig-graph': [
    {
      id: 'trig-graph-1',
      type: 'single',
      stem: '函数 y=sinx 的最小正周期为：',
      options: ['π/2', 'π', '2π', '4π'],
      answer: 'C',
      analysis: '正弦函数周期 2π。',
      difficulty: 1
    },
    {
      id: 'trig-graph-2',
      type: 'fill',
      stem: '函数 y=2sinx+1 的最大值为____。',
      answer: '3',
      analysis: 'sinx∈[−1,1]，最大值 2×1+1=3。',
      difficulty: 2
    },
    {
      id: 'trig-graph-3',
      type: 'judge',
      stem: '函数 y=cosx 是偶函数。',
      answer: '对',
      analysis: 'cos(−x)=cosx。',
      difficulty: 1
    },
    {
      id: 'trig-graph-4',
      type: 'single',
      stem: '函数 y=tanx 的最小正周期为：',
      options: ['π/2', 'π', '2π', '4π'],
      answer: 'B',
      analysis: '正切函数周期 π。',
      difficulty: 1
    },
    {
      id: 'trig-graph-5',
      type: 'single',
      stem: '函数 y=sinx 在 [−π/2,π/2] 上：',
      options: ['单调递增', '单调递减', '先增后减', '不单调'],
      answer: 'A',
      analysis: '正弦在 [−π/2,π/2] 上递增。',
      difficulty: 2
    },
    {
      id: 'trig-graph-6',
      type: 'multiple',
      stem: '关于三角函数的图像与性质，下列说法正确的是：',
      options: [
        'y=sinx 的最小正周期为 2π',
        'y=cosx 是偶函数',
        'y=tanx 的最小正周期为 π',
        'y=sinx 在 R 上单调递增'
      ],
      answer: 'ABC',
      analysis: 'D 错误，正弦函数在 R 上不是单调函数。',
      difficulty: 2
    }
  ],

  'trig-transform': [
    {
      id: 'trig-transform-1',
      type: 'fill',
      stem: '函数 y=3sin(2x+π/6) 的振幅为____。',
      answer: '3',
      analysis: '振幅为 A=3。',
      difficulty: 1
    },
    {
      id: 'trig-transform-2',
      type: 'fill',
      stem: '函数 y=3sin(2x+π/6) 的周期为____。',
      answer: 'π',
      analysis: 'T=2π/ω=2π/2=π。',
      difficulty: 2
    },
    {
      id: 'trig-transform-3',
      type: 'single',
      stem: '由 y=sinx 得到 y=sin2x，横坐标应：',
      options: ['伸长为原来的 2 倍', '缩短为原来的 1/2', '不变', '无法确定'],
      answer: 'B',
      analysis: 'ω=2，横坐标缩短为原来的 1/2。',
      difficulty: 2
    },
    {
      id: 'trig-transform-4',
      type: 'judge',
      stem: '先伸缩后平移时，平移量要除以 ω。',
      answer: '对',
      analysis: '先横向伸缩会改变平移量。',
      difficulty: 3
    },
    {
      id: 'trig-transform-5',
      type: 'single',
      stem: '函数 y=Asin(ωx+φ)（A>0）的最大值为：',
      options: ['A', '−A', '1', 'ω'],
      answer: 'A',
      analysis: '正弦的最大值为 1，所以整体最大值为 A。',
      difficulty: 1
    },
    {
      id: 'trig-transform-6',
      type: 'multiple',
      stem: '关于函数 y=Asin(ωx+φ)（A>0，ω>0），下列说法正确的是：',
      options: [
        '振幅为 A',
        '最小正周期为 2π/ω',
        '初相为 φ',
        '图像一定经过原点'
      ],
      answer: 'ABC',
      analysis: 'D 不一定，只有 φ=kπ 时才经过原点。',
      difficulty: 3
    }
  ]
}

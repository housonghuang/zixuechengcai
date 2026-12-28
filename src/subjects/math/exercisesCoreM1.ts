import type { Exercise } from '../../core/types'

/** 第一章 集合与常用逻辑用语：重点题型配套练习 */
export const exercisesCoreM1: Record<string, Exercise[]> = {
  sets: [
    {
      id: 'sets-e1',
      type: 'single',
      stem: '下列各组对象中，能构成集合的是：',
      options: ['A. 接近 0 的实数', 'B. 某班身高较高的同学', 'C. 某班数学成绩优秀的同学', 'D. 所有小于 5 的正整数'],
      answer: 'D',
      analysis: '集合元素必须具有确定性。A、B、C 的标准都不明确，无法判断某个对象是否属于；D 中元素为 1,2,3,4，确定且互异。',
      source: '集合概念·确定性',
      difficulty: 1,
      tags: ['重点题型', '集合概念']
    },
    {
      id: 'sets-e2',
      type: 'single',
      stem: '已知集合 A={1, a²−a, a}，若 2∈A，则实数 a 的值是：',
      options: ['A. −1', 'B. 2', 'C. −1 或 2', 'D. 0'],
      answer: 'A',
      analysis: '若 a=2，则 a²−a=2，集合出现重复元素 2，违背互异性，舍去；若 a²−a=2，解得 a=2 或 a=−1，a=2 已舍去。a=−1 时 A={1,2,−1}，符合要求。',
      source: '元素互异性·高考常考',
      difficulty: 2,
      tags: ['重点题型', '元素互异性']
    },
    {
      id: 'sets-e3',
      type: 'fill',
      stem: '用列举法表示集合 {x∈Z | |x|≤2}=____。',
      answer: '{−2,−1,0,1,2}',
      accept: ['{-2,-1,0,1,2}', '−2,−1,0,1,2', '-2,-1,0,1,2'],
      analysis: '绝对值不大于 2 的整数有 −2,−1,0,1,2，共 5 个，注意不要漏掉 0 和负整数。',
      source: '描述法转列举法',
      difficulty: 1,
      tags: ['重点题型', '集合表示']
    },
    {
      id: 'sets-e4',
      type: 'multiple',
      stem: '下列关系中正确的有：',
      options: ['A. 0∈N', 'B. ∅⊆{0}', 'C. {0}∈{0,1}', 'D. {1,2}={2,1}'],
      answer: 'ABD',
      analysis: 'A 中 0 是自然数，正确；B 空集是任何集合的子集，正确；C 中 {0} 是 {0,1} 的子集而不是元素，错误；D 集合元素无序，正确。',
      source: '元素与集合、集合相等',
      difficulty: 1,
      tags: ['重点题型', '集合关系']
    }
  ],

  'set-relations': [
    {
      id: 'set-relations-e1',
      type: 'single',
      stem: '集合 A={1,2,3} 的真子集个数为：',
      options: ['A. 6', 'B. 7', 'C. 8', 'D. 9'],
      answer: 'B',
      analysis: 'A 含 3 个元素，子集有 2³=8 个，真子集需去掉集合本身，共 8−1=7 个。',
      source: '子集个数公式',
      difficulty: 1,
      tags: ['重点题型', '子集个数']
    },
    {
      id: 'set-relations-e2',
      type: 'single',
      stem: '满足 {1}⊆A⊆{1,2,3} 的集合 A 的个数为：',
      options: ['A. 2', 'B. 3', 'C. 4', 'D. 8'],
      answer: 'C',
      analysis: 'A 必须含元素 1，其余元素可从 {2,3} 中任选，相当于求 {2,3} 的子集个数，共 2²=4 个。',
      source: '限定条件下的子集个数',
      difficulty: 2,
      tags: ['重点题型', '子集个数']
    },
    {
      id: 'set-relations-e3',
      type: 'fill',
      stem: '已知 A={x|x²−3x+2=0}，B={x|ax−2=0}，若 B⊆A，则实数 a 的取值集合为____。',
      answer: '{0,1,2}',
      accept: ['{0,1,2}', '0,1,2', '{1,2,0}'],
      analysis: 'A={1,2}。当 a=0 时 B=∅，满足 B⊆A；当 a≠0 时 B={2/a}，由 2/a∈{1,2} 得 a=2 或 a=1。故 a 的取值集合为 {0,1,2}。',
      source: '含参包含关系·空集讨论',
      difficulty: 2,
      tags: ['重点题型', '空集讨论']
    },
    {
      id: 'set-relations-e4',
      type: 'single',
      stem: '已知 A={x|−1<x≤3}，B={x|m≤x≤m+2}，若 B⊆A，则实数 m 的取值范围是：',
      options: ['A. −1<m≤1', 'B. −1≤m≤1', 'C. −1<m<1', 'D. m≤1'],
      answer: 'A',
      analysis: 'B 非空且长度为 2。由 B⊆A 得 m>−1 且 m+2≤3，解得 −1<m≤1；端点 m=1 时 B=[1,3]⊆(−1,3]，可取等号。',
      source: '区间包含·端点检验',
      difficulty: 2,
      tags: ['重点题型', '集合包含关系']
    }
  ],

  'set-operations': [
    {
      id: 'set-operations-e1',
      type: 'single',
      stem: '设全集 U=R，集合 A={x|x²−x−2<0}，则 ∁_U A=：',
      options: ['A. {x|x<−1 或 x>2}', 'B. {x|x≤−1 或 x≥2}', 'C. {x|−1<x<2}', 'D. {x|x≤−1 或 x>2}'],
      answer: 'B',
      analysis: 'x²−x−2=(x−2)(x+1)<0，得 A=(−1,2)，所以 ∁_U A=(−∞,−1]∪[2,+∞)，即 x≤−1 或 x≥2。',
      source: '补集运算·一元二次不等式',
      difficulty: 2,
      tags: ['重点题型', '集合运算']
    },
    {
      id: 'set-operations-e2',
      type: 'single',
      stem: '已知集合 A={1,2,3}，B={2,3,4}，则 A∩B 的子集个数为：',
      options: ['A. 2', 'B. 4', 'C. 8', 'D. 16'],
      answer: 'B',
      analysis: 'A∩B={2,3}，含 2 个元素，子集个数为 2²=4。',
      source: '交集与子集个数',
      difficulty: 1,
      tags: ['重点题型', '集合运算']
    },
    {
      id: 'set-operations-e3',
      type: 'fill',
      stem: '某班共有 40 人，参加数学竞赛的有 25 人，参加物理竞赛的有 20 人，两项都不参加的有 5 人，则两项都参加的人数为____。',
      answer: '10',
      analysis: '设两项都参加的有 x 人。至少参加一项的有 40−5=35 人，由容斥原理 25+20−x=35，解得 x=10。',
      source: '容斥原理·实际计数',
      difficulty: 2,
      tags: ['重点题型', '容斥原理']
    },
    {
      id: 'set-operations-e4',
      type: 'multiple',
      stem: '已知 A={x|x<−1 或 x>2}，B={x|a≤x≤a+1}，若 A∩B=∅，则实数 a 的值可以是：',
      options: ['A. −2', 'B. −1', 'C. 0', 'D. 2'],
      answer: 'BC',
      analysis: 'A∩B=∅ 等价于 B⊆∁_R A=[−1,2]，所以 a≥−1 且 a+1≤2，即 −1≤a≤1。选项中 −1 和 0 符合。',
      source: '运算转包含·端点检验',
      difficulty: 2,
      tags: ['重点题型', '集合运算']
    }
  ],

  logic: [
    {
      id: 'logic-e1',
      type: 'single',
      stem: '“x²=1”是“x=1”的：',
      options: ['A. 充分不必要条件', 'B. 必要不充分条件', 'C. 充要条件', 'D. 既不充分也不必要条件'],
      answer: 'B',
      analysis: 'x²=1 解得 x=±1，所以 x=1 能推出 x²=1，但 x²=1 不一定有 x=1（如 x=−1）。故“x²=1”是“x=1”的必要不充分条件。',
      source: '充分必要条件判断',
      difficulty: 2,
      tags: ['重点题型', '充分条件', '必要条件']
    },
    {
      id: 'logic-e2',
      type: 'single',
      stem: '命题“∀x∈R，x²+x+1>0”的否定是：',
      options: ['A. ∀x∈R，x²+x+1≤0', 'B. ∃x∈R，x²+x+1≤0', 'C. ∃x∈R，x²+x+1>0', 'D. ∀x∈R，x²+x+1<0'],
      answer: 'B',
      analysis: '全称命题的否定：改量词“∀”为“∃”，同时否定结论“>0”为“≤0”，范围不变。',
      source: '全称命题的否定',
      difficulty: 1,
      tags: ['重点题型', '全称量词']
    },
    {
      id: 'logic-e3',
      type: 'fill',
      stem: '若“x∈[1,3]”是“x∈[a,a+3]”的充分不必要条件，则实数 a 的取值范围是____。',
      answer: '0≤a≤1',
      accept: ['[0,1]', '0≤a≤1', '0⩽a⩽1'],
      analysis: '对应集合 A=[1,3]，B=[a,a+3]。A⊊B 需 a≤1 且 a+3≥3，得 0≤a≤1；因 B 长度为 3、A 长度为 2，不会相等，故均满足充分不必要。',
      source: '充分不必要条件求参数',
      difficulty: 2,
      tags: ['重点题型', '充分条件']
    },
    {
      id: 'logic-e4',
      type: 'fill',
      stem: '若命题“∃x∈[1,2]，x²−a≤0”为真命题，则实数 a 的取值范围是____。',
      answer: 'a≥1',
      accept: ['a≥1', '[1,+∞)', 'a⩾1'],
      analysis: '存在 x∈[1,2] 使 a≥x² 成立，只需 a≥(x²)min。当 x∈[1,2] 时 x² 的最小值为 1，所以 a≥1。',
      source: '存在性命题求参数',
      difficulty: 2,
      tags: ['重点题型', '存在量词']
    }
  ],

  'set-parameter': [
    {
      id: 'set-parameter-e1',
      type: 'single',
      stem: '已知 A={x|−1≤x≤3}，B={x|m−1≤x≤2m+1}，若 B⊆A，则实数 m 的取值范围是：',
      options: ['A. m<−2', 'B. 0≤m≤1', 'C. m<−2 或 0≤m≤1', 'D. −2≤m≤1'],
      answer: 'C',
      analysis: '当 B=∅ 时，m−1>2m+1，得 m<−2，满足；当 B≠∅ 时，m≥−2，需 m−1≥−1 且 2m+1≤3，得 0≤m≤1。取并集得 m<−2 或 0≤m≤1。',
      source: '含空集讨论的包含关系',
      difficulty: 2,
      tags: ['重点题型', '空集讨论']
    },
    {
      id: 'set-parameter-e2',
      type: 'single',
      stem: '已知 A={x|x²−4=0}，B={x|ax−2=0}，若 A∪B=A，则实数 a 的取值集合为：',
      options: ['A. {1,−1}', 'B. {0,1,−1}', 'C. {1}', 'D. {0}'],
      answer: 'B',
      analysis: 'A={−2,2}，A∪B=A 等价于 B⊆A。a=0 时 B=∅，满足；a≠0 时 B={2/a}，由 2/a=2 或 −2 得 a=1 或 −1。故取值集合为 {0,1,−1}。',
      source: '并集转包含·分类讨论',
      difficulty: 2,
      tags: ['重点题型', '集合包含关系']
    },
    {
      id: 'set-parameter-e3',
      type: 'multiple',
      stem: '已知 A={x|−2≤x≤2}，B={x|a≤x≤a+1}，若 A∩B≠∅，则实数 a 的值可以是：',
      options: ['A. −2', 'B. −1', 'C. 1', 'D. 3'],
      answer: 'ABC',
      analysis: 'B 非空且长度为 1。A∩B≠∅ 需 a≤2 且 a+1≥−2，即 −3≤a≤2。选项中 −2、−1、1 符合，3 不符合。',
      source: '交集非空求参数',
      difficulty: 2,
      tags: ['重点题型', '集合运算']
    },
    {
      id: 'set-parameter-e4',
      type: 'fill',
      stem: '已知集合 A={x|x²−5x+6=0}，B={x|mx−1=0}，若 B⊆A，则实数 m 的取值集合为____。',
      answer: '{0,1/2,1/3}',
      accept: ['{0,1/2,1/3}', '0,1/2,1/3', '{0,1/3,1/2}', '{0,2/4,1/3}'],
      analysis: 'A={2,3}。m=0 时 B=∅，满足；m≠0 时 B={1/m}，由 1/m=2 或 3 得 m=1/2 或 1/3。故取值集合为 {0,1/2,1/3}。',
      source: '一次方程根集与包含关系',
      difficulty: 2,
      tags: ['重点题型', '空集讨论']
    }
  ]
}

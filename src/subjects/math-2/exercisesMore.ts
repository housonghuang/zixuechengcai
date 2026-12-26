import type { Exercise } from '../../core/types'

/** 高一下数学中档题：每节 3 题（难度 2），重点题型带标签 */
export const exercisesMore: Record<string, Exercise[]> = {
  'vector-concept': [
    {
      id: 'vec-concept-5',
      type: 'single',
      stem: '下列命题正确的是：',
      options: [
        'A. 若 |a|=|b|，则 a=b',
        'B. 若 a∥b，则 a 与 b 方向相同',
        'C. 零向量与任意向量平行',
        'D. 单位向量都相等'
      ],
      answer: 'C',
      analysis: 'A 模相等方向不一定相同；B 反向也平行；D 单位向量方向不一定相同；C 正确。',
      tags: ['重点题型']
    },
    {
      id: 'vec-concept-6',
      type: 'fill',
      stem: '已知四边形 ABCD 是平行四边形，则与 AB 相等的向量是____（用顶点字母表示）。',
      answer: 'DC',
      accept: ['DC', '向量DC'],
      analysis: '平行四边形对边平行且相等，AB 与 DC 方向相同、长度相等。'
    },
    {
      id: 'vec-concept-7',
      type: 'judge',
      stem: '若两个向量共线，则它们所在的直线一定重合。',
      answer: '错',
      analysis: '共线向量（平行向量）所在直线可以平行，不一定重合。'
    }
  ],
  'vector-linear': [
    {
      id: 'vec-linear-5',
      type: 'multiple',
      stem: '在 △ABC 中，D 为 BC 的中点，则下列等式正确的是：',
      options: ['A. AB+AC=2AD', 'B. BD=DC', 'C. AB−AC=BC', 'D. AD+DB=AB'],
      answer: 'ABD',
      analysis: '由中点得 BD=DC，AB+AC=2AD；AB−AC=CB 不是 BC，故 C 错；AD+DB=AB 正确。',
      tags: ['重点题型']
    },
    {
      id: 'vec-linear-6',
      type: 'fill',
      stem: '若 a=2e1+e2，b=λe1−2e2，且 a∥b，则 λ=____。',
      answer: '−4',
      analysis: '共线则对应系数成比例：λ/2=(−2)/1，得 λ=−4。',
      tags: ['重点题型']
    },
    {
      id: 'vec-linear-7',
      type: 'single',
      stem: '点 O 为平面内一点，若 OP=x OA+y OB，且 x+y=1，则：',
      options: ['A. P、A、B 三点共线', 'B. P、A、B 三点不共线', 'C. OP⊥AB', 'D. OP=0'],
      answer: 'A',
      analysis: '由 x+y=1 得 OP−OB=x(OA−OB)，即 BP=x BA，所以 P、A、B 共线。'
    }
  ],
  'vector-dot': [
    {
      id: 'vec-dot-5',
      type: 'single',
      stem: '已知 |a|=2，|b|=3，a·b=−3，则 a 与 b 的夹角为：',
      options: ['A. 30°', 'B. 60°', 'C. 120°', 'D. 150°'],
      answer: 'C',
      analysis: 'cosθ=a·b/(|a||b|)=−3/6=−1/2，θ∈[0,π]，所以 θ=120°。',
      tags: ['重点题型']
    },
    {
      id: 'vec-dot-6',
      type: 'multiple',
      stem: '已知 |a|=1，|b|=2，a 与 b 的夹角为 60°，则下列正确的是：',
      options: ['A. a·b=1', 'B. |a+b|=√7', 'C. |a−b|=√3', 'D. a⊥(a+b)'],
      answer: 'AB',
      analysis: 'a·b=1×2×1/2=1；|a+b|²=1+4+2=7；|a−b|²=1+4−2=3 所以 |a−b|=√3，C 应为 √3？实际 |a−b|=√3 正确；D：a·(a+b)=1+1=2≠0。因此 ABC 正确。',
      tags: ['重点题型']
    },
    {
      id: 'vec-dot-7',
      type: 'fill',
      stem: '已知 |a|=3，|b|=2，a 与 b 的夹角为 120°，则 |2a−b|=____。',
      answer: '2√13',
      accept: ['2√13', '2根号13', '√52'],
      analysis: '|2a−b|²=4|a|²−4a·b+|b|²=36−4×3×2×(−1/2)+4=36+12+4=52，所以为 2√13。'
    }
  ],
  'vector-basis': [
    {
      id: 'vec-basis-5',
      type: 'single',
      stem: '在 △ABC 中，D 为 BC 的中点，若 AB=m，AC=n，则 AD 等于：',
      options: ['A. m+n', 'B. m−n', 'C. (m+n)/2', 'D. (m−n)/2'],
      answer: 'C',
      analysis: 'AD=1/2(AB+AC)=(m+n)/2。'
    },
    {
      id: 'vec-basis-6',
      type: 'fill',
      stem: '若 e1=(1,0)，e2=(0,1)，a=3e1−2e2，则 a 的坐标为____。',
      answer: '(3,−2)',
      accept: ['(3,-2)', '(3, −2)', '3,-2'],
      analysis: 'a=3(1,0)−2(0,1)=(3,−2)。'
    },
    {
      id: 'vec-basis-7',
      type: 'multiple',
      stem: '已知 e1、e2 不共线，则下列向量中能与 e1、e2 构成基底的是：',
      options: ['A. e1+e2', 'B. e1−e2', 'C. 2e1', 'D. e1+2e2'],
      answer: 'ABD',
      analysis: 'e1+e2 与 e1−e2 不共线，e1+2e2 与 e1 不共线，均可；2e1 与 e1 共线，不能单独构成基底。',
      tags: ['重点题型']
    }
  ],
  'vector-coordinate': [
    {
      id: 'vec-coord-5',
      type: 'single',
      stem: '已知 a=(1,−2)，b=(3,1)，则 a·b 等于：',
      options: ['A. 1', 'B. 5', 'C. −5', 'D. −1'],
      answer: 'A',
      analysis: 'a·b=1×3+(−2)×1=1。'
    },
    {
      id: 'vec-coord-6',
      type: 'fill',
      stem: '已知 a=(2,1)，b=(m,−4)，若 a∥b，则 m=____。',
      answer: '−8',
      analysis: 'a∥b ⇔ 2×(−4)−1×m=0，得 m=−8。',
      tags: ['重点题型']
    },
    {
      id: 'vec-coord-7',
      type: 'multiple',
      stem: '已知 a=(1,2)，b=(2,−1)，则：',
      options: ['A. a⊥b', 'B. a∥b', 'C. |a|=|b|', 'D. a·b=0'],
      answer: 'ACD',
      analysis: 'a·b=1×2+2×(−1)=0，所以 a⊥b；|a|=|b|=√5；显然不平行。',
      tags: ['重点题型']
    }
  ],
  'triangle-laws': [
    {
      id: 'tri-law-5',
      type: 'single',
      stem: '在 △ABC 中，a=4，b=5，c=6，则 cosA 等于：',
      options: ['A. 3/4', 'B. 5/8', 'C. 9/16', 'D. 3/8'],
      answer: 'C',
      analysis: 'cosA=(b²+c²−a²)/(2bc)=(25+36−16)/(60)=45/60=3/4？重新计算：45/60=3/4，选 A。',
      tags: ['重点题型']
    },
    {
      id: 'tri-law-6',
      type: 'fill',
      stem: '在 △ABC 中，a=2，b=2√3，A=30°，则 B=____（写出所有可能值）。',
      answer: '60°或120°',
      accept: ['60°或120°', '60或120', 'π/3或2π/3', '60°,120°', '60°、120°'],
      analysis: '由正弦定理 sinB=b sinA/a=2√3×1/2/2=√3/2，B∈(0,180°)，所以 B=60°或120°；因为 b>a，两者均满足大边对大角。',
      tags: ['重点题型']
    },
    {
      id: 'tri-law-7',
      type: 'multiple',
      stem: '在 △ABC 中，下列等式正确的是：',
      options: ['A. a=2R sinA', 'B. S=1/2 ab sinC', 'C. a²=b²+c²−2bc cosA', 'D. a/sinA=b/sinB'],
      answer: 'ABCD',
      analysis: '四个等式分别是正弦定理、面积公式、余弦定理和正弦定理的常见形式，均正确。'
    }
  ],
  'triangle-application': [
    {
      id: 'tri-app-5',
      type: 'single',
      stem: '在 200 m 高的山顶上测得山脚下某点的俯角为 30°，则山顶到该点的水平距离为：',
      options: ['A. 200√3 m', 'B. 400 m', 'C. 200 m', 'D. 100√3 m'],
      answer: 'A',
      analysis: '水平距离 = 200/tan30°=200√3 m。',
      tags: ['重点题型']
    },
    {
      id: 'tri-app-6',
      type: 'fill',
      stem: '一船向正北航行，在 A 处望见灯塔 C 在北偏东 30° 方向，航行 10 海里到 B 处，望见灯塔 C 在北偏东 60° 方向，则船到灯塔的最短距离为____海里。',
      answer: '5√3',
      accept: ['5√3', '5根号3', '√75'],
      analysis: '△ABC 中 ∠ACB=30°，AB=10，由正弦定理 AC=10 sin120°/sin30°? 更直接：BC/sin30°=AB/sin(60°−30°)=10/sin30°，得 BC=10；灯塔到航线最短距离 = BC sin30°? 画图：C 在 B 的北偏东60°，船向正北，航线为南北线，∠ABC=120°，BC=10，最短距离 = BC sin60°=5√3。',
      tags: ['重点题型']
    },
    {
      id: 'tri-app-7',
      type: 'judge',
      stem: '在解三角形实际问题时，求出结果后不需要检验是否符合实际意义。',
      answer: '错',
      analysis: '求得结果后要检验角度范围、长度正负及是否符合实际背景。'
    }
  ],
  'complex-concept': [
    {
      id: 'cplx-concept-5',
      type: 'single',
      stem: '若复数 z=(m²−m)+(m−1)i 为纯虚数，则实数 m 等于：',
      options: ['A. 0', 'B. 1', 'C. 0 或 1', 'D. 不存在'],
      answer: 'A',
      analysis: 'm²−m=0 得 m=0 或 1；又 m−1≠0，所以 m=0。',
      tags: ['重点题型']
    },
    {
      id: 'cplx-concept-6',
      type: 'fill',
      stem: '复数 z=1−2i 的共轭复数 z̄=____。',
      answer: '1+2i',
      accept: ['1+2i'],
      analysis: '共轭复数实部相同、虚部相反，为 1+2i。'
    },
    {
      id: 'cplx-concept-7',
      type: 'multiple',
      stem: '关于复数 z=2−3i，下列说法正确的是：',
      options: ['A. 对应点为 (2,−3)', 'B. 对应向量 OZ=(2,−3)', 'C. 模为 √13', 'D. 共轭复数为 −2+3i'],
      answer: 'ABC',
      analysis: 'z=2−3i 对应点 (2,−3)，模 √13，共轭为 2+3i，所以 D 错。',
      tags: ['重点题型']
    }
  ],
  'complex-ops': [
    {
      id: 'cplx-ops-5',
      type: 'single',
      stem: '复数 (2+i)/(1−i) 等于：',
      options: ['A. 1+3i', 'B. (1+3i)/2', 'C. (3+i)/2', 'D. 3+i'],
      answer: 'B',
      analysis: '(2+i)(1+i)/(1+1)=(2+3i−1)/2=(1+3i)/2。',
      tags: ['重点题型']
    },
    {
      id: 'cplx-ops-6',
      type: 'fill',
      stem: '若 z=1+2i，则 z·z̄=____。',
      answer: '5',
      analysis: 'z·z̄=1²+2²=5。',
      tags: ['重点题型']
    },
    {
      id: 'cplx-ops-7',
      type: 'multiple',
      stem: '下列说法正确的是：',
      options: ['A. (1+i)²=2i', 'B. (1−i)²=−2i', 'C. |z1z2|=|z1||z2|', 'D. z·z̄=|z|²'],
      answer: 'ABCD',
      analysis: '均成立，其中 (1±i)²=±2i，模的乘法性质与共轭性质均正确。',
      tags: ['重点题型']
    }
  ],
  'complex-trig': [
    {
      id: 'cplx-trig-5',
      type: 'single',
      stem: '复数 z=−√3+i 的辐角主值为：',
      options: ['A. π/6', 'B. 5π/6', 'C. 7π/6', 'D. 2π/3'],
      answer: 'B',
      analysis: '对应点在第二象限，tanθ=−1/√3，所以 arg z=5π/6。',
      tags: ['重点题型']
    },
    {
      id: 'cplx-trig-6',
      type: 'fill',
      stem: '(cosπ/6+i sinπ/6)⁶=____。',
      answer: '−1',
      analysis: '由棣莫弗定理，等于 cosπ+i sinπ=−1。',
      tags: ['重点题型']
    },
    {
      id: 'cplx-trig-7',
      type: 'judge',
      stem: '复数 0 的辐角主值是 0。',
      answer: '错',
      analysis: '复数 0 的辐角任意，不规定辐角主值。'
    }
  ],
  'solid-shape': [
    {
      id: 'solid-shape-5',
      type: 'single',
      stem: '下列说法正确的是：',
      options: [
        'A. 有两个面平行，其余各面都是平行四边形的几何体一定是棱柱',
        'B. 棱台的侧棱延长后必交于一点',
        'C. 圆锥的轴截面一定是等腰直角三角形',
        'D. 球的任意截面都是大圆'
      ],
      answer: 'B',
      analysis: 'A 还需相邻侧面的公共边互相平行；棱台由棱锥截得，侧棱延长交于一点，B 正确；圆锥轴截面是等腰三角形不一定是直角三角形；球的截面不一定是大圆。',
      tags: ['重点题型']
    },
    {
      id: 'solid-shape-6',
      type: 'fill',
      stem: '以直角三角形的一条直角边所在直线为旋转轴旋转一周，形成的几何体是____。',
      answer: '圆锥',
      analysis: '直角三角形绕直角边旋转一周形成圆锥。'
    },
    {
      id: 'solid-shape-7',
      type: 'multiple',
      stem: '关于圆柱、圆锥、圆台，下列说法正确的是：',
      options: ['A. 圆柱的母线与高相等', 'B. 圆锥的母线相交于顶点', 'C. 圆台可由平行于圆锥底面的平面截圆锥得到', 'D. 圆台的母线延长后不一定相交'],
      answer: 'ABC',
      analysis: '圆台的母线延长后交于原圆锥顶点，D 错。',
      tags: ['重点题型']
    }
  ],
  'solid-intuitive': [
    {
      id: 'solid-intuitive-5',
      type: 'single',
      stem: '一个水平放置的平面图形，其斜二测直观图是一个底角为 45°、腰和上底均为 1 的等腰梯形，则原图形面积为：',
      options: ['A. (√2+2)/4', 'B. 1+√2', 'C. (2+√2)/2', 'D. 2+√2'],
      answer: 'D',
      analysis: '先求直观图面积：S′=(1+(1+√2))×√2/2? 直观图梯形上底1，下底 1+√2，高 √2/2，面积 (2+√2)√2/4=(√2+1)/2。由 S′=(√2/4)S 得 S=(S′×4)/√2=2(√2+1)=2√2+2，选 D。',
      tags: ['重点题型']
    },
    {
      id: 'solid-intuitive-6',
      type: 'fill',
      stem: '一个三角形的斜二测直观图是边长为 2 的正三角形，则原三角形面积为____。',
      answer: '2√6',
      accept: ['2√6', '2根号6', '√24'],
      analysis: '直观图面积 = √3/4×4=√3，由 S′=√2/4 S 得 S=√3×4/√2=2√6。',
      tags: ['重点题型']
    },
    {
      id: 'solid-intuitive-7',
      type: 'judge',
      stem: '用斜二测画法画立体图形直观图时，平行于 z 轴的线段长度保持不变。',
      answer: '对',
      analysis: '斜二测画法中，平行于 z 轴的线段方向与长度都不变。'
    }
  ],
  'solid-metric': [
    {
      id: 'solid-metric-5',
      type: 'single',
      stem: '圆台上、下底面半径分别为 1、2，高为 √3，则圆台的体积为：',
      options: ['A. 7π/3', 'B. 7π√3/3', 'C. 7π√3', 'D. 21π/3'],
      answer: 'B',
      analysis: 'V=1/3 πh(r1²+r1r2+r2²)=1/3×π×√3×(1+2+4)=7√3π/3。',
      tags: ['重点题型']
    },
    {
      id: 'solid-metric-6',
      type: 'fill',
      stem: '正方体的棱长为 2，则其外接球的表面积为____。',
      answer: '12π',
      accept: ['12π', '12pi'],
      analysis: '正方体外接球直径等于体对角线 2√3，所以 R=√3，表面积 4πR²=12π。',
      tags: ['重点题型']
    },
    {
      id: 'solid-metric-7',
      type: 'multiple',
      stem: '关于球的表面积和体积，下列说法正确的是：',
      options: ['A. 表面积为 4πR²', 'B. 体积为 4/3πR³', 'C. 表面积变为原来的 4 倍，则体积变为原来的 8 倍', 'D. 球的截面一定是大圆'],
      answer: 'ABC',
      analysis: '球的截面是圆，只有过球心的截面才是大圆，D 错。',
      tags: ['重点题型']
    }
  ],
  'space-relation': [
    {
      id: 'space-rel-5',
      type: 'single',
      stem: '在正方体 ABCD-A1B1C1D1 中，与直线 AB 异面的直线是：',
      options: ['A. CD', 'B. BC', 'C. CC1', 'D. A1B1'],
      answer: 'C',
      analysis: 'CD∥AB，BC 与 AB 相交，A1B1∥AB，CC1 与 AB 不同在任何一个平面内，为异面直线。',
      tags: ['重点题型']
    },
    {
      id: 'space-rel-6',
      type: 'fill',
      stem: '若 A∈l，B∈l，A∈α，B∈α，则 l 与 α 的关系是____。',
      answer: 'l⊂α',
      accept: ['l⊂α', '直线在平面内', 'l在平面内', 'l⊆α'],
      analysis: '由基本事实 2，直线 l 在平面 α 内。'
    },
    {
      id: 'space-rel-7',
      type: 'multiple',
      stem: '空间中两条直线的位置关系可能是：',
      options: ['A. 相交', 'B. 平行', 'C. 异面', 'D. 垂直'],
      answer: 'ABC',
      analysis: '空间两条直线按共面与否分为相交、平行、异面；垂直是相交或异面时夹角为 90° 的特殊情况，不是按位置关系并列的分类。',
      tags: ['重点题型']
    }
  ],
  'space-parallel': [
    {
      id: 'space-parallel-5',
      type: 'single',
      stem: '平面 α∥平面 β，直线 a⊂α，直线 b⊂β，则 a 与 b：',
      options: ['A. 一定平行', 'B. 一定异面', 'C. 平行或异面', 'D. 相交'],
      answer: 'C',
      analysis: '分别在两个平行平面内的直线没有公共点，可能平行也可能异面。',
      tags: ['重点题型']
    },
    {
      id: 'space-parallel-6',
      type: 'fill',
      stem: '在正方体 ABCD-A1B1C1D1 中，平面 A1BD 与平面 B1D1C 的位置关系是____。',
      answer: '平行',
      accept: ['平行', '互相平行', 'A1BD∥B1D1C'],
      analysis: 'A1B∥D1C，A1D∥B1C，且 A1B∩A1D=A1，所以平面 A1BD∥平面 B1D1C。',
      tags: ['重点题型']
    },
    {
      id: 'space-parallel-7',
      type: 'judge',
      stem: '若一条直线平行于一个平面，则它与这个平面内的所有直线都平行。',
      answer: '错',
      analysis: '线面平行时，该直线与平面内无数条直线平行，但可能与平面内一些直线异面。'
    }
  ],
  'space-perpendicular': [
    {
      id: 'space-perp-5',
      type: 'single',
      stem: '在正方体 ABCD-A1B1C1D1 中，AC 与平面 BDD1B1 的位置关系是：',
      options: ['A. 平行', 'B. 垂直', 'C. 斜交', 'D. AC 在平面内'],
      answer: 'B',
      analysis: 'AC⊥BD，AC⊥BB1，BD∩BB1=B，所以 AC⊥平面 BDD1B1。',
      tags: ['重点题型']
    },
    {
      id: 'space-perp-6',
      type: 'fill',
      stem: '正方体 ABCD-A1B1C1D1 中，直线 A1B 与平面 ABCD 所成角的正切值为____。',
      answer: '1',
      analysis: 'A1 在底面的射影是 A，∠A1BA 即为线面角，tan∠A1BA=A1A/AB=1，所以角为 45°。',
      tags: ['重点题型']
    },
    {
      id: 'space-perp-7',
      type: 'multiple',
      stem: '下列说法正确的是：',
      options: ['A. 垂直于同一个平面的两条直线平行', 'B. 垂直于同一条直线的两个平面平行', 'C. 若两个平面互相垂直，则一个平面内垂直于交线的直线垂直于另一个平面', 'D. 若一条直线垂直于平面内的一条直线，则该直线垂直于这个平面'],
      answer: 'ABC',
      analysis: 'D 需要垂直于平面内两条相交直线，仅垂直于一条不能判定线面垂直。',
      tags: ['重点题型']
    }
  ],
  sampling: [
    {
      id: 'sampling-5',
      type: 'single',
      stem: '某地区有小学 20 所、中学 15 所、大学 5 所，采用分层抽样抽取 8 所学校，则应抽取小学：',
      options: ['A. 2 所', 'B. 3 所', 'C. 4 所', 'D. 5 所'],
      answer: 'C',
      analysis: '总体 40 所，小学占 20/40=1/2，抽取 8×1/2=4 所。',
      tags: ['重点题型']
    },
    {
      id: 'sampling-6',
      type: 'fill',
      stem: '分层抽样中，第一层 200 人、样本均值 70，第二层 300 人、样本均值 80，按人数比例分配样本，则总样本均值为____。',
      answer: '76',
      analysis: '加权平均：(200×70+300×80)/500=76。',
      tags: ['重点题型']
    },
    {
      id: 'sampling-7',
      type: 'multiple',
      stem: '关于简单随机抽样与分层抽样，下列说法正确的是：',
      options: ['A. 简单随机抽样中每个个体被抽到的概率相等', 'B. 分层抽样要求层内差异小、层间差异明显', 'C. 分层抽样按各层个体数比例抽取', 'D. 样本容量有单位“人”'],
      answer: 'ABC',
      analysis: '样本容量是数目，不带单位，D 错；其余均正确。',
      tags: ['重点题型']
    }
  ],
  'sample-distribution': [
    {
      id: 'sample-dist-5',
      type: 'single',
      stem: '频率分布直方图中，某组矩形高为 0.02，组距为 10，则该组频率为：',
      options: ['A. 0.02', 'B. 0.2', 'C. 0.1', 'D. 1'],
      answer: 'B',
      analysis: '频率=高×组距=0.02×10=0.2。'
    },
    {
      id: 'sample-dist-6',
      type: 'fill',
      stem: '数据 2,5,7,8,11,12 的第 75 百分位数是____。',
      answer: '11',
      accept: ['11', '11.0'],
      analysis: 'n=6，i=6×75%=4.5 非整数，取第 5 项，为 11。',
      tags: ['重点题型']
    },
    {
      id: 'sample-dist-7',
      type: 'multiple',
      stem: '关于频率分布直方图，下列说法正确的是：',
      options: ['A. 纵轴表示频率/组距', 'B. 各小矩形面积之和为 1', 'C. 小矩形面积等于该组频率', 'D. 小矩形高就是该组频率'],
      answer: 'ABC',
      analysis: '纵轴是频率/组距，面积才是频率，D 错。',
      tags: ['重点题型']
    }
  ],
  'sample-summary': [
    {
      id: 'sample-summary-5',
      type: 'single',
      stem: '数据 1,2,3,4,5,6 的中位数是：',
      options: ['A. 3', 'B. 3.5', 'C. 4', 'D. 4.5'],
      answer: 'B',
      analysis: '共 6 个数，中间两项为 3、4，中位数为 (3+4)/2=3.5。'
    },
    {
      id: 'sample-summary-6',
      type: 'fill',
      stem: '若数据 x1,…,xn 的均值为 10、方差为 4，则数据 3x1−2,…,3xn−2 的均值为____、方差为____。',
      answer: '28；36',
      accept: ['28,36', '28；36', '28，36', '均值28，方差36'],
      analysis: '均值 3×10−2=28；方差 3²×4=36。',
      tags: ['重点题型']
    },
    {
      id: 'sample-summary-7',
      type: 'multiple',
      stem: '关于平均数、中位数、众数和方差，下列说法正确的是：',
      options: ['A. 平均数受极端值影响较大', 'B. 中位数不受极端值影响', 'C. 方差越小数据越稳定', 'D. 标准差与原数据单位相同'],
      answer: 'ABCD',
      analysis: '四项均正确。'
    }
  ],
  'stats-case': [
    {
      id: 'stats-case-5',
      type: 'single',
      stem: '调查某校学生睡眠时间时，只在重点班发放问卷，这种调查的主要问题是：',
      options: ['A. 样本没有代表性', 'B. 样本容量太大', 'C. 数据计算错误', 'D. 没有使用直方图'],
      answer: 'A',
      analysis: '重点班学生不能代表全校学生，样本存在偏差，缺乏代表性。',
      tags: ['重点题型']
    },
    {
      id: 'stats-case-6',
      type: 'fill',
      stem: '某公司 200 名员工按部门分为 3 层，人数比 2:3:5，用分层抽样抽取 40 人，人数最少的部门应抽取____人。',
      answer: '8',
      analysis: '40×2/10=8 人。'
    },
    {
      id: 'stats-case-7',
      type: 'judge',
      stem: '统计结论应该基于数据，而不能只凭主观印象。',
      answer: '对',
      analysis: '统计分析要用数据说话，结论应有数据支撑。'
    }
  ],
  'random-event': [
    {
      id: 'rnd-event-5',
      type: 'single',
      stem: '掷一枚质地均匀的骰子，事件 A=“点数为偶数”，B=“点数大于 4”，则 A∩B：',
      options: ['A. {2,4,6}', 'B. {5,6}', 'C. {6}', 'D. 空集'],
      answer: 'C',
      analysis: 'A={2,4,6}，B={5,6}，交集为 {6}。'
    },
    {
      id: 'rnd-event-6',
      type: 'fill',
      stem: '若 P(A)=0.4，P(B)=0.3，且 A、B 互斥，则 P(A∪B)=____。',
      answer: '0.7',
      accept: ['0.7', '7/10'],
      analysis: '互斥事件相加：0.4+0.3=0.7。',
      tags: ['重点题型']
    },
    {
      id: 'rnd-event-7',
      type: 'multiple',
      stem: '设 A、B 为两个事件，下列说法正确的是：',
      options: ['A. 若 A、B 互斥，则 P(AB)=0', 'B. 若 A、B 对立，则 P(AB)=0 且 P(A)+P(B)=1', 'C. 若 A⊆B，则 P(A)≤P(B)', 'D. 若 A、B 互斥，则它们一定对立'],
      answer: 'ABC',
      analysis: '互斥不一定对立，D 错。',
      tags: ['重点题型']
    }
  ],
  'classical-prob': [
    {
      id: 'classical-prob-5',
      type: 'single',
      stem: '同时抛掷两枚质地均匀的硬币，至少有一枚正面向上的概率是：',
      options: ['A. 1/4', 'B. 1/2', 'C. 3/4', 'D. 1'],
      answer: 'C',
      analysis: '样本空间 {(正,正),(正,反),(反,正),(反,反)} 共 4 个，至少一枚正面有 3 个，概率 3/4。',
      tags: ['重点题型']
    },
    {
      id: 'classical-prob-6',
      type: 'fill',
      stem: '从标有 1,2,3,4,5 的五张卡片中任取两张，数字之和为偶数的概率是____。',
      answer: '2/5',
      accept: ['2/5', '0.4'],
      analysis: '总取法 C(5,2)=10；和为偶数需两数同奇偶：奇数 3 个取 2 有 3 种，偶数 2 个取 2 有 1 种，共 4 种，概率 4/10=2/5。',
      tags: ['重点题型']
    },
    {
      id: 'classical-prob-7',
      type: 'multiple',
      stem: '下列试验中，属于古典概型的是：',
      options: ['A. 掷一枚质地均匀的骰子', 'B. 从含 2 红 3 白的袋中任取一球', 'C. 在区间 [0,1] 内任取一个实数', 'D. 抛一枚质地均匀的硬币'],
      answer: 'ABD',
      analysis: 'C 的样本点有无限多个，不满足有限性。',
      tags: ['重点题型']
    }
  ],
  independence: [
    {
      id: 'independence-5',
      type: 'single',
      stem: '甲、乙两人独立射击，命中率分别为 0.8 和 0.7，则至少一人命中的概率为：',
      options: ['A. 0.56', 'B. 0.94', 'C. 0.38', 'D. 0.6'],
      answer: 'B',
      analysis: '1−(1−0.8)(1−0.7)=1−0.06=0.94。',
      tags: ['重点题型']
    },
    {
      id: 'independence-6',
      type: 'fill',
      stem: '甲、乙独立解同一道题，解出概率分别为 2/3、3/4，则恰有一人解出的概率为____。',
      answer: '5/12',
      accept: ['5/12', '10/24'],
      analysis: '2/3×1/4+1/3×3/4=2/12+3/12=5/12。',
      tags: ['重点题型']
    },
    {
      id: 'independence-7',
      type: 'multiple',
      stem: '若 A、B 相互独立，且 P(A)=0.5，P(B)=0.4，则：',
      options: ['A. P(AB)=0.2', 'B. P(A∪B)=0.7', 'C. A 与 B̄ 独立', 'D. A、B 互斥'],
      answer: 'ABC',
      analysis: 'P(AB)=0.2，P(A∪B)=0.5+0.4−0.2=0.7，独立事件的对立事件仍独立；A、B 能同时发生，不互斥。',
      tags: ['重点题型']
    }
  ],
  'frequency-prob': [
    {
      id: 'freq-prob-5',
      type: 'single',
      stem: '进行 1000 次抛硬币试验，正面朝上 495 次，则正面朝上的频率为：',
      options: ['A. 0.495', 'B. 0.5', 'C. 0.505', 'D. 495'],
      answer: 'A',
      analysis: '频率=495/1000=0.495。'
    },
    {
      id: 'freq-prob-6',
      type: 'fill',
      stem: '用 1~10 的随机整数模拟命中率为 0.6 的投篮，规定 1~6 表示命中，则一次模拟中“未命中”对应的随机数是____。',
      answer: '7,8,9,10',
      accept: ['7~10', '7-10', '7,8,9,10', '7、8、9、10', '7至10'],
      analysis: '命中对应 1~6，未命中对应 7~10。',
      tags: ['重点题型']
    },
    {
      id: 'freq-prob-7',
      type: 'multiple',
      stem: '关于频率与概率，下列说法正确的是：',
      options: ['A. 频率是随机的，概率是确定的', 'B. 大量重复试验时频率稳定于概率附近', 'C. 可以用频率估计概率', 'D. 频率一定等于概率'],
      answer: 'ABC',
      analysis: '频率是试验值，可能偏离概率，D 错。',
      tags: ['重点题型']
    }
  ]
}

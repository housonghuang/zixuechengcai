import type { Exercise } from '../../core/types'

/** 高一下数学基础题：每节 4 题，覆盖概念与直接应用（难度 1） */
export const exercises: Record<string, Exercise[]> = {
  'vector-concept': [
    {
      id: 'vec-concept-1',
      type: 'single',
      stem: '下列量中，属于向量的是：',
      options: ['A. 身高', 'B. 温度', 'C. 位移', 'D. 质量'],
      answer: 'C',
      analysis: '位移既有大小又有方向，是向量；身高、温度、质量只有大小，是数量。'
    },
    {
      id: 'vec-concept-2',
      type: 'single',
      stem: '关于零向量，下列说法正确的是：',
      options: ['A. 零向量没有方向', 'B. 零向量的模为 0，方向任意', 'C. 零向量不能与任何向量平行', 'D. 零向量与单位向量相等'],
      answer: 'B',
      analysis: '零向量的模为 0，方向任意；规定零向量与任意向量平行。'
    },
    {
      id: 'vec-concept-3',
      type: 'fill',
      stem: '已知向量 a 的模为 3，则 3a 的模为____。',
      answer: '9',
      analysis: '|3a|=|3||a|=3×3=9。'
    },
    {
      id: 'vec-concept-4',
      type: 'judge',
      stem: '向量可以比较大小，因此 a>b 是有意义的。',
      answer: '错',
      analysis: '向量不能比较大小，但向量的模可以比较大小。'
    }
  ],
  'vector-linear': [
    {
      id: 'vec-linear-1',
      type: 'single',
      stem: '在 △ABC 中，AB+BC 等于：',
      options: ['A. AC', 'B. CA', 'C. BA', 'D. 0'],
      answer: 'A',
      analysis: '由向量加法的三角形法则，AB+BC=AC。'
    },
    {
      id: 'vec-linear-2',
      type: 'single',
      stem: 'AB−AC 化简的结果是：',
      options: ['A. BC', 'B. CB', 'C. BA', 'D. CA'],
      answer: 'B',
      analysis: '共起点，连终点，指向被减向量：AB−AC=CB。'
    },
    {
      id: 'vec-linear-3',
      type: 'fill',
      stem: '若 a∥b，a≠0，且 b=λa，λ<0，则 a 与 b 的方向____（填“相同”或“相反”）。',
      answer: '相反',
      accept: ['反向'],
      analysis: 'λ<0 时，λa 与 a 方向相反。'
    },
    {
      id: 'vec-linear-4',
      type: 'judge',
      stem: '若向量 a、b 共线，则一定存在实数 λ，使 b=λa。',
      answer: '错',
      analysis: '当 a=0 时不一定成立；共线定理要求 a≠0。'
    }
  ],
  'vector-dot': [
    {
      id: 'vec-dot-1',
      type: 'single',
      stem: '已知 |a|=2，|b|=5，a 与 b 的夹角为 60°，则 a·b 等于：',
      options: ['A. 5', 'B. 10', 'C. 5√3', 'D. 10√3'],
      answer: 'A',
      analysis: 'a·b=|a||b|cos60°=2×5×1/2=5。'
    },
    {
      id: 'vec-dot-2',
      type: 'single',
      stem: '若 a·b=0，则向量 a 与 b：',
      options: ['A. 一定垂直', 'B. 一定共线', 'C. 至少有一个为零向量或互相垂直', 'D. 一定都是零向量'],
      answer: 'C',
      analysis: 'a·b=|a||b|cosθ=0，则 |a|=0 或 |b|=0，或 cosθ=0 即 a⊥b。'
    },
    {
      id: 'vec-dot-3',
      type: 'fill',
      stem: '已知 |a|=1，a·a 的值为____。',
      answer: '1',
      analysis: 'a·a=|a|²=1。'
    },
    {
      id: 'vec-dot-4',
      type: 'judge',
      stem: '向量的数量积满足结合律，即 (a·b)c=a(b·c)。',
      answer: '错',
      analysis: '数量积不满足结合律，等式两边一般不是同一向量（或没有意义比较）。'
    }
  ],
  'vector-basis': [
    {
      id: 'vec-basis-1',
      type: 'single',
      stem: '下列各组向量中，可以作为平面内一组基底的是：',
      options: ['A. e1=(1,0)，e2=(2,0)', 'B. e1=(1,0)，e2=(0,1)', 'C. e1=(0,0)，e2=(1,1)', 'D. e1=(1,2)，e2=(2,4)'],
      answer: 'B',
      analysis: '基底要求两个向量不共线；B 中两向量不共线，其余选项均共线（或含零向量）。'
    },
    {
      id: 'vec-basis-2',
      type: 'single',
      stem: '已知 A(1,3)，B(4,−1)，则 AB 的坐标是：',
      options: ['A. (5,2)', 'B. (−3,4)', 'C. (3,−4)', 'D. (3,4)'],
      answer: 'C',
      analysis: 'AB=(4−1, −1−3)=(3,−4)。'
    },
    {
      id: 'vec-basis-3',
      type: 'fill',
      stem: '若 a=x e1+y e2，且 e1、e2 不共线，a=2e1−3e2，则 x+y=____。',
      answer: '−1',
      analysis: 'x=2，y=−3，x+y=−1。'
    },
    {
      id: 'vec-basis-4',
      type: 'judge',
      stem: '平面内任意两个向量都可以作为一组基底。',
      answer: '错',
      analysis: '共线的两个向量不能作为基底。'
    }
  ],
  'vector-coordinate': [
    {
      id: 'vec-coord-1',
      type: 'single',
      stem: '已知 a=(1,2)，b=(3,−1)，则 a+b 等于：',
      options: ['A. (4,1)', 'B. (4,−1)', 'C. (2,3)', 'D. (−2,−3)'],
      answer: 'A',
      analysis: 'a+b=(1+3,2−1)=(4,1)。'
    },
    {
      id: 'vec-coord-2',
      type: 'single',
      stem: '已知 a=(2,−1)，则 |a| 等于：',
      options: ['A. 1', 'B. √3', 'C. √5', 'D. 5'],
      answer: 'C',
      analysis: '|a|=√(2²+(−1)²)=√5。'
    },
    {
      id: 'vec-coord-3',
      type: 'fill',
      stem: '已知 a=(1,2)，b=(2,m)，且 a⊥b，则 m=____。',
      answer: '−1',
      analysis: 'a⊥b ⇔ a·b=1×2+2m=0，解得 m=−1。'
    },
    {
      id: 'vec-coord-4',
      type: 'judge',
      stem: '若 a=(x1,y1)，b=(x2,y2)，则 a∥b 等价于 x1x2+y1y2=0。',
      answer: '错',
      analysis: 'x1x2+y1y2=0 是垂直条件；平行条件是 x1y2−x2y1=0。'
    }
  ],
  'triangle-laws': [
    {
      id: 'tri-law-1',
      type: 'single',
      stem: '在 △ABC 中，b=2，c=3，A=60°，则 a² 等于：',
      options: ['A. 7', 'B. 19', 'C. 13', 'D. 7−6√3'],
      answer: 'A',
      analysis: 'a²=b²+c²−2bc cosA=4+9−2×2×3×1/2=7。'
    },
    {
      id: 'tri-law-2',
      type: 'single',
      stem: '在 △ABC 中，a=3，A=30°，则外接圆半径 R 等于：',
      options: ['A. 3', 'B. 6', 'C. 3/2', 'D. 2√3'],
      answer: 'A',
      analysis: '2R=a/sinA=3/(1/2)=6，所以 R=3。'
    },
    {
      id: 'tri-law-3',
      type: 'fill',
      stem: '在 △ABC 中，a=2，b=3，C=30°，则 △ABC 的面积为____。',
      answer: '3/2',
      accept: ['1.5', '3/2'],
      analysis: 'S=1/2 ab sinC=1/2×2×3×1/2=3/2。'
    },
    {
      id: 'tri-law-4',
      type: 'judge',
      stem: '在 △ABC 中，若 a>b，则 sinA>sinB。',
      answer: '对',
      analysis: '由正弦定理 a=2R sinA，b=2R sinB，a>b ⇔ sinA>sinB。'
    }
  ],
  'triangle-application': [
    {
      id: 'tri-app-1',
      type: 'single',
      stem: '仰角是视线与下列哪条线所成的角：',
      options: ['A. 铅垂线', 'B. 水平线', 'C. 正北方向', 'D. 斜坡'],
      answer: 'B',
      analysis: '仰角、俯角都是视线与水平线所成的角。'
    },
    {
      id: 'tri-app-2',
      type: 'single',
      stem: '已知力 F=3 N，位移 s=4 m，F 与 s 的夹角为 60°，则 F 做的功为：',
      options: ['A. 12 J', 'B. 6 J', 'C. 6√3 J', 'D. 3√3 J'],
      answer: 'B',
      analysis: 'W=F·s=|F||s|cos60°=3×4×1/2=6 J。'
    },
    {
      id: 'tri-app-3',
      type: 'fill',
      stem: '坡度 i=1:√3 的斜坡，其坡角为____°。',
      answer: '30',
      accept: ['30°', '30度'],
      analysis: 'tanα=i=1/√3=√3/3，所以坡角 α=30°。'
    },
    {
      id: 'tri-app-4',
      type: 'judge',
      stem: '方位角是从正北方向顺时针转到目标方向所成的角。',
      answer: '对',
      analysis: '方位角的定义即以正北方向为始边顺时针旋转到目标方向。'
    }
  ],
  'complex-concept': [
    {
      id: 'cplx-concept-1',
      type: 'single',
      stem: '复数 2−3i 的虚部是：',
      options: ['A. 3', 'B. −3', 'C. −3i', 'D. 2'],
      answer: 'B',
      analysis: 'z=a+bi 的虚部是 b，所以虚部为 −3。'
    },
    {
      id: 'cplx-concept-2',
      type: 'single',
      stem: '若复数 z=(m−1)+(m+2)i 是纯虚数，则实数 m 等于：',
      options: ['A. 1', 'B. −2', 'C. 1 或 −2', 'D. 不存在'],
      answer: 'A',
      analysis: '纯虚数要求实部为 0 且虚部不为 0：m−1=0 且 m+2≠0，得 m=1。'
    },
    {
      id: 'cplx-concept-3',
      type: 'fill',
      stem: '复数 z=3+4i 的模 |z|=____。',
      answer: '5',
      analysis: '|z|=√(3²+4²)=5。'
    },
    {
      id: 'cplx-concept-4',
      type: 'judge',
      stem: '复数 1+2i 与 2+i 可以比较大小。',
      answer: '错',
      analysis: '两个复数若不全为实数，不能比较大小。'
    }
  ],
  'complex-ops': [
    {
      id: 'cplx-ops-1',
      type: 'single',
      stem: '(1+2i)+(3−4i) 等于：',
      options: ['A. 4−2i', 'B. 4+2i', 'C. −2+6i', 'D. 4−6i'],
      answer: 'A',
      analysis: '实部与实部相加，虚部与虚部相加：4−2i。'
    },
    {
      id: 'cplx-ops-2',
      type: 'single',
      stem: '(1+i)(1−i) 等于：',
      options: ['A. 0', 'B. 2', 'C. 2i', 'D. −2'],
      answer: 'B',
      analysis: '(1+i)(1−i)=1−i²=1+1=2。'
    },
    {
      id: 'cplx-ops-3',
      type: 'fill',
      stem: 'i²⁰²⁵=____。',
      answer: 'i',
      analysis: '2025=4×506+1，所以 i²⁰²⁵=i。'
    },
    {
      id: 'cplx-ops-4',
      type: 'judge',
      stem: '复数 z 与它的共轭复数 z̄ 的乘积等于 |z|²。',
      answer: '对',
      analysis: '(a+bi)(a−bi)=a²+b²=|z|²。'
    }
  ],
  'complex-trig': [
    {
      id: 'cplx-trig-1',
      type: 'single',
      stem: '复数 1+i 的三角形式是：',
      options: ['A. √2(cosπ/4+i sinπ/4)', 'B. 2(cosπ/4+i sinπ/4)', 'C. √2(cosπ/4−i sinπ/4)', 'D. √2(sinπ/4+i cosπ/4)'],
      answer: 'A',
      analysis: 'r=√2，辐角主值为 π/4，所以为 √2(cosπ/4+i sinπ/4)。'
    },
    {
      id: 'cplx-trig-2',
      type: 'single',
      stem: '复数 −i 的辐角主值是：',
      options: ['A. π/2', 'B. π', 'C. 3π/2', 'D. −π/2'],
      answer: 'C',
      analysis: '按 0≤arg z<2π，−i 对应负虚轴，arg(−i)=3π/2。'
    },
    {
      id: 'cplx-trig-3',
      type: 'fill',
      stem: '2(cosπ/6+i sinπ/6)·3(cosπ/3+i sinπ/3)=____。',
      answer: '6i',
      accept: ['6i'],
      analysis: '模相乘得 6，辐角相加 π/6+π/3=π/2，结果为 6(cosπ/2+i sinπ/2)=6i。'
    },
    {
      id: 'cplx-trig-4',
      type: 'judge',
      stem: '任何复数都能写成 r(cosθ+i sinθ)（r≥0）的三角形式。',
      answer: '错',
      analysis: '复数 0 没有确定的辐角，通常不写成这种非零三角形式。'
    }
  ],
  'solid-shape': [
    {
      id: 'solid-shape-1',
      type: 'single',
      stem: '下列几何体中，属于旋转体的是：',
      options: ['A. 三棱柱', 'B. 四棱锥', 'C. 圆柱', 'D. 正方体'],
      answer: 'C',
      analysis: '圆柱由矩形绕一边旋转形成，是旋转体；棱柱、棱锥、正方体是多面体。'
    },
    {
      id: 'solid-shape-2',
      type: 'single',
      stem: '棱柱的侧棱：',
      options: ['A. 互相平行且相等', 'B. 相交于一点', 'C. 长度不一定相等', 'D. 不一定平行'],
      answer: 'A',
      analysis: '棱柱的侧棱互相平行且长度相等。'
    },
    {
      id: 'solid-shape-3',
      type: 'fill',
      stem: '用平行于棱锥底面的平面去截棱锥，底面与截面之间的几何体叫做____。',
      answer: '棱台',
      analysis: '棱台的定义。'
    },
    {
      id: 'solid-shape-4',
      type: 'judge',
      stem: '圆锥的母线相交于圆锥的顶点。',
      answer: '对',
      analysis: '圆锥所有母线的公共端点是顶点。'
    }
  ],
  'solid-intuitive': [
    {
      id: 'solid-intuitive-1',
      type: 'single',
      stem: '斜二测画法中，∠x′O′y′ 通常取：',
      options: ['A. 30°', 'B. 45° 或 135°', 'C. 60°', 'D. 90°'],
      answer: 'B',
      analysis: '斜二测画法中 ∠x′O′y′=45° 或 135°。'
    },
    {
      id: 'solid-intuitive-2',
      type: 'single',
      stem: '用斜二测画法画直观图时，平行于 y 轴的线段长度：',
      options: ['A. 不变', 'B. 变为原来的 2 倍', 'C. 变为原来的一半', 'D. 变为原来的 √2/2'],
      answer: 'C',
      analysis: '平行于 x 轴的长度不变，平行于 y 轴的长度减半。'
    },
    {
      id: 'solid-intuitive-3',
      type: 'fill',
      stem: '原图形面积为 4，其斜二测直观图的面积为____。',
      answer: '√2',
      accept: ['√2', '根号2'],
      analysis: 'S′=√2/4×4=√2。'
    },
    {
      id: 'solid-intuitive-4',
      type: 'judge',
      stem: '用斜二测画法画直观图时，平行于 x 轴的线段长度变为原来的一半。',
      answer: '错',
      analysis: '平行于 x 轴的线段长度不变，平行于 y 轴的线段长度减半。'
    }
  ],
  'solid-metric': [
    {
      id: 'solid-metric-1',
      type: 'single',
      stem: '底面半径为 2、母线长为 3 的圆锥，侧面积为：',
      options: ['A. 6π', 'B. 12π', 'C. 4π', 'D. 10π'],
      answer: 'A',
      analysis: 'S侧=πrl=π×2×3=6π。'
    },
    {
      id: 'solid-metric-2',
      type: 'single',
      stem: '半径为 2 的球的表面积为：',
      options: ['A. 8π', 'B. 16π', 'C. 32π/3', 'D. 4π'],
      answer: 'B',
      analysis: 'S=4πR²=4π×4=16π。'
    },
    {
      id: 'solid-metric-3',
      type: 'fill',
      stem: '底面积为 6、高为 3 的三棱锥体积为____。',
      answer: '6',
      analysis: 'V=1/3 Sh=1/3×6×3=6。'
    },
    {
      id: 'solid-metric-4',
      type: 'judge',
      stem: '圆柱的体积公式为 V=πr²h，其中 h 是圆柱的高。',
      answer: '对',
      analysis: '圆柱是柱体，V=Sh=πr²h。'
    }
  ],
  'space-relation': [
    {
      id: 'space-rel-1',
      type: 'single',
      stem: '下列说法正确的是：',
      options: ['A. 两条直线没有公共点，则它们平行', 'B. 不同在任何一个平面内的两条直线是异面直线', 'C. 分别在两个平面内的两条直线一定异面', 'D. 共面的两条直线一定相交'],
      answer: 'B',
      analysis: 'A 还可能异面；C 可能平行或相交；D 可能平行；B 是异面直线的定义。'
    },
    {
      id: 'space-rel-2',
      type: 'single',
      stem: '“过不在一条直线上的三个点，有且只有一个平面”是：',
      options: ['A. 基本事实 1', 'B. 基本事实 2', 'C. 基本事实 3', 'D. 基本事实 4'],
      answer: 'A',
      analysis: '确定平面的基本事实 1。'
    },
    {
      id: 'space-rel-3',
      type: 'fill',
      stem: '若直线 l 上有两点在平面 α 内，则直线 l 与平面 α 的位置关系是____。',
      answer: 'l⊂α',
      accept: ['直线在平面内', 'l在平面内', 'l⊆α'],
      analysis: '由基本事实 2，直线在平面内。'
    },
    {
      id: 'space-rel-4',
      type: 'judge',
      stem: '若两个不重合的平面有一个公共点，则它们有且只有一条过该点的公共直线。',
      answer: '对',
      analysis: '这是基本事实 3。'
    }
  ],
  'space-parallel': [
    {
      id: 'space-parallel-1',
      type: 'single',
      stem: '直线与平面平行的判定定理中，除“直线在平面外、平面内有一条直线与它平行”外，还需要：',
      options: ['A. 平面内直线与它垂直', 'B. 直线在平面内', 'C. 无需其他条件', 'D. 两条直线相交'],
      answer: 'C',
      analysis: '平面外一条直线与此平面内的一条直线平行，则该直线与此平面平行。'
    },
    {
      id: 'space-parallel-2',
      type: 'single',
      stem: '若直线 a∥平面 α，直线 b⊂α，则 a 与 b：',
      options: ['A. 一定平行', 'B. 一定异面', 'C. 平行或异面', 'D. 相交'],
      answer: 'C',
      analysis: 'a 与 b 可能平行（同在过 a 与 b 的平面内），也可能异面，不可能相交。'
    },
    {
      id: 'space-parallel-3',
      type: 'fill',
      stem: '若平面 α∥平面 β，平面 γ 与 α、β 分别交于直线 a、b，则 a 与 b 的位置关系是____。',
      answer: '平行',
      accept: ['a∥b', '平行'],
      analysis: '面面平行的性质定理：两条交线平行。'
    },
    {
      id: 'space-parallel-4',
      type: 'judge',
      stem: '若一个平面内有无数条直线与另一个平面平行，则这两个平面平行。',
      answer: '错',
      analysis: '必须是两条相交直线都与另一个平面平行，才能判定两平面平行。'
    }
  ],
  'space-perpendicular': [
    {
      id: 'space-perp-1',
      type: 'single',
      stem: '直线与平面垂直的判定定理需要直线垂直于平面内的：',
      options: ['A. 一条直线', 'B. 两条平行直线', 'C. 两条相交直线', 'D. 无数条直线'],
      answer: 'C',
      analysis: '直线垂直于平面内两条相交直线，才能判定线面垂直。'
    },
    {
      id: 'space-perp-2',
      type: 'single',
      stem: '若 l⊥α，m⊂α，则 l 与 m：',
      options: ['A. 一定平行', 'B. 一定异面', 'C. 一定垂直', 'D. 可能相交也可能异面，但一定垂直'],
      answer: 'D',
      analysis: '线面垂直的定义：直线垂直于平面内任意一条直线，所以 l⊥m，位置可能相交或异面。'
    },
    {
      id: 'space-perp-3',
      type: 'fill',
      stem: '若平面 α⊥平面 β，α∩β=l，a⊂α，且 a⊥l，则 a 与 β 的位置关系是____。',
      answer: 'a⊥β',
      accept: ['垂直', 'a⊥β'],
      analysis: '面面垂直的性质定理：一个平面内垂直于交线的直线垂直于另一个平面。'
    },
    {
      id: 'space-perp-4',
      type: 'judge',
      stem: '垂直于同一个平面的两条直线互相平行。',
      answer: '对',
      analysis: '线面垂直的性质定理。'
    }
  ],
  sampling: [
    {
      id: 'sampling-1',
      type: 'single',
      stem: '某校高一有 800 人，高三有 200 人，按比例抽取 50 人，应抽取高一学生：',
      options: ['A. 10 人', 'B. 20 人', 'C. 30 人', 'D. 40 人'],
      answer: 'D',
      analysis: '50×800/1000=40 人。'
    },
    {
      id: 'sampling-2',
      type: 'single',
      stem: '下列抽样方法中，属于简单随机抽样的是：',
      options: ['A. 按比例从各年级抽取', 'B. 抽签法', 'C. 只调查成绩好的学生', 'D. 调查同一班级全部学生'],
      answer: 'B',
      analysis: '抽签法是简单随机抽样；A 是分层抽样，C、D 不满足等概率抽样的要求。'
    },
    {
      id: 'sampling-3',
      type: 'fill',
      stem: '从某总体中抽取一个容量为 30 的样本，则样本容量是____。',
      answer: '30',
      analysis: '样本容量是样本中个体的数目，为 30，没有单位。'
    },
    {
      id: 'sampling-4',
      type: 'judge',
      stem: '分层随机抽样中，各层抽取的个体数与各层个体数成比例。',
      answer: '对',
      analysis: '分层抽样按比例分配，保证样本结构与总体结构一致。'
    }
  ],
  'sample-distribution': [
    {
      id: 'sample-dist-1',
      type: 'single',
      stem: '频率分布直方图中，各小矩形的面积表示：',
      options: ['A. 频率/组距', 'B. 频率', 'C. 频数', 'D. 组距'],
      answer: 'B',
      analysis: '纵轴是频率/组距，面积=组距×(频率/组距)=频率。'
    },
    {
      id: 'sample-dist-2',
      type: 'single',
      stem: '数据 1,2,3,4,5 的第 50 百分位数是：',
      options: ['A. 2', 'B. 2.5', 'C. 3', 'D. 3.5'],
      answer: 'C',
      analysis: 'n=5，i=5×50%=2.5 非整数，取第 3 项，为 3。'
    },
    {
      id: 'sample-dist-3',
      type: 'fill',
      stem: '样本容量为 100，某组频率为 0.25，则该组频数为____。',
      answer: '25',
      analysis: '频数=100×0.25=25。'
    },
    {
      id: 'sample-dist-4',
      type: 'judge',
      stem: '频率分布直方图中所有小矩形的面积之和等于 1。',
      answer: '对',
      analysis: '所有组的频率之和为 1。'
    }
  ],
  'sample-summary': [
    {
      id: 'sample-summary-1',
      type: 'single',
      stem: '数据 2,4,4,6,9 的众数是：',
      options: ['A. 4', 'B. 5', 'C. 6', 'D. 4 和 6'],
      answer: 'A',
      analysis: '4 出现次数最多，众数为 4。'
    },
    {
      id: 'sample-summary-2',
      type: 'single',
      stem: '数据 1,3,5,7 的平均数是：',
      options: ['A. 3', 'B. 4', 'C. 5', 'D. 16'],
      answer: 'B',
      analysis: '(1+3+5+7)/4=4。'
    },
    {
      id: 'sample-summary-3',
      type: 'fill',
      stem: '数据 2,4,6 的方差为____。',
      answer: '8/3',
      accept: ['8/3', '2.67', '2.66'],
      analysis: '平均数为 4，方差 =[(2−4)²+(4−4)²+(6−4)²]/3=8/3。'
    },
    {
      id: 'sample-summary-4',
      type: 'judge',
      stem: '一组数据的方差越大，说明这组数据越稳定。',
      answer: '错',
      analysis: '方差越大，数据越分散、越不稳定。'
    }
  ],
  'stats-case': [
    {
      id: 'stats-case-1',
      type: 'single',
      stem: '统计分析的一般流程中，第一步通常是：',
      options: ['A. 计算方差', 'B. 明确问题', 'C. 画直方图', 'D. 作出结论'],
      answer: 'B',
      analysis: '统计分析先明确要研究的问题与总体。'
    },
    {
      id: 'stats-case-2',
      type: 'single',
      stem: '某公司有 200 名员工，按部门分为 3 层，人数比为 2:3:5，抽取 40 人，人数最多的部门应抽：',
      options: ['A. 8 人', 'B. 12 人', 'C. 16 人', 'D. 20 人'],
      answer: 'D',
      analysis: '人数最多的部门占 5/10，抽取 40×5/10=20 人。'
    },
    {
      id: 'stats-case-3',
      type: 'fill',
      stem: '频率分布直方图中，各小矩形面积之和为____。',
      answer: '1',
      analysis: '各组频率之和等于 1。'
    },
    {
      id: 'stats-case-4',
      type: 'judge',
      stem: '用样本估计总体时，样本容量越大，估计通常越可靠。',
      answer: '对',
      analysis: '在抽样合理的前提下，样本容量越大，样本越能代表总体。'
    }
  ],
  'random-event': [
    {
      id: 'rnd-event-1',
      type: 'single',
      stem: '掷一枚质地均匀的骰子，事件“点数为 7”是：',
      options: ['A. 随机事件', 'B. 必然事件', 'C. 不可能事件', 'D. 基本事件'],
      answer: 'C',
      analysis: '骰子点数只可能为 1~6，点数为 7 不可能发生，是不可能事件。'
    },
    {
      id: 'rnd-event-2',
      type: 'single',
      stem: '若事件 A 与 B 互斥，则：',
      options: ['A. P(A)+P(B)=1', 'B. P(A∪B)=P(A)+P(B)', 'C. A 与 B 对立', 'D. P(AB)=P(A)P(B)'],
      answer: 'B',
      analysis: '互斥事件满足 P(A∪B)=P(A)+P(B)；不一定对立。'
    },
    {
      id: 'rnd-event-3',
      type: 'fill',
      stem: '若 P(A)=0.3，则 P(Ā)=____。',
      answer: '0.7',
      accept: ['0.7', '7/10'],
      analysis: '对立事件概率 P(Ā)=1−P(A)=0.7。'
    },
    {
      id: 'rnd-event-4',
      type: 'judge',
      stem: '互斥事件一定是对立事件。',
      answer: '错',
      analysis: '对立事件一定互斥，但互斥事件不一定对立；对立还要求并事件为必然事件。'
    }
  ],
  'classical-prob': [
    {
      id: 'classical-prob-1',
      type: 'single',
      stem: '掷一枚质地均匀的骰子，出现偶数点的概率是：',
      options: ['A. 1/6', 'B. 1/3', 'C. 1/2', 'D. 2/3'],
      answer: 'C',
      analysis: '偶数点有 2,4,6 共 3 个基本事件，概率为 3/6=1/2。'
    },
    {
      id: 'classical-prob-2',
      type: 'single',
      stem: '从 1,2,3,4 中任取一个数，取到质数的概率是：',
      options: ['A. 1/4', 'B. 1/2', 'C. 3/4', 'D. 1'],
      answer: 'B',
      analysis: '1~4 中质数为 2,3，共 2 个，概率 2/4=1/2。'
    },
    {
      id: 'classical-prob-3',
      type: 'fill',
      stem: '袋中有 3 个红球、2 个白球，任取一个球，取到红球的概率是____。',
      answer: '3/5',
      accept: ['3/5', '0.6'],
      analysis: '5 个球等可能，红球 3 个，概率 3/5。'
    },
    {
      id: 'classical-prob-4',
      type: 'judge',
      stem: '古典概型要求样本空间有限，且每个样本点发生的可能性相等。',
      answer: '对',
      analysis: '有限性与等可能性是古典概型的两个特征。'
    }
  ],
  independence: [
    {
      id: 'independence-1',
      type: 'single',
      stem: '若事件 A、B 相互独立，且 P(A)=0.4，P(B)=0.5，则 P(AB)=：',
      options: ['A. 0.1', 'B. 0.2', 'C. 0.7', 'D. 0.9'],
      answer: 'B',
      analysis: 'P(AB)=P(A)P(B)=0.4×0.5=0.2。'
    },
    {
      id: 'independence-2',
      type: 'single',
      stem: '若 A、B 相互独立，则下列不一定成立的是：',
      options: ['A. A 与 B̄ 独立', 'B. Ā 与 B 独立', 'C. A 与 B 互斥', 'D. P(AB)=P(A)P(B)'],
      answer: 'C',
      analysis: '独立事件可以同时发生，不一定互斥。'
    },
    {
      id: 'independence-3',
      type: 'fill',
      stem: '甲、乙独立解同一道题，解出的概率分别为 0.6 和 0.5，则两人都解出的概率为____。',
      answer: '0.3',
      accept: ['0.3', '3/10'],
      analysis: '0.6×0.5=0.3。'
    },
    {
      id: 'independence-4',
      type: 'judge',
      stem: '若 P(AB)=P(A)P(B)，则事件 A 与 B 相互独立。',
      answer: '对',
      analysis: '这是两个事件相互独立的定义。'
    }
  ],
  'frequency-prob': [
    {
      id: 'freq-prob-1',
      type: 'single',
      stem: '抛硬币 100 次，正面朝上 48 次，则正面朝上的频率为：',
      options: ['A. 0.48', 'B. 0.5', 'C. 0.52', 'D. 48'],
      answer: 'A',
      analysis: '频率=频数/试验次数=48/100=0.48。'
    },
    {
      id: 'freq-prob-2',
      type: 'single',
      stem: '关于频率与概率，下列说法正确的是：',
      options: ['A. 频率就是概率', 'B. 概率随试验次数变化', 'C. 大量重复试验时，频率通常稳定在概率附近', 'D. 试验次数越多，频率一定等于概率'],
      answer: 'C',
      analysis: '频率是试验值，概率是确定值；大量重复试验频率稳定于概率附近。'
    },
    {
      id: 'freq-prob-3',
      type: 'fill',
      stem: '某射手射击 200 次，命中 170 次，估计命中概率约为____。',
      answer: '0.85',
      accept: ['0.85', '17/20', '85%'],
      analysis: '用频率估计概率：170/200=0.85。'
    },
    {
      id: 'freq-prob-4',
      type: 'judge',
      stem: '概率为 0.01 的事件在一次试验中不可能发生。',
      answer: '错',
      analysis: '小概率事件在一次试验中仍可能发生，只是可能性小。'
    }
  ]
}

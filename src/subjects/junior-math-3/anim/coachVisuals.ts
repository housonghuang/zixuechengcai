export type CoachVisualKind = 'triangle' | 'congruent' | 'axis' | 'algebra' | 'factor' | 'fraction'

export interface CoachVisual {
  kind: CoachVisualKind
  /** 渲染模式，决定动态示意图的具体画法 */
  mode: string
  /** 示意图标题 / 动态读数说明 */
  caption: string
  /** 初始参数；拖动示意图下方滑块可继续调节 */
  param?: number
}

function C(kind: CoachVisualKind, mode: string, caption: string, param = 0): CoachVisual {
  return { kind, mode, caption, param }
}

/**
 * 33 个小节 × 4 个例题精讲标签页的动态示意图配置（共 132 组）。
 * 每个标签页对应一幅可随步骤播放、参数滑块变化的 SVG 动图。
 */
export const coachVisuals: Record<string, CoachVisual[]> = {
  /* ================= 第十三章 三角形 ================= */
  'j3-triangle-concept': [
    C('triangle', 'concept', '数三角形：底边分点越多，线段数按 1+2+… 递增', 2),
    C('triangle', 'concept', '按角分类：拖动顶点观察锐角、直角、钝角', 1),
    C('triangle', 'concept', '按边分类：等腰三角形两边相等', 0),
    C('triangle', 'concept', '顶点与对边：∠A 的对边记作 a', 3)
  ],
  'j3-triangle-side': [
    C('triangle', 'sides', '两边之和大于第三边：固定 4 和 7，调节第三边', 5),
    C('triangle', 'sides', '第三边取值范围：|7−4| < x < 7+4', 8),
    C('triangle', 'sides', '等腰三角形讨论：4、4、9 不能组成三角形', 9),
    C('triangle', 'sides', '整数边筛选：在范围内找奇数', 6)
  ],
  'j3-triangle-lines': [
    C('triangle', 'lines', '中线平分面积：S△ABD = S△ACD', 50),
    C('triangle', 'lines', '高的位置：钝角三角形两条高在外部', 120),
    C('triangle', 'lines', '三角形稳定性：三边固定形状不变', 60),
    C('triangle', 'lines', '中线分周长：周长差 = AB − AC', 45)
  ],
  'j3-triangle-angle': [
    C('triangle', 'angles', '内角和 180°：已知两角求第三角', 50),
    C('triangle', 'angles', '直角三角形两锐角互余', 90),
    C('triangle', 'angles', '比例求角：设一份为 x 列方程', 40),
    C('triangle', 'angles', '折叠求角：∠1 + ∠2 = 2∠A', 60)
  ],
  'j3-triangle-exterior': [
    C('triangle', 'exterior', '外角等于不相邻两内角之和', 50),
    C('triangle', 'exterior', '外角与相邻内角互补', 65),
    C('triangle', 'exterior', '外角和恒为 360°', 40),
    C('triangle', 'exterior', '外角平分线：取外角的一半', 70)
  ],
  'j3-topic-triangle': [
    C('triangle', 'topic', '8 字模型：∠A + ∠C = ∠B + ∠D', 40),
    C('triangle', 'topic', '飞镖模型：凹角 = 三个尖角之和', 55),
    C('triangle', 'topic', '双内角平分线：∠BOC = 90° + ½∠A', 70),
    C('triangle', 'topic', '三边等式判形状：配方后用非负性', 60)
  ],

  /* ================= 第十四章 全等三角形 ================= */
  'j3-congruent-concept': [
    C('congruent', 'transform', '全等三角形完全重合：对应边、对应角相等', 30),
    C('congruent', 'transform', '面积相等不一定全等：形状可以不同', 60),
    C('congruent', 'transform', '按对应顶点顺序书写全等符号', 80),
    C('congruent', 'transform', '全等求角：公共角与旋转角', 50)
  ],
  'j3-congruent-sss': [
    C('congruent', 'sss', '三边分别相等 → SSS 全等', 5),
    C('congruent', 'sss', 'SSA 不能判定：两边及一边对角', 6),
    C('congruent', 'sss', '尺规作等角：依据 SSS', 4),
    C('congruent', 'sss', '公共边 + 中点：SSS 证全等', 7)
  ],
  'j3-congruent-sas': [
    C('congruent', 'sas', '两边及其夹角分别相等 → SAS', 60),
    C('congruent', 'sas', '补充夹边：SAS 条件选择', 75),
    C('congruent', 'sas', '边—夹角—边：A 在中间', 45),
    C('congruent', 'sas', '手拉手模型：旋转后用 SAS', 35)
  ],
  'j3-congruent-asa': [
    C('congruent', 'asa', '两角及其夹边分别相等 → ASA', 50),
    C('congruent', 'asa', 'AAA 不能判定全等', 45),
    C('congruent', 'asa', '两角及一角对边 → AAS', 55),
    C('congruent', 'asa', '平行线 + 共线边：ASA 证全等', 40)
  ],
  'j3-congruent-hl': [
    C('congruent', 'hl', '斜边和一条直角边分别相等 → HL', 6),
    C('congruent', 'hl', 'HL 只适用于直角三角形', 8),
    C('congruent', 'hl', '区分斜边与直角边', 5),
    C('congruent', 'hl', '双垂线段相等：HL 与等边三角形', 7)
  ],
  'j3-angle-bisector': [
    C('congruent', 'bisector', '角平分线上的点到两边距离相等', 50),
    C('congruent', 'bisector', '到两边距离相等的点在角平分线上', 70),
    C('congruent', 'bisector', '直角三角形角平分线：DC = 距离', 60),
    C('congruent', 'bisector', '30° 角所对直角边是斜边一半', 45)
  ],
  'j3-topic-congruent': [
    C('congruent', 'model', '倍长中线：延长一倍构造 SAS 全等', 60),
    C('congruent', 'model', '模型辨析：倍长中线、手拉手、一线三等角', 75),
    C('congruent', 'model', '倍长中线转移线段：BE = AC', 45),
    C('congruent', 'model', '截长补短：把 a + b 拼到同一直线上', 80)
  ],

  /* ================= 第十五章 轴对称 ================= */
  'j3-axis-concept': [
    C('axis', 'fold', '轴对称图形：沿对称轴折叠两边重合', 50),
    C('axis', 'fold', '成轴对称必全等，全等不一定成轴对称', 70),
    C('axis', 'fold', '等边三角形有 3 条对称轴', 35),
    C('axis', 'fold', '轴对称求角：对应角相等', 60)
  ],
  'j3-perp-bisector': [
    C('axis', 'perp-bisector', '垂直平分线上的点到两端点距离相等', 50),
    C('axis', 'perp-bisector', '到两端点距离相等的点在垂直平分线上', 70),
    C('axis', 'perp-bisector', '垂直平分线求周长：DA 转化为 DB', 40),
    C('axis', 'perp-bisector', '垂直平分线产生等腰三角形', 60)
  ],
  'j3-axis-draw': [
    C('axis', 'coord', '关于 x 轴对称：横同纵反', 3),
    C('axis', 'coord', '关于 y 轴对称：纵同横反', -3),
    C('axis', 'coord', '已知对称求参数：列等量关系', 2),
    C('axis', 'coord', '坐标对称与作图', -2)
  ],
  'j3-isosceles': [
    C('axis', 'isosceles', '等腰三角形：两腰相等、两底角相等', 40),
    C('axis', 'isosceles', '等边对等角与等角对等边', 100),
    C('axis', 'isosceles', '已知顶角求底角', 80),
    C('axis', 'isosceles', '三线合一：中线、高、角平分线重合', 50)
  ],
  'j3-equilateral': [
    C('axis', 'equilateral', '等边三角形：三边相等、三角都是 60°', 5),
    C('axis', 'equilateral', '等边三角形有三条对称轴', 6),
    C('axis', 'equilateral', '60° 等腰三角形是等边三角形', 4),
    C('axis', 'equilateral', '等边三角形与 30° 角直角三角形', 7)
  ],
  'j3-shortest-path': [
    C('axis', 'shortest', '将军饮马：同侧作对称，两点之间线段最短', 120),
    C('axis', 'shortest', '异侧直接连：不需要作对称点', 160),
    C('axis', 'shortest', '对称点到对称轴距离相等', 90),
    C('axis', 'shortest', '共线时 PA + PB = A′B 最小', 140)
  ],

  /* ================= 第十六章 整式的乘法 ================= */
  'j3-power-multiply': [
    C('algebra', 'power', '同底数幂相乘：底数不变，指数相加', 3),
    C('algebra', 'power', '辨析：幂的乘法与合并同类项', 4),
    C('algebra', 'power', '系数为 1 时不漏写', 5),
    C('algebra', 'power', '逆用公式：aᵐ⁺ⁿ = aᵐ · aⁿ', 2)
  ],
  'j3-power-power': [
    C('algebra', 'power-power', '幂的乘方：底数不变，指数相乘', 3),
    C('algebra', 'power-power', '积的乘方：每个因式分别乘方', 2),
    C('algebra', 'power-power', '负号的偶次幂与奇次幂', 4),
    C('algebra', 'power-power', '逆用幂的乘方求高次幂', 3)
  ],
  'j3-poly-multiply': [
    C('algebra', 'poly', '单项式乘单项式：系数乘、指数加', 3),
    C('algebra', 'poly', '多项式乘法：每一项分别相乘', 4),
    C('algebra', 'poly', '单项式相乘求积', 2),
    C('algebra', 'poly', '整式化简求值：先化简再代入', 5)
  ],
  'j3-square-diff': [
    C('algebra', 'square-diff', '平方差公式：相同项平方减相反项平方', 3),
    C('algebra', 'square-diff', '判断能否用平方差公式', 4),
    C('algebra', 'square-diff', '接近整百数的简便计算', 2),
    C('algebra', 'square-diff', '逆用平方差公式求值', 5)
  ],
  'j3-perfect-square': [
    C('algebra', 'perfect', '完全平方公式：首平方、尾平方、积的 2 倍在中央', 2),
    C('algebra', 'perfect', '公式变形：(a+b)² − (a−b)² = 4ab', 3),
    C('algebra', 'perfect', '完全平方式求参数：注意 ±', 4),
    C('algebra', 'perfect', '已知和与积求平方和', 2)
  ],

  /* ================= 第十七章 因式分解 ================= */
  'j3-factor-common': [
    C('factor', 'common', '提公因式：ab + ac = a(b + c)', 3),
    C('factor', 'common', '首项为负先提负号，括号内变号', 4),
    C('factor', 'common', '提公因式法分解要彻底', 2),
    C('factor', 'common', '提公因式后整体代入求值', 5)
  ],
  'j3-factor-formula': [
    C('factor', 'formula', '平方差公式分解：a² − b² = (a+b)(a−b)', 3),
    C('factor', 'formula', '公式法辨析：平方差与完全平方', 4),
    C('factor', 'formula', '完全平方公式分解：首尾平方看中间', 2),
    C('factor', 'formula', '先提公因式再用公式', 5)
  ],
  'j3-topic-factor': [
    C('factor', 'topic', '综合分解：一提二套三检查', 2),
    C('factor', 'topic', '分解彻底性：检查每个因式', 3),
    C('factor', 'topic', '因式分解后整体代入', 4),
    C('factor', 'topic', '配方法与非负性求值', 5)
  ],

  /* ================= 第十八章 分式 ================= */
  'j3-fraction-concept': [
    C('fraction', 'concept', '分式有意义：分母不为 0', 3),
    C('fraction', 'concept', '分母含字母才是分式', 4),
    C('fraction', 'concept', '分式值为 0：分子为 0 且分母不为 0', 4),
    C('fraction', 'concept', '分式求值：先检验分母', 5)
  ],
  'j3-fraction-property': [
    C('fraction', 'property', '分式基本性质：分子分母同乘同一个不为 0 的整式', 2),
    C('fraction', 'property', '约分与符号法则', 3),
    C('fraction', 'property', '约分前先因式分解', 4),
    C('fraction', 'property', '设比例系数 k 求值', 5)
  ],
  'j3-fraction-multiply': [
    C('fraction', 'multiply', '分式乘法：分子乘分子、分母乘分母', 2),
    C('fraction', 'multiply', '分式除法：乘除式的倒数', 3),
    C('fraction', 'multiply', '分式除法计算', 4),
    C('fraction', 'multiply', '分式化简求值：先化简再代入', 5)
  ],
  'j3-fraction-add': [
    C('fraction', 'add', '同分母分式加减：分母不变、分子相加减', 3),
    C('fraction', 'add', '异分母先通分：最简公分母', 4),
    C('fraction', 'add', '通分后分子相减注意变号', 5),
    C('fraction', 'add', '分式混合运算：先括号内再乘除', 6)
  ],
  'j3-integer-exponent': [
    C('fraction', 'exponent', '负整数指数幂：a⁻ⁿ = 1/aⁿ', 2),
    C('fraction', 'exponent', '整数指数幂辨析：分数取倒数再乘方', 3),
    C('fraction', 'exponent', '科学记数法：小数点右移几位，指数为负几', 4),
    C('fraction', 'exponent', '零指数幂：底数不为 0 时等于 1', 5)
  ],
  'j3-fraction-equation': [
    C('fraction', 'equation', '解分式方程：去分母后必须检验', 4),
    C('fraction', 'equation', '增根：使最简公分母为 0 的根', 2),
    C('fraction', 'equation', '增根求参数：代入整式方程', 4),
    C('fraction', 'equation', '分式方程应用：数量 = 总价 ÷ 单价', 4)
  ]
}

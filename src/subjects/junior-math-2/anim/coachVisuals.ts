export type CoachVisualKind = 'lines' | 'numberline' | 'coord' | 'algebra' | 'inequality' | 'chart'

export interface CoachVisual {
  kind: CoachVisualKind
  /** 渲染模式，决定动态示意图的具体画法 */
  mode: string
  /** 示意图标题 / 动态读数说明 */
  caption: string
  /** 初始参数；部分模式支持在示意图下方继续拖动调节 */
  param?: number
  /** 坐标/点的初始值（coord 等模式使用） */
  points?: [number, number][]
}

function C(
  kind: CoachVisualKind,
  mode: string,
  caption: string,
  param = 0,
  points?: [number, number][]
): CoachVisual {
  return { kind, mode, caption, param, points }
}

/**
 * 32 个小节 × 4 个例题精讲标签页的动态示意图配置。
 * 每个标签页对应一幅可随步骤播放、参数滑块变化的 SVG 动图，
 * 与高一上数学 TriGraphCoach / TrigIdentityCoach 的精讲内嵌动画标准对齐。
 */
export const coachVisuals: Record<string, CoachVisual[]> = {
  'j2-lines-intersect': [
    C('lines', 'vertical', '对顶角相等：拖动角度看 ∠BOC 与 ∠AOD', 50),
    C('lines', 'vertical', '邻补角互补：四个角两两互补', 60),
    C('lines', 'vertical', '邻补角差倍关系：设未知数列方程', 40),
    C('lines', 'vertical', '三线共点：对顶角成对出现', 70)
  ],
  'j2-perpendicular': [
    C('lines', 'perpendicular', '垂线段最短：移动 Q 比较 PQ 与 PH', 3),
    C('lines', 'perpendicular', '点到直线距离 = 垂线段长度', 4),
    C('lines', 'perpendicular', '垂足与直角标记', 5),
    C('lines', 'perpendicular', '垂直 + 角平分线综合', 6)
  ],
  'j2-three-lines': [
    C('lines', 'three-corresponding', '同位角：截线同旁、两直线同方（4 对）', 60),
    C('lines', 'three-alternate', '内错角：截线两旁、两直线之间（2 对）', 60),
    C('lines', 'three-cointerior', '同旁内角：截线同旁、两直线之间（2 对）', 60),
    C('lines', 'three-count', '三线八角数量关系：4、2、2', 60)
  ],
  'j2-parallel-concept': [
    C('lines', 'parallel-judge', '过直线外一点作平行线：只有倾斜角为 0° 的一条', 0),
    C('lines', 'parallel-judge', '改变倾斜角，直线与已知直线相交', 15),
    C('lines', 'parallel-judge', '平行公理推论：平行于同一直线的两直线平行', 0),
    C('lines', 'parallel', '同一平面内两条直线的位置关系', 60)
  ],
  'j2-parallel-judge': [
    C('lines', 'parallel-judge', '同位角相等 → a ∥ b', 0),
    C('lines', 'parallel-judge', '内错角相等 → a ∥ b', 0),
    C('lines', 'parallel-judge', '同旁内角互补 → a ∥ b', 0),
    C('lines', 'parallel-judge', '角不相等时不平行：拖动滑块观察', 12)
  ],
  'j2-parallel-property': [
    C('lines', 'parallel', '两直线平行，同位角相等', 65),
    C('lines', 'parallel', '两直线平行，同旁内角互补', 115),
    C('lines', 'fold', '折叠与平行线：∠A′FB = 180° − 2∠AFE', 58),
    C('lines', 'bisector', '平行线 + 角平分线：∠ABC = 2∠ABE', 36)
  ],
  'j2-proposition': [
    C('lines', 'logic', '对顶角相等：真命题，需要推理证明', 1),
    C('lines', 'logic', '若 a² = b² 则 a = b：反例 a = 2，b = −2', 0),
    C('lines', 'logic', '内错角相等：缺少两直线平行前提', 0),
    C('lines', 'logic', '同角的补角相等：真命题', 1)
  ],
  'j2-translation': [
    C('lines', 'translation', '平移不改变形状和大小', 3),
    C('lines', 'translation', '右加左减、上加下减', 4),
    C('lines', 'translation', '对应点连线平行且相等', 5),
    C('lines', 'translation', '平移对应角相等', 6)
  ],
  'j2-topic-parallel': [
    C('lines', 'inflection', '猪蹄模型：∠APC = ∠BAP + ∠DCP', 300),
    C('lines', 'inflection', '铅笔头模型：三个角之和为 360°', 280),
    C('lines', 'inflection', '平行线 + 角平分线', 320),
    C('lines', 'inflection', '锯齿模型：左右两侧角之和相等', 340)
  ],
  'j2-square-root': [
    C('numberline', 'square', '边长 n 的正方形面积为 n²，平方根 ±n', 7),
    C('numberline', 'square', '开平方与平方互为逆运算', 5),
    C('numberline', 'square', '正数有两个平方根，互为相反数', 9),
    C('numberline', 'square', '算术平方根是非负的平方根', 4)
  ],
  'j2-cube-root': [
    C('numberline', 'cube', '棱长为 n 的正方体体积为 n³', 3),
    C('numberline', 'cube', '负数的立方根是负数', -3),
    C('numberline', 'cube', '任何实数都有唯一的立方根', 4),
    C('numberline', 'cube', '立方根含参：被开方数互为相反数', 2)
  ],
  'j2-real-number': [
    C('numberline', 'irrational', 'π、√2 等无限不循环小数是无理数', 1.414),
    C('numberline', 'irrational', '实数与数轴上的点一一对应', 3.142),
    C('numberline', 'irrational', '负无理数在原点左侧', -1.414),
    C('numberline', 'irrational', '实数可以比较大小、求绝对值', 2.236)
  ],
  'j2-topic-real': [
    C('numberline', 'estimate', '估算 √n：找两侧最接近的完全平方数', 17),
    C('numberline', 'estimate', '整数部分与小数部分', 10),
    C('numberline', 'estimate', '无理数比较大小：平方法', 5),
    C('numberline', 'estimate', '实数化简：先判断绝对值内符号', 7)
  ],
  'j2-coord-concept': [
    C('coord', 'quadrant', '四个象限的坐标符号', 0, [[2, 3]]),
    C('coord', 'quadrant', '坐标轴上的点不属于任何象限', 0, [[-3, 2]]),
    C('coord', 'quadrant', '点到坐标轴的距离', 0, [[0, -4]]),
    C('coord', 'quadrant', '关于坐标轴对称的点', 0, [[2, -3]])
  ],
  'j2-coord-figure': [
    C('coord', 'triangle', '三角形面积：底 × 高 ÷ 2', 0, [[-3, 0], [2, 0], [1, 3]]),
    C('coord', 'triangle', '长方形顶点坐标与面积', 0, [[-3, -1], [1, -1], [1, 2], [-3, 2]]),
    C('coord', 'triangle', '线段中点坐标公式', 0, [[-3, 0], [1, 2]]),
    C('coord', 'triangle', '割补法求坐标系中的面积', 0, [[-2, -1], [2, 0], [0, 3]])
  ],
  'j2-coord-location': [
    C('coord', 'location', '用坐标表示地理位置：东、北为正', 0, [[2, 3]]),
    C('coord', 'location', '方位角与距离', 0, [[-3, -1]]),
    C('coord', 'location', '比例尺与单位长度', 0, [[1, -2]]),
    C('coord', 'location', '相对位置：先东西、后南北', 0, [[-2, 2]])
  ],
  'j2-coord-translate': [
    C('coord', 'translate', '点的平移：右加左减，上加下减', 3),
    C('coord', 'translate', '图形的平移：各顶点同规律变化', 2),
    C('coord', 'translate', '平移后坐标逆推', -2),
    C('coord', 'translate', '平移不改变图形的面积', 4)
  ],
  'j2-topic-coord': [
    C('coord', 'triangle', '坐标与面积：以坐标轴上的边为底', 0, [[-2, 0], [3, 0], [1, 4]]),
    C('coord', 'triangle', '已知面积求点坐标：注意绝对值与两解', 0, [[0, 0], [3, 0], [0, 4]]),
    C('coord', 'pattern', '坐标规律：横向序号、纵向奇偶', 6),
    C('coord', 'pattern', '坐标轴上的含参点', 8)
  ],
  'j2-system-concept': [
    C('algebra', 'line', '二元一次方程有无数个解', 1),
    C('algebra', 'line', '二元一次方程组的公共解', 2),
    C('algebra', 'line', '含参数的定义问题：次数为 1 且系数不为 0', 3),
    C('algebra', 'line', '检验一组数是否为方程的解', 4)
  ],
  'j2-system-substitution': [
    C('algebra', 'substitute', '代入消元：把 y 用含 x 的式子表示', 2),
    C('algebra', 'substitute', '代入后解一元一次方程', 2),
    C('algebra', 'substitute', '整体代入求代数式的值', 3),
    C('algebra', 'substitute', '代入法解实际应用题', 4)
  ],
  'j2-system-elimination': [
    C('algebra', 'eliminate', '系数互为相反数：两式相加消元', 2),
    C('algebra', 'eliminate', '系数不同先变形，再加减消元', 3),
    C('algebra', 'eliminate', '整体加减求 x + y', 2),
    C('algebra', 'eliminate', '同解与错解问题', 4)
  ],
  'j2-system-application': [
    C('algebra', 'application', '和差倍分：设未知数，把总量拆成两部分', 12),
    C('algebra', 'balance', '配套问题：螺母数 = 2 × 螺栓数', 12),
    C('algebra', 'application', '销售问题：单价 × 数量 = 总价', 14),
    C('algebra', 'application', '行程问题：路程 = 速度 × 时间', 10)
  ],
  'j2-system-triple': [
    C('algebra', 'triple', '三元一次方程组：三式相加求三数和', 6),
    C('algebra', 'triple', '消去同一个未知数，化为二元方程组', 3),
    C('algebra', 'triple', '三元一次方程组的标准消元流程', 4),
    C('algebra', 'triple', '三元一次方程组与实际问题', 5)
  ],
  'j2-topic-system': [
    C('algebra', 'param', '已知解与附加条件求参数 k', 1.4),
    C('algebra', 'param', '含参方程组解的范围', 1.2),
    C('algebra', 'param', '整体消元求 x + y 或 x − y', 1.6),
    C('algebra', 'param', '错解还原：错解满足未被看错的方程', 1.8)
  ],
  'j2-inequality-concept': [
    C('inequality', 'interval-closed', '不等式的解集：x ≥ a', 1),
    C('inequality', 'interval-closed', '数轴表示：实心含等号、空心不含', 2),
    C('inequality', 'interval-open', '解集是所有解的集合', -1),
    C('inequality', 'interval-closed', '检验一个数是否为不等式的解', 3)
  ],
  'j2-inequality-property': [
    C('inequality', 'property', '两边同加（减）同一个数，方向不变', 2),
    C('inequality', 'property', '两边同乘（除以）正数，方向不变', 3),
    C('inequality', 'property', '两边同乘（除以）负数，方向改变', -2),
    C('inequality', 'property', '由解集方向判断参数的正负', -1)
  ],
  'j2-linear-inequality': [
    C('inequality', 'interval-open', '解一元一次不等式：移项、合并、系数化 1', 2),
    C('inequality', 'interval-open', '去分母与去括号的注意事项', 3),
    C('inequality', 'interval-closed', '求不等式的整数解', 1),
    C('inequality', 'param-line', '含参不等式的解集与变号', 2.8)
  ],
  'j2-inequality-system': [
    C('inequality', 'system', '分别求解，在数轴上找公共部分', 1),
    C('inequality', 'system', '同大取大、同小取小、大小小大中间找', -2),
    C('inequality', 'system', '不等式组的整数解', 1),
    C('inequality', 'system', '含参不等式组恰有 n 个整数解', -1)
  ],
  'j2-topic-inequality': [
    C('inequality', 'plan', '方案选择：比较两种收费方式', 12),
    C('inequality', 'plan', '费用最优化：边界点与整数解', 8),
    C('inequality', 'water', '阶梯计费：先判断所在区间', 22),
    C('inequality', 'param-line', '含参不等式与分类讨论', 1.2)
  ],
  'j2-survey': [
    C('chart', 'sample', '全面调查与抽样调查', 30),
    C('chart', 'sample', '总体、个体、样本与样本容量', 20),
    C('chart', 'sample', '样本要随机、广泛、有代表性', 40),
    C('chart', 'sample', '频数与频率：频率 = 频数 ÷ 总数', 25)
  ],
  'j2-histogram': [
    C('chart', 'histogram', '直方图：极差、组距与组数', 10),
    C('chart', 'histogram', '组数 = 极差 ÷ 组距（向上取整）', 8),
    C('chart', 'histogram', '读直方图：各组频数之和等于总数', 12),
    C('chart', 'histogram', '用样本估计总体', 6)
  ],
  'j2-topic-data': [
    C('chart', 'bar', '比较数量多少：选择条形统计图', 35),
    C('chart', 'pie', '表示部分占总体百分比：选择扇形统计图', 30),
    C('chart', 'line', '反映变化趋势：选择折线统计图', 25),
    C('chart', 'pie', '扇形圆心角 = 360° × 百分比', 20)
  ]
}

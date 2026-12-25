/** 物理知识点标签：按小节归属，题目会自动继承 */
export const lessonTags: Record<string, string[]> = {
  particle: ['质点', '参考系', '理想化模型'],
  'time-displacement': ['时间与时刻', '位移与路程', '矢量与标量'],
  velocity: ['速度', '平均速度', '瞬时速度', '平均速率'],
  acceleration: ['加速度', '速度变化率', 'a与v方向'],

  'paper-tape': ['打点计时器', '纸带实验', '逐差法', '瞬时速度'],
  'velocity-time': ['v-t图像', '匀变速直线运动', '速度公式'],
  'displacement-time': ['位移公式', '刹车问题', '多过程运动'],
  'motion-images': ['运动图像', 'x-t图像', 'v-t图像', '斜率与面积'],
  pursuit: ['追及相遇', '速度相等临界', '最大最小距离'],
  'free-fall': ['自由落体', '重力加速度', '最后1秒'],

  'gravity-elastic': ['重力', '弹力', '胡克定律', '重心'],
  'hooke-law': ['胡克定律', 'F-x图像', '劲度系数', '实验'],
  friction: ['摩擦力', '静摩擦', '滑动摩擦', '传送带'],
  'force-composition': ['力的合成', '平行四边形定则', '合力范围'],
  'force-experiment': ['力的合成实验', '等效替代', '实验操作'],
  equilibrium: ['共点力平衡', '三力平衡', '动态平衡'],

  'newton-first': ['牛顿第一定律', '惯性', '力与运动'],
  'newton-second': ['牛顿第二定律', '连接体', '整体法与隔离法', '板块模型', 'F-a图像', '瞬时加速度', '轻绳与弹簧模型', '变力分析'],
  'acceleration-experiment': ['牛二实验', 'a-F图像', '平衡摩擦力', '实验误差'],
  'newton-third': ['牛顿第三定律', '作用力与反作用力', '平衡力'],
  weightlessness: ['超重失重', '视重', '电梯问题', '完全失重'],
  'newton-second-applications': ['牛顿第二定律应用', '两类动力学问题', '超重失重', '整体法', '最省力', '多过程问题', '临界问题', '斜杆模型'],
  'newton-laws-comprehensive': ['牛顿运动定律综合应用', '动力学图像', '传送带模型', '滑块—木板模型', '连接体', '等时圆', '整体法与隔离法', '相对位移', '极限法']
}

export const chapterTags: Record<string, string[]> = {
  p1: ['运动的描述'],
  p2: ['匀变速直线运动'],
  p3: ['相互作用'],
  p4: ['牛顿运动定律']
}

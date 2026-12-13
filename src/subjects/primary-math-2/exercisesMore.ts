import type { Exercise } from '../../core/types'

export const exercisesMore: Record<string, Exercise[]> = {
  'pm2-ratio-meaning': [
    { id: 'pm2-rm-1', type: 'judge', stem: '表示两个比相等的式子叫做比例。', answer: '对', difficulty: 1 },
    { id: 'pm2-rm-2', type: 'fill', stem: '3 : 4 = 9 : ____', answer: '12', difficulty: 1 },
    {
      id: 'pm2-rm-3',
      type: 'single',
      stem: '在比例 3 : 4 = 9 : 12 中，外项是（ ）。',
      options: ['3 和 12', '4 和 9', '3 和 9', '4 和 12'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-rm-4', type: 'judge', stem: '6 : 8 和 9 : 12 能组成比例。', answer: '对', difficulty: 2 },
    { id: 'pm2-rm-5', type: 'judge', stem: '任意两个比都能组成比例。', answer: '错', difficulty: 1 },
    { id: 'pm2-rm-6', type: 'fill', stem: '4 : 5 = ____ : 15', answer: '12', difficulty: 2 }
  ],
  'pm2-ratio-property': [
    { id: 'pm2-rp-1', type: 'fill', stem: '3 : 4 = 9 : 12 中，外项积是 ____。', answer: '36', difficulty: 1 },
    { id: 'pm2-rp-2', type: 'fill', stem: '3 : 4 = 9 : 12 中，内项积是 ____。', answer: '36', difficulty: 1 },
    { id: 'pm2-rp-3', type: 'judge', stem: '比例中两个外项的积等于两个内项的积。', answer: '对', difficulty: 1 },
    { id: 'pm2-rp-4', type: 'fill', stem: '4 : 5 和 8 : 10 中，4 × 10 = ____。', answer: '40', difficulty: 1 },
    { id: 'pm2-rp-5', type: 'judge', stem: '4 : 5 和 8 : 10 能组成比例。', answer: '对', difficulty: 2 },
    { id: 'pm2-rp-6', type: 'fill', stem: '如果 5 : 6 = x : 12，那么 x = ____。', answer: '10', difficulty: 2 }
  ],
  'pm2-ratio-solve': [
    { id: 'pm2-rs-1', type: 'fill', stem: '3 : 8 = x : 16，x = ____。', answer: '6', difficulty: 1 },
    { id: 'pm2-rs-2', type: 'fill', stem: 'x : 5 = 4 : 10，x = ____。', answer: '2', difficulty: 1 },
    { id: 'pm2-rs-3', type: 'fill', stem: '2 : 3 = 8 : x，x = ____。', answer: '12', difficulty: 2 },
    { id: 'pm2-rs-4', type: 'fill', stem: 'x : 6 = 5 : 3，x = ____。', answer: '10', difficulty: 2 },
    { id: 'pm2-rs-5', type: 'judge', stem: '解比例的依据是比例的基本性质。', answer: '对', difficulty: 1 },
    { id: 'pm2-rs-6', type: 'fill', stem: '4 : x = 2 : 7，x = ____。', answer: '14', difficulty: 2 }
  ],
  'pm2-direct': [
    { id: 'pm2-dr-1', type: 'judge', stem: '速度一定，路程和时间成正比例。', answer: '对', difficulty: 1 },
    { id: 'pm2-dr-2', type: 'judge', stem: '单价一定，总价和数量成正比例。', answer: '对', difficulty: 1 },
    { id: 'pm2-dr-3', type: 'judge', stem: '两种量一起变大，就一定成正比例。', answer: '错', difficulty: 2 },
    {
      id: 'pm2-dr-4',
      type: 'single',
      stem: '正比例关系中，两种量的（ ）一定。',
      options: ['比值', '乘积', '和', '差'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-dr-5', type: 'fill', stem: 'y 与 x 成正比例，x = 3 时 y = 12，x = 5 时 y = ____。', answer: '20', difficulty: 2 },
    { id: 'pm2-dr-6', type: 'judge', stem: '正比例图像是一条经过原点的直线。', answer: '对', difficulty: 1 }
  ],
  'pm2-inverse': [
    { id: 'pm2-iv-1', type: 'judge', stem: '路程一定，速度和时间成反比例。', answer: '对', difficulty: 1 },
    { id: 'pm2-iv-2', type: 'judge', stem: '总价一定，单价和数量成反比例。', answer: '对', difficulty: 1 },
    {
      id: 'pm2-iv-3',
      type: 'single',
      stem: '反比例关系中，两种量的（ ）一定。',
      options: ['乘积', '比值', '和', '差'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-iv-4', type: 'judge', stem: '一个量变大另一个量变小，就一定成反比例。', answer: '错', difficulty: 2 },
    { id: 'pm2-iv-5', type: 'fill', stem: 'x 与 y 成反比例，x = 3 时 y = 8，x = 6 时 y = ____。', answer: '4', difficulty: 2 },
    { id: 'pm2-iv-6', type: 'judge', stem: '反比例图像是一条曲线。', answer: '对', difficulty: 1 }
  ],
  'pm2-scale': [
    { id: 'pm2-sc-1', type: 'fill', stem: '实际距离 2000 米，比例尺 1:50000，图上距离是 ____ 厘米。', answer: '4', difficulty: 2 },
    { id: 'pm2-sc-2', type: 'fill', stem: '图上距离 3 厘米，比例尺 1:20000，实际距离是 ____ 米。', answer: '600', difficulty: 2 },
    { id: 'pm2-sc-3', type: 'fill', stem: '比例尺 1:100000 表示图上 1 厘米相当于实际 ____ 千米。', answer: '1', difficulty: 1 },
    {
      id: 'pm2-sc-4',
      type: 'single',
      stem: '比例尺是一个（ ）。',
      options: ['比', '长度', '面积', '百分数'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-sc-5', type: 'judge', stem: '计算比例尺时，图上距离和实际距离要统一单位。', answer: '对', difficulty: 1 },
    { id: 'pm2-sc-6', type: 'fill', stem: '实际距离 5 千米，比例尺 1:100000，图上距离是 ____ 厘米。', answer: '5', difficulty: 2 }
  ],
  'pm2-zoom': [
    { id: 'pm2-zm-1', type: 'fill', stem: '长方形长 6 厘米、宽 4 厘米，按 2 : 1 放大后长 ____ 厘米。', answer: '12', difficulty: 1 },
    { id: 'pm2-zm-2', type: 'fill', stem: '长方形长 6 厘米、宽 4 厘米，按 1 : 2 缩小后宽 ____ 厘米。', answer: '2', difficulty: 1 },
    { id: 'pm2-zm-3', type: 'judge', stem: '图形放大后形状不变。', answer: '对', difficulty: 1 },
    { id: 'pm2-zm-4', type: 'judge', stem: '边长扩大到原来的 2 倍，面积也扩大到原来的 2 倍。', answer: '错', difficulty: 2 },
    { id: 'pm2-zm-5', type: 'fill', stem: '边长扩大到原来的 3 倍，面积扩大到原来的 ____ 倍。', answer: '9', difficulty: 2 },
    { id: 'pm2-zm-6', type: 'judge', stem: '放大或缩小时，各边要按同一比变化。', answer: '对', difficulty: 1 }
  ],
  'pm2-proportion-apply': [
    { id: 'pm2-pa-1', type: 'fill', stem: '买 3 千克苹果用 12 元，买 5 千克用 ____ 元。', answer: '20', difficulty: 2 },
    { id: 'pm2-pa-2', type: 'fill', stem: '速度 60 千米/时用 4 小时，速度 80 千米/时用 ____ 小时。', answer: '3', difficulty: 2 },
    { id: 'pm2-pa-3', type: 'judge', stem: '用比例解决问题前，先判断两种量成什么比例。', answer: '对', difficulty: 1 },
    {
      id: 'pm2-pa-4',
      type: 'single',
      stem: '路程一定，速度和时间成（ ）。',
      options: ['正比例', '反比例', '不成比例', '无法判断'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm2-pa-5', type: 'fill', stem: '4 小时耕地 20 公顷，照这样 6 小时耕地 ____ 公顷。', answer: '30', difficulty: 2 },
    { id: 'pm2-pa-6', type: 'fill', stem: '一批货每天运 30 吨，8 天运完；每天运 40 吨，____ 天运完。', answer: '6', difficulty: 2 }
  ],
  'pm2-bike': [
    { id: 'pm2-bk-1', type: 'fill', stem: '前齿轮 48 齿，后齿轮 16 齿，前齿轮转 1 圈，后齿轮转 ____ 圈。', answer: '3', difficulty: 1 },
    { id: 'pm2-bk-2', type: 'fill', stem: '车轮半径 0.3 米，车轮周长是 ____ 米。（π 取 3.14）', answer: '1.884', difficulty: 2 },
    { id: 'pm2-bk-3', type: 'fill', stem: '前齿轮 36 齿，后齿轮 12 齿，齿数比是 ____。', answer: '3', difficulty: 1 },
    { id: 'pm2-bk-4', type: 'judge', stem: '前齿轮齿数 ÷ 后齿轮齿数 = 后轮转数。', answer: '对', difficulty: 1 },
    { id: 'pm2-bk-5', type: 'fill', stem: '车轮周长 2 米，后轮转 5 圈，前进 ____ 米。', answer: '10', difficulty: 1 },
    { id: 'pm2-bk-6', type: 'judge', stem: '自行车前进的路程等于车轮周长乘以后轮转数。', answer: '对', difficulty: 1 }
  ],
  'pm2-pigeon-1': [
    { id: 'pm2-pg1-1', type: 'fill', stem: '4 支铅笔放进 3 个笔筒，至少有一个笔筒放 ____ 支。', answer: '2', difficulty: 1 },
    { id: 'pm2-pg1-2', type: 'fill', stem: '7 只鸽子飞进 3 个鸽笼，至少有一个鸽笼飞进 ____ 只。', answer: '3', difficulty: 2 },
    { id: 'pm2-pg1-3', type: 'fill', stem: '10 个苹果放进 3 个盘子，至少有一个盘子放 ____ 个。', answer: '4', difficulty: 2 },
    { id: 'pm2-pg1-4', type: 'judge', stem: '把 n 个物体放进 m 个抽屉，至少有一个抽屉有 ⌈n/m⌉ 个。', answer: '对', difficulty: 1 },
    { id: 'pm2-pg1-5', type: 'judge', stem: '7 ÷ 3 = 2……1，所以答案一定是 2。', answer: '错', difficulty: 1 },
    { id: 'pm2-pg1-6', type: 'fill', stem: '13 本书放进 4 个抽屉，至少有一个抽屉放 ____ 本。', answer: '4', difficulty: 2 }
  ],
  'pm2-pigeon-2': [
    { id: 'pm2-pg2-1', type: 'fill', stem: '红、黄、蓝三种球各 10 个，至少摸 ____ 个才能保证有 2 个同色。', answer: '4', difficulty: 2 },
    { id: 'pm2-pg2-2', type: 'fill', stem: '红、黄、蓝三种球各 10 个，至少摸 ____ 个才能保证有 3 个同色。', answer: '7', difficulty: 3 },
    { id: 'pm2-pg2-3', type: 'judge', stem: '“保证”要考虑最不利的情况。', answer: '对', difficulty: 1 },
    { id: 'pm2-pg2-4', type: 'judge', stem: '摸 3 个球一定能保证有 2 个同色。', answer: '错', difficulty: 2 },
    { id: 'pm2-pg2-5', type: 'fill', stem: '红、黄两种球各 10 个，至少摸 ____ 个才能保证有 3 个同色。', answer: '5', difficulty: 3 },
    { id: 'pm2-pg2-6', type: 'judge', stem: '最不利原则是先让每种情况尽量平均。', answer: '对', difficulty: 1 }
  ],
  'pm2-review-number': [
    { id: 'pm2-rn-1', type: 'fill', stem: '3/4 ÷ 3/8 = ____', answer: '2', difficulty: 1 },
    { id: 'pm2-rn-2', type: 'fill', stem: '75% = ____（填小数）', answer: '0.75', difficulty: 1 },
    { id: 'pm2-rn-3', type: 'fill', stem: '5 - (-3) = ____', answer: '8', difficulty: 2 },
    { id: 'pm2-rn-4', type: 'fill', stem: '解比例 3 : x = 6 : 10，x = ____。', answer: '5', difficulty: 2 },
    { id: 'pm2-rn-5', type: 'judge', stem: '0 是负数。', answer: '错', difficulty: 1 },
    { id: 'pm2-rn-6', type: 'judge', stem: '分数除法中只把除数变成倒数。', answer: '对', difficulty: 1 }
  ],
  'pm2-review-geometry': [
    { id: 'pm2-rg-1', type: 'fill', stem: '圆柱半径 2 厘米，高 5 厘米，体积是 ____ 立方厘米。（π 取 3.14）', answer: '62.8', difficulty: 2 },
    { id: 'pm2-rg-2', type: 'fill', stem: '圆锥半径 3 厘米，高 6 厘米，体积是 ____ 立方厘米。（π 取 3.14）', answer: '56.52', difficulty: 2 },
    { id: 'pm2-rg-3', type: 'fill', stem: '圆柱和圆锥等底等高，圆柱体积 90 立方厘米，圆锥体积是 ____ 立方厘米。', answer: '30', difficulty: 1 },
    { id: 'pm2-rg-4', type: 'judge', stem: '圆柱侧面展开是长方形。', answer: '对', difficulty: 1 },
    { id: 'pm2-rg-5', type: 'judge', stem: '圆锥体积公式不需要乘 1/3。', answer: '错', difficulty: 1 },
    { id: 'pm2-rg-6', type: 'fill', stem: '圆柱侧面积 94.2 平方厘米，高 5 厘米，底面周长是 ____ 厘米。', answer: '18.84', difficulty: 2 }
  ],
  'pm2-review-stats': [
    {
      id: 'pm2-rst-1',
      type: 'single',
      stem: '要表示部分与整体的关系，选择（ ）最合适。',
      options: ['条形统计图', '折线统计图', '扇形统计图', '统计表'],
      answer: 'C',
      difficulty: 1
    },
    {
      id: 'pm2-rst-2',
      type: 'single',
      stem: '要表示气温变化趋势，选择（ ）最合适。',
      options: ['条形统计图', '折线统计图', '扇形统计图', '统计表'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm2-rst-3', type: 'fill', stem: '80、90、85、95、90 的平均数是 ____。', answer: '88', difficulty: 2 },
    { id: 'pm2-rst-4', type: 'fill', stem: '80、90、85、95、90 的众数是 ____。', answer: '90', difficulty: 2 },
    { id: 'pm2-rst-5', type: 'judge', stem: '平均数容易受极端值影响。', answer: '对', difficulty: 1 },
    { id: 'pm2-rst-6', type: 'judge', stem: '扇形统计图可以直接看出各部分的具体数量。', answer: '错', difficulty: 1 }
  ],
  'pm2-review-thinking': [
    { id: 'pm2-rt-1', type: 'fill', stem: '1 + 3 + 5 + 7 = ____', answer: '16', difficulty: 1 },
    { id: 'pm2-rt-2', type: 'fill', stem: '1 + 3 + 5 + … + 19 = ____', answer: '100', difficulty: 2 },
    { id: 'pm2-rt-3', type: 'judge', stem: '连续 n 个奇数的和等于 n²。', answer: '对', difficulty: 1 },
    { id: 'pm2-rt-4', type: 'judge', stem: '只凭一个例子就能得出一般规律。', answer: '错', difficulty: 1 },
    { id: 'pm2-rt-5', type: 'fill', stem: '1/2 + 1/4 + 1/8 = ____', answer: '7/8', accept: ['0.875'], difficulty: 1 },
    { id: 'pm2-rt-6', type: 'fill', stem: '1/2 + 1/4 + 1/8 + 1/16 = ____', answer: '15/16', accept: ['0.9375'], difficulty: 2 }
  ],
  'pm2-review-practice': [
    { id: 'pm2-rpr-1', type: 'judge', stem: '综合实践要先提出问题，再收集数据。', answer: '对', difficulty: 1 },
    { id: 'pm2-rpr-2', type: 'judge', stem: '统计结论不需要数据支持。', answer: '错', difficulty: 1 },
    { id: 'pm2-rpr-3', type: 'fill', stem: '调查 50 人，30 人选择绿色出行，占 ____%。', answer: '60%', accept: ['60'], difficulty: 1 },
    { id: 'pm2-rpr-4', type: 'fill', stem: '北京五日游每天 300 元，5 天共 ____ 元。', answer: '1500', difficulty: 1 },
    { id: 'pm2-rpr-5', type: 'judge', stem: '邮票面值可以组合出不同的邮资。', answer: '对', difficulty: 1 },
    { id: 'pm2-rpr-6', type: 'judge', stem: '有趣的平衡实验中，杠杆平衡与距离无关。', answer: '错', difficulty: 1 }
  ],
  'pm2-review-apply': [
    { id: 'pm2-ra-1', type: 'fill', stem: '原价 500 元，打八折后再打九折，现价 ____ 元。', answer: '360', difficulty: 3 },
    { id: 'pm2-ra-2', type: 'fill', stem: '圆柱体积 120 立方厘米，等底等高圆锥体积是 ____ 立方厘米。', answer: '40', difficulty: 1 },
    { id: 'pm2-ra-3', type: 'fill', stem: '最高 6℃，最低 -4℃，温差是 ____℃。', answer: '10', difficulty: 2 },
    { id: 'pm2-ra-4', type: 'fill', stem: '路程一定，速度比 4 : 5，时间比是 ____。', answer: '5:4', difficulty: 2 },
    { id: 'pm2-ra-5', type: 'judge', stem: '连续打折时单位“1”会改变。', answer: '对', difficulty: 1 },
    { id: 'pm2-ra-6', type: 'judge', stem: '圆锥体积是等底等高圆柱体积的 1/3。', answer: '对', difficulty: 1 }
  ]
}

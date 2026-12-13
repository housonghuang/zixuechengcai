import type { Exercise } from '../../core/types'

export const unitExercises: Record<string, Exercise[]> = {
  'pm2-ch1': [
    { id: 'pm2-u1-1', type: 'fill', stem: '零下 5℃ 记作 ____℃。', answer: '-5', difficulty: 1 },
    { id: 'pm2-u1-2', type: 'judge', stem: '0 既不是正数，也不是负数。', answer: '对', difficulty: 1 },
    { id: 'pm2-u1-3', type: 'judge', stem: '-3 比 -1 大。', answer: '错', difficulty: 1 },
    { id: 'pm2-u1-4', type: 'fill', stem: '|-6| = ____。', answer: '6', difficulty: 1 },
    { id: 'pm2-u1-5', type: 'fill', stem: '最高 6℃，最低 -2℃，温差是 ____℃。', answer: '8', difficulty: 2 },
    { id: 'pm2-u1-6', type: 'fill', stem: '收入 500 元，支出 200 元，结余 ____ 元。', answer: '300', difficulty: 1 },
    { id: 'pm2-u1-7', type: 'fill', stem: '海拔 800 米与 -100 米的高度差是 ____ 米。', answer: '900', difficulty: 2 },
    {
      id: 'pm2-u1-8',
      type: 'single',
      stem: '下面各数中最小的是（ ）。',
      options: ['-6', '-2', '0', '3'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-u1-9', type: 'judge', stem: '向东记为正，向西走 4 米记作 -4 米。', answer: '对', difficulty: 1 },
    { id: 'pm2-u1-10', type: 'fill', stem: '地下 3 层记作 ____ 层。', answer: '-3', difficulty: 1 }
  ],
  'pm2-ch2': [
    { id: 'pm2-u2-1', type: 'fill', stem: '原价 300 元，打八折，现价 ____ 元。', answer: '240', difficulty: 1 },
    { id: 'pm2-u2-2', type: 'fill', stem: '二成 = ____%。', answer: '20%', accept: ['20'], difficulty: 1 },
    { id: 'pm2-u2-3', type: 'fill', stem: '收入 80000 元，税率 5%，应纳税 ____ 元。', answer: '4000', difficulty: 1 },
    { id: 'pm2-u2-4', type: 'fill', stem: '本金 5000 元，年利率 2.75%，存 3 年，利息 ____ 元。', answer: '412.5', difficulty: 2 },
    { id: 'pm2-u2-5', type: 'fill', stem: '去年 500 吨，今年增产二成，今年 ____ 吨。', answer: '600', difficulty: 2 },
    { id: 'pm2-u2-6', type: 'fill', stem: '原价 400 元，打八折后再打九折，现价 ____ 元。', answer: '288', difficulty: 3 },
    { id: 'pm2-u2-7', type: 'judge', stem: '八折表示现价是原价的 80%。', answer: '对', difficulty: 1 },
    { id: 'pm2-u2-8', type: 'judge', stem: '利息 = 本金 × 利率，不需要乘时间。', answer: '错', difficulty: 1 },
    {
      id: 'pm2-u2-9',
      type: 'single',
      stem: '一件商品先涨价 10%，再降价 10%，现价与原价相比（ ）。',
      options: ['相等', '比原价低', '比原价高', '无法确定'],
      answer: 'B',
      difficulty: 3
    },
    { id: 'pm2-u2-10', type: 'judge', stem: '税率是一个百分数。', answer: '对', difficulty: 1 }
  ],
  'pm2-ch3': [
    { id: 'pm2-u3-1', type: 'fill', stem: '圆柱半径 2 厘米，高 5 厘米，侧面积是 ____ 平方厘米。（π 取 3.14）', answer: '62.8', difficulty: 2 },
    { id: 'pm2-u3-2', type: 'fill', stem: '圆柱半径 2 厘米，高 5 厘米，体积是 ____ 立方厘米。（π 取 3.14）', answer: '62.8', difficulty: 1 },
    { id: 'pm2-u3-3', type: 'fill', stem: '圆锥半径 3 厘米，高 6 厘米，体积是 ____ 立方厘米。（π 取 3.14）', answer: '56.52', difficulty: 2 },
    { id: 'pm2-u3-4', type: 'fill', stem: '圆柱和圆锥等底等高，圆柱体积 90 立方厘米，圆锥体积是 ____ 立方厘米。', answer: '30', difficulty: 1 },
    { id: 'pm2-u3-5', type: 'fill', stem: '圆柱底面周长 12.56 厘米，高 3 厘米，侧面积是 ____ 平方厘米。', answer: '37.68', difficulty: 2 },
    { id: 'pm2-u3-6', type: 'fill', stem: '圆锥底面半径 4 厘米，底面积是 ____ 平方厘米。（π 取 3.14）', answer: '50.24', difficulty: 2 },
    { id: 'pm2-u3-7', type: 'judge', stem: '圆柱有无数条高。', answer: '对', difficulty: 1 },
    { id: 'pm2-u3-8', type: 'judge', stem: '圆锥体积公式不需要乘 1/3。', answer: '错', difficulty: 1 },
    { id: 'pm2-u3-9', type: 'judge', stem: '圆柱表面积 = 侧面积 + 2 个底面积。', answer: '对', difficulty: 1 },
    { id: 'pm2-u3-10', type: 'fill', stem: '圆柱体积 120 立方厘米，底面积 20 平方厘米，高是 ____ 厘米。', answer: '6', difficulty: 2 }
  ],
  'pm2-ch4': [
    { id: 'pm2-u4-1', type: 'fill', stem: '3 : 4 = 9 : ____', answer: '12', difficulty: 1 },
    { id: 'pm2-u4-2', type: 'fill', stem: '3 : 8 = x : 16，x = ____。', answer: '6', difficulty: 1 },
    { id: 'pm2-u4-3', type: 'judge', stem: '比例中两个外项的积等于两个内项的积。', answer: '对', difficulty: 1 },
    { id: 'pm2-u4-4', type: 'judge', stem: '速度一定，路程和时间成正比例。', answer: '对', difficulty: 1 },
    { id: 'pm2-u4-5', type: 'judge', stem: '路程一定，速度和时间成正比例。', answer: '错', difficulty: 2 },
    { id: 'pm2-u4-6', type: 'fill', stem: '实际距离 2000 米，比例尺 1:50000，图上距离是 ____ 厘米。', answer: '4', difficulty: 2 },
    { id: 'pm2-u4-7', type: 'fill', stem: '长方形长 6 厘米、宽 4 厘米，按 2 : 1 放大后长 ____ 厘米。', answer: '12', difficulty: 1 },
    { id: 'pm2-u4-8', type: 'fill', stem: '买 3 千克苹果用 12 元，买 5 千克用 ____ 元。', answer: '20', difficulty: 2 },
    {
      id: 'pm2-u4-9',
      type: 'single',
      stem: '反比例关系中，两种量的（ ）一定。',
      options: ['乘积', '比值', '和', '差'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-u4-10', type: 'fill', stem: '前齿轮 48 齿，后齿轮 16 齿，前齿轮转 1 圈，后齿轮转 ____ 圈。', answer: '3', difficulty: 1 }
  ],
  'pm2-ch5': [
    { id: 'pm2-u5-1', type: 'fill', stem: '4 支铅笔放进 3 个笔筒，至少有一个笔筒放 ____ 支。', answer: '2', difficulty: 1 },
    { id: 'pm2-u5-2', type: 'fill', stem: '7 只鸽子飞进 3 个鸽笼，至少有一个鸽笼飞进 ____ 只。', answer: '3', difficulty: 2 },
    { id: 'pm2-u5-3', type: 'fill', stem: '10 个苹果放进 3 个盘子，至少有一个盘子放 ____ 个。', answer: '4', difficulty: 2 },
    { id: 'pm2-u5-4', type: 'fill', stem: '13 本书放进 4 个抽屉，至少有一个抽屉放 ____ 本。', answer: '4', difficulty: 2 },
    { id: 'pm2-u5-5', type: 'fill', stem: '红、黄、蓝三种球各 10 个，至少摸 ____ 个才能保证有 2 个同色。', answer: '4', difficulty: 2 },
    { id: 'pm2-u5-6', type: 'fill', stem: '红、黄、蓝三种球各 10 个，至少摸 ____ 个才能保证有 3 个同色。', answer: '7', difficulty: 3 },
    { id: 'pm2-u5-7', type: 'judge', stem: '“保证”要考虑最不利的情况。', answer: '对', difficulty: 1 },
    { id: 'pm2-u5-8', type: 'judge', stem: '7 ÷ 3 = 2……1，所以答案一定是 2。', answer: '错', difficulty: 1 },
    { id: 'pm2-u5-9', type: 'judge', stem: '把 n 个物体放进 m 个抽屉，至少有一个抽屉有 ⌈n/m⌉ 个。', answer: '对', difficulty: 2 },
    { id: 'pm2-u5-10', type: 'fill', stem: '红、黄两种球各 10 个，至少摸 ____ 个才能保证有 3 个同色。', answer: '5', difficulty: 3 }
  ],
  'pm2-ch6': [
    { id: 'pm2-u6-1', type: 'fill', stem: '3/4 ÷ 3/8 = ____', answer: '2', difficulty: 1 },
    { id: 'pm2-u6-2', type: 'fill', stem: '75% = ____（填小数）', answer: '0.75', difficulty: 1 },
    { id: 'pm2-u6-3', type: 'fill', stem: '5 - (-3) = ____', answer: '8', difficulty: 2 },
    { id: 'pm2-u6-4', type: 'fill', stem: '圆柱半径 2 厘米，高 5 厘米，体积是 ____ 立方厘米。（π 取 3.14）', answer: '62.8', difficulty: 2 },
    { id: 'pm2-u6-5', type: 'fill', stem: '圆锥半径 3 厘米，高 6 厘米，体积是 ____ 立方厘米。（π 取 3.14）', answer: '56.52', difficulty: 2 },
    { id: 'pm2-u6-6', type: 'fill', stem: '原价 500 元，打八折后再打九折，现价 ____ 元。', answer: '360', difficulty: 3 },
    { id: 'pm2-u6-7', type: 'fill', stem: '解比例 3 : x = 6 : 10，x = ____。', answer: '5', difficulty: 2 },
    { id: 'pm2-u6-8', type: 'fill', stem: '80、90、85、95、90 的平均数是 ____。', answer: '88', difficulty: 2 },
    { id: 'pm2-u6-9', type: 'judge', stem: '圆锥体积是等底等高圆柱体积的 1/3。', answer: '对', difficulty: 1 },
    { id: 'pm2-u6-10', type: 'judge', stem: '扇形统计图可以直接看出各部分的具体数量。', answer: '错', difficulty: 1 }
  ]
}

import type { Exercise } from '../../core/types'

export const exercises: Record<string, Exercise[]> = {
  'pm2-negative-meaning': [
    { id: 'pm2-nm-1', type: 'fill', stem: '零下 6℃ 记作 ____℃。', answer: '-6', difficulty: 1 },
    { id: 'pm2-nm-2', type: 'judge', stem: '0 既不是正数，也不是负数。', answer: '对', difficulty: 1 },
    { id: 'pm2-nm-3', type: 'judge', stem: '0 是负数。', answer: '错', difficulty: 1 },
    { id: 'pm2-nm-4', type: 'fill', stem: '海平面以下 80 米记作 ____ 米。', answer: '-80', difficulty: 1 },
    {
      id: 'pm2-nm-5',
      type: 'single',
      stem: '支出 300 元可以记作（ ）。',
      options: ['+300 元', '-300 元', '0 元', '300%'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm2-nm-6', type: 'fill', stem: '电梯下降 2 层记作 ____ 层。', answer: '-2', difficulty: 1 }
  ],
  'pm2-negative-line': [
    {
      id: 'pm2-nl-1',
      type: 'single',
      stem: '在数轴上，-3 在 -1 的（ ）。',
      options: ['左边', '右边', '上面', '同一点'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-nl-2', type: 'judge', stem: '-5 比 -2 小。', answer: '对', difficulty: 1 },
    { id: 'pm2-nl-3', type: 'fill', stem: '|-6| = ____。', answer: '6', difficulty: 1 },
    {
      id: 'pm2-nl-4',
      type: 'single',
      stem: '下面各数中最小的是（ ）。',
      options: ['-5', '-2', '0', '3'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-nl-5', type: 'fill', stem: '在数轴上，-4 在 -2 的 ____ 边。', answer: '左', difficulty: 1 },
    { id: 'pm2-nl-6', type: 'judge', stem: '数轴上右边的数总比左边的数大。', answer: '对', difficulty: 1 }
  ],
  'pm2-negative-apply': [
    { id: 'pm2-na-1', type: 'fill', stem: '最高 6℃，最低 -2℃，温差是 ____℃。', answer: '8', difficulty: 2 },
    { id: 'pm2-na-2', type: 'fill', stem: '山顶 800 米，湖底 -100 米，高度差是 ____ 米。', answer: '900', difficulty: 2 },
    { id: 'pm2-na-3', type: 'fill', stem: '收入 500 元，支出 200 元，结余 ____ 元。', answer: '300', difficulty: 1 },
    { id: 'pm2-na-4', type: 'judge', stem: '5 - (-3) = 2。', answer: '错', difficulty: 2 },
    { id: 'pm2-na-5', type: 'judge', stem: '5 - (-3) = 8。', answer: '对', difficulty: 2 },
    {
      id: 'pm2-na-6',
      type: 'single',
      stem: '向东走 4 米记作 +4 米，向西走 2 米记作（ ）。',
      options: ['+2 米', '-2 米', '+6 米', '-6 米'],
      answer: 'B',
      difficulty: 1
    }
  ],
  'pm2-discount': [
    { id: 'pm2-dc-1', type: 'fill', stem: '原价 300 元，打八折，现价 ____ 元。', answer: '240', difficulty: 1 },
    { id: 'pm2-dc-2', type: 'fill', stem: '现价 240 元，打八折，原价 ____ 元。', answer: '300', difficulty: 2 },
    { id: 'pm2-dc-3', type: 'fill', stem: '八五折 = ____%。', answer: '85%', accept: ['85'], difficulty: 1 },
    { id: 'pm2-dc-4', type: 'fill', stem: '原价 200 元，打七折，便宜 ____ 元。', answer: '60', difficulty: 2 },
    { id: 'pm2-dc-5', type: 'judge', stem: '八折表示现价是原价的 80%。', answer: '对', difficulty: 1 },
    { id: 'pm2-dc-6', type: 'judge', stem: '八折表示便宜 8 元。', answer: '错', difficulty: 1 }
  ],
  'pm2-chengshu': [
    { id: 'pm2-cs-1', type: 'fill', stem: '二成 = ____%。', answer: '20%', accept: ['20'], difficulty: 1 },
    { id: 'pm2-cs-2', type: 'fill', stem: '三成五 = ____%。', answer: '35%', accept: ['35'], difficulty: 1 },
    { id: 'pm2-cs-3', type: 'fill', stem: '去年 500 吨，今年增产二成，今年 ____ 吨。', answer: '600', difficulty: 2 },
    { id: 'pm2-cs-4', type: 'fill', stem: '今年 600 吨，比去年增产二成，去年 ____ 吨。', answer: '500', difficulty: 2 },
    { id: 'pm2-cs-5', type: 'judge', stem: '增产二成就是今年是去年的 20%。', answer: '错', difficulty: 1 },
    { id: 'pm2-cs-6', type: 'judge', stem: '减产一成就是今年是去年的 90%。', answer: '对', difficulty: 1 }
  ],
  'pm2-tax': [
    { id: 'pm2-tx-1', type: 'fill', stem: '收入 80000 元，税率 5%，应纳税 ____ 元。', answer: '4000', difficulty: 1 },
    { id: 'pm2-tx-2', type: 'fill', stem: '稿费 3000 元，税率 3%，应纳税 ____ 元。', answer: '90', difficulty: 1 },
    { id: 'pm2-tx-3', type: 'fill', stem: '纳税 4000 元，税率 5%，收入 ____ 元。', answer: '80000', difficulty: 2 },
    {
      id: 'pm2-tx-4',
      type: 'single',
      stem: '应纳税额 = （ ）。',
      options: ['收入 × 税率', '收入 ÷ 税率', '税率 ÷ 收入', '收入 - 税率'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-tx-5', type: 'judge', stem: '税率是一个百分数。', answer: '对', difficulty: 1 },
    { id: 'pm2-tx-6', type: 'fill', stem: '收入 50000 元，税率 4%，应纳税 ____ 元。', answer: '2000', difficulty: 2 }
  ],
  'pm2-interest': [
    { id: 'pm2-it-1', type: 'fill', stem: '本金 5000 元，年利率 2.75%，存 3 年，利息 ____ 元。', answer: '412.5', difficulty: 2 },
    { id: 'pm2-it-2', type: 'fill', stem: '本金 5000 元，利息 412.5 元，本息和 ____ 元。', answer: '5412.5', difficulty: 1 },
    {
      id: 'pm2-it-3',
      type: 'single',
      stem: '利息 = （ ）。',
      options: ['本金 × 利率 × 时间', '本金 × 利率', '本金 + 利率', '本金 ÷ 时间'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-it-4', type: 'fill', stem: '本金 2000 元，年利率 3%，存 2 年，利息 ____ 元。', answer: '120', difficulty: 1 },
    { id: 'pm2-it-5', type: 'judge', stem: '计算利息时，存期要和利率单位一致。', answer: '对', difficulty: 1 },
    { id: 'pm2-it-6', type: 'judge', stem: '利息 = 本金 × 利率，不需要乘时间。', answer: '错', difficulty: 1 }
  ],
  'pm2-percent-life': [
    { id: 'pm2-pl-1', type: 'fill', stem: '原价 400 元，打八折，现价 ____ 元。', answer: '320', difficulty: 1 },
    { id: 'pm2-pl-2', type: 'fill', stem: '现价 320 元，按现价的 5% 纳税，税额 ____ 元。', answer: '16', difficulty: 2 },
    { id: 'pm2-pl-3', type: 'fill', stem: '原价 500 元，打八折后再打九折，现价 ____ 元。', answer: '360', difficulty: 3 },
    { id: 'pm2-pl-4', type: 'judge', stem: '连续打折时，第二次折扣的单位“1”是第一次打折后的价格。', answer: '对', difficulty: 2 },
    { id: 'pm2-pl-5', type: 'judge', stem: '百分数可以带单位。', answer: '错', difficulty: 1 },
    {
      id: 'pm2-pl-6',
      type: 'single',
      stem: '一件商品先涨价 10%，再降价 10%，现价与原价相比（ ）。',
      options: ['相等', '比原价低', '比原价高', '无法确定'],
      answer: 'B',
      difficulty: 3
    }
  ],
  'pm2-cylinder-know': [
    {
      id: 'pm2-ck-1',
      type: 'single',
      stem: '圆柱的侧面展开后通常是（ ）。',
      options: ['长方形', '三角形', '扇形', '圆'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-ck-2', type: 'fill', stem: '圆柱底面半径 3 厘米，底面周长是 ____ 厘米。（π 取 3.14）', answer: '18.84', difficulty: 1 },
    { id: 'pm2-ck-3', type: 'judge', stem: '圆柱有无数条高，长度都相等。', answer: '对', difficulty: 1 },
    { id: 'pm2-ck-4', type: 'fill', stem: '圆柱底面直径 8 厘米，高 5 厘米，侧面展开后长方形的长是 ____ 厘米。（π 取 3.14）', answer: '25.12', difficulty: 2 },
    { id: 'pm2-ck-5', type: 'judge', stem: '圆柱的两个底面大小不相等。', answer: '错', difficulty: 1 },
    { id: 'pm2-ck-6', type: 'fill', stem: '圆柱底面半径 2 分米，高 4 分米，侧面积是 ____ 平方分米。（π 取 3.14）', answer: '50.24', difficulty: 2 }
  ],
  'pm2-cylinder-surface': [
    { id: 'pm2-cs2-1', type: 'fill', stem: '圆柱半径 2 厘米，高 5 厘米，侧面积是 ____ 平方厘米。（π 取 3.14）', answer: '62.8', difficulty: 2 },
    { id: 'pm2-cs2-2', type: 'fill', stem: '圆柱半径 2 厘米，高 5 厘米，表面积是 ____ 平方厘米。（π 取 3.14）', answer: '87.92', difficulty: 3 },
    { id: 'pm2-cs2-3', type: 'fill', stem: '无盖圆柱水桶半径 3 分米，高 4 分米，需要铁皮 ____ 平方分米。（π 取 3.14）', answer: '103.62', difficulty: 3 },
    {
      id: 'pm2-cs2-4',
      type: 'single',
      stem: '圆柱表面积 = （ ）。',
      options: ['侧面积 + 2 个底面积', '侧面积 + 1 个底面积', '底面积 × 高', '底面周长 × 高'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-cs2-5', type: 'judge', stem: '通风管只需要计算侧面积。', answer: '对', difficulty: 1 },
    { id: 'pm2-cs2-6', type: 'fill', stem: '圆柱底面周长 12.56 厘米，高 3 厘米，侧面积是 ____ 平方厘米。', answer: '37.68', difficulty: 2 }
  ],
  'pm2-cylinder-volume': [
    { id: 'pm2-cv-1', type: 'fill', stem: '圆柱半径 2 厘米，高 5 厘米，体积是 ____ 立方厘米。（π 取 3.14）', answer: '62.8', difficulty: 1 },
    { id: 'pm2-cv-2', type: 'fill', stem: '圆柱直径 10 米，高 4 米，体积是 ____ 立方米。（π 取 3.14）', answer: '314', difficulty: 2 },
    { id: 'pm2-cv-3', type: 'fill', stem: '圆柱底面积 20 平方厘米，高 6 厘米，体积是 ____ 立方厘米。', answer: '120', difficulty: 1 },
    {
      id: 'pm2-cv-4',
      type: 'single',
      stem: '圆柱体积公式是（ ）。',
      options: ['πr²h', '2πrh', 'πr²', '1/3πr²h'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-cv-5', type: 'judge', stem: '圆柱体积 = 底面积 × 高。', answer: '对', difficulty: 1 },
    { id: 'pm2-cv-6', type: 'fill', stem: '圆柱体积 120 立方厘米，底面积 20 平方厘米，高是 ____ 厘米。', answer: '6', difficulty: 2 }
  ],
  'pm2-cone-know': [
    {
      id: 'pm2-conk-1',
      type: 'single',
      stem: '圆锥的侧面展开后是（ ）。',
      options: ['扇形', '长方形', '三角形', '圆'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-conk-2', type: 'judge', stem: '圆锥只有一条高。', answer: '对', difficulty: 1 },
    { id: 'pm2-conk-3', type: 'fill', stem: '圆锥底面半径 4 厘米，底面积是 ____ 平方厘米。（π 取 3.14）', answer: '50.24', difficulty: 2 },
    { id: 'pm2-conk-4', type: 'judge', stem: '圆锥的高是从顶点到底面圆心的距离。', answer: '对', difficulty: 1 },
    { id: 'pm2-conk-5', type: 'fill', stem: '圆锥底面直径 6 分米，底面周长是 ____ 分米。（π 取 3.14）', answer: '18.84', difficulty: 2 },
    { id: 'pm2-conk-6', type: 'judge', stem: '圆锥有两个底面。', answer: '错', difficulty: 1 }
  ],
  'pm2-cone-volume': [
    { id: 'pm2-cov-1', type: 'fill', stem: '圆锥半径 3 厘米，高 6 厘米，体积是 ____ 立方厘米。（π 取 3.14）', answer: '56.52', difficulty: 2 },
    { id: 'pm2-cov-2', type: 'fill', stem: '圆锥底面直径 10 米，高 3 米，体积是 ____ 立方米。（π 取 3.14）', answer: '78.5', difficulty: 3 },
    { id: 'pm2-cov-3', type: 'fill', stem: '圆柱和圆锥等底等高，圆柱体积 90 立方厘米，圆锥体积是 ____ 立方厘米。', answer: '30', difficulty: 1 },
    {
      id: 'pm2-cov-4',
      type: 'single',
      stem: '圆锥体积公式是（ ）。',
      options: ['1/3πr²h', 'πr²h', '2πrh', 'πr²'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm2-cov-5', type: 'judge', stem: '等底等高的圆柱体积是圆锥体积的 3 倍。', answer: '对', difficulty: 1 },
    { id: 'pm2-cov-6', type: 'judge', stem: '圆锥体积公式不需要乘 1/3。', answer: '错', difficulty: 1 }
  ],
  'pm2-cylinder-review': [
    { id: 'pm2-crev-1', type: 'fill', stem: '圆柱半径 3 厘米，高 5 厘米，体积是 ____ 立方厘米。（π 取 3.14）', answer: '141.3', difficulty: 2 },
    { id: 'pm2-crev-2', type: 'fill', stem: '圆柱半径 3 厘米，高 5 厘米，侧面积是 ____ 平方厘米。（π 取 3.14）', answer: '94.2', difficulty: 2 },
    { id: 'pm2-crev-3', type: 'fill', stem: '圆柱和圆锥等底等高，圆锥体积 20 立方厘米，圆柱体积是 ____ 立方厘米。', answer: '60', difficulty: 1 },
    { id: 'pm2-crev-4', type: 'fill', stem: '圆柱体积 120 立方厘米，与它等底等高的圆锥体积是 ____ 立方厘米。', answer: '40', difficulty: 1 },
    { id: 'pm2-crev-5', type: 'judge', stem: '把一个圆柱切成两段，表面积增加两个底面积。', answer: '对', difficulty: 2 },
    { id: 'pm2-crev-6', type: 'judge', stem: '圆柱表面积和体积的公式相同。', answer: '错', difficulty: 1 }
  ]
}

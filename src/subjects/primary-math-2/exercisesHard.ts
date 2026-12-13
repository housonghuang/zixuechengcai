import type { Exercise } from '../../core/types'

/** 六年级下册提高题：多步骤计算、易错判断和实际应用。 */
export const exercisesHard: Record<string, Exercise[]> = {
  'pm2-negative-meaning': [
    { id: 'pm2-h-nm-1', type: 'fill', stem: '比 0℃ 低 8℃ 记作 ____℃。', answer: '-8', difficulty: 1 },
    { id: 'pm2-h-nm-2', type: 'judge', stem: '-4.5 是负数。', answer: '对', difficulty: 1 },
    { id: 'pm2-h-nm-3', type: 'fill', stem: '电梯从 1 层下降到 -2 层，下降了 ____ 层。', answer: '3', difficulty: 2 }
  ],
  'pm2-negative-line': [
    { id: 'pm2-h-nl-1', type: 'fill', stem: '|-8| + |3| = ____。', answer: '11', difficulty: 2 },
    { id: 'pm2-h-nl-2', type: 'judge', stem: '-1/2 > -1。', answer: '对', difficulty: 2 },
    {
      id: 'pm2-h-nl-3',
      type: 'single',
      stem: '下面各数按从小到大排列正确的是（ ）。',
      options: ['-3 < -1 < 0 < 2', '-1 < -3 < 0 < 2', '0 < -1 < -3 < 2', '-3 < 0 < -1 < 2'],
      answer: 'A',
      difficulty: 2
    }
  ],
  'pm2-negative-apply': [
    { id: 'pm2-h-na-1', type: 'fill', stem: '最高气温 8℃，最低 -6℃，温差是 ____℃。', answer: '14', difficulty: 2 },
    { id: 'pm2-h-na-2', type: 'fill', stem: '潜水艇在海平面下 120 米，上升 30 米后又下潜 50 米，最终位置记作 ____ 米。', answer: '-140', difficulty: 3 },
    { id: 'pm2-h-na-3', type: 'short', autoGradable: true, stem: '收入 800 元，支出 350 元，又收入 200 元，又支出 450 元，结余多少元？', answer: '200', difficulty: 2 }
  ],
  'pm2-discount': [
    { id: 'pm2-h-dc-1', type: 'short', autoGradable: true, stem: '原价 680 元，打七五折，现价多少元？', answer: '510', difficulty: 2 },
    { id: 'pm2-h-dc-2', type: 'short', autoGradable: true, stem: '一件商品现价 480 元，比原价便宜 20%，原价多少元？', answer: '600', difficulty: 3 },
    { id: 'pm2-h-dc-3', type: 'fill', stem: '先打八折，再打九折，相当于打 ____ 折。', answer: '七二折', accept: ['7.2折', '72%'], difficulty: 3 }
  ],
  'pm2-chengshu': [
    { id: 'pm2-h-cs-1', type: 'short', autoGradable: true, stem: '去年产量 800 吨，今年增产一成五，今年多少吨？', answer: '920', difficulty: 2 },
    { id: 'pm2-h-cs-2', type: 'short', autoGradable: true, stem: '今年 720 吨，比去年减产一成，去年多少吨？', answer: '800', difficulty: 3 },
    { id: 'pm2-h-cs-3', type: 'judge', stem: '减产二成就是今年是去年的 80%。', answer: '对', difficulty: 2 }
  ],
  'pm2-tax': [
    { id: 'pm2-h-tx-1', type: 'short', autoGradable: true, stem: '营业额 120000 元，税率 5%，应纳税多少元？', answer: '6000', difficulty: 1 },
    { id: 'pm2-h-tx-2', type: 'short', autoGradable: true, stem: '纳税 960 元，税率 8%，收入是多少元？', answer: '12000', difficulty: 3 },
    { id: 'pm2-h-tx-3', type: 'fill', stem: '收入 50000 元，税后收入 46000 元，税率是 ____%。', answer: '8%', accept: ['8'], difficulty: 3 }
  ],
  'pm2-interest': [
    { id: 'pm2-h-it-1', type: 'short', autoGradable: true, stem: '本金 12000 元，年利率 3%，存 5 年，利息多少元？', answer: '1800', difficulty: 2 },
    { id: 'pm2-h-it-2', type: 'short', autoGradable: true, stem: '利息 900 元，本金 10000 元，年利率 3%，存了多少年？', answer: '3', difficulty: 3 },
    { id: 'pm2-h-it-3', type: 'fill', stem: '本金 8000 元，年利率 2.75%，存 2 年，本息和是 ____ 元。', answer: '8440', difficulty: 2 }
  ],
  'pm2-percent-life': [
    { id: 'pm2-h-pl-1', type: 'short', autoGradable: true, stem: '原价 600 元，先打八折，再打九折，现价多少元？', answer: '432', difficulty: 3 },
    { id: 'pm2-h-pl-2', type: 'short', autoGradable: true, stem: '原价 800 元，打七五折后按现价缴 5% 的税，税额多少元？', answer: '30', difficulty: 3 },
    { id: 'pm2-h-pl-3', type: 'judge', stem: '一件商品先涨价 20%，再降价 20%，现价比原价低。', answer: '对', difficulty: 3 }
  ],
  'pm2-cylinder-know': [
    { id: 'pm2-h-ck-1', type: 'fill', stem: '圆柱侧面展开是正方形，底面周长 12.56 厘米，高是 ____ 厘米。', answer: '12.56', difficulty: 3 },
    { id: 'pm2-h-ck-2', type: 'single', stem: '圆柱的高有（ ）。', options: ['1 条', '2 条', '4 条', '无数条'], answer: 'D', difficulty: 1 },
    { id: 'pm2-h-ck-3', type: 'fill', stem: '圆柱底面半径 4 厘米，高 3 厘米，侧面积是 ____ 平方厘米。（π 取 3.14）', answer: '75.36', difficulty: 2 }
  ],
  'pm2-cylinder-surface': [
    { id: 'pm2-h-cs2-1', type: 'short', autoGradable: true, stem: '无盖圆柱水桶半径 2 分米、高 6 分米，需要铁皮多少平方分米？（π 取 3.14）', answer: '87.92', difficulty: 3 },
    { id: 'pm2-h-cs2-2', type: 'short', autoGradable: true, stem: '圆柱形通风管半径 1 分米、长 10 分米，侧面积是多少平方分米？（π 取 3.14）', answer: '62.8', difficulty: 2 },
    { id: 'pm2-h-cs2-3', type: 'fill', stem: '圆柱半径 3 厘米，切成两段后表面积增加 ____ 平方厘米。（π 取 3.14）', answer: '56.52', difficulty: 3 }
  ],
  'pm2-cylinder-volume': [
    { id: 'pm2-h-cv-1', type: 'short', autoGradable: true, stem: '圆柱半径 4 厘米、高 10 厘米，体积是多少立方厘米？（π 取 3.14）', answer: '502.4', difficulty: 2 },
    { id: 'pm2-h-cv-2', type: 'short', autoGradable: true, stem: '圆柱体积 628 立方厘米，底面积 125.6 平方厘米，高是多少厘米？', answer: '5', difficulty: 2 },
    { id: 'pm2-h-cv-3', type: 'fill', stem: '圆柱容器底面半径 5 厘米，放入石头后水面上升 2 厘米，石头体积是 ____ 立方厘米。（π 取 3.14）', answer: '157', difficulty: 3 }
  ],
  'pm2-cone-know': [
    { id: 'pm2-h-conk-1', type: 'fill', stem: '圆锥的侧面展开图是 ____。', answer: '扇形', difficulty: 1 },
    { id: 'pm2-h-conk-2', type: 'single', stem: '圆锥的高有（ ）。', options: ['1 条', '2 条', '4 条', '无数条'], answer: 'A', difficulty: 1 },
    { id: 'pm2-h-conk-3', type: 'fill', stem: '圆锥底面直径 6 厘米，底面积是 ____ 平方厘米。（π 取 3.14）', answer: '28.26', difficulty: 2 }
  ],
  'pm2-cone-volume': [
    { id: 'pm2-h-cov-1', type: 'short', autoGradable: true, stem: '圆锥半径 2 厘米、高 9 厘米，体积是多少立方厘米？（π 取 3.14）', answer: '37.68', difficulty: 2 },
    { id: 'pm2-h-cov-2', type: 'short', autoGradable: true, stem: '圆柱和圆锥等底等高，圆柱体积 120 立方厘米，圆锥体积是多少？', answer: '40', difficulty: 2 },
    { id: 'pm2-h-cov-3', type: 'fill', stem: '圆锥形沙堆半径 3 米、高 2 米，体积是 ____ 立方米；每立方米沙重 1.5 吨，共重 ____ 吨。（π 取 3.14，两空用逗号隔开）', answer: '18.84,28.26', difficulty: 3 }
  ],
  'pm2-cylinder-review': [
    { id: 'pm2-h-crev-1', type: 'short', autoGradable: true, stem: '圆柱半径 2 厘米、高 5 厘米，与它等底等高的圆锥体积是多少立方厘米？（π 取 3.14，结果保留两位小数）', answer: '20.93', difficulty: 3 },
    { id: 'pm2-h-crev-2', type: 'short', autoGradable: true, stem: '无盖圆柱水桶半径 3 分米、高 5 分米，需要铁皮多少平方分米？（π 取 3.14）', answer: '122.46', difficulty: 3 },
    { id: 'pm2-h-crev-3', type: 'fill', stem: '一个圆柱和一个圆锥等底等高，圆柱体积比圆锥多 40 立方厘米，圆锥体积是 ____ 立方厘米。', answer: '20', difficulty: 3 }
  ],
  'pm2-ratio-meaning': [
    { id: 'pm2-h-rm-1', type: 'fill', stem: '2 : 5 = 8 : ____', answer: '20', difficulty: 1 },
    { id: 'pm2-h-rm-2', type: 'judge', stem: '1/2 : 1/3 = 3 : 2。', answer: '对', difficulty: 2 },
    {
      id: 'pm2-h-rm-3',
      type: 'single',
      stem: '下面能组成比例的一组是（ ）。',
      options: ['6 : 9 和 10 : 15', '2 : 3 和 4 : 5', '1 : 2 和 3 : 5', '5 : 6 和 6 : 5'],
      answer: 'A',
      difficulty: 2
    }
  ],
  'pm2-ratio-property': [
    { id: 'pm2-h-rp-1', type: 'fill', stem: '4 : 7 = 12 : x，x = ____。', answer: '21', difficulty: 2 },
    { id: 'pm2-h-rp-2', type: 'fill', stem: '3/4 : 1/2 = x : 2/3，x = ____。', answer: '1', difficulty: 3 },
    { id: 'pm2-h-rp-3', type: 'judge', stem: '如果 a : b = c : d，那么 ad = bc。', answer: '对', difficulty: 1 }
  ],
  'pm2-ratio-solve': [
    { id: 'pm2-h-rs-1', type: 'fill', stem: 'x : 8 = 9 : 12，x = ____。', answer: '6', difficulty: 2 },
    { id: 'pm2-h-rs-2', type: 'fill', stem: '1.5 : 2 = x : 6，x = ____。', answer: '4.5', difficulty: 2 },
    { id: 'pm2-h-rs-3', type: 'fill', stem: '2/3 : x = 4/9 : 1/2，x = ____。', answer: '3/4', accept: ['0.75'], difficulty: 3 }
  ],
  'pm2-direct': [
    { id: 'pm2-h-dr-1', type: 'short', autoGradable: true, stem: '4 小时行 320 千米，照这样 7 小时行多少千米？', answer: '560', difficulty: 2 },
    { id: 'pm2-h-dr-2', type: 'short', autoGradable: true, stem: '3 千克苹果 24 元，8 千克多少元？', answer: '64', difficulty: 1 },
    { id: 'pm2-h-dr-3', type: 'judge', stem: '圆的周长和半径成正比例。', answer: '对', difficulty: 2 }
  ],
  'pm2-inverse': [
    { id: 'pm2-h-iv-1', type: 'short', autoGradable: true, stem: '一本书每天看 15 页，8 天看完；每天看 20 页，几天看完？', answer: '6', difficulty: 2 },
    { id: 'pm2-h-iv-2', type: 'short', autoGradable: true, stem: '长方形面积 24 平方厘米，长 6 厘米；如果长 8 厘米，宽是多少厘米？', answer: '3', difficulty: 2 },
    { id: 'pm2-h-iv-3', type: 'judge', stem: '路程一定，速度和时间成反比例。', answer: '对', difficulty: 1 }
  ],
  'pm2-scale': [
    { id: 'pm2-h-sc-1', type: 'short', autoGradable: true, stem: '图上距离 4.5 厘米，比例尺 1:200000，实际距离是多少千米？', answer: '9', difficulty: 3 },
    { id: 'pm2-h-sc-2', type: 'short', autoGradable: true, stem: '实际距离 12 千米，比例尺 1:300000，图上距离是多少厘米？', answer: '4', difficulty: 3 },
    { id: 'pm2-h-sc-3', type: 'fill', stem: '比例尺 1:500000，图上距离 2.5 厘米，实际距离是 ____ 千米。', answer: '12.5', difficulty: 2 }
  ],
  'pm2-zoom': [
    { id: 'pm2-h-zm-1', type: 'short', autoGradable: true, stem: '长方形长 8 厘米、宽 5 厘米，按 3 : 1 放大后长和宽各是多少厘米？（用逗号隔开）', answer: '24,15', difficulty: 2 },
    { id: 'pm2-h-zm-2', type: 'fill', stem: '图形面积扩大到原来的 9 倍，边长扩大到原来的 ____ 倍。', answer: '3', difficulty: 2 },
    { id: 'pm2-h-zm-3', type: 'judge', stem: '按 1 : 2 缩小，面积缩小到原来的 1/2。', answer: '错', difficulty: 3 }
  ],
  'pm2-proportion-apply': [
    { id: 'pm2-h-pa-1', type: 'short', autoGradable: true, stem: '3 台机器 6 小时完成一批任务，9 台同样的机器几小时完成？', answer: '2', difficulty: 3 },
    { id: 'pm2-h-pa-2', type: 'short', autoGradable: true, stem: '汽车 4 小时行 240 千米，照这样 6 小时行多少千米？', answer: '360', difficulty: 1 },
    { id: 'pm2-h-pa-3', type: 'fill', stem: '12 人 15 天完成一项工程，9 人需要 ____ 天完成。', answer: '20', difficulty: 3 }
  ],
  'pm2-bike': [
    { id: 'pm2-h-bk-1', type: 'short', autoGradable: true, stem: '前齿轮 48 齿，后齿轮 16 齿，车轮周长 2 米，脚踏 3 圈前进多少米？', answer: '18', difficulty: 2 },
    { id: 'pm2-h-bk-2', type: 'short', autoGradable: true, stem: '前齿轮 36 齿，后齿轮 12 齿，车轮半径 0.35 米，脚踏 1 圈前进多少米？（π 取 3.14，结果保留两位小数）', answer: '6.59', difficulty: 3 },
    { id: 'pm2-h-bk-3', type: 'fill', stem: '前齿轮转 1 圈，后轮转 4 圈，车轮周长 1.5 米，前进 ____ 米。', answer: '6', difficulty: 1 }
  ],
  'pm2-pigeon-1': [
    { id: 'pm2-h-pg1-1', type: 'fill', stem: '15 本书放进 4 个抽屉，至少有一个抽屉放 ____ 本。', answer: '4', difficulty: 2 },
    { id: 'pm2-h-pg1-2', type: 'fill', stem: '20 个苹果放进 6 个盘子，至少有一个盘子放 ____ 个。', answer: '4', difficulty: 2 },
    { id: 'pm2-h-pg1-3', type: 'short', autoGradable: true, stem: '37 名学生中，至少有几名学生的属相相同？（共 12 种属相）', answer: '4', difficulty: 3 }
  ],
  'pm2-pigeon-2': [
    { id: 'pm2-h-pg2-1', type: 'fill', stem: '红、黄、蓝、白四种球各 10 个，至少摸 ____ 个才能保证有 2 个同色。', answer: '5', difficulty: 2 },
    { id: 'pm2-h-pg2-2', type: 'fill', stem: '红、黄、蓝、白四种球各 10 个，至少摸 ____ 个才能保证有 3 个同色。', answer: '9', difficulty: 3 },
    { id: 'pm2-h-pg2-3', type: 'short', autoGradable: true, stem: '五种颜色的球各 10 个，至少摸多少个才能保证有 4 个同色？', answer: '16', difficulty: 3 }
  ],
  'pm2-review-number': [
    { id: 'pm2-h-rn-1', type: 'fill', stem: '3/5 ÷ 9/10 = ____', answer: '2/3', difficulty: 2 },
    { id: 'pm2-h-rn-2', type: 'fill', stem: '80 的 25% 是 ____。', answer: '20', difficulty: 1 },
    { id: 'pm2-h-rn-3', type: 'fill', stem: '120 × (1 - 1/4) = ____。', answer: '90', difficulty: 2 }
  ],
  'pm2-review-geometry': [
    { id: 'pm2-h-rg-1', type: 'short', autoGradable: true, stem: '圆柱半径 3 厘米、高 4 厘米，体积是多少立方厘米？（π 取 3.14）', answer: '113.04', difficulty: 2 },
    { id: 'pm2-h-rg-2', type: 'short', autoGradable: true, stem: '圆锥半径 3 厘米、高 4 厘米，体积是多少立方厘米？（π 取 3.14）', answer: '37.68', difficulty: 2 },
    { id: 'pm2-h-rg-3', type: 'fill', stem: '等底等高的圆柱比圆锥体积多 40 立方厘米，圆锥体积是 ____ 立方厘米。', answer: '20', difficulty: 3 }
  ],
  'pm2-review-stats': [
    { id: 'pm2-h-rst-1', type: 'fill', stem: '70、80、90、100、60 的平均数是 ____。', answer: '80', difficulty: 2 },
    { id: 'pm2-h-rst-2', type: 'fill', stem: '一组数据中，出现次数最多的数是 ____。', answer: '众数', difficulty: 1 },
    { id: 'pm2-h-rst-3', type: 'judge', stem: '扇形统计图可以直接看出各部分的具体数量。', answer: '错', difficulty: 1 }
  ],
  'pm2-review-thinking': [
    { id: 'pm2-h-rt-1', type: 'fill', stem: '1 + 3 + 5 + … + 15 = ____。', answer: '64', difficulty: 2 },
    { id: 'pm2-h-rt-2', type: 'fill', stem: '1/2 + 1/4 + 1/8 + 1/16 + 1/32 + 1/64 = ____。', answer: '63/64', difficulty: 2 },
    { id: 'pm2-h-rt-3', type: 'judge', stem: '找规律时，只看一个例子就能得出一般结论。', answer: '错', difficulty: 1 }
  ],
  'pm2-review-practice': [
    { id: 'pm2-h-rpr-1', type: 'fill', stem: '80 的 60% 是 ____。', answer: '48', difficulty: 1 },
    { id: 'pm2-h-rpr-2', type: 'fill', stem: '每天 280 元，5 天共 ____ 元。', answer: '1400', difficulty: 1 },
    { id: 'pm2-h-rpr-3', type: 'judge', stem: '综合实践的结论需要数据支持。', answer: '对', difficulty: 1 }
  ],
  'pm2-review-apply': [
    { id: 'pm2-h-ra-1', type: 'short', autoGradable: true, stem: '原价 800 元，先降价 1/5，再打八折，现价多少元？', answer: '512', difficulty: 3 },
    { id: 'pm2-h-ra-2', type: 'short', autoGradable: true, stem: '圆柱半径 2 厘米、高 5 厘米，与它等底等高的圆锥体积比圆柱少多少立方厘米？（π 取 3.14，结果保留两位小数）', answer: '41.87', difficulty: 3 },
    { id: 'pm2-h-ra-3', type: 'fill', stem: '路程一定，速度比 3 : 4，时间比是 ____。', answer: '4:3', difficulty: 2 }
  ]
}

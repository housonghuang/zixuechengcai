import type { Exercise } from '../../core/types'

export const unitExercises: Record<string, Exercise[]> = {
  'pm-ch1': [
    { id: 'pm-u1-1', type: 'fill', stem: '第 4 列、第 2 行用数对表示是 ____。', answer: '(4,2)', difficulty: 1 },
    { id: 'pm-u1-2', type: 'judge', stem: '数对 (2, 3) 和 (3, 2) 表示同一个位置。', answer: '错', difficulty: 1 },
    {
      id: 'pm-u1-3',
      type: 'single',
      stem: '“北偏东 30°”表示从（ ）方向开始向东转 30°。',
      options: ['正北', '正东', '正南', '正西'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-u1-4', type: 'fill', stem: '从 A 到 B 是南偏东 40°，从 B 到 A 是 ____。', answer: '北偏西40°', accept: ['北偏西40'], difficulty: 2 },
    { id: 'pm-u1-5', type: 'fill', stem: '实际距离 500 米，比例尺 1:10000，图上距离是 ____ 厘米。', answer: '5', difficulty: 2 },
    { id: 'pm-u1-6', type: 'fill', stem: '图上距离 3 厘米，比例尺 1:5000，实际距离是 ____ 米。', answer: '150', difficulty: 2 },
    { id: 'pm-u1-7', type: 'judge', stem: '描述路线时，返回方向相反，角度不变。', answer: '对', difficulty: 1 },
    { id: 'pm-u1-8', type: 'fill', stem: '小明先走 300 米，再走 400 米，总路程是 ____ 米。', answer: '700', difficulty: 1 },
    {
      id: 'pm-u1-9',
      type: 'single',
      stem: '数对 (5, 6) 表示（ ）。',
      options: ['第 5 列、第 6 行', '第 6 列、第 5 行', '第 5 行、第 6 行', '第 5 列、第 6 列'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-u1-10', type: 'judge', stem: '“北偏东 30°”与“东偏北 30°”表示同一方向。', answer: '错', difficulty: 1 }
  ],
  'pm-ch2': [
    { id: 'pm-u2-1', type: 'fill', stem: '3/5 × 10 = ____', answer: '6', difficulty: 1 },
    { id: 'pm-u2-2', type: 'fill', stem: '2/3 × 3/4 = ____', answer: '1/2', accept: ['0.5'], difficulty: 1 },
    { id: 'pm-u2-3', type: 'fill', stem: '3/4 × 0.8 = ____', answer: '3/5', accept: ['0.6'], difficulty: 2 },
    { id: 'pm-u2-4', type: 'fill', stem: '3/4 × 0.8 + 1/5 = ____', answer: '4/5', accept: ['0.8'], difficulty: 2 },
    { id: 'pm-u2-5', type: 'short', autoGradable: true, stem: '一本书 120 页，看了 3/4，看了多少页？', answer: '90', difficulty: 1 },
    { id: 'pm-u2-6', type: 'short', autoGradable: true, stem: '去年 200 吨，今年比去年增加 1/5，今年多少吨？', answer: '240', difficulty: 2 },
    { id: 'pm-u2-7', type: 'judge', stem: '分数乘小数时，可以把小数化成分数再计算。', answer: '对', difficulty: 1 },
    { id: 'pm-u2-8', type: 'judge', stem: '3/4 × 0.8 = 3/5。', answer: '对', difficulty: 2 },
    { id: 'pm-u2-9', type: 'fill', stem: '60 的 2/5 是 ____。', answer: '24', difficulty: 1 },
    { id: 'pm-u2-10', type: 'short', autoGradable: true, stem: '一件商品原价 240 元，降低 1/6，现价多少元？', answer: '200', difficulty: 3 }
  ],
  'pm-ch3': [
    { id: 'pm-u3-1', type: 'fill', stem: '3/4 ÷ 3 = ____', answer: '1/4', accept: ['0.25'], difficulty: 1 },
    { id: 'pm-u3-2', type: 'fill', stem: '2/3 ÷ 4/5 = ____', answer: '5/6', difficulty: 1 },
    { id: 'pm-u3-3', type: 'fill', stem: '6 ÷ 3/4 = ____', answer: '8', difficulty: 1 },
    { id: 'pm-u3-4', type: 'fill', stem: '5/8 ÷ 5/12 = ____', answer: '3/2', accept: ['1.5'], difficulty: 2 },
    { id: 'pm-u3-5', type: 'short', autoGradable: true, stem: '一本书看了 90 页，占全书的 3/4，全书多少页？', answer: '120', difficulty: 2 },
    { id: 'pm-u3-6', type: 'short', autoGradable: true, stem: '今年 240 吨，比去年增加 1/5，去年多少吨？', answer: '200', difficulty: 2 },
    { id: 'pm-u3-7', type: 'judge', stem: '除以一个数等于乘这个数的倒数。', answer: '对', difficulty: 1 },
    { id: 'pm-u3-8', type: 'judge', stem: '0 有倒数。', answer: '错', difficulty: 1 },
    {
      id: 'pm-u3-9',
      type: 'single',
      stem: '已知一个数的 2/5 是 40，这个数是（ ）。',
      options: ['16', '100', '80', '20'],
      answer: 'B',
      difficulty: 2
    },
    { id: 'pm-u3-10', type: 'short', autoGradable: true, stem: '一件上衣现价 200 元，比原价降低 1/6，原价多少元？', answer: '240', difficulty: 3 }
  ],
  'pm-ch4': [
    { id: 'pm-u4-1', type: 'fill', stem: '零下 5℃ 记作 ____℃。', answer: '-5', difficulty: 1 },
    { id: 'pm-u4-2', type: 'judge', stem: '0 既不是正数，也不是负数。', answer: '对', difficulty: 1 },
    { id: 'pm-u4-3', type: 'judge', stem: '-3 比 -1 大。', answer: '错', difficulty: 1 },
    { id: 'pm-u4-4', type: 'fill', stem: '|-6| = ____。', answer: '6', difficulty: 1 },
    { id: 'pm-u4-5', type: 'fill', stem: '最高 6℃，最低 -2℃，温差是 ____℃。', answer: '8', difficulty: 2 },
    { id: 'pm-u4-6', type: 'fill', stem: '收入 500 元，支出 200 元，结余 ____ 元。', answer: '300', difficulty: 1 },
    { id: 'pm-u4-7', type: 'fill', stem: '海拔 800 米与 -100 米的高度差是 ____ 米。', answer: '900', difficulty: 2 },
    {
      id: 'pm-u4-8',
      type: 'single',
      stem: '下面各数中最小的是（ ）。',
      options: ['-6', '-2', '0', '3'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-u4-9', type: 'judge', stem: '向东记为正，向西走 4 米记作 -4 米。', answer: '对', difficulty: 1 },
    { id: 'pm-u4-10', type: 'fill', stem: '地下 3 层记作 ____ 层。', answer: '-3', difficulty: 1 }
  ],
  'pm-ch5': [
    { id: 'pm-u5-1', type: 'fill', stem: '半径 5 厘米的圆，直径是 ____ 厘米。', answer: '10', difficulty: 1 },
    { id: 'pm-u5-2', type: 'fill', stem: '直径 8 厘米的圆，周长是 ____ 厘米。（π 取 3.14）', answer: '25.12', difficulty: 1 },
    { id: 'pm-u5-3', type: 'fill', stem: '半径 4 厘米的圆，面积是 ____ 平方厘米。（π 取 3.14）', answer: '50.24', difficulty: 1 },
    { id: 'pm-u5-4', type: 'fill', stem: '周长 31.4 米的圆，半径是 ____ 米。（π 取 3.14）', answer: '5', difficulty: 2 },
    { id: 'pm-u5-5', type: 'fill', stem: '半径 6 厘米、圆心角 60° 的扇形面积是 ____ 平方厘米。（π 取 3.14）', answer: '18.84', difficulty: 2 },
    { id: 'pm-u5-6', type: 'short', autoGradable: true, stem: '正方形边长 4 厘米，里面画一个最大的圆，阴影面积是多少平方厘米？（π 取 3.14）', answer: '3.44', difficulty: 3 },
    { id: 'pm-u5-7', type: 'short', autoGradable: true, stem: '圆环外圆半径 5 厘米，内圆半径 3 厘米，面积是多少平方厘米？（π 取 3.14）', answer: '50.24', difficulty: 2 },
    { id: 'pm-u5-8', type: 'judge', stem: '圆的直径是半径的 2 倍。', answer: '对', difficulty: 1 },
    {
      id: 'pm-u5-9',
      type: 'single',
      stem: '半径扩大到原来的 2 倍，面积（ ）。',
      options: ['不变', '扩大到原来的 2 倍', '扩大到原来的 4 倍', '缩小一半'],
      answer: 'C',
      difficulty: 2
    },
    { id: 'pm-u5-10', type: 'judge', stem: '半圆周长等于圆周长的一半。', answer: '错', difficulty: 2 }
  ],
  'pm-ch6': [
    { id: 'pm-u6-1', type: 'short', autoGradable: true, stem: '投篮 20 次，投中 12 次，命中率是多少？', answer: '60%', accept: ['60'], difficulty: 1 },
    { id: 'pm-u6-2', type: 'short', autoGradable: true, stem: '投篮 25 次，投中 18 次，命中率是多少？', answer: '72%', accept: ['72'], difficulty: 2 },
    { id: 'pm-u6-3', type: 'fill', stem: '50 人参加测试，40 人达标，达标率是 ____%。', answer: '80%', accept: ['80'], difficulty: 1 },
    { id: 'pm-u6-4', type: 'judge', stem: '比较命中率只需要比较投中次数。', answer: '错', difficulty: 1 },
    {
      id: 'pm-u6-5',
      type: 'single',
      stem: '要表示一周气温变化，选择（ ）最合适。',
      options: ['条形统计图', '折线统计图', '扇形统计图', '统计表'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm-u6-6', type: 'fill', stem: '200 人的 45% 是 ____ 人。', answer: '90', difficulty: 1 },
    { id: 'pm-u6-7', type: 'judge', stem: '数据要真实、完整。', answer: '对', difficulty: 1 },
    { id: 'pm-u6-8', type: 'fill', stem: '总人数 400 人，喜欢足球的占 30%，有 ____ 人。', answer: '120', difficulty: 1 },
    { id: 'pm-u6-9', type: 'short', autoGradable: true, stem: '命中率 75%，投篮 40 次，投中多少次？', answer: '30', difficulty: 2 },
    { id: 'pm-u6-10', type: 'judge', stem: '命中率可以超过 100%。', answer: '错', difficulty: 1 }
  ],
  'pm-ch7': [
    { id: 'pm-u7-1', type: 'fill', stem: '45% = ____（填小数）', answer: '0.45', difficulty: 1 },
    { id: 'pm-u7-2', type: 'fill', stem: '0.7 = ____（填百分数）', answer: '70%', difficulty: 1 },
    { id: 'pm-u7-3', type: 'fill', stem: '25% = ____（填最简分数）', answer: '1/4', difficulty: 1 },
    { id: 'pm-u7-4', type: 'short', autoGradable: true, stem: '一件衣服原价 300 元，打八折，现价多少元？', answer: '240', difficulty: 1 },
    { id: 'pm-u7-5', type: 'short', autoGradable: true, stem: '本金 5000 元，年利率 2.5%，存 2 年，利息多少元？', answer: '250', difficulty: 3 },
    { id: 'pm-u7-6', type: 'fill', stem: '50 比 40 多 ____%。', answer: '25%', accept: ['25'], difficulty: 2 },
    { id: 'pm-u7-7', type: 'fill', stem: '40 比 50 少 ____%。', answer: '20%', accept: ['20'], difficulty: 2 },
    { id: 'pm-u7-8', type: 'short', autoGradable: true, stem: '50 人参加测试，达标率 80%，达标多少人？', answer: '40', difficulty: 1 },
    { id: 'pm-u7-9', type: 'judge', stem: '八折表示现价是原价的 80%。', answer: '对', difficulty: 1 },
    { id: 'pm-u7-10', type: 'judge', stem: '百分数可以带单位。', answer: '错', difficulty: 1 }
  ],
  'pm-ch8': [
    { id: 'pm-u8-1', type: 'fill', stem: '家庭总用水 2 吨，洗衣占 20%，洗衣用水 ____ 吨。', answer: '0.4', difficulty: 1 },
    { id: 'pm-u8-2', type: 'short', autoGradable: true, stem: '总用水 5 吨，做饭用水 0.5 吨，占百分之几？', answer: '10%', accept: ['10'], difficulty: 1 },
    { id: 'pm-u8-3', type: 'fill', stem: '水龙头每分钟漏水 20 毫升，一天漏水 ____ 升。', answer: '28.8', difficulty: 3 },
    { id: 'pm-u8-4', type: 'judge', stem: '百分数不能直接当作具体水量。', answer: '对', difficulty: 1 },
    {
      id: 'pm-u8-5',
      type: 'single',
      stem: '要表示各项用水占家庭总用水量的百分比，选择（ ）最合适。',
      options: ['条形统计图', '折线统计图', '扇形统计图', '统计表'],
      answer: 'C',
      difficulty: 1
    },
    { id: 'pm-u8-6', type: 'fill', stem: '总用水 4 吨，洗澡用水占 25%，洗澡用水 ____ 吨。', answer: '1', difficulty: 1 },
    { id: 'pm-u8-7', type: 'judge', stem: '节水建议要具体、可操作。', answer: '对', difficulty: 1 },
    { id: 'pm-u8-8', type: 'fill', stem: '500 升的 12% 是 ____ 升。', answer: '60', difficulty: 2 },
    { id: 'pm-u8-9', type: 'short', autoGradable: true, stem: '一个水龙头每天漏水 30 升，一周漏水多少升？', answer: '210', difficulty: 1 },
    { id: 'pm-u8-10', type: 'judge', stem: '调查用水数据时，记录可以随意编造。', answer: '错', difficulty: 1 }
  ],
  'pm-ch9': [
    { id: 'pm-u9-1', type: 'fill', stem: '3/4 ÷ 3/8 = ____', answer: '2', difficulty: 1 },
    { id: 'pm-u9-2', type: 'fill', stem: '75% = ____（填小数）', answer: '0.75', difficulty: 1 },
    { id: 'pm-u9-3', type: 'fill', stem: '半径 5 厘米的圆，面积是 ____ 平方厘米。（π 取 3.14）', answer: '78.5', difficulty: 1 },
    { id: 'pm-u9-4', type: 'fill', stem: '半径 6 厘米、圆心角 60° 的扇形面积是 ____ 平方厘米。（π 取 3.14）', answer: '18.84', difficulty: 2 },
    { id: 'pm-u9-5', type: 'fill', stem: '第 4 列、第 5 行用数对表示是 ____。', answer: '(4,5)', difficulty: 1 },
    { id: 'pm-u9-6', type: 'fill', stem: '5 - (-3) = ____。', answer: '8', difficulty: 2 },
    { id: 'pm-u9-7', type: 'short', autoGradable: true, stem: '一件商品原价 240 元，先降价 1/6，再打八折，现价多少元？', answer: '160', difficulty: 3 },
    { id: 'pm-u9-8', type: 'short', autoGradable: true, stem: '7 只鸽子飞进 3 个鸽笼，至少有一个鸽笼飞进多少只？', answer: '3', difficulty: 2 },
    { id: 'pm-u9-9', type: 'judge', stem: '数对 (2, 3) 和 (3, 2) 表示同一个位置。', answer: '错', difficulty: 1 },
    { id: 'pm-u9-10', type: 'fill', stem: '13 本书放进 4 个抽屉，至少有一个抽屉放 ____ 本。', answer: '4', difficulty: 2 }
  ]
}

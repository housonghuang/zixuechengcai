import type { Exercise } from '../../core/types'

export const exercisesMore: Record<string, Exercise[]> = {
  'pm-circle-recognize': [
    { id: 'pm-cr-1', type: 'fill', stem: '半径 3 厘米的圆，直径是 ____ 厘米。', answer: '6', difficulty: 1 },
    { id: 'pm-cr-2', type: 'fill', stem: '直径 10 分米的圆，半径是 ____ 分米。', answer: '5', difficulty: 1 },
    { id: 'pm-cr-3', type: 'judge', stem: '在同一个圆里，所有半径都相等。', answer: '对', difficulty: 1 },
    {
      id: 'pm-cr-4',
      type: 'single',
      stem: '圆的位置由（ ）决定。',
      options: ['圆心', '半径', '直径', '周长'],
      answer: 'A',
      difficulty: 1
    },
    {
      id: 'pm-cr-5',
      type: 'single',
      stem: '扇形的大小与（ ）有关。',
      options: ['圆心角', '圆的颜色', '圆的位置', '半径的倒数'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-cr-6', type: 'judge', stem: '圆有无数条对称轴。', answer: '对', difficulty: 1 }
  ],
  'pm-circle-circumference': [
    { id: 'pm-cc-1', type: 'fill', stem: '直径 6 厘米的圆，周长是 ____ 厘米。（π 取 3.14）', answer: '18.84', difficulty: 1 },
    { id: 'pm-cc-2', type: 'fill', stem: '半径 5 分米的圆，周长是 ____ 分米。（π 取 3.14）', answer: '31.4', difficulty: 1 },
    { id: 'pm-cc-3', type: 'fill', stem: '周长 31.4 米的圆，直径是 ____ 米。（π 取 3.14）', answer: '10', difficulty: 2 },
    { id: 'pm-cc-4', type: 'fill', stem: '周长 18.84 厘米的圆，半径是 ____ 厘米。（π 取 3.14）', answer: '3', difficulty: 2 },
    { id: 'pm-cc-5', type: 'judge', stem: '半圆的周长等于圆周长的一半加上直径。', answer: '对', difficulty: 2 },
    { id: 'pm-cc-6', type: 'short', autoGradable: true, stem: '半径 2 厘米的圆，周长是多少厘米？（π 取 3.14）', answer: '12.56', difficulty: 1 }
  ],
  'pm-circle-area': [
    { id: 'pm-ca-1', type: 'fill', stem: '半径 4 厘米的圆，面积是 ____ 平方厘米。（π 取 3.14）', answer: '50.24', difficulty: 1 },
    { id: 'pm-ca-2', type: 'fill', stem: '直径 10 米的圆，面积是 ____ 平方米。（π 取 3.14）', answer: '78.5', difficulty: 2 },
    { id: 'pm-ca-3', type: 'fill', stem: '周长 18.84 分米的圆，面积是 ____ 平方分米。（π 取 3.14）', answer: '28.26', difficulty: 3 },
    { id: 'pm-ca-4', type: 'judge', stem: '4² = 8。', answer: '错', difficulty: 1 },
    { id: 'pm-ca-5', type: 'fill', stem: '圆环外圆半径 5 厘米，内圆半径 3 厘米，面积是 ____ 平方厘米。（π 取 3.14）', answer: '50.24', difficulty: 3 },
    { id: 'pm-ca-6', type: 'short', autoGradable: true, stem: '半径 3 厘米的圆，面积是多少平方厘米？（π 取 3.14）', answer: '28.26', difficulty: 1 }
  ],
  'pm-circle-design': [
    {
      id: 'pm-cd-1',
      type: 'single',
      stem: '用圆规画圆时，圆规两脚间的距离等于（ ）。',
      options: ['半径', '直径', '周长', '面积'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-cd-2', type: 'judge', stem: '设计对称图案时，要先确定对称轴。', answer: '对', difficulty: 1 },
    { id: 'pm-cd-3', type: 'fill', stem: '正方形边长 4 厘米，以四个顶点为圆心、边长为半径画四个 90° 扇形，四个扇形面积和是 ____ 平方厘米。（π 取 3.14）', answer: '50.24', difficulty: 3 },
    {
      id: 'pm-cd-4',
      type: 'single',
      stem: '圆的大小由（ ）决定。',
      options: ['圆心', '半径', '颜色', '位置'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm-cd-5', type: 'judge', stem: '画多个圆时，圆心位置不需要对齐。', answer: '错', difficulty: 1 },
    { id: 'pm-cd-6', type: 'fill', stem: '半径 2 厘米的圆，面积是 ____ 平方厘米。（π 取 3.14）', answer: '12.56', difficulty: 1 }
  ],
  'pm-circle-review': [
    { id: 'pm-crev-1', type: 'fill', stem: '半径 5 厘米的圆，周长是 ____ 厘米。（π 取 3.14）', answer: '31.4', difficulty: 1 },
    { id: 'pm-crev-2', type: 'fill', stem: '半径 5 厘米的圆，面积是 ____ 平方厘米。（π 取 3.14）', answer: '78.5', difficulty: 1 },
    { id: 'pm-crev-3', type: 'short', autoGradable: true, stem: '正方形边长 4 厘米，里面画一个最大的圆，阴影面积是多少平方厘米？（π 取 3.14）', answer: '3.44', difficulty: 3 },
    { id: 'pm-crev-4', type: 'short', autoGradable: true, stem: '圆半径 3 分米，里面画一个最大的正方形，正方形面积是多少平方分米？', answer: '18', difficulty: 3 },
    { id: 'pm-crev-5', type: 'judge', stem: '外圆内方中，正方形的对角线等于圆的直径。', answer: '对', difficulty: 2 },
    { id: 'pm-crev-6', type: 'judge', stem: '半圆周长等于圆周长的一半。', answer: '错', difficulty: 2 }
  ],
  'pm-sports-math': [
    { id: 'pm-sp-1', type: 'short', autoGradable: true, stem: '小明投篮 20 次，投中 12 次，命中率是多少？', answer: '60%', accept: ['60'], difficulty: 1 },
    { id: 'pm-sp-2', type: 'short', autoGradable: true, stem: '小红投篮 25 次，投中 18 次，命中率是多少？', answer: '72%', accept: ['72'], difficulty: 2 },
    { id: 'pm-sp-3', type: 'judge', stem: '比较命中率时，只需要比较投中次数。', answer: '错', difficulty: 1 },
    { id: 'pm-sp-4', type: 'fill', stem: '50 人参加测试，40 人达标，达标率是 ____%。', answer: '80%', accept: ['80'], difficulty: 1 },
    {
      id: 'pm-sp-5',
      type: 'single',
      stem: '要比较两种运动的喜欢人数多少，选择（ ）最合适。',
      options: ['条形统计图', '折线统计图', '扇形统计图', '统计表'],
      answer: 'A',
      difficulty: 1
    },
    {
      id: 'pm-sp-6',
      type: 'single',
      stem: '要表示一周气温变化，选择（ ）最合适。',
      options: ['条形统计图', '折线统计图', '扇形统计图', '统计表'],
      answer: 'B',
      difficulty: 1
    }
  ],
  'pm-percent-meaning': [
    {
      id: 'pm-pm-1',
      type: 'single',
      stem: '百分数表示（ ）。',
      options: ['一个数是另一个数的百分之几', '一个数的具体大小', '两个数的和', '两个数的差'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-pm-2', type: 'judge', stem: '百分数后面可以带单位“米”。', answer: '错', difficulty: 1 },
    { id: 'pm-pm-3', type: 'fill', stem: '75% = ____（填小数）', answer: '0.75', difficulty: 1 },
    { id: 'pm-pm-4', type: 'fill', stem: '0.6 = ____（填百分数）', answer: '60%', difficulty: 1 },
    { id: 'pm-pm-5', type: 'fill', stem: '40% = ____（填最简分数）', answer: '2/5', difficulty: 2 },
    {
      id: 'pm-pm-6',
      type: 'single',
      stem: '下面写法正确的是（ ）。',
      options: ['25% 米', '25%', '25 百分号', '%25'],
      answer: 'B',
      difficulty: 1
    }
  ],
  'pm-percent-apply': [
    { id: 'pm-pa-1', type: 'short', autoGradable: true, stem: '一件衣服原价 300 元，打八折，现价多少元？', answer: '240', difficulty: 1 },
    { id: 'pm-pa-2', type: 'short', autoGradable: true, stem: '一件衣服现价 240 元，打八折，原价多少元？', answer: '300', difficulty: 2 },
    { id: 'pm-pa-3', type: 'fill', stem: '八五折 = ____%。', answer: '85%', accept: ['85'], difficulty: 1 },
    { id: 'pm-pa-4', type: 'short', autoGradable: true, stem: '本金 5000 元，年利率 2.5%，存 2 年，利息是多少元？', answer: '250', difficulty: 3 },
    { id: 'pm-pa-5', type: 'judge', stem: '八折表示现价是原价的 80%。', answer: '对', difficulty: 1 },
    { id: 'pm-pa-6', type: 'judge', stem: '八折表示便宜 8 元。', answer: '错', difficulty: 1 }
  ],
  'pm-percent-target': [
    { id: 'pm-pt-1', type: 'short', autoGradable: true, stem: '50 名学生参加测试，达标率 80%，达标人数是多少？', answer: '40', difficulty: 1 },
    { id: 'pm-pt-2', type: 'short', autoGradable: true, stem: '200 人参加测试，达标率 75%，达标人数是多少？', answer: '150', difficulty: 1 },
    {
      id: 'pm-pt-3',
      type: 'single',
      stem: '确定达标线时，通常先把成绩（ ）。',
      options: ['从高到低排列', '从低到高排列', '随机排列', '按姓名排列'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-pt-4', type: 'judge', stem: '达标率越高，达标线通常越高。', answer: '对', difficulty: 2 },
    { id: 'pm-pt-5', type: 'judge', stem: '达标线就是达标率的分数。', answer: '错', difficulty: 1 },
    { id: 'pm-pt-6', type: 'fill', stem: '40 人参加测试，达标率 90%，达标 ____ 人。', answer: '36', difficulty: 1 }
  ],
  'pm-percent-review': [
    { id: 'pm-prv-1', type: 'short', autoGradable: true, stem: '50 件产品中 48 件合格，合格率是多少？', answer: '96%', accept: ['96'], difficulty: 1 },
    { id: 'pm-prv-2', type: 'fill', stem: '50 比 40 多 ____%。', answer: '25%', accept: ['25'], difficulty: 2 },
    { id: 'pm-prv-3', type: 'fill', stem: '40 比 50 少 ____%。', answer: '20%', accept: ['20'], difficulty: 2 },
    { id: 'pm-prv-4', type: 'short', autoGradable: true, stem: '今年 240 吨，比去年增加 20%，去年多少吨？', answer: '200', difficulty: 3 },
    { id: 'pm-prv-5', type: 'fill', stem: '200 的 25% 是 ____。', answer: '50', difficulty: 1 },
    { id: 'pm-prv-6', type: 'judge', stem: '男生比女生多 25%，女生就比男生少 25%。', answer: '错', difficulty: 1 }
  ],
  'pm-water-math': [
    { id: 'pm-wm-1', type: 'short', autoGradable: true, stem: '家庭总用水 2 吨，洗衣用水 0.4 吨，洗衣用水占百分之几？', answer: '20%', accept: ['20'], difficulty: 1 },
    { id: 'pm-wm-2', type: 'fill', stem: '一个水龙头每分钟漏水 20 毫升，一天漏水 ____ 升。', answer: '28.8', difficulty: 3 },
    { id: 'pm-wm-3', type: 'fill', stem: '总用水 5 吨，做饭用水占 10%，做饭用水 ____ 吨。', answer: '0.5', difficulty: 2 },
    { id: 'pm-wm-4', type: 'judge', stem: '节水建议要具体、可操作。', answer: '对', difficulty: 1 },
    { id: 'pm-wm-5', type: 'judge', stem: '百分数可以直接当作具体水量。', answer: '错', difficulty: 1 },
    {
      id: 'pm-wm-6',
      type: 'single',
      stem: '要表示各项用水占家庭总用水量的百分比，选择（ ）最合适。',
      options: ['条形统计图', '折线统计图', '扇形统计图', '统计表'],
      answer: 'C',
      difficulty: 1
    }
  ],
  'pm-review-number': [
    { id: 'pm-rn-1', type: 'fill', stem: '3/4 ÷ 3/8 = ____', answer: '2', difficulty: 1 },
    { id: 'pm-rn-2', type: 'fill', stem: '3/4 ÷ 3/8 + 0.5 = ____', answer: '5/2', accept: ['2.5'], difficulty: 2 },
    { id: 'pm-rn-3', type: 'fill', stem: '75% = ____（填小数）', answer: '0.75', difficulty: 1 },
    { id: 'pm-rn-4', type: 'judge', stem: '-5 比 -2 小。', answer: '对', difficulty: 1 },
    { id: 'pm-rn-5', type: 'judge', stem: '0 是负数。', answer: '错', difficulty: 1 },
    { id: 'pm-rn-6', type: 'fill', stem: '5 - (-3) = ____。', answer: '8', difficulty: 2 }
  ],
  'pm-review-geometry': [
    { id: 'pm-rg-1', type: 'fill', stem: '半径 5 厘米的圆，周长是 ____ 厘米。（π 取 3.14）', answer: '31.4', difficulty: 1 },
    { id: 'pm-rg-2', type: 'fill', stem: '半径 5 厘米的圆，面积是 ____ 平方厘米。（π 取 3.14）', answer: '78.5', difficulty: 1 },
    { id: 'pm-rg-3', type: 'fill', stem: '半径 6 厘米、圆心角 60° 的扇形面积是 ____ 平方厘米。（π 取 3.14）', answer: '18.84', difficulty: 2 },
    { id: 'pm-rg-4', type: 'judge', stem: '外方内圆中，圆的直径等于正方形边长。', answer: '对', difficulty: 1 },
    { id: 'pm-rg-5', type: 'judge', stem: '圆的周长和面积公式相同。', answer: '错', difficulty: 1 },
    { id: 'pm-rg-6', type: 'short', autoGradable: true, stem: '圆环外圆半径 5 厘米，内圆半径 3 厘米，面积是多少平方厘米？（π 取 3.14）', answer: '50.24', difficulty: 3 }
  ],
  'pm-review-position': [
    { id: 'pm-rp-1', type: 'fill', stem: '第 3 列、第 5 行用数对表示是 ____。', answer: '(3,5)', difficulty: 1 },
    { id: 'pm-rp-2', type: 'judge', stem: '数对 (2, 4) 和 (4, 2) 表示同一个位置。', answer: '错', difficulty: 1 },
    { id: 'pm-rp-3', type: 'fill', stem: '实际距离 600 米，比例尺 1:20000，图上距离是 ____ 厘米。', answer: '3', difficulty: 2 },
    { id: 'pm-rp-4', type: 'judge', stem: '从 A 到 B 是北偏东 30°，从 B 到 A 是南偏西 30°。', answer: '对', difficulty: 2 },
    { id: 'pm-rp-5', type: 'fill', stem: '图上距离 2 厘米，比例尺 1:5000，实际距离是 ____ 米。', answer: '100', difficulty: 2 },
    {
      id: 'pm-rp-6',
      type: 'single',
      stem: '数对 (6, 2) 表示（ ）。',
      options: ['第 6 列、第 2 行', '第 2 列、第 6 行', '第 6 行、第 2 行', '第 6 列、第 2 列'],
      answer: 'A',
      difficulty: 1
    }
  ],
  'pm-review-data': [
    { id: 'pm-rd-1', type: 'short', autoGradable: true, stem: '某班 40 人，喜欢篮球的占 25%，喜欢篮球的有多少人？', answer: '10', difficulty: 1 },
    {
      id: 'pm-rd-2',
      type: 'single',
      stem: '要表示部分与整体的关系，选择（ ）最合适。',
      options: ['条形统计图', '折线统计图', '扇形统计图', '统计表'],
      answer: 'C',
      difficulty: 1
    },
    {
      id: 'pm-rd-3',
      type: 'single',
      stem: '要表示一周气温变化，选择（ ）最合适。',
      options: ['条形统计图', '折线统计图', '扇形统计图', '统计表'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm-rd-4', type: 'fill', stem: '50 是 200 的 ____%。', answer: '25%', accept: ['25'], difficulty: 1 },
    { id: 'pm-rd-5', type: 'short', autoGradable: true, stem: '总数 600 人，喜欢足球的占 35%，喜欢足球的有多少人？', answer: '210', difficulty: 2 },
    { id: 'pm-rd-6', type: 'judge', stem: '扇形统计图可以直接看出各部分的具体数量。', answer: '错', difficulty: 1 }
  ],
  'pm-review-apply': [
    { id: 'pm-ra-1', type: 'short', autoGradable: true, stem: '一件商品原价 240 元，先降价 1/6，再打八折，现价多少元？', answer: '160', difficulty: 3 },
    { id: 'pm-ra-2', type: 'short', autoGradable: true, stem: '一个圆形花坛半径 4 米，扩建后半径增加 25%，面积增加百分之几？', answer: '56.25%', accept: ['56.25'], difficulty: 3 },
    { id: 'pm-ra-3', type: 'fill', stem: '某地 1 月平均气温 -5℃，7 月平均气温 25℃，相差 ____℃。', answer: '30', difficulty: 2 },
    { id: 'pm-ra-4', type: 'fill', stem: '一件衣服原价 300 元，打七五折，现价 ____ 元。', answer: '225', difficulty: 2 },
    { id: 'pm-ra-5', type: 'judge', stem: '连续降价时，每一次的单位“1”可能不同。', answer: '对', difficulty: 2 },
    { id: 'pm-ra-6', type: 'short', autoGradable: true, stem: '一本书 120 页，看了 3/4，还剩多少页？', answer: '30', difficulty: 2 }
  ],
  'pm-pigeonhole': [
    { id: 'pm-ph-1', type: 'fill', stem: '7 只鸽子飞进 3 个鸽笼，至少有一个鸽笼飞进 ____ 只。', answer: '3', difficulty: 1 },
    { id: 'pm-ph-2', type: 'fill', stem: '13 本书放进 4 个抽屉，至少有一个抽屉放 ____ 本。', answer: '4', difficulty: 2 },
    { id: 'pm-ph-3', type: 'judge', stem: '7 ÷ 3 = 2……1，所以至少有一个鸽笼有 3 只鸽子。', answer: '对', difficulty: 1 },
    { id: 'pm-ph-4', type: 'judge', stem: '鸽巢问题中，商是 2 时答案一定是 2。', answer: '错', difficulty: 2 },
    { id: 'pm-ph-5', type: 'fill', stem: '10 个苹果放进 3 个盘子，至少有一个盘子放 ____ 个。', answer: '4', difficulty: 2 },
    {
      id: 'pm-ph-6',
      type: 'single',
      stem: '把 n 个物体放进 m 个抽屉，至少有一个抽屉有（ ）个物体。',
      options: ['⌈n ÷ m⌉', 'n ÷ m', 'n - m', 'm ÷ n'],
      answer: 'A',
      difficulty: 2
    }
  ]
}

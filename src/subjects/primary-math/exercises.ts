import type { Exercise } from '../../core/types'

export const exercises: Record<string, Exercise[]> = {
  'pm-position-pair': [
    {
      id: 'pm-pp-1',
      type: 'single',
      stem: '小明坐在第 4 列、第 2 行，用数对表示是（ ）。',
      options: ['(2, 4)', '(4, 2)', '(4, 4)', '(2, 2)'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm-pp-2', type: 'judge', stem: '数对 (2, 3) 和 (3, 2) 表示同一个位置。', answer: '错', difficulty: 1 },
    { id: 'pm-pp-3', type: 'fill', stem: '第 5 列、第 6 行用数对表示是 ____。', answer: '(5,6)', difficulty: 1 },
    {
      id: 'pm-pp-4',
      type: 'single',
      stem: '同一列的位置，数对的（ ）相同。',
      options: ['第一个数', '第二个数', '两个数都', '无法确定'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-pp-5', type: 'judge', stem: '数对中的两个数可以随意交换位置。', answer: '错', difficulty: 1 },
    {
      id: 'pm-pp-6',
      type: 'single',
      stem: '数对 (6, 3) 表示（ ）。',
      options: ['第 6 列、第 3 行', '第 3 列、第 6 行', '第 6 行、第 3 列', '第 6 列、第 3 列'],
      answer: 'A',
      difficulty: 1
    }
  ],
  'pm-position-direction': [
    {
      id: 'pm-pdir-1',
      type: 'single',
      stem: '用方向和距离确定位置，必须说清（ ）。',
      options: ['参照点、方向、距离', '方向、颜色、距离', '参照点、时间、距离', '角度、颜色、大小'],
      answer: 'A',
      difficulty: 1
    },
    {
      id: 'pm-pdir-2',
      type: 'single',
      stem: '“北偏东 30°”表示从（ ）方向开始向东转 30°。',
      options: ['正北', '正东', '正南', '正西'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-pdir-3', type: 'fill', stem: '从 A 到 B 是北偏东 40°，从 B 到 A 是 ____。', answer: '南偏西40°', accept: ['南偏西40'], difficulty: 2 },
    { id: 'pm-pdir-4', type: 'fill', stem: '实际距离 1500 米，比例尺 1:50000，图上距离是 ____ 厘米。', answer: '3', difficulty: 2 },
    { id: 'pm-pdir-5', type: 'judge', stem: '“北偏东 30°”与“东偏北 30°”表示同一方向。', answer: '错', difficulty: 1 },
    {
      id: 'pm-pdir-6',
      type: 'single',
      stem: '“渔船在搜救船的北偏东 40° 方向”中，观测点是（ ）。',
      options: ['渔船', '搜救船', '北偏东 40°', '海岸'],
      answer: 'B',
      difficulty: 1
    }
  ],
  'pm-position-review': [
    { id: 'pm-pr-1', type: 'fill', stem: '第 6 列、第 4 行用数对表示是 ____。', answer: '(6,4)', difficulty: 1 },
    {
      id: 'pm-pr-2',
      type: 'single',
      stem: '从学校回家是南偏西 35°，从家到学校是（ ）。',
      options: ['北偏东 35°', '南偏东 35°', '北偏西 35°', '南偏西 35°'],
      answer: 'A',
      difficulty: 2
    },
    { id: 'pm-pr-3', type: 'fill', stem: '图上距离 2 厘米，比例尺 1:10000，实际距离是 ____ 米。', answer: '200', difficulty: 2 },
    { id: 'pm-pr-4', type: 'judge', stem: '描述返回路线时，方向相反，角度不变。', answer: '对', difficulty: 1 },
    {
      id: 'pm-pr-5',
      type: 'single',
      stem: '小明先走 300 米，再走 200 米，总路程是（ ）。',
      options: ['500 米', '100 米', '300 米', '200 米'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-pr-6', type: 'fill', stem: '实际距离 400 米，比例尺 1:10000，图上距离是 ____ 厘米。', answer: '4', difficulty: 2 }
  ],
  'pm-fraction-mul-int': [
    { id: 'pm-fmi-1', type: 'fill', stem: '3/8 × 4 = ____', answer: '3/2', accept: ['1.5'], difficulty: 1 },
    { id: 'pm-fmi-2', type: 'fill', stem: '2/9 × 3 = ____', answer: '2/3', difficulty: 1 },
    {
      id: 'pm-fmi-3',
      type: 'single',
      stem: '3/8 × 4 表示（ ）。',
      options: ['4 个 3/8 相加', '3/8 个 4 相加', '4 除以 3/8', '3/8 与 4 的商'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-fmi-4', type: 'fill', stem: '5/12 × 8 = ____', answer: '10/3', difficulty: 2 },
    { id: 'pm-fmi-5', type: 'judge', stem: '7/10 × 5 = 7/2。', answer: '对', difficulty: 1 },
    { id: 'pm-fmi-6', type: 'fill', stem: '9/10 × 5 = ____', answer: '9/2', accept: ['4.5'], difficulty: 2 }
  ],
  'pm-fraction-mul-number': [
    { id: 'pm-fmn-1', type: 'fill', stem: '3/4 × 2/5 = ____', answer: '3/10', difficulty: 1 },
    { id: 'pm-fmn-2', type: 'fill', stem: '5/6 × 3/10 = ____', answer: '1/4', accept: ['0.25'], difficulty: 1 },
    { id: 'pm-fmn-3', type: 'fill', stem: '3/4 × 0.8 = ____', answer: '3/5', accept: ['0.6'], difficulty: 2 },
    {
      id: 'pm-fmn-4',
      type: 'single',
      stem: '3/4 × 2/5 表示（ ）。',
      options: ['3/4 的 2/5 是多少', '3/4 与 2/5 的和', '3/4 里面有几个 2/5', '3/4 除以 2/5'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-fmn-5', type: 'judge', stem: '7/8 × 4/21 = 1/6。', answer: '对', difficulty: 2 },
    { id: 'pm-fmn-6', type: 'fill', stem: '2/3 × 0.9 = ____', answer: '3/5', accept: ['0.6'], difficulty: 2 }
  ],
  'pm-fraction-mul-mixed': [
    { id: 'pm-fmm-1', type: 'fill', stem: '3/4 × 0.8 + 1/5 = ____', answer: '4/5', accept: ['0.8'], difficulty: 2 },
    { id: 'pm-fmm-2', type: 'fill', stem: '(2/3 + 1/6) × 0.9 = ____', answer: '3/4', accept: ['0.75'], difficulty: 2 },
    { id: 'pm-fmm-3', type: 'fill', stem: '3/7 × 5 + 4/7 × 5 = ____', answer: '5', difficulty: 2 },
    {
      id: 'pm-fmm-4',
      type: 'single',
      stem: '计算 3/4 × 0.8 + 1/5 时，第一步应该算（ ）。',
      options: ['3/4 × 0.8', '0.8 + 1/5', '3/4 + 1/5', '3/4 ÷ 0.8'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-fmm-5', type: 'judge', stem: '3/4 × 0.8 + 1/5 可以先算 0.8 + 1/5。', answer: '错', difficulty: 1 },
    { id: 'pm-fmm-6', type: 'fill', stem: '7/8 × 4/7 + 3/8 = ____', answer: '7/8', accept: ['0.875'], difficulty: 2 }
  ],
  'pm-fraction-mul-review': [
    { id: 'pm-fmr-1', type: 'short', autoGradable: true, stem: '一本书 120 页，看了 3/4，看了多少页？', answer: '90', difficulty: 1 },
    { id: 'pm-fmr-2', type: 'short', autoGradable: true, stem: '去年产量 200 吨，今年比去年增加 1/5，今年多少吨？', answer: '240', difficulty: 2 },
    { id: 'pm-fmr-3', type: 'fill', stem: '5/6 × 3/10 = ____', answer: '1/4', accept: ['0.25'], difficulty: 1 },
    { id: 'pm-fmr-4', type: 'fill', stem: '3/4 × 0.8 = ____', answer: '3/5', accept: ['0.6'], difficulty: 2 },
    { id: 'pm-fmr-5', type: 'judge', stem: '“比去年增加 1/4”就是“今年是去年的 1/4”。', answer: '错', difficulty: 2 },
    { id: 'pm-fmr-6', type: 'short', autoGradable: true, stem: '一件上衣原价 240 元，降低 1/6，现价多少元？', answer: '200', difficulty: 2 }
  ],
  'pm-reciprocal': [
    { id: 'pm-rcp-1', type: 'fill', stem: '5/8 的倒数是 ____。', answer: '8/5', accept: ['1.6'], difficulty: 1 },
    { id: 'pm-rcp-2', type: 'fill', stem: '6 的倒数是 ____。', answer: '1/6', difficulty: 1 },
    { id: 'pm-rcp-3', type: 'fill', stem: '2 1/3 的倒数是 ____。', answer: '3/7', difficulty: 2 },
    {
      id: 'pm-rcp-4',
      type: 'single',
      stem: '下面哪个数没有倒数？（ ）',
      options: ['1', '0', '1/2', '2'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm-rcp-5', type: 'judge', stem: '1 的倒数是 1。', answer: '对', difficulty: 1 },
    { id: 'pm-rcp-6', type: 'fill', stem: '0.6 的倒数是 ____。', answer: '5/3', difficulty: 2 }
  ],
  'pm-fraction-div-int': [
    { id: 'pm-fdi-1', type: 'fill', stem: '3/4 ÷ 2 = ____', answer: '3/8', difficulty: 1 },
    { id: 'pm-fdi-2', type: 'fill', stem: '6/7 ÷ 3 = ____', answer: '2/7', difficulty: 1 },
    { id: 'pm-fdi-3', type: 'fill', stem: '5/6 ÷ 10 = ____', answer: '1/12', difficulty: 2 },
    {
      id: 'pm-fdi-4',
      type: 'single',
      stem: '分数除以整数（0 除外），等于（ ）。',
      options: ['分数乘这个整数', '分数乘这个整数的倒数', '整数除以分数', '分子除以整数，分母不变'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm-fdi-5', type: 'judge', stem: '3/4 ÷ 2 = 3/2。', answer: '错', difficulty: 1 },
    { id: 'pm-fdi-6', type: 'short', autoGradable: true, stem: '一根绳子长 3/4 米，平均分成 2 段，每段长多少米？', answer: '3/8', accept: ['0.375'], difficulty: 2 }
  ],
  'pm-fraction-div-number': [
    { id: 'pm-fdn-1', type: 'fill', stem: '2/3 ÷ 4/5 = ____', answer: '5/6', difficulty: 1 },
    { id: 'pm-fdn-2', type: 'fill', stem: '4 ÷ 2/5 = ____', answer: '10', difficulty: 1 },
    { id: 'pm-fdn-3', type: 'fill', stem: '5/8 ÷ 5/12 = ____', answer: '3/2', accept: ['1.5'], difficulty: 2 },
    { id: 'pm-fdn-4', type: 'judge', stem: '计算分数除法时，被除数和除数都要变成倒数。', answer: '错', difficulty: 1 },
    { id: 'pm-fdn-5', type: 'short', autoGradable: true, stem: '一本书看了 90 页，占全书的 3/4，全书多少页？', answer: '120', difficulty: 2 },
    { id: 'pm-fdn-6', type: 'fill', stem: '6 ÷ 3/4 = ____', answer: '8', difficulty: 2 }
  ],
  'pm-fraction-div-review': [
    { id: 'pm-fdr-1', type: 'fill', stem: '2/3 × 3/4 = ____', answer: '1/2', accept: ['0.5'], difficulty: 1 },
    { id: 'pm-fdr-2', type: 'fill', stem: '2/3 ÷ 3/4 = ____', answer: '8/9', difficulty: 1 },
    { id: 'pm-fdr-3', type: 'short', autoGradable: true, stem: '一件上衣原价 240 元，降低 1/6，现价多少元？', answer: '200', difficulty: 2 },
    { id: 'pm-fdr-4', type: 'short', autoGradable: true, stem: '一件上衣现价 200 元，比原价降低 1/6，原价多少元？', answer: '240', difficulty: 2 },
    { id: 'pm-fdr-5', type: 'judge', stem: '“降低 1/6”表示现价是原价的 1/6。', answer: '错', difficulty: 1 },
    { id: 'pm-fdr-6', type: 'fill', stem: '60 的 2/3 是 ____。', answer: '40', difficulty: 1 }
  ],
  'pm-negative-find': [
    {
      id: 'pm-nf-1',
      type: 'single',
      stem: '零下 3 摄氏度记作（ ）。',
      options: ['+3℃', '-3℃', '3℃', '0℃'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm-nf-2', type: 'fill', stem: '海平面以下 155 米记作 ____ 米。', answer: '-155', difficulty: 1 },
    { id: 'pm-nf-3', type: 'judge', stem: '0 既不是正数，也不是负数。', answer: '对', difficulty: 1 },
    { id: 'pm-nf-4', type: 'judge', stem: '0 是负数。', answer: '错', difficulty: 1 },
    {
      id: 'pm-nf-5',
      type: 'single',
      stem: '支出 200 元可以记作（ ）。',
      options: ['+200 元', '-200 元', '0 元', '200%'],
      answer: 'B',
      difficulty: 1
    },
    { id: 'pm-nf-6', type: 'fill', stem: '电梯地下 2 层记作 ____ 层。', answer: '-2', difficulty: 1 }
  ],
  'pm-negative-know': [
    {
      id: 'pm-nk-1',
      type: 'single',
      stem: '在数轴上，-3 在 -1 的（ ）。',
      options: ['左边', '右边', '上面', '同一点'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-nk-2', type: 'judge', stem: '-5 比 -2 小。', answer: '对', difficulty: 1 },
    { id: 'pm-nk-3', type: 'judge', stem: '-5 比 -2 大。', answer: '错', difficulty: 1 },
    {
      id: 'pm-nk-4',
      type: 'single',
      stem: '在数轴上，右边的数总比左边的数（ ）。',
      options: ['大', '小', '相等', '无法比较'],
      answer: 'A',
      difficulty: 1
    },
    { id: 'pm-nk-5', type: 'fill', stem: '|-4| = ____。', answer: '4', difficulty: 1 },
    {
      id: 'pm-nk-6',
      type: 'single',
      stem: '下面各数中，最小的是（ ）。',
      options: ['-4', '-1', '0', '2'],
      answer: 'A',
      difficulty: 2
    }
  ],
  'pm-negative-apply': [
    { id: 'pm-na-1', type: 'fill', stem: '最高气温 5℃，最低气温 -3℃，温差是 ____℃。', answer: '8', difficulty: 2 },
    { id: 'pm-na-2', type: 'fill', stem: '山顶海拔 1200 米，湖底海拔 -50 米，高度差是 ____ 米。', answer: '1250', difficulty: 2 },
    { id: 'pm-na-3', type: 'fill', stem: '收入 300 元，支出 120 元，结余 ____ 元。', answer: '180', difficulty: 1 },
    { id: 'pm-na-4', type: 'judge', stem: '5 - (-3) = 2。', answer: '错', difficulty: 2 },
    { id: 'pm-na-5', type: 'judge', stem: '5 - (-3) = 8。', answer: '对', difficulty: 2 },
    {
      id: 'pm-na-6',
      type: 'single',
      stem: '向东走 5 米记作 +5 米，向西走 3 米记作（ ）。',
      options: ['+3 米', '-3 米', '+8 米', '-8 米'],
      answer: 'B',
      difficulty: 1
    }
  ]
}

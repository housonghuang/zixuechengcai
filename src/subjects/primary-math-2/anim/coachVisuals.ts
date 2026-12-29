export type CoachVisualKind = 'number' | 'percent' | 'solid' | 'ratio' | 'pigeon' | 'chart' | 'thinking'

export interface CoachVisual {
  kind: CoachVisualKind
  mode: string
  caption: string
  params?: number[]
  modes?: string[]
}

export interface ResolvedCoachVisual extends CoachVisual {
  mode: string
  param: number
}

/** 31 个小节（共 138 个精讲标签页）的例题精讲内嵌动态示意图配置 */
export const coachVisuals: Record<string, CoachVisual> = {
  'pm2-negative-meaning': { kind: 'number', mode: 'thermometer', caption: '正负数与相反意义的量', params: [5, -3, 0, 8] },
  'pm2-negative-line': { kind: 'number', mode: 'numberline', caption: '数轴上比较大小', params: [-3, 2, -5, 4] },
  'pm2-negative-apply': { kind: 'number', mode: 'thermometer', caption: '正负数的实际应用：温差与海拔', params: [6, -2, 10, -4] },
  'pm2-discount': { kind: 'percent', mode: 'percent', caption: '折扣：现价 = 原价 × 折扣', params: [80, 75, 90, 60, 85, 70, 95] },
  'pm2-chengshu': { kind: 'percent', mode: 'percent', caption: '成数：今年 = 去年 × (1 ± 成数)', params: [120, 130, 90, 115, 108] },
  'pm2-tax': { kind: 'percent', mode: 'percent', caption: '税率：应纳税额 = 收入 × 税率', params: [5, 8, 10, 3, 6, 12] },
  'pm2-interest': { kind: 'percent', mode: 'percent', caption: '利率：利息 = 本金 × 利率 × 时间', params: [8, 11, 5, 4, 6, 7] },
  'pm2-percent-life': { kind: 'percent', mode: 'percent', caption: '生活中的百分数：折扣与促销', params: [70, 85, 60, 95, 75] },
  'pm2-cylinder-know': { kind: 'solid', mode: 'cylinder', caption: '圆柱的认识：底面、侧面与高', params: [2, 3, 4, 2, 1.5] },
  'pm2-cylinder-surface': { kind: 'solid', mode: 'cylinder-surface', caption: '圆柱表面积展开推导', params: [2, 3, 4, 2, 1.5, 2.5, 3.5] },
  'pm2-cylinder-volume': { kind: 'solid', mode: 'cylinder-volume', caption: '圆柱体积割补推导', params: [2, 3, 4, 2, 1.5, 2.5, 3.5] },
  'pm2-cone-know': { kind: 'solid', mode: 'cone', caption: '圆锥的认识：底面、侧面与高', params: [2, 3, 4, 2, 1.5, 2.5] },
  'pm2-cone-volume': { kind: 'solid', mode: 'cone-volume', caption: '圆锥体积等底等高实验', params: [2, 3, 1.5, 4, 2.5, 3] },
  'pm2-cylinder-review': {
    kind: 'solid',
    mode: 'cylinder',
    modes: ['cylinder', 'cylinder-surface', 'cylinder-volume', 'cone', 'cone-volume'],
    caption: '圆柱与圆锥整理复习',
    params: [2, 3, 4, 2, 3, 2.5, 1.5]
  },
  'pm2-ratio-meaning': { kind: 'ratio', mode: 'proportion', caption: '比例的意义：两个比相等', params: [2, 3, 4, 5] },
  'pm2-ratio-property': { kind: 'ratio', mode: 'property', caption: '比例的基本性质：外项积 = 内项积', params: [2, 3, 4, 5] },
  'pm2-ratio-solve': { kind: 'ratio', mode: 'solve', caption: '解比例：交叉相乘', params: [6, 4, 8, 6] },
  'pm2-direct': { kind: 'ratio', mode: 'direct', caption: '正比例：y ÷ x = k（一定）', params: [1, 2, 3, 2, 4] },
  'pm2-inverse': { kind: 'ratio', mode: 'inverse', caption: '反比例：x × y = k（一定）', params: [12, 18, 24, 12, 36] },
  'pm2-scale': { kind: 'ratio', mode: 'scale', caption: '比例尺：图上距离 : 实际距离', params: [500, 1000, 2000, 500, 1500] },
  'pm2-zoom': { kind: 'ratio', mode: 'zoom', caption: '图形的放大与缩小', params: [2, 3, 1.5, 2.5, 4] },
  'pm2-proportion-apply': { kind: 'ratio', mode: 'property', caption: '用比例解决问题', params: [2, 3, 4, 5] },
  'pm2-bike': { kind: 'ratio', mode: 'gear', caption: '自行车里的数学：齿数比与车轮周长', params: [48, 36, 42, 52] },
  'pm2-pigeon-1': { kind: 'pigeon', mode: 'basic', caption: '鸽巢问题：至少有一个抽屉放 2 个', params: [7, 5, 9, 8] },
  'pm2-pigeon-2': { kind: 'pigeon', mode: 'basic', caption: '鸽巢问题：最不利原则', params: [8, 6, 10, 9] },
  'pm2-review-number': { kind: 'number', mode: 'numberline', caption: '数与代数：数轴、分数与百分数', params: [-3, 2, -5, 4] },
  'pm2-review-geometry': {
    kind: 'solid',
    mode: 'cylinder',
    modes: ['cylinder', 'cone', 'cylinder-surface', 'cylinder-volume'],
    caption: '图形与几何：圆柱、圆锥与展开图',
    params: [2, 3, 4, 2]
  },
  'pm2-review-stats': {
    kind: 'chart',
    mode: 'bar',
    modes: ['bar', 'line', 'pie', 'stats'],
    caption: '统计与概率：统计图、统计量与可能性'
  },
  'pm2-review-thinking': {
    kind: 'thinking',
    mode: 'pattern',
    modes: ['pattern', 'cubes', 'cycle', 'stamp'],
    caption: '数学思考：规律、观察物体、周期与最不利'
  },
  'pm2-review-practice': {
    kind: 'thinking',
    mode: 'travel',
    modes: ['travel', 'budget', 'stamp', 'lever'],
    caption: '综合与实践：绿色出行、预算、邮票与杠杆'
  },
  'pm2-review-apply': { kind: 'percent', mode: 'percent', caption: '应用提升：百分数、比例与几何综合', params: [80, 75, 90, 60] }
}

export function resolveCoachVisual(lessonId: string, tabIndex: number): ResolvedCoachVisual {
  const v = coachVisuals[lessonId] ?? {
    kind: 'number' as const,
    mode: 'numberline',
    caption: '例题精讲动态示意',
    params: [2, -2, 0, 4]
  }
  const mode = v.modes?.length ? v.modes[tabIndex % v.modes.length] : v.mode
  const param = v.params?.length ? v.params[tabIndex % v.params.length] : 2
  return { ...v, mode, param }
}

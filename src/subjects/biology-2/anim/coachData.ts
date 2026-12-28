import type { CoachTab } from './coachKit'
import { coachDataH1 } from './coachDataH1'
import { coachDataH2 } from './coachDataH2'
import { coachDataH3 } from './coachDataH3'
import { coachDataH4 } from './coachDataH4'
import { coachDataH5 } from './coachDataH5'
import { coachDataH6 } from './coachDataH6'

/** 生物必修第二册 6 章 18 个小节通用例题精讲数据（每节 4 页，共 72 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataH1,
  ...coachDataH2,
  ...coachDataH3,
  ...coachDataH4,
  ...coachDataH5,
  ...coachDataH6
}

export const coachLessonIds = Object.keys(coachTabs)

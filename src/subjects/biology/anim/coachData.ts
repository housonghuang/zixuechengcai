import type { CoachTab } from './coachKit'
import { coachDataB1 } from './coachDataB1'
import { coachDataB2 } from './coachDataB2'
import { coachDataB3 } from './coachDataB3'
import { coachDataB4 } from './coachDataB4'
import { coachDataB5 } from './coachDataB5'
import { coachDataB6 } from './coachDataB6'

/** 生物 6 章 19 个小节通用例题精讲数据（每节 4 页，共 76 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataB1,
  ...coachDataB2,
  ...coachDataB3,
  ...coachDataB4,
  ...coachDataB5,
  ...coachDataB6
}

export const coachLessonIds = Object.keys(coachTabs)

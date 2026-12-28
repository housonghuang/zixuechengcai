import type { CoachTab } from './coachKit'
import { coachDataP1 } from './coachDataP1'
import { coachDataP2 } from './coachDataP2'
import { coachDataP3 } from './coachDataP3'
import { coachDataP4 } from './coachDataP4'
import { coachDataP5 } from './coachDataP5'
import { coachDataP6 } from './coachDataP6'

/** 小学数学六年级下册 6 个单元 31 个小节通用例题精讲数据（每节 4 页，共 124 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataP1,
  ...coachDataP2,
  ...coachDataP3,
  ...coachDataP4,
  ...coachDataP5,
  ...coachDataP6
}

export const coachLessonIds = Object.keys(coachTabs)

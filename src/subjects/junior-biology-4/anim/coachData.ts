import type { CoachTab } from './coachKit'
import { coachDataJ1 } from './coachDataJ1'
import { coachDataJ2 } from './coachDataJ2'
import { coachDataJ3 } from './coachDataJ3'
import { coachDataJ4 } from './coachDataJ4'

/** 生物（八年级下）4 章 13 个小节通用例题精讲数据（每节 4 页，共 52 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataJ1,
  ...coachDataJ2,
  ...coachDataJ3,
  ...coachDataJ4
}

export const coachLessonIds = Object.keys(coachTabs)

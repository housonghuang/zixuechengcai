import type { CoachTab } from './coachKit'
import { coachDataJ1 } from './coachDataJ1'
import { coachDataJ2 } from './coachDataJ2'
import { coachDataJ3 } from './coachDataJ3'
import { coachDataJ4 } from './coachDataJ4'
import { coachDataJ5 } from './coachDataJ5'
import { coachDataJ6 } from './coachDataJ6'

/** 初中数学七年级上册 6 章 34 个小节通用例题精讲数据（每节 4 页，共 136 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataJ1,
  ...coachDataJ2,
  ...coachDataJ3,
  ...coachDataJ4,
  ...coachDataJ5,
  ...coachDataJ6
}

export const coachLessonIds = Object.keys(coachTabs)

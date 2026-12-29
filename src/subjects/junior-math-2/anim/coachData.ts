import type { CoachTab } from './coachKit'
import { coachDataJ7 } from './coachDataJ7'
import { coachDataJ8 } from './coachDataJ8'
import { coachDataJ9 } from './coachDataJ9'
import { coachDataJ10 } from './coachDataJ10'
import { coachDataJ11 } from './coachDataJ11'
import { coachDataJ12 } from './coachDataJ12'

/** 初中数学七年级下册 6 章 32 个小节通用例题精讲数据（每节 4 页，共 128 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataJ7,
  ...coachDataJ8,
  ...coachDataJ9,
  ...coachDataJ10,
  ...coachDataJ11,
  ...coachDataJ12
}

export const coachLessonIds = Object.keys(coachTabs)

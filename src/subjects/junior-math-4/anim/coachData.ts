import { coachDataJ19 } from './coachDataJ19'
import { coachDataJ20 } from './coachDataJ20'
import { coachDataJ21 } from './coachDataJ21'
import { coachDataJ22 } from './coachDataJ22'
import { coachDataJ23 } from './coachDataJ23'
import { coachDataJ24 } from './coachDataJ24'

/** 初中数学八年级下册 6 章 33 个小节通用例题精讲数据（每节 4 页，共 132 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataJ19,
  ...coachDataJ20,
  ...coachDataJ21,
  ...coachDataJ22,
  ...coachDataJ23,
  ...coachDataJ24
}

export const coachLessonIds = Object.keys(coachTabs)

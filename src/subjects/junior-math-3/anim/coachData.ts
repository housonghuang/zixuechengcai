import type { CoachTab } from './coachKit'
import { coachDataJ13 } from './coachDataJ13'
import { coachDataJ14 } from './coachDataJ14'
import { coachDataJ15 } from './coachDataJ15'
import { coachDataJ16 } from './coachDataJ16'
import { coachDataJ17 } from './coachDataJ17'
import { coachDataJ18 } from './coachDataJ18'

/** 初中数学八年级上册 6 章 33 个小节通用例题精讲数据（每节 4 页，共 132 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataJ13,
  ...coachDataJ14,
  ...coachDataJ15,
  ...coachDataJ16,
  ...coachDataJ17,
  ...coachDataJ18
}

export const coachLessonIds = Object.keys(coachTabs)

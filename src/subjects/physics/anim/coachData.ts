import type { CoachTab } from './coachKit'
import { coachDataP1 } from './coachDataP1'
import { coachDataP2 } from './coachDataP2'
import { coachDataP3 } from './coachDataP3'
import { coachDataP4 } from './coachDataP4'

/** 高一上物理第一至四章通用例题精讲数据（按 lessonId 索引） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataP1,
  ...coachDataP2,
  ...coachDataP3,
  ...coachDataP4
}

export const coachLessonIds = Object.keys(coachTabs)

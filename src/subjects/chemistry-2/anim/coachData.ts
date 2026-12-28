import type { CoachTab } from '../../chemistry/anim/coachKit'
import { coachDataCh5 } from './coachDataCh5'
import { coachDataCh6 } from './coachDataCh6'
import { coachDataCh7 } from './coachDataCh7'
import { coachDataCh8 } from './coachDataCh8'

/** 化学（高一下）12 个小节通用例题精讲数据（每节 4 页，共 48 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataCh5,
  ...coachDataCh6,
  ...coachDataCh7,
  ...coachDataCh8
}

export const coachLessonIds = Object.keys(coachTabs)

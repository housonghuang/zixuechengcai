import type { CoachTab } from './coachKit'
import { coachDataCh1 } from './coachDataCh1'
import { coachDataCh2 } from './coachDataCh2'
import { coachDataCh3 } from './coachDataCh3'
import { coachDataCh4 } from './coachDataCh4'
import { coachDataCh5 } from './coachDataCh5'

/** 高二下数学 18 个小节的例题精讲数据（每节 4 个标签页，共 72 页） */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataCh1,
  ...coachDataCh2,
  ...coachDataCh3,
  ...coachDataCh4,
  ...coachDataCh5
}

export const coachLessonIds = Object.keys(coachTabs)

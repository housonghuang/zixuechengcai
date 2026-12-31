import type { CoachTab } from './coachKit'
import { coachDataCh0 } from './coachDataCh0'
import { coachDataCh1 } from './coachDataCh1'
import { coachDataCh2 } from './coachDataCh2'
import { coachDataCh3 } from './coachDataCh3'

/** 化学（九年级下）4 个单元 11 个小节例题精讲：9×4 + 2×7 = 50 页 */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataCh0,
  ...coachDataCh1,
  ...coachDataCh2,
  ...coachDataCh3
}

export const coachLessonIds = Object.keys(coachTabs)

import type { CoachTab } from './coachKit'
import { coachDataCh0 } from './coachDataCh0'
import { coachDataCh1 } from './coachDataCh1'
import { coachDataCh2 } from './coachDataCh2'
import { coachDataCh3 } from './coachDataCh3'
import { coachDataCh4 } from './coachDataCh4'
import { coachDataCh5 } from './coachDataCh5'
import { coachDataCh6 } from './coachDataCh6'
import { coachDataCh7 } from './coachDataCh7'

/** 化学（九年级上）8 个单元 19 个小节例题精讲：17×4 + 2×7 = 82 页 */
export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataCh0,
  ...coachDataCh1,
  ...coachDataCh2,
  ...coachDataCh3,
  ...coachDataCh4,
  ...coachDataCh5,
  ...coachDataCh6,
  ...coachDataCh7
}

export const coachLessonIds = Object.keys(coachTabs)

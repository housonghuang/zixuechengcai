import type { CoachTab } from './coachKit'
import { coachDataCh1 } from './coachDataCh1'
import { coachDataCh2 } from './coachDataCh2'
import { coachDataCh3 } from './coachDataCh3'
import { coachDataCh4 } from './coachDataCh4'

export const coachTabs: Record<string, CoachTab[]> = {
  ...coachDataCh1,
  ...coachDataCh2,
  ...coachDataCh3,
  ...coachDataCh4
}

export const coachLessonIds = Object.keys(coachTabs)
